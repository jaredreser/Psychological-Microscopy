import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  createStudy,
  outline,
  exampleDraft,
  plan,
  revisit,
  factResults,
  recallSummary,
  pointRows,
  adaptivePrompt,
  evidence,
  conditions,
  routines,
} from '../src/exercises.ts'
import { prompts, protocols, initial } from '../src/session.ts'
import {
  episodes,
  grouping,
  summary,
  promptComparison,
  contextHistory,
  taskHistory,
  segments,
} from '../src/insights.ts'
import { replaceWords } from '../src/transcript.ts'
import { shiftedBlinks, pauseReview, repairReview, repairAdvice, coordination } from '../src/patterns.ts'
import { studyAdvice, evidenceExport, returns } from '../src/study-results.ts'

const text = (line, start = 0, dt = 0.25) =>
  line.split(' ').map((text, i) => ({ text, t: start + i * dt, end: start + (i + 1) * dt }))
const makeResult = (extra = {}) => ({
  duration: 12,
  frames: [],
  words: [],
  events: [],
  levels: [],
  pitch: [],
  warnings: [],
  ...extra,
})
const makeSession = (extra = {}) => ({
  kind: 'Interview',
  protocol: 'Write & retell',
  name: 'Take',
  date: '2026-10-01',
  id: 'current',
  result: makeResult(),
  chapters: [
    { key: 'draft', t: 0 },
    { key: 'retell', t: 4 },
    { key: 'shorten', t: 8 },
  ],
  context: initial.context,
  ...extra,
})
const gap = (t, end) => ({ kind: 'Quiet gap', t, end, detail: 'Gap' })
test('all protocols produce labeled steps and a balanced set of routines', () => {
  for (const name of Object.keys(protocols)) {
    const study = createStudy(name, exampleDraft)
    const keys = plan(study, protocols[name])
    assert.ok(keys.every((k) => prompts[k]?.title && prompts[k]?.text))
    if (study?.type === 'return') {
      assert.equal(new Set(study.rounds.map((x) => x.mode)).size, 3)
      assert.equal(new Set(study.rounds.map((x) => x.index)).size, 3)
      assert.equal(keys.filter((k) => k === 'count').length, 2)
      assert.equal(study.rounds[0].mode, 'control')
      assert.equal(keys.length, 10)
    }
  }
})
test('interruption order can alternate, and cue words identify the appropriate steps', () => {
  const a = createStudy('Return to a thought', '', () => 0.1)
  const b = createStudy('Return to a thought', '', () => 0.9)
  assert.notEqual(a.rounds[1].mode, b.rounds[1].mode)
  for (const routine of routines) {
    for (const [i, step] of routine.steps.entries()) {
      assert.ok(step.toLowerCase().includes(routine.cues[i]))
    }
  }
})
test('writing protocol does not turn shared words into confirmations', () => {
  const s = makeSession()
  const study = createStudy(
    'Write & retell',
    'First river project\nSecond river result\nThird river lesson',
  )
  assert.equal(outline('\n One \n\n Two \n').length, 2)
  const words = [...text('river'), ...text('river project', 4), ...text('lesson', 8)]
  const rows = pointRows(study, s.chapters, words)
  assert.equal(rows[0].expected[0].t, undefined)
  assert.equal(rows[1].expected[0].t, 4.25)
  assert.equal(rows[2].expected[2].t, 8)
  assert.ok(rows.every((p) => !p.reviewed && !p.covered))
  study.checks['retell-0'] = 'Omitted'
  study.checks['retell-2'] = 'Revised'
  const p = pointRows(study, s.chapters, words)[1]
  assert.equal(p.reviewed, 2)
  assert.equal(p.covered, 1)
  assert.equal(evidence('a an the', text('the')).t, undefined)
})
test('a written idea with less wording overlap drives a neutral follow-up', () => {
  const study = createStudy('Write & retell', 'Ducks paddle\nGoldfish swim\nRavens fly')
  assert.match(adaptivePrompt(study, text('ducks paddle while ravens fly'), 0).text, /point 2/)
  assert.equal(adaptivePrompt(study, [], 0), null)
  assert.match(adaptivePrompt(undefined, [], 3).text, /pausing/)
})
test('scene probes have known answers and preserve both responses, including incomplete exits', () => {
  const r = createStudy('Recall & confidence', '', () => 0.12)
  assert.equal(new Set(r.tiles.map((t) => t.shape)).size, 4)
  for (const f of r.facts) assert.ok(f.choices.includes(f.correct))
  r.answers = {
    fact0: { choice: r.facts[0].correct, confidence: 100 },
    fact1: { choice: 'Unsure', confidence: 0 },
    fact2: { choice: '1', confidence: 75 },
  }
  assert.equal(revisit(r), 1)
  r.answers.reconsider = { choice: r.facts[1].correct, confidence: -1 }
  assert.equal(factResults(r)[1].revisited, false)
  r.answers.reconsider.confidence = 50
  const x = factResults(r)[1]
  assert.equal(x.correct, true)
  assert.equal(x.original.choice, 'Unsure')
  assert.equal(x.changed, true)
  assert.equal(x.answerKey, r.facts[1].correct)
  assert.match(studyAdvice(makeSession({ study: r })).body, /Revisiting/)
  r.answers.fact2.confidence = -1
  assert.equal(factResults(r).length, 2)
})
test('return markers are separate from approximate step-word matches', () => {
  const study = createStudy('Return to a thought', '', () => 0.22)
  const keys = plan(study, [])
  const chapters = keys.map((key, i) => ({ key, t: i * 3 }))
  const words = []
  for (const { mode, index } of study.rounds) {
    const { t } = chapters.find((c) => c.key === 'resume-' + mode)
    const cues = routines[index].cues
    words.push(...text([cues[1], cues[2], cues[2], cues[4], cues[3]].join(' '), t + 0.4))
    study.returns[mode] = t + 1.35
  }
  const result = makeResult({ duration: 30, words })
  const report = returns(study, chapters, result)
  assert.equal(report.length, 3)
  for (const x of report) {
    assert.equal(x.duration, x.mode === 'control' ? 0 : 3000)
    assert.equal(x.word, 400)
    assert.equal(x.candidate, 650)
    assert.equal(x.marked, 1350)
    assert.deepEqual(x.ordered, [3, 5, 4])
    assert.deepEqual(x.earlier, [2])
    assert.deepEqual(x.repeated, [3])
  }
  assert.match(studyAdvice(makeSession({ result, study, chapters })).body, /1350 ms/)
  study.returns.control = 12
  assert.equal(returns(study, chapters, result)[0].marked, null)
  assert.equal(returns(study, chapters.slice(0, 1), result).length, 0)
})
test('clicks, periodic sound, fillers and first word have independent timings', () => {
  const levels = Array(300).fill(0.001)
  levels.fill(0.2, 10, 18)
  levels.fill(0.15, 80, 175)
  const pitch = Array(150).fill(0)
  pitch.fill(192, 40, 55)
  const r = makeResult({ duration: 3, levels, pitch, words: text('um, hello.', 0.8) })
  const [item] = segments(r, [{ key: 'retell', t: 0 }])
  assert.equal(item.delay, 100)
  assert.equal(item.voiced, 800)
  assert.equal(item.firstWord, 1050)
  const [empty] = segments(makeResult(), [{ key: 'retell', t: 0 }])
  assert.equal(empty.delay, null)
  assert.equal(empty.voiced, null)
  assert.equal(empty.firstWord, null)
})
test('pause location respects punctuation, overlap, repairs and actual prompt boundaries', () => {
  const events = [gap(0.25, 0.9)]
  const kind = (x, chapters = []) => pauseReview(makeResult({ events, ...x }), chapters)[0]?.kind
  const phrase = (end) => [...text('We' + end), ...text('really agree', 0.66)]
  assert.equal(kind({}), 'Location unclear')
  assert.equal(kind({ words: phrase('.') }), 'Sentence boundary')
  assert.equal(kind({ words: phrase(',') }), 'Phrase boundary')
  assert.equal(kind({ words: phrase('') }), 'Within a phrase')
  assert.equal(
    kind({ words: phrase('') }, [
      { key: 'draft', t: 0 },
      { key: 'retell', t: 0.5 },
    ]),
    'Prompt change',
  )
  assert.equal(kind({ words: text('long', 0, 1.2) }), 'Inside a word estimate')
  assert.equal(
    kind({ words: phrase(''), events: [...events, { kind: 'Possible restart', t: 1, end: 2 }] }),
    'Near a repair cue',
  )
  assert.equal(
    pauseReview(makeResult({ events, words: phrase('.') }), [])[0].context,
    'We. … really agree',
  )
  assert.equal(kind({ events: [{ ...events[0], dismiss: true }] }), undefined)
})
test('a manual repair persists across a transcript correction and stays out of the next task', () => {
  const r = replaceWords(makeResult(), [...text('the the', 1), ...text('other side', 2)])
  Object.assign(r.events[0], { repair: 'Restart', outcome: 'Same thought', returnAt: 1.7 })
  const rows = repairReview(r, [
    { key: 'retell', t: 0 },
    { key: 'shorten', t: 2 },
  ])
  assert.equal(rows[0].returnMs, 700)
  assert.equal(rows[0].right, '')
  const revised = replaceWords(r, text('the other side', 1))
  assert.equal(revised.events[0].kind, 'My note')
  assert.equal(repairReview(revised, [])[0].returnMs, 700)
})
test('shifting blinks preserves source events and excludes dismissed flags', () => {
  const marks = [
    gap(1, 1.5),
    gap(4, 5),
    gap(7, 8),
    ...[1, 4, 7].map((t) => ({ kind: 'Blink candidate', t, end: t + 0.15 })),
  ]
  const before = JSON.stringify(marks)
  const shift = shiftedBlinks(marks, 0, 10)
  assert.equal(shift.seen, 3)
  assert.ok(shift.atLeast < shift.n)
  assert.equal(JSON.stringify(marks), before)
  assert.equal(shiftedBlinks(marks, 0, 5), null)
  marks[3].dismiss = true
  assert.equal(shiftedBlinks(marks, 0, 10).seen, 2)
  marks[4].dismiss = true
  assert.equal(shiftedBlinks(marks, 0, 10), null)
})
test('lip timing is withheld on missing, frozen or constant readings', () => {
  const frames = Array.from({ length: 400 }, (_, i) => ({
    t: i / 50,
    eye: 0.4,
    lip: 0.2 + 0.1 * Math.sin(i / 16),
  }))
  const levels = frames.flatMap((f) => [f.lip, f.lip])
  const test = (fs) => coordination(makeResult({ frames: fs, levels, duration: 8 }), [])[0].synchronous
  assert.ok(test(frames) > 0.95)
  assert.equal(test([]), null)
  assert.equal(test(frames.map((f) => ({ ...f, frozen: true }))), null)
  assert.equal(test(frames.map((f) => ({ ...f, lip: 0 }))), null)
})
test('summary and export deliberately exclude private draft, age, focus and context by default', () => {
  const study = createStudy('Write & retell', 'Hidden draft\nAnother line\nLast point')
  const s = makeSession({
    study,
    context: {
      age: '80+',
      focus: 'Recent changes after an injury',
      energy: 'High',
      stress: 'Anything',
      sleep: 'Less than usual',
    },
  })
  const saved = summary(s, true)
  assert.deepEqual(saved.tags, { sleep: 'Less than usual', energy: 'High' })
  assert.equal(saved.tasks.length, 3)
  assert.doesNotMatch(JSON.stringify(saved), /Hidden draft|80\+|injury|Anything/)
  for (const report of [summary(s), evidenceExport(s)])
    assert.doesNotMatch(JSON.stringify(report), /Hidden draft|80\+|injury|High|Less than usual/)
})
test('context and task histories exclude future, wrong tasks, missing and small sample values', () => {
  const now = summary(makeSession())
  const records = Array.from({ length: 6 }, (_, i) => ({
    ...now,
    id: String(i),
    date: '2026-01-0' + (i + 1),
    tags: { energy: i < 3 ? 'Typical' : 'High' },
    tasks: [{ key: 'retell', quiet: i * 10 }],
    measures: { 'Quiet time (%)': i },
  }))
  records.push(
    { ...records[0], id: 'later', date: '2026-12-15' },
    { ...records[0], id: 'different', protocol: 'Everyday speech' },
  )
  const groups = contextHistory(now, records, 'energy', 'Quiet time (%)')
  assert.deepEqual(
    groups.map((g) => g.mid),
    [null, 1, 4],
  )
  const scope = contextHistory(now, records.slice(0, 5), 'energy', 'Quiet time (%)', {
    key: 'retell',
    field: 'quiet',
  })
  assert.deepEqual(
    scope.map((g) => g.mid),
    [null, 10, null],
  )
  const rows = taskHistory(now, records, 'quiet')
  assert.equal(rows[0].n, 0)
  assert.equal(rows[1].base, 25)
})

test('reconsideration keeps a skipped detail separate from a different answer', () => {
  const study = createStudy('Recall & confidence', '', () => 0.4)
  const [a, b, c] = study.facts
  study.answers = {
    fact0: { choice: 'Unsure', confidence: 0 },
    fact1: { choice: b.choices.find((x) => x !== b.correct), confidence: 75 },
    fact2: { choice: c.correct, confidence: 100 },
  }
  assert.equal(factResults(study)[0].correct, null)
  study.answers.reconsider = { choice: a.correct, confidence: 50 }
  assert.deepEqual(recallSummary(study), {
    initial: { matches: 1, mismatches: 1, unsure: 1 },
    final: { matches: 2, mismatches: 1, unsure: 0 },
    total: 3,
  })
  assert.equal(factResults(study)[0].originalCorrect, null)
})
test('a repair without an outcome is distinct from an unfinished thought or emphasis', () => {
  const mark = { kind: 'Possible restart', t: 1, end: 1.5, repair: 'Restart' }
  const r = makeResult({ events: [mark] })
  assert.match(repairAdvice(r, []).body, /outcome unmarked/)
  assert.doesNotMatch(repairAdvice(r, []).body, /left unfinished/)
  mark.outcome = 'Left unfinished'
  assert.match(repairAdvice(r, []).body, /1 left unfinished/)
  mark.repair = 'Emphasis'
  delete mark.outcome
  assert.equal(repairAdvice(r, []), null)
})
test('timing control counts the same groups as naive overlap review including long, nested and tied events', () => {
  let seed = 78
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const kinds = ['Possible restart', 'Quiet gap', 'Rephrasing cue']
  for (let pass = 0; pass < 50; pass++) {
    const create = (n, kind) =>
      Array.from({ length: n }, (_, i) => {
        const t = Math.floor(random() * 600) / 10
        return { t, end: t + random() * 1.7, kind: kind || kinds[i % 3] }
      })
    const anchors = create(42)
    const motion = create(21, 'Blink candidate')
    const marked = [...anchors, ...motion].sort((a, b) => a.t - b.t)
    const seen = new Set(),
      expected = []
    for (const e of marked) {
      if (!anchors.includes(e) || seen.has(e)) continue
      const near = marked.filter(
        (m) => m.t <= e.end + 0.45 && m.end >= e.t - 0.45 && m.kind !== e.kind && !seen.has(m),
      )
      if (!near.some((m) => motion.includes(m))) continue
      const members = [e, ...near]
      members.forEach((m) => seen.add(m))
      expected.push(new Set(members))
    }
    const actual = episodes(marked)
    assert.equal(grouping(anchors)(motion), expected.length)
    assert.equal(actual.length, expected.length)
    for (const group of actual)
      assert.ok(expected.some((set) => set.size === group.length && group.every((m) => set.has(m))))
  }
})

test('the report compares a preselected speaking task only with usable matching answers', () => {
  const study = createStudy('Write & retell', exampleDraft)
  const result = makeResult({ duration: 24, levels: Array(2400).fill(0.05), events: [gap(9, 11)] })
  const s = makeSession({
    study,
    result,
    chapters: [
      { key: 'draft', t: 0 },
      { key: 'retell', t: 8 },
      { key: 'shorten', t: 16 },
    ],
  })
  const earlier = [10, 5, 15, 47].map((quiet, i) => ({
    ...summary(s),
    id: String(i),
    date: '2026-01-0' + (i + 1),
    tasks: [{ key: 'retell', duration: i === 3 ? 2 : 10, quiet }],
  }))
  assert.equal(promptComparison(s, earlier.slice(1)), null)
  const finding = promptComparison(s, earlier)
  assert.equal(finding.at, 8)
  assert.match(finding.body, /25% of this answer/)
  assert.match(finding.body, /median was 10%/)
  assert.match(finding.body, /5–15%/)
  assert.equal(promptComparison({ ...s, protocol: 'Everyday speech' }, earlier), null)
})
