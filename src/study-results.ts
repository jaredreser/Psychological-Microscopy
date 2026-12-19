import { type Session } from './session.ts'
import {
  conditions,
  pointRows,
  routines,
  factResults,
  recallSummary,
  type ReturnStudy,
  type Writing,
} from './exercises.ts'
import { segments } from './insights.ts'
import { trackingReport } from './tracking.ts'
import { type Result } from './signals.ts'
import type { Chapter } from './session.ts'
import { pauseReview, repairReview, coordination } from './patterns.ts'

export const millis = (n: number | null | undefined) => (n == null ? '—' : n + ' ms')
export function pointResults(study: Writing | ReturnStudy, chapters: Chapter[], r: Result) {
  const parts = segments(r, chapters)
  const gaps = pauseReview(r, chapters)
  return pointRows(study, chapters, r.words).map((phase) => {
    const p = parts.find((x) => x.key === phase.key)!
    const inside = gaps.filter(
      (x) => x.mark.t >= p.t && x.mark.end <= p.end && x.kind === 'Within a phrase',
    ).length
    return {
      ...phase,
      seconds: Math.round((p.end - p.t) * 10) / 10,
      pace: p.pace,
      quiet: p.quiet,
      label: p.label,
      inside: phase.count ? inside : null,
      firstWord: p.firstWord,
      delay: p.delay,
      voiced: p.voiced,
    }
  })
}
export function returns(study: ReturnStudy, chapters: Chapter[], r: Result) {
  const phases = pointResults(study, chapters, r)
  return study.rounds.flatMap(({ index, mode }) => {
    const phase = phases.find((p) => p.key === 'resume-' + mode)
    if (!phase) return []
    const manual = study.returns[mode]
    const after = chapters.find((c) => c.t > phase.start)?.t ?? r.duration
    const expected = phase.rows[2]
    const estimate = expected.t
    const t = manual != null && manual >= phase.start && manual < after ? manual : undefined
    const count = chapters.findLast((c) => c.key === 'count' && c.t < phase.start)
    const ordered = phase.expected
      .filter((x) => x.t != null)
      .sort((a, b) => a.t! - b.t!)
      .map((x) => x.i + 1)
    return [
      {
        mode,
        label: conditions[mode],
        start: phase.start,
        task: routines[index].name,
        duration: mode !== 'control' && count ? Math.round((phase.start - count.t) * 1000) : 0,
        delay: phase.delay,
        voiced: phase.voiced,
        word: phase.firstWord,
        cue: routines[index].cues[2],
        expected: expected.point,
        candidate: estimate == null ? null : Math.round((estimate - phase.start) * 1000),
        marked: t == null ? null : Math.round((t - phase.start) * 1000),
        candidateTime: estimate,
        at: t,
        ordered,
        repeated: phase.rows.filter((x) => x.hits > 1).map((x) => x.i + 1),
        earlier: phase.rows
          .slice(0, 2)
          .filter((x) => x.t != null)
          .map((x) => x.i + 1),
        covered: phase.covered,
        reviewed: phase.reviewed,
      },
    ]
  })
}

// Never infer a successful return from word overlap. Ready-to-use coaching
// relies on the participant's own review or on known task answers.
export function studyAdvice(s: Session) {
  const { study, chapters, result: r } = s
  if (!study) return null
  if (study.type === 'return') {
    const list = returns(study, chapters, r)
    const a = list.find((x) => x.mode === 'memory'),
      b = list.find((x) => x.mode === 'cued')
    if (a?.marked != null && b?.marked != null) {
      return {
        title: 'Returning to step three',
        at: a.at,
        body:
          'You marked step three ' +
          millis(a.marked) +
          ' after the signal without a cue and ' +
          millis(b.marked) +
          ' with the cue words. The routines differed. A single comparison cannot isolate a cue effect.',
        tryThis:
          b.marked < a.marked
            ? 'Use three headings beside the camera in your next explanation. Check if that helps again.'
            : 'Repeat on a different day. Try one reminder word, and compare the steps you finish as well as the time.',
      }
    }
    return {
      title: 'Where did the idea resume?',
      at: list.at(-1)?.start,
      body: list.length
        ? 'You reached ' +
          list.length +
          ' of 3 continuation prompts. A sound, a spoken word and the return to the next step can occur at different times.'
        : 'This take ended before the first continuation prompt.',
      tryThis: list.length
        ? 'Open each continuation in Review. Pause at the first words of step three and choose “Mark step 3 here”.'
        : 'Try another take and press “Finished step 2” when you reach that point.',
    }
  }
  if (study.type === 'write') {
    const phases = pointResults(study, chapters, r)
    const n = study.points.length
    const verified = phases.filter((p) => p.reviewed === n)
    const short = verified.find((p) => p.key === 'shorten')
    return {
      title: 'Which ideas survived?',
      at: phases.at(-1)?.start,
      body: verified.length
        ? verified
            .map(
              (p) =>
                'You marked ' +
                p.covered +
                ' of ' +
                n +
                ' ideas as included or revised in “' +
                p.label +
                '”.',
            )
            .join(' ')
        : 'Your outline has ' +
          n +
          ' points. The transcript can suggest matching words, but you decide whether a paraphrase preserved the point.',
      tryThis:
        short && short.covered < n
          ? 'Give each missing point a single cue word. Try the short version again with just those words in view.'
          : short
            ? 'Ask a listener to retell the short version. Did they remember the same ideas you intended?'
            : 'Check each point in Patterns. Compare the retelling with the short version, especially near pauses.',
    }
  }
  if (study.type === 'recall') {
    const answers = factResults(study)
    const { final } = recallSummary(study)
    const corrected = answers.filter((x) => x.changed && x.correct)
    const changed = answers.filter((x) => x.changed)
    const certain = answers.find((x) => x.correct === false && x.final.confidence >= 75)
    return {
      title: 'Confidence and recall',
      at: chapters.find((x) => x.key === 'fact' + (certain?.i ?? 0))?.t,
      body: answers.length
        ? final.matches +
          ' of ' +
          answers.length +
          ' details matched the scene after review. ' +
          (final.unsure ? 'You chose “Unsure” for ' + final.unsure + '. ' : '') +
          (changed.length
            ? corrected.length
              ? 'Revisiting the detail led to a matching answer.'
              : 'You revised an answer. Check both choices against the scene.'
            : 'A single scene cannot establish how reliable your memory is.')
        : 'No complete answers were recorded for this scene.',
      tryThis: certain
        ? 'For detail ' +
          (certain.i + 1) +
          ', distinguish what you remember seeing from what you inferred. Try another scene.'
        : 'Describe each object and its location together the next time you study a scene.',
    }
  }
  const tracking = trackingReport(r, chapters, study)
  const directions = tracking.rows.filter((row) => row.key !== 'validate' && row.estimate != null)
  const different = directions.find((row) => row.estimate !== row.expected)
  return {
    title: 'Horizontal tracking check',
    at: different?.t ?? directions[0]?.t ?? 0,
    body: tracking.message,
    tryThis:
      tracking.valid && directions.length
        ? different
          ? 'Replay the trial where the estimated side differs from the instruction. Look for head movement or lost tracking.'
          : 'Compare the later position with the displayed target. The camera cannot tell which way your eyes first moved.'
        : 'Try the full sequence in one seated position, facing a wide screen with light coming from in front.',
  }
}
export function evidenceExport(s: Session) {
  const { study, chapters, result: r } = s
  const common = {
    pauses: pauseReview(r, chapters).map(({ mark, ...rest }) => ({ ...rest, t: mark.t, end: mark.end })),
    repairs: repairReview(r, chapters).map(({ mark, ...rest }) => ({
      ...rest,
      t: mark.t,
      kind: mark.kind,
      outcome: mark.outcome,
      review: mark.repair,
    })),
    coordination: study?.type === 'tracking' ? [] : coordination(r, chapters),
    onsetMs: segments(r, chapters).map(({ key, t, delay, voiced, firstWord }) => ({
      key,
      t,
      sound: delay,
      periodic: voiced,
      firstWord,
    })),
  }
  if (!study) return common
  // Do not include the private draft, unspoken words, or a listener's feedback.
  const exercise =
    study.type === 'tracking'
      ? trackingReport(r, chapters, study)
      : study.type === 'recall'
        ? factResults(study)
        : {
            phases: pointResults(study, chapters, r).map(({ rows, expected, ...x }) => ({
              ...x,
              points: expected.map((p) => ({ number: p.i + 1, matchAt: p.t, checked: p.checked })),
            })),
            returns: study.type === 'return' ? returns(study, chapters, r) : undefined,
          }
  return { ...common, exercise }
}
