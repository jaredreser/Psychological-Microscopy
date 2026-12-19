import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createStudy } from '../src/exercises.ts'
import { trackingReport, irisSample, targetAt } from '../src/tracking.ts'

function series({ mirror = false, mutate = (f) => f } = {}) {
  const study = createStudy('Visual tracking', '', () => 0.24)
  let t = 0
  const frames = [],
    chapters = []
  for (const [index, trial] of study.trials.entries()) {
    chapters.push({ key: trial.key, t })
    const n = Math.round(trial.duration * 30)
    for (let j = 0; j < n; j++) {
      const sec = (j * trial.duration) / n
      const expected = targetAt(trial, sec) * (trial.key === 'opposite' ? -1 : 1)
      const x = 0.48 + expected * (mirror ? -0.095 : 0.095) + Math.sin(j) * 0.002
      frames.push(
        mutate({ t: t + sec, eye: 0.29, iris: { x, y: 0.38, width: 0.24, head: 0.51 } }, index),
      )
    }
    t += trial.duration
  }
  return { r: { duration: t, frames }, chapters, study }
}
const evaluate = ({ r, chapters, study }) => trackingReport(r, chapters, study)
test('geometry needs iris landmarks, enough pixels and plausible agreement', () => {
  const x = Array.from({ length: 478 }, () => [0, 0])
  for (const [i, pos] of [
    [33, 0.3],
    [133, 0.4],
    [362, 0.6],
    [263, 0.7],
    [1, 0.5],
    [468, 0.35],
    [473, 0.65],
  ])
    x[i] = [pos, 0.4]
  assert.ok(Math.abs(irisSample(x, 640, 480).x - 0.5) < 0.00001)
  assert.equal(irisSample(x.slice(0, 468), 640, 480), undefined)
  assert.equal(irisSample(x, 120, 90), undefined)
  x[468][0] = 0.32
  assert.equal(irisSample(x, 640, 480), undefined)
  x[468][0] = NaN
  assert.equal(irisSample(x, 640, 480), undefined)
})
test('unmirrored and mirrored calibration measure broad regions on held-out trials', () => {
  for (const mirror of [false, true]) {
    const x = series({ mirror })
    assert.equal(x.study.trials.length, 18)
    const report = evaluate(x)
    assert.ok(report.valid, report.message)
    assert.equal(report.checks, 3)
    assert.equal(report.rows.length, 11)
    for (const row of report.rows) assert.equal(row.estimate, row.expected)
    for (const key of ['toward', 'opposite']) {
      const part = report.rows.filter((r) => r.key === key)
      assert.equal(part.filter((row) => row.target === 1).length, 2)
      assert.equal(part.filter((row) => row.target === -1).length, 2)
    }
    assert.equal(report.trace.length, 20)
    assert.ok(report.trace.every((row) => row.value != null && Math.abs(row.target - row.value) < 0.1))
  }
})
test('calibration with no separation, blinks or failed held-out target releases no direction estimate', () => {
  for (const mutate of [
    (f) => ({ ...f, iris: { ...f.iris, x: 0.48 } }),
    (f) => ({ ...f, frozen: true }),
    (f, i) => (i === 7 ? { ...f, iris: { ...f.iris, x: 0.59 } } : f),
    (f, i) => (i === 2 ? { ...f, eye: 0.02 } : f),
    (f, i) => (i === 4 ? { ...f, iris: { ...f.iris, head: 0.67 } } : f),
    (f, i) => (i === 8 ? { ...f, iris: undefined } : f),
  ]) {
    const report = evaluate(series({ mutate }))
    assert.equal(report.valid, false)
    assert.deepEqual(report.rows, [])
    assert.deepEqual(report.trace, [])
  }
})
test('lost samples after calibration are missing, never scored as a wrong side', () => {
  const x = series({ mutate: (f, i) => (i === 10 || i === 17 ? { ...f, iris: undefined } : f) })
  const report = evaluate(x)
  assert.equal(report.valid, true)
  assert.equal(report.rows[4].estimate, null)
  assert.equal(report.rows[4].coverage, 0)
  assert.ok(report.trace.every((p) => p.value == null))
})
test('an observed landing on the other side is independent of the stimulus direction', () => {
  const x = series({
    mutate: (f, i) => (i === 13 ? { ...f, iris: { ...f.iris, x: 1 - 0.04 - f.iris.x } } : f),
  })
  const reply = evaluate(x)
  const row = reply.rows.find((x) => x.key === 'opposite')
  assert.equal(row.target, row.estimate)
  assert.notEqual(row.expected, row.estimate)
})
test('interrupted calibration, missing trials and a slow frame rate abstain', () => {
  const x = series()
  assert.equal(evaluate({ ...x, study: { ...x.study, interrupted: true } }).valid, false)
  assert.equal(evaluate({ ...x, chapters: x.chapters.slice(0, 8) }).valid, false)
  assert.equal(
    evaluate({ ...x, r: { ...x.r, frames: x.r.frames.filter((_, i) => i % 4 === 0) } }).valid,
    false,
  )
})
// Chromium's test camera has no face. Render the positive and interrupted
// paths separately, with known eye positions and a real production component.
test('the exercise and report show a checked trace or withhold direction together', async () => {
  const { createServer } = await import('vite')
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    logLevel: 'error',
  })
  try {
    const { ExerciseReport } = await server.ssrLoadModule('/src/exercise-report.tsx')
    const { Report } = await server.ssrLoadModule('/src/report.tsx')
    const { r, chapters, study } = series()
    const session = {
      study,
      chapters,
      kind: 'Interview',
      protocol: 'Visual tracking',
      context: {},
      result: { ...r, events: [], levels: [], words: [], pitch: [], warnings: [] },
    }
    const render = () => {
      const exercise = renderToStaticMarkup(createElement(ExerciseReport, { s: session }))
      const report = renderToStaticMarkup(createElement(Report, { session, history: [] }))
      assert.doesNotMatch(exercise + report, /NaN|Infinity/)
      return { exercise, report }
    }
    const active = render()
    assert.match(active.exercise, /20 \/ 20 usable windows/)
    assert.match(active.exercise, /Target and camera estimates over eight seconds/)
    assert.match(active.report, /Direction estimates<\/small><strong>8 \/ 8/)
    session.study = { ...study, interrupted: true }
    const invalid = render()
    assert.match(invalid.exercise, /Direction results withheld/)
    assert.doesNotMatch(invalid.exercise, /Target and camera estimates over eight seconds/)
    assert.doesNotMatch(invalid.report, /8 \/ 8|20 \/ 20/)
  } finally {
    await server.close()
  }
})
