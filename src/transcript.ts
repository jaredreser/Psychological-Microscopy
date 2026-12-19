import { clamp, ordered, repairs, type Result, type Word, type Mark } from './signals.ts'
export function align(raw: Word[], duration: number) {
  let cursor = 0
  return raw
    .filter((w) => w.text.trim() && Number.isFinite(w.t) && w.t < duration)
    .map((w) => {
      const t = clamp(Math.max(cursor, w.t), 0, duration)
      const end = clamp(Number.isFinite(w.end) ? w.end : t, t, duration)
      cursor = end
      return { text: w.text.trim(), t, end }
    })
}
// Word-level ASR commonly smooths away restarts. Flag acoustic breaks
// independently. A within-word label refers to the *estimated* interval.
export function wordBreaks(words: Word[], levels: number[]): Mark[] {
  const out: Mark[] = []
  for (const word of words) {
    const a = Math.ceil(word.t * 100),
      b = Math.floor(word.end * 100)
    if (b - a < 21) continue
    for (let i = a + 4; i < b - 4;) {
      if (levels[i] > 0.007) {
        i++
        continue
      }
      const first = i++
      while (i < b && levels[i] <= 0.007) i++
      if (i - first < 12 || i >= b - 3) continue
      const before = levels.slice(Math.max(a, first - 17), first),
        after = levels.slice(i, Math.min(i + 17, b))
      if (before.filter((x) => x > 0.014).length >= 4 && after.filter((x) => x > 0.014).length >= 4) {
        out.push({
          kind: 'Break inside word timing',
          t: first / 100,
          end: i / 100,
          detail:
            'An audio break falls within the estimated timing of “' +
            word.text +
            '”. Replay for a missed repeat, a word boundary or a timing error.',
        })
      }
    }
  }
  return out
}
const speechKinds = ['Possible restart', 'Possible filler', 'Break inside word timing', 'Rephrasing cue']
export function replaceWords(r: Result, words: Word[], chapters: { t: number }[] = []): Result {
  const keep = r.events.filter((e) => !speechKinds.includes(e.kind))
  const starts = [0, ...chapters.map((c) => c.t).filter((t) => t > 0)]
  const groups = starts.flatMap((t, i) =>
    repairs(words.filter((w) => w.t >= t && w.t < (starts[i + 1] ?? Infinity))),
  )
  const tags = [...groups, ...wordBreaks(words, r.levels)]
  const matched = new Set<Mark>()
  for (const m of tags) {
    const old = r.events.find(
      (o) => o.kind === m.kind && o.t === m.t && o.end === m.end && o.detail === m.detail,
    )
    if (old) {
      Object.assign(m, old)
      matched.add(old)
    }
  }
  // Correcting a model error must never remove a person's own annotation.
  for (const old of r.events) {
    if (
      !speechKinds.includes(old.kind) ||
      matched.has(old) ||
      !(old.note || old.reflection || old.repair || old.returnAt != null || old.outcome)
    )
      continue
    keep.push({
      ...old,
      kind: 'My note',
      detail:
        'You annotated this moment before correcting the transcript. The original flag has been removed.',
    })
  }
  return { ...r, events: ordered([...keep, ...tags]), words }
}
export function editWord(words: Word[], i: number, value: string) {
  const items = value.trim().split(/\s+/).filter(Boolean),
    w = words[i],
    dt = (w.end - w.t) / items.length
  return [
    ...words.slice(0, i),
    ...items.map((text, j) => ({ text, t: w.t + dt * j, end: w.t + dt * (j + 1) })),
    ...words.slice(i + 1),
  ]
}
