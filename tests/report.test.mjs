import { test } from 'node:test'
import assert from 'node:assert/strict'
import { initial, prompts } from '../src/session.ts'
import { summary, segments, compare, episodes, observations, readback } from '../src/insights.ts'
import { selectPlan, valid } from '../scripts/coach.mjs'
const r = {
  duration: 12,
  levels: Array(1200).fill(0.12),
  pitch: [],
  words: [{ text: 'test', t: 0, end: 0.4 }],
  frames: [{ t: 0 }],
  events: [
    { t: 3, end: 5, kind: 'Quiet gap' },
    { t: 4, end: 4.2, kind: 'Blink candidate' },
  ],
  warnings: [],
}
const s = {
  id: 'a',
  date: '2025-01-12',
  kind: 'Recording',
  name: 'Test',
  chapters: [],
  result: r,
  context: { ...initial.context, age: '70–79' },
  src: 'blob:data',
}
test('saved summaries contain only the opted-in measures', () => {
  const item = summary(s)
  assert.deepEqual(
    Object.keys(JSON.parse(JSON.stringify(item))).sort(),
    ['id', 'date', 'kind', 'name', 'duration', 'measures'].sort(),
  )
  assert.equal(item.measures['Quiet time (%)'], 17)
  assert.equal(item.measures['Median gap (ms)'], 2000)
})
test('baseline only compares earlier sessions of matching kind and protocol', () => {
  const a = summary(s)
  const past = [1, 2, 3, 4].map((i) => ({
    ...a,
    id: String(i),
    date: '2025-01-0' + i,
    measures: { ...a.measures, 'Quiet time (%)': i },
  }))
  assert.equal(compare(a, past.slice(0, 2)).rows[0].base, null)
  const list = [
    ...past,
    a,
    { ...past[0], kind: 'Sample' },
    { ...past[0], date: '2025-01-15' },
    { ...past[0], protocol: 'Other' },
  ]
  assert.equal(compare(a, list).n, 4)
  assert.equal(compare(a, list).rows[0].base, 2.5)
  assert.equal(compare(a, list).rows[0].diff, 14.5)
  assert.equal(compare({ ...a, kind: 'Sample' }, list).n, 0)
})
test('dismissal affects observations and episodes', () => {
  assert.equal(episodes(r.events).length, 1)
  const hidden = r.events.map((m) => ({ ...m, dismiss: true }))
  assert.equal(episodes(hidden).length, 0)
  assert.equal(observations({ ...s, result: { ...r, events: hidden } }).length, 1)
  assert.equal(observations(s)[0].mark.t, 3)
})
test('time across an interview boundary counts only inside the relevant interval', () => {
  const seg = segments(r, [
    { key: 'story', t: 0 },
    { key: 'compress', t: 4 },
  ])
  assert.equal(seg[0].quiet, 25)
  assert.equal(seg[1].quiet, 13)
  assert.equal(seg[1].delay, 0)
})
test('readback aligns insertions, deletions and substitutions', () => {
  const words = prompts.reading.text
    .split(' ')
    .map((text, i) => ({ text, t: i * 0.3, end: i * 0.3 + 0.2 }))
  assert.deepEqual(readback(words), [])
  const changed = words.slice()
  changed.splice(2, 1)
  changed.splice(10, 0, { text: 'the', t: 3, end: 3.1 })
  changed[21] = { ...changed[21], text: 'new' }
  assert.equal(readback(changed).length, 3)
})
const sample = {
  seconds: 14,
  quietPercent: 20,
  gapMs: 520,
  wordsPerMinute: 100,
  repeatsPer100: 3.5,
  coveragePercent: 94,
  turnsPerMinute: null,
}
test('coach accepts only the seven listed numeric properties', async () => {
  assert.equal(valid(sample), true)
  for (const v of [
    { ...sample, text: 'private' },
    { ...sample, seconds: '5' },
    { ...sample, gapMs: Infinity },
    { ...sample, coveragePercent: -1 },
    { ...sample, wordsPerMinute: undefined },
  ]) {
    assert.equal(valid(v), false)
    await assert.rejects(() => selectPlan(v, 'test', () => assert.fail('network attempted')))
  }
})
test('coach test double checks a minimal request and rejects free-form responses', async () => {
  const fake = (plan) => async (url, options) => {
    const body = JSON.parse(options.body)
    assert.equal(url, 'https://api.openai.com/v1/responses')
    assert.deepEqual(JSON.parse(body.input), sample)
    assert.equal(body.store, false)
    return Response.json({
      output: [{ type: 'message', content: [{ type: 'output_text', text: JSON.stringify({ plan }) }] }],
    })
  }
  assert.deepEqual(await selectPlan(sample, 'test', fake('contrast')), { plan: 'contrast' })
  await assert.rejects(() => selectPlan(sample, 'test', fake('random text')))
})

import { screen } from '../src/selfcheck.ts'
test('self check uses two responses only and withholds incomplete scores', () => {
  assert.equal(screen([null, 2]), null)
  assert.equal(screen([null, null]), null)
  assert.equal(screen([0, 0, 3]), null)
  assert.equal(screen([4, 0]), null)
  assert.equal(screen([1.5, 0.5]), null)
  for (let x = 0; x <= 3; x++)
    for (let y = 0; y <= 3; y++) {
      assert.deepEqual(screen([x, y]), { total: x + y, review: x + y >= 3 })
    }
})

import { questionFromAnswer } from '../src/followup.ts'
test('local interview follows a detail or a repair, and abstains on very short input', () => {
  const words = (s) => s.split(' ').map((text, i) => ({ text, t: i * 0.4, end: i * 0.4 + 0.3 }))
  assert.equal(questionFromAnswer(words('small sample')), null)
  assert.match(questionFromAnswer(words('I walked to the library by the river')).text, /library/)
  assert.equal(questionFromAnswer(words('I I drove to the the village')).title, 'Rephrase a point')
})
