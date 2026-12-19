import { test } from 'node:test'
import assert from 'node:assert/strict'
import { wristKinematics } from '../src/kinematics.ts'
import { metrics } from '../src/signals.ts'
import { compare } from '../src/insights.ts'

const close = (v, w, tolerance = 1e-6) =>
  assert.ok(Number.isFinite(v) && Math.abs(v - w) < tolerance, v + ' vs ' + w)
const trajectory = (fn, n = 61) =>
  Array.from({ length: n }, (_, i) => {
    const t = i / 40 + (i % 2) * 0.003
    return { t, body: { 15: fn(t) }, wristMotion: [true, false] }
  })
test('wrist motion fit recovers velocity, acceleration and jerk on irregularly sampled cubic paths', () => {
  const frames = trajectory((t) => [0.2 + t ** 3 / 24, 0.3 + 0.1 * t])
  wristKinematics(frames, 2)
  const f = frames[23]
  close(f.speed, Math.hypot((2 * 3 * f.t ** 2) / 24, 0.1))
  close(f.acceleration, (2 * 6 * f.t) / 24)
  close(f.jerk, 0.5)
  assert.equal(frames[0].jerk, undefined)
  assert.equal(frames.at(-1).speed, undefined)
})
test('a smooth turn has acceleration even when speed is constant', () => {
  const frames = trajectory((t) => [0.5 + 0.1 * Math.cos(t), 0.5 + 0.1 * Math.sin(t)])
  wristKinematics(frames, 1)
  for (const f of frames.slice(10, -10)) {
    close(f.speed, 0.1, 0.00001)
    close(f.acceleration, 0.1, 0.001)
    close(f.jerk, 0.1, 0.001)
  }
})
test('motion fits never bridge a frame gap, missing wrist or a still image', () => {
  const a = trajectory((t) => [0.4, t * 0.2])
  delete a[20].body[15]
  wristKinematics(a, 1)
  assert.equal(a[18].speed, undefined)
  assert.equal(a[24].jerk, undefined)
  close(a[32].speed, 0.2)
  close(a[32].jerk, 0)
  const b = trajectory((t) => [0.1 + 0.2 * t, 0.5])
  b.splice(20, 6)
  wristKinematics(b, 1)
  assert.equal(b[19].acceleration, undefined)
  const c = trajectory((t) => [0.1 + 0.02 * Math.cos(22 * t), 0.5]).map((f) => ({
    ...f,
    wristMotion: [false, false],
  }))
  wristKinematics(c, 1)
  assert.ok(c.every((f) => f.speed == null && f.jerk == null))
})
test('wrist speed baseline preserves precision and missing coverage', () => {
  const frames = trajectory((t) => [0.2 + 0.123 * t, 0.5])
  wristKinematics(frames, 1)
  const m = metrics({ frames, events: [], levels: [], pitch: [], duration: 1.5, words: [] })
  const key = 'Wrist speed (height/s)'
  assert.equal(m[key], 0.123)
  const item = { kind: 'Upload', id: 'now', date: '2026-02-12', measures: m }
  const old = [0.117, 0.115, 0.104].map((x, i) => ({
    ...item,
    date: '2026-02-0' + (i + 1),
    id: String(i),
    measures: { [key]: x },
  }))
  const row = compare(item, old).rows.find((r) => r.key === key)
  assert.equal(row.base, 0.115)
  assert.equal(row.diff, 0.008)
  assert.equal(compare(item, old.slice(1)).rows.find((r) => r.key === key).base, null)
})
