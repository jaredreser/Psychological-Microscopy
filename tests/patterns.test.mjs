import { test } from 'node:test'
import assert from 'node:assert/strict'
import { paceContrast, observations, summary } from '../src/insights.ts'
import { editWord, replaceWords } from '../src/transcript.ts'

const sample = {
  duration: 12,
  pitch: [],
  levels: Array(1200).fill(0.1),
  frames: [],
  events: [],
  words: [],
  warnings: [],
}
const words = Array.from({ length: 20 }, (_, i) => ({
  text: 'w' + i,
  t: i * 0.4 + (i >= 13 ? 2 : 0),
  end: (i + 1) * 0.4 + (i >= 13 ? 2 : 0),
}))
const gap = { kind: 'Quiet gap', t: 5.5, end: 6.9 }
test('compares five-word groups within a single task, including the quiet contribution', () => {
  const result = paceContrast(words, [], [gap])
  assert.equal(result.t, 4)
  assert.equal(result.text, 'w10 w11 w12 w13 w14')
  assert.equal(result.typical, 2)
  assert.equal(result.ratio, 2)
  assert.equal(result.n, 4)
  assert.equal(result.quiet.toFixed(1), '1.4')
  const session = { result: { ...sample, words, events: [gap] }, chapters: [] }
  const finding = observations(session).find((x) => x.at === 4)
  assert.match(finding.body, /1.40 seconds/)
  assert.match(finding.body, /4 consecutive groups/)
  const revised = observations({
    ...session,
    result: { ...session.result, events: [{ ...gap, dismiss: true }] },
  })
  assert.doesNotMatch(revised.find((x) => x.at === 4).body, /Quiet gaps/)
})
test('excludes short, even, unaligned and cross-prompt comparisons', () => {
  assert.equal(paceContrast(words.slice(0, 19), [], []), undefined)
  assert.equal(
    paceContrast(
      words,
      [
        { key: 'reading', t: 0 },
        { key: 'movement', t: 3.9 },
      ],
      [],
    ),
    undefined,
  )
  assert.equal(
    paceContrast(
      words.map((w, i) => ({ ...w, t: i * 0.4, end: i * 0.4 + 0.4 })),
      [],
      [],
    ),
    undefined,
  )
  assert.equal(
    paceContrast(
      words.map((w, i) => ({ ...w, end: i === 5 ? w.t : w.end })),
      [],
      [],
    ),
    undefined,
  )
})
test('a corrected transcript retains personal labels and notes without counting the old restart', () => {
  const repeated = [
    { text: 'yes', t: 0, end: 0.3 },
    { text: 'yes', t: 0.3, end: 0.6 },
  ]
  const r = replaceWords(sample, repeated)
  r.events[0].note = 'private text'
  r.events[0].reflection = 'Emphasizing a point'
  assert.equal(replaceWords(r, repeated).events[0].note, 'private text')
  const corrected = replaceWords(r, editWord(r.words, 1, 'please'))
  assert.equal(corrected.events.length, 1)
  assert.equal(corrected.events[0].kind, 'My note')
  assert.equal(corrected.events[0].reflection, 'Emphasizing a point')
  assert.equal(corrected.events[0].note, 'private text')
  const saved = summary({ kind: 'Recording', result: corrected })
  assert.equal(saved.measures['Restarts / 100 words'], 0)
  assert.doesNotMatch(JSON.stringify(saved), /Emphasizing|private/)
})
test('detects a repeated phrase separated by a filler and keeps rephrasing cues distinct', () => {
  const input = 'I was um I was walking or rather jogging'
    .split(' ')
    .map((text, i) => ({ text, t: i * 0.25, end: (i + 1) * 0.25 }))
  const result = replaceWords(sample, input)
  assert.deepEqual(
    result.events.map((m) => m.kind),
    ['Possible restart', 'Possible filler', 'Rephrasing cue'],
  )
  assert.equal(result.events[0].end, 1.25)
  assert.equal(result.events[2].t, 1.5)
  const revised = replaceWords(sample, input, [{ t: 0 }, { t: 0.75 }])
  assert.deepEqual(
    revised.events.map((m) => m.kind),
    ['Possible filler', 'Rephrasing cue'],
  )
  const fixed = replaceWords(result, editWord(input, 6, 'and'))
  assert.equal(
    fixed.events.some((m) => m.kind === 'Rephrasing cue'),
    false,
  )
})
