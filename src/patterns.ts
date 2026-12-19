import { type Mark, type Result, type Frame, q, median, avg, fmt } from './signals.ts'
import type { Chapter } from './session.ts'
import { grouping, isSpeechEvent } from './insights.ts'
import { prompts } from './session.ts'

export const repairKinds = [
  'Possible restart',
  'Rephrasing cue',
  'Break inside word timing',
  'Short sound',
]
export const repairTypes = ['Restart', 'Clarification', 'Emphasis', 'No repair', 'Uncertain'] as const
export const outcomes = ['Same thought', 'Changed direction', 'Left unfinished'] as const

// Keep each independent task separate. A lost thread cannot be inferred from
// a change of prompt. Continuous recordings do not acquire a halfway boundary.
export function spans(r: Result, chapters: Chapter[]) {
  const parts = chapters.length ? chapters : [{ key: 'Whole recording', t: 0 }]
  return parts.map((c, i) => ({
    ...c,
    label: prompts[c.key]?.title || c.key,
    end: parts[i + 1]?.t ?? r.duration,
  }))
}
const seconds = (n: number) => Math.round(1000 * n)
const qualify = (m: Mark) =>
  !m.dismiss && (repairKinds.includes(m.kind) || !!m.repair || !!m.outcome || m.returnAt != null)
export function pauseReview(r: Result, chapters: Chapter[]) {
  const ranges = spans(r, chapters)
  const evidence = r.events.filter((m) => !m.dismiss && repairKinds.includes(m.kind))
  return r.events
    .filter((m) => m.kind === 'Quiet gap' && !m.dismiss)
    .map((mark) => {
      const task = ranges.find((p) => p.t <= mark.t && p.end > mark.t)
      const boundary = chapters.some((c) => c.t > 0 && c.t >= mark.t - 0.25 && c.t <= mark.end + 0.25)
      const words = r.words.filter((w) => task && w.t >= task.t && w.t < task.end)
      // Assign straddling words once, using the midpoint of the acoustic gap.
      const middle = (mark.t + mark.end) / 2
      const before = words.filter((w) => (w.t + w.end) / 2 < middle && w.end >= mark.t - 2.5).slice(-4)
      const after = words.filter((w) => (w.t + w.end) / 2 >= middle && w.t <= mark.end + 2.5).slice(0, 4)
      const a = before.at(-1),
        b = after[0]
      const overlaps = words.some((w) => w.t < mark.t - 0.06 && w.end > mark.end + 0.06)
      const repair = evidence.some(
        (e) => e.t < mark.end + 0.4 && e.end > mark.t - 0.4 && task && e.t >= task.t && e.t < task.end,
      )
      const kind = boundary
        ? 'Prompt change'
        : overlaps
          ? 'Inside a word estimate'
          : repair
            ? 'Near a repair cue'
            : !a || !b
              ? 'Location unclear'
              : /[.?!…]["'”’)]*$/.test(a.text)
                ? 'Sentence boundary'
                : /[,;:—–]["'”’)]*$/.test(a.text)
                  ? 'Phrase boundary'
                  : 'Within a phrase'
      const context =
        boundary || (!a && !b)
          ? ''
          : before.map((w) => w.text).join(' ') + ' … ' + after.map((w) => w.text).join(' ')
      return { mark, kind, context, task: task?.label, ms: seconds(mark.end - mark.t) }
    })
}

export function repairReview(r: Result, chapters: Chapter[]) {
  const ranges = spans(r, chapters)
  return r.events.filter(qualify).map((mark) => {
    const task = ranges.find((p) => p.t <= mark.t && p.end > mark.t)
    const ws = r.words.filter((w) => task && w.t >= task.t && w.t < task.end)
    const before = ws.filter((w) => w.end <= mark.t + 0.001 && w.end >= mark.t - 3).slice(-3)
    const during = ws.filter((w) => w.end > mark.t + 0.001 && w.t < mark.end - 0.001)
    const after = ws.filter((w) => w.t >= mark.end - 0.001 && w.t < mark.end + 4).slice(0, 5)
    const next = after[0]
    const returned =
      mark.returnAt != null &&
      mark.returnAt >= mark.t &&
      mark.returnAt <= (task?.end ?? r.duration) &&
      mark.outcome === 'Same thought'
    return {
      mark,
      task: task?.label,
      left: before.map((w) => w.text).join(' '),
      center: during.map((w) => w.text).join(' '),
      right: after.map((w) => w.text).join(' '),
      next: next?.t,
      gapMs: next ? Math.max(0, seconds(next.t - mark.end)) : null,
      returnMs: returned ? seconds(mark.returnAt! - mark.t) : null,
    }
  })
}

// Rotate all blinks together, keeping their durations, spacing and the audio fixed.
// Reject cut events. Count with exactly the same grouping rule as for playback.
// The alternative alignments are dependent and are never interpreted as a p value.
export function shiftedBlinks(events: Mark[], start: number, end: number) {
  const len = end - start
  const inside = events.filter((m) => !m.dismiss && m.t >= start && m.end <= end)
  const blinks = inside.filter((m) => m.kind === 'Blink candidate')
  const anchors = inside.filter(isSpeechEvent)
  if (len < 6 || blinks.length < 2 || anchors.length < 2) return null
  const count = grouping(anchors)
  const seen = count(blinks)
  const values: number[] = []
  // Up to 1500 regularly spaced offsets in a take, with a finer check for short clips.
  const total = Math.min(1500, Math.round(len * 100))
  for (let i = 1; i < total; i++) {
    const offset = total === Math.round(len * 100) ? i / 100 : (i * len) / total
    const rotated = blinks.map((b) => {
      const t = start + ((b.t - start + offset) % len)
      return { ...b, t, end: t + (b.end - b.t) }
    })
    if (rotated.some((b) => b.end > end + 1e-8)) continue
    values.push(count(rotated))
  }
  if (values.length < 30) return null
  return {
    seen,
    usual: median(values),
    n: values.length,
    atLeast: values.filter((x) => x >= seen).length,
    blinks: blinks.length,
    anchors: anchors.length,
  }
}
function correlation(x: number[], y: number[], k = 0) {
  const mx = avg(x),
    my = avg(y)
  let xx = 0,
    yy = 0,
    xy = 0
  for (let i = 0; i < x.length; i++) {
    const a = x[i] - mx,
      b = y[(i + k) % x.length] - my
    xx += a * a
    yy += b * b
    xy += a * b
  }
  return xx * yy > 1e-12 ? Number((xy / Math.sqrt(xx * yy)).toFixed(2)) : null
}
function range(fs: Frame[], key: 'brow' | 'spread' | 'lip') {
  const data = fs.flatMap((f) => (f[key] == null ? [] : [f[key]]))
  return data.length >= 30 ? Number((q(data, 0.9) - q(data, 0.1)).toFixed(3)) : null
}
export function coordination(r: Result, chapters: Chapter[]) {
  return spans(r, chapters)
    .filter((p) => !['count', 'wait', 'prepare', 'scene'].includes(p.key))
    .map((p) => {
      const frames = r.frames.filter((f) => f.t >= p.t && f.t < p.end)
      const face = frames.filter((f) => f.eye != null && !f.frozen)
      const fraction = face.length / Math.max(1, frames.length)
      const useful = fraction >= 0.7 && face.length >= 30 && p.end - p.t >= 3
      const blinks = r.events.filter(
        (m) => m.kind === 'Blink candidate' && !m.dismiss && m.t >= p.t && m.end <= p.end,
      )
      const voiced = r.pitch.slice(Math.ceil(50 * p.t), Math.floor(50 * p.end)).filter((x) => x > 0)
      const audio = r.levels.slice(Math.ceil(100 * p.t), Math.floor(100 * p.end))
      const sound = q(audio, 0.95) >= 0.002
      const lip: number[] = [],
        energy: number[] = []
      for (const f of face) {
        const offset = Math.round(f.t * 100)
        const a = r.levels.slice(
          Math.max(Math.ceil(p.t * 100), offset - 2),
          Math.min(offset + 3, Math.floor(p.end * 100)),
        )
        if (f.lip != null && a.length) {
          lip.push(f.lip)
          energy.push(Math.log(1 + avg(a) * 100))
        }
      }
      const pitch = voiced.length >= 25 ? Math.round(q(voiced, 0.9) - q(voiced, 0.1)) : null
      const valid = useful && sound && lip.length >= 40 && q(lip, 0.9) - q(lip, 0.1) > 0.01
      const shifted = valid
        ? Array.from({ length: 39 }, (_, i) =>
            correlation(lip, energy, Math.round(((i + 1) * lip.length) / 40)),
          ).filter((v): v is number => v != null)
        : []
      return {
        ...p,
        pitch,
        face: Math.round(100 * fraction),
        lip: useful ? range(face, 'lip') : null,
        brow: useful ? range(face, 'brow') : null,
        spread: useful ? range(face, 'spread') : null,
        blinkMs: useful && blinks.length ? seconds(median(blinks.map((b) => b.end - b.t))) : null,
        synchronous: valid ? correlation(lip, energy) : null,
        offsetMedian: shifted.length ? median(shifted) : null,
        timing: useful && sound ? shiftedBlinks(r.events, p.t, p.end) : null,
      }
    })
}
export function repairAdvice(r: Result, chapters: Chapter[]) {
  const rows = repairReview(r, chapters)
  const resolved = rows.filter((x) => x.mark.repair === 'Restart' || x.mark.repair === 'Clarification')
  const returned = resolved.filter((x) => x.mark.outcome === 'Same thought')
  const timed = returned.flatMap((x) => (x.returnMs == null ? [] : [x.returnMs]))
  const left = resolved.filter((x) => x.mark.outcome === 'Left unfinished')
  const changed = resolved.filter((x) => x.mark.outcome === 'Changed direction')
  const pending = resolved.length - left.length - returned.length - changed.length
  const p =
    left[0] ??
    returned[0] ??
    changed[0] ??
    resolved[0] ??
    rows.find((x) => !x.mark.repair || x.mark.repair === 'Uncertain')
  if (!p) return null
  return {
    at: p.mark.t,
    mark: p.mark,
    title: 'How the thought continued',
    body: resolved.length
      ? 'You confirmed ' +
        resolved.length +
        ' repair' +
        (resolved.length === 1 ? '' : 's') +
        '. ' +
        [
          [returned.length, 'same thought'],
          [changed.length, 'changed direction'],
          [left.length, 'left unfinished'],
          [pending, 'outcome unmarked'],
        ]
          .filter(([n]) => n)
          .map(([n, label]) => n + ' ' + label)
          .join(' · ') +
        '.' +
        (timed.length
          ? ' Median time from flag to marked return was ' +
            Math.round(median(timed)) +
            ' ms across ' +
            timed.length +
            ' timed return' +
            (timed.length === 1 ? '' : 's') +
            '.'
          : '')
      : 'At ' +
        fmt(p.mark.t, 2) +
        ', check the flagged sound against the audio. ' +
        (p.right
          ? 'The next words were estimated as “' + p.right + '”.'
          : 'There is no clear next phrase in the transcript.'),
    tryThis: left.length
      ? 'Try a short outline with one cue word per point. Compare how many points you finish in the next take.'
      : returned.length
        ? 'Check whether the revised wording made the idea clearer to a listener. A successful correction can help.'
        : 'Replay at normal speed, then slowly. Label the repair and mark the moment you returned to the thought.',
  }
}
