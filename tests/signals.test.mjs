import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  pack,
  unpack,
  features,
  frameAt,
  levelsOf,
  quiet,
  repairs,
  movements,
  briefSounds,
  metrics,
  wristStops,
  median,
  fmt,
} from '../src/signals.ts'
import { pitchTrack } from '../src/acoustics.ts'
import { changed, inView, grayscale } from '../src/pixels.ts'
import { align, wordBreaks, editWord, replaceWords } from '../src/transcript.ts'

const sound = (n) => Array(n).fill(0.1),
  silence = (n) => Array(n).fill(0)
const wav = readFileSync('public/example.wav')
const samples = Float32Array.from(
  new Int16Array(wav.buffer, wav.byteOffset + 44, (wav.length - 44) / 2),
  (x) => x / 32768,
)
const levels = levelsOf(samples)
test('interior gaps ignore edges, brief dips, and single-frame clicks', () => {
  const a = [
    ...silence(50),
    ...sound(60),
    ...silence(20),
    0.5,
    ...silence(27),
    ...sound(25),
    ...silence(30),
    ...sound(20),
    ...silence(99),
  ]
  const gaps = quiet(a)
  assert.equal(gaps.length, 1)
  assert.equal(gaps[0].t, 1.1)
  assert.equal(gaps[0].end, 1.58)
  assert.deepEqual(quiet(silence(400)), [])
})
test('measure the synthetic audio rather than hardcoding sample events', () => {
  assert.equal(levels.length, 1387)
  assert.equal(quiet(levels).length, 4)
  assert.equal(quiet(levels)[1].t, 4.82)
  assert.equal(quiet(levels)[1].end, 6.14)
})
test('recover both acoustic breaks when the speech model collapses the repeats', () => {
  const words = [
    { text: 'the', t: 3.32, end: 3.84 },
    { text: 'I', t: 6.9, end: 7.42 },
  ]
  assert.equal(repairs(words).length, 0)
  const breaks = wordBreaks(words, levels)
  assert.deepEqual(
    breaks.map((e) => e.t),
    [3.43, 7.14],
  )
  assert.deepEqual(wordBreaks(words, silence(1000)), [])
  const corrected = editWord(words, 0, 'the the')
  assert.equal(repairs(corrected).length, 1)
  assert.equal(corrected[1].end, 3.84)
})
test('short isolated bursts must be followed by more sound', () => {
  const a = [...silence(50), ...sound(9), ...silence(38)]
  assert.equal(briefSounds(a).length, 0)
  assert.equal(briefSounds([...a, ...sound(90)]).length, 1)
})
test('mark repeated phrases but avoid counting unrelated distant starts', () => {
  const words = 'I like I LIKE, that um'
    .split(' ')
    .map((text, i) => ({ text, t: i * 0.2, end: i * 0.2 + 0.15 }))
  assert.deepEqual(
    repairs(words).map((e) => e.kind),
    ['Possible restart', 'Possible filler'],
  )
  assert.deepEqual(
    repairs([
      { t: 0, end: 1, text: 'ok' },
      { t: 4, end: 5, text: 'ok' },
    ]),
    [],
  )
  const result = replaceWords(
    { levels: [], events: [{ kind: 'My note', t: 0.1, end: 0.1, note: 'Keep' }] },
    words,
  )
  result.events[0].dismiss = true
  assert.deepEqual(replaceWords(result, words).events, result.events)
  assert.equal(editWord(words, 5, '').length, 5)
})
test('ASR bounds and null intervals cannot cause out-of-range seeks', () => {
  const x = align(
    [
      { text: 'Hi', t: -0.1, end: 2 },
      { text: 'there', t: 1, end: 6 },
      { text: 'bad', t: 10, end: 11 },
    ],
    3,
  )
  assert.deepEqual(x, [
    { text: 'Hi', t: 0, end: 2 },
    { text: 'there', t: 2, end: 3 },
  ])
})
test('normalized pitch estimate handles sine waves and silence', () => {
  for (const hz of [90, 120, 195, 385]) {
    const input = Float32Array.from(
      { length: 16000 },
      (_, i) => 0.1 * Math.sin((i * 2 * Math.PI * hz) / 16000),
    )
    assert.ok(Math.abs(median(pitchTrack(input)) - hz) < 2)
  }
  assert.equal(pitchTrack(new Float32Array(5000)).filter(Boolean).length, 0)
})
test('blink threshold needs a track on both sides, never spans loss of visibility', () => {
  const frames = Array.from({ length: 60 }, (_, i) => ({
    t: i / 30,
    eye: i >= 15 && i < 19 ? 0.04 : 0.3,
  }))
  assert.equal(movements(frames, []).length, 1)
  delete frames[18].eye
  assert.equal(movements(frames, []).length, 0)
})
test('wrist reversal needs actual pixel motion and a visible track', () => {
  const frames = Array.from({ length: 21 }, (_, i) => ({
    t: i / 30,
    body: { 15: [0.6 - Math.abs(i - 10) * 0.014, 0.5] },
  }))
  assert.equal(movements(frames, []).length, 1)
  const jitter = frames.map((f) => ({ ...f, wristMotion: [false, false] }))
  assert.deepEqual(movements(jitter, []), [])
  assert.equal(
    movements(
      frames.map((f) => ({ ...f, frozen: true })),
      [],
    ).length,
    0,
  )
  assert.equal(
    movements(
      frames.map((f, i) => (i === 10 ? { t: f.t } : f)),
      [],
    ).length,
    0,
  )
})
test('a static clip with a pose estimate never gets a wrist rate', () => {
  const frames = Array.from({ length: 30 }, (_, i) => ({
    t: i / 30,
    eye: 0.22,
    speed: 0,
    frozen: i > 0,
  }))
  const m = metrics({ frames, levels: [], pitch: [], words: [], events: [], duration: 1 })
  assert.equal(m['Wrist turns / min'], null)
  assert.equal(m['Blinks / min'], null)
  assert.equal(m['Quiet time (%)'], null)
})
test('pause between movements on one wrist, with no contact during track loss', () => {
  const frames = Array.from({ length: 25 }, (_, i) => ({
    t: i * 0.04,
    body: { 16: [i === 0 ? 0.2 : i < 20 ? 0.3 : 0.4, 0.5] },
  }))
  assert.equal(wristStops(frames).length, 1)
  delete frames[9].body
  assert.equal(wristStops(frames).length, 0)
})
test('pixel check rejects compression noise and unrelated regional motion', () => {
  const a = new Uint8Array(10000),
    b = a.slice()
  b.fill(2, 0, 500)
  assert.equal(changed(a, b, 100), false)
  b.fill(100, 0, 1000)
  assert.equal(changed(a, b, 100), true)
  assert.equal(changed(a, b, 100, [0.5, 0.5]), false)
  assert.equal(changed(a, b, 100, [0.3, 0.05]), true)
  assert.deepEqual([...grayscale(new Uint8ClampedArray([0, 0, 0, 255, 255, 255, 255, 255]))], [0, 255])
  assert.equal(inView({ x: -1, y: 0.2, visibility: 1 }), false)
})
test('frame seeking uses actual timestamps and handles irregular cadence', () => {
  const fs = [{ t: 0 }, { t: 0.033 }, { t: 0.122 }, { t: 0.163 }]
  assert.equal(frameAt(fs, 0.108), 1)
  assert.equal(frameAt(fs, 0.122), 2)
  assert.equal(frameAt(fs, 1), 3)
  assert.equal(fmt(59.9999, 2), '01:00.00')
})
test('packed points round trip within display tolerance, sparse tracks do not invent velocity', () => {
  const f = {
    t: 0,
    face: [
      [0.1, 0.2],
      [0.22, 0.37],
    ],
  }
  pack(f)
  assert.equal(f.face, undefined)
  assert.ok(Math.abs(unpack(f)[1][1] - 0.37) < 1e-6)
  const next = { t: 0.2, body: { 15: [0.5, 0.5] } }
  features(next, { t: 0, body: { 15: [0.2, 0.5] } }, 1)
  assert.equal(next.speed, undefined)
})
