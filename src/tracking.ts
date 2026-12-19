import { median, type Frame, type Point, type Result, clamp } from './signals.ts'
import type { Tracking, TrackingTrial } from './exercises.ts'
import type { Chapter } from './session.ts'

// Project the iris centers on their own eye axes. A calibration is required to
// turn this ratio into a coarse left/center/right estimate on this screen.
export function irisSample(points: Point[], width: number, height: number): Frame['iris'] {
  if (points.length < 478) return
  const p = (i: number) => [points[i][0] * width, points[i][1] * height] as Point
  const project = (a: number, b: number, i: number) => {
    const [ax, ay] = p(a),
      [bx, by] = p(b),
      [ix, iy] = p(i)
    const dx = bx - ax,
      dy = by - ay
    if (dx < 16 || Math.abs(dy) > dx * 0.42) return NaN
    return ((ix - ax) * dx + (iy - ay) * dy) / (dx * dx + dy * dy)
  }
  const left = project(33, 133, 468),
    right = project(362, 263, 473)
  const head = project(33, 263, 1)
  const size = p(263)[0] - p(33)[0]
  if (
    ![left, right, head, size].every(Number.isFinite) ||
    Math.min(left, right) < 0.06 ||
    Math.max(left, right) > 0.94 ||
    Math.abs(left - right) > 0.24 ||
    head < 0.32 ||
    head > 0.68 ||
    size < 65
  )
    return
  return {
    x: (left + right) / 2,
    head,
    width: size / width,
    y: (p(1)[1] - (p(33)[1] + p(263)[1]) / 2) / size,
  }
}

export const sideLabel = (x: number) => (x === 0 ? 'Center' : x < 0 ? 'Left' : 'Right')
export function targetAt(trial: TrackingTrial, sec: number) {
  if (trial.key === 'sweep') return Math.sin((Math.PI * sec) / 2)
  if ((trial.key === 'toward' || trial.key === 'opposite') && sec < 0.85) return 0
  return trial.side
}
export const region = (x: number) => (Math.abs(x) < 0.5 ? 0 : Math.sign(x))
type Sample = { x: number; head: number; width: number; y: number }
function medianPose(samples: Sample[]): Sample {
  return {
    x: median(samples.map((s) => s.x)),
    head: median(samples.map((s) => s.head)),
    width: median(samples.map((s) => s.width)),
    y: median(samples.map((s) => s.y)),
  }
}
function stable(s: Sample, base: Sample) {
  return (
    Math.abs(s.head - base.head) < 0.055 &&
    Math.abs(s.y - base.y) < 0.085 &&
    Math.abs(s.width / base.width - 1) < 0.14
  )
}
type Row = {
  t: number
  key: TrackingTrial['key']
  target: number
  expected: number
  estimate: number | null
  coverage: number
}
type TrackReport = {
  valid: boolean
  message: string
  checks: number
  rows: Row[]
  trace: { t: number; target: number; value: number | null }[]
}
export function trackingReport(r: Result, chapters: Chapter[], study: Tracking): TrackReport {
  const empty = (message: string, checks = 0): TrackReport => ({
    valid: false,
    message,
    checks,
    rows: [],
    trace: [],
  })
  if (study.interrupted)
    return empty(
      'The display changed or the tab lost visibility. Keep this window in front, in one position, and try again.',
    )
  if (chapters.length < 9)
    return empty('The recording ended before all nine calibration and check targets.')
  const eye = median(r.frames.flatMap((f) => (f.eye != null ? [f.eye] : [])))
  if (!eye || r.frames.length / r.duration < 10)
    return empty(
      'We need a clear eye track and at least ten frames per second. Try even light and move closer.',
    )
  function get(t: number, end: number, base?: Sample) {
    const frames = r.frames.filter((f) => f.t >= t && f.t < end)
    const values = frames.flatMap((f) =>
      f.iris && !f.frozen && (f.eye ?? 0) > eye * 0.57 && (!base || stable(f.iris, base))
        ? [f.iris]
        : [],
    )
    const coverage = values.length / Math.max(frames.length, 1)
    const ok = values.length >= Math.max(3, Math.ceil((end - t) * 6)) && coverage >= 0.6
    return { coverage, values, pose: ok ? medianPose(values) : null }
  }
  const parts = chapters.map(({ t, key }, i) => {
    const trial = study.trials[i]
    const end = chapters[i + 1]?.t ?? r.duration
    const complete =
      trial && key === trial.key && end - t >= trial.duration - 0.23 && end - t <= trial.duration + 0.45
    return { key, t, trial, end, complete }
  })
  const calibrate = parts
    .slice(0, 6)
    .map((p) => (p.complete ? get(p.t + 0.65, p.end - 0.06).pose : null))
  if (!calibrate.every((v): v is Sample => !!v))
    return empty(
      'Calibration lacked clear iris samples. Keep both eyes visible, reduce reflections and keep your head still.',
    )
  const base = medianPose(calibrate)
  if (!calibrate.every((s) => stable(s, base)))
    return empty(
      'Head position changed during calibration. Try again without turning toward the targets.',
    )
  const side = (n: number) => calibrate.filter((_, i) => parts[i].trial.side === n).map((s) => s.x)
  const a = median(side(-1)),
    b = median(side(0)),
    c = median(side(1))
  const span = Math.min(Math.abs(a - b), Math.abs(c - b))
  const drift = Math.max(...[-1, 0, 1].map((n) => Math.abs(side(n)[0] - side(n)[1])))
  if ((a - b) * (c - b) >= 0 || span < 0.022 || drift > span * 1.25)
    return empty(
      'The three screen regions did not separate consistently. Try a wider screen, even lighting or a closer camera.',
    )
  // Either camera orientation is allowed. The check trials never set thresholds.
  const project = (x: number) =>
    ((x - b) * Math.sign(c - b)) / ((x - b) * (c - b) > 0 ? Math.abs(c - b) : Math.abs(a - b))
  const rows: Row[] = []
  let checks = 0
  for (const p of parts.slice(6)) {
    if (p.key === 'sweep') continue
    const { trial } = p
    const sample = get(p.t + (p.key === 'validate' ? 0.62 : 1.45), p.end - 0.05, base)
    const x = sample.pose && p.complete ? project(sample.pose.x) : null
    const expected = trial.side * (trial.key === 'opposite' ? -1 : 1)
    const estimate =
      x != null && Math.abs(x) < 1.9 && Math.abs(Math.abs(x) - 0.5) > 0.08 ? region(x) : null
    if (p.key === 'validate' && estimate === expected) checks++
    rows.push({
      t: p.t,
      key: trial.key,
      target: trial.side,
      expected,
      estimate,
      coverage: Math.round(100 * sample.coverage),
    })
  }
  if (checks !== 3)
    return empty(
      'The independent target check matched ' +
        checks +
        ' of 3 regions. Repeat calibration before interpreting direction.',
      checks,
    )
  const sweep = parts.find((p) => p.key === 'sweep' && p.complete)
  const trace: TrackReport['trace'] = []
  if (sweep) {
    for (let i = 0; i < 20; i++) {
      const t = sweep.t + i * 0.4
      const { pose } = get(t, t + 0.4, base)
      const v = pose ? project(pose.x) : null
      trace.push({
        t,
        target: targetAt(sweep.trial, i * 0.4 + 0.2),
        value: v != null && Math.abs(v) < 1.9 ? clamp(v, -1.3, 1.3) : null,
      })
    }
  }
  const usableTrials = rows.filter((row) => row.key !== 'validate' && row.estimate != null)
  const sweepWindows = trace.filter((row) => row.value != null).length
  const partial = parts.length !== study.trials.length || !parts.every((p) => p.complete)
  const message =
    'All three check targets matched. ' +
    (partial ? 'Some later targets were incomplete or missed. ' : '') +
    usableTrials.length +
    ' of 8 direction trials and ' +
    sweepWindows +
    ' of 20 moving-target windows had usable estimates. Results apply only to this setup.'
  return { valid: true, message, rows, trace, checks }
}
