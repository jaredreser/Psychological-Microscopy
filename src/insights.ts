import { median, metrics, fmt, type Mark, type Result, type Word, q } from './signals.ts'
import { prompts, type Session, type Summary, type Context, type Chapter } from './session.ts'
export function summary(s: Session): Summary {
  return {
    id: s.id,
    kind: s.kind,
    protocol: s.protocol,
    name: s.name,
    date: s.date,
    duration: s.result.duration,
    measures: metrics(s.result),
  }
}
type Key = keyof Summary['measures']
export function compare(item: Summary, history: Summary[]) {
  const matches = history
    .filter(
      (h) =>
        h.id !== item.id &&
        item.kind !== 'Sample' &&
        h.kind === item.kind &&
        h.protocol === item.protocol &&
        h.date < item.date,
    )
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 10)
  const rows = (Object.keys(item.measures) as Key[]).map((key) => {
    const data = matches
      .map((h) => h.measures[key])
      .filter((v): v is number => v != null && Number.isFinite(v))
    const precision = key === 'Wrist speed (height/s)' ? 3 : 1
    const base = data.length >= 3 ? Number(median(data).toFixed(precision)) : null
    const now = item.measures[key]
    const diff = now == null || base == null ? null : Number((now - base).toFixed(precision))
    return { key, now, base, diff, n: data.length, low: Math.min(...data), high: Math.max(...data) }
  })
  return { n: matches.length, rows, series: [...matches].reverse().concat(item) }
}
export function episodes(events: Mark[]) {
  const list = events.filter((m) => !m.dismiss && m.kind !== 'My note')
  const anchors = [
    'Possible restart',
    'Possible filler',
    'Rephrasing cue',
    'Break inside word timing',
    'Quiet gap',
    'Short sound',
  ]
  const groups: Mark[][] = []
  const seen = new Set<Mark>()
  for (const e of list) {
    if (!anchors.includes(e.kind) || seen.has(e)) continue
    const around = list.filter(
      (m) => m.t <= e.end + 0.45 && m.end >= e.t - 0.45 && m.kind !== e.kind && !seen.has(m),
    )
    if (!around.some((m) => !anchors.includes(m.kind))) continue
    const group = [e, ...around].sort((a, b) => a.t - b.t)
    group.forEach((m) => seen.add(m))
    groups.push(group)
  }
  return groups.sort((a, b) => b.length - a.length || a[0].t - b[0].t)
}

export function segments(r: Result, chapters: Chapter[]) {
  const spans = chapters.length
    ? chapters
    : [
        { t: 0, key: 'First half' },
        { t: r.duration / 2, key: 'Second half' },
      ]
  const noise = q(r.levels, 0.95)
  return spans.map(({ t, key }, i) => {
    const end = spans[i + 1]?.t ?? r.duration
    const words = r.words.filter((w) => w.t >= t && w.t < end)
    const flags = r.events.filter((m) => !m.dismiss && m.t >= t && m.t < end)
    const gaps = r.events.filter((m) => !m.dismiss && m.kind === 'Quiet gap' && m.end > t && m.t < end)
    const gapTime = gaps.reduce((n, m) => n + Math.min(m.end, end) - Math.max(m.t, t), 0)
    let delay: number | null = null
    const samples = r.levels.slice(Math.ceil(t * 100), Math.floor(end * 100))
    if (noise >= 0.002) {
      for (let j = 0; j < samples.length - 5; j++) {
        if (samples.slice(j, j + 5).every((x) => x > noise * 0.09)) {
          delay = j * 10
          break
        }
      }
    }
    return {
      key,
      label: prompts[key]?.title || key,
      t,
      end,
      words,
      pace: r.words.length && end - t >= 4 ? Math.round((words.length * 60) / (end - t)) : null,
      quiet: noise >= 0.002 && end > t ? Math.round((100 * gapTime) / (end - t)) : null,
      restarts: r.words.length ? flags.filter((e) => e.kind === 'Possible restart').length : null,
      delay,
    }
  })
}
// Token-level edit distance for read-aloud review. Differences can be ASR errors.
export function readback(words: Word[]) {
  const tokenize = (s: string) => s.toLowerCase().replace(/[^a-z' ]/g, '')
  const a = tokenize(prompts.reading.text).split(/\s+/),
    b = words.map((w) => tokenize(w.text))
  const cost = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) => i + j),
  )
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      cost[i][j] = Math.min(
        cost[i - 1][j] + 1,
        cost[i][j - 1] + 1,
        cost[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]),
      )
    }
  const steps: { expected?: string; heard?: string; t: number }[] = []
  let i = a.length,
    j = b.length
  while (i || j) {
    const t = words[Math.min(j, b.length - 1)]?.t ?? 0
    if (i && j && cost[i][j] === cost[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1])) {
      if (a[i - 1] !== b[j - 1]) steps.push({ expected: a[i - 1], heard: b[j - 1], t: words[j - 1].t })
      i--
      j--
    } else if (i && cost[i][j] === cost[i - 1][j] + 1) {
      steps.push({ expected: a[--i], t })
    } else {
      j--
      steps.push({ heard: b[j], t: words[j].t })
    }
  }
  return steps.reverse()
}
export type Observation = { title: string; body: string; tryThis: string; mark?: Mark; at?: number }
// Compare equal-sized, disjoint runs in a single task. Report only the
// largest contrast. Do not infer a person's speed from the duration.
export function paceContrast(words: Word[], chapters: Chapter[], gaps: Mark[]) {
  let candidate:
    | {
        t: number
        text: string
        length: number
        typical: number
        quiet: number
        ratio: number
        n: number
      }
    | undefined
  const starts = chapters.length ? chapters.map((c) => c.t) : [0]
  starts.forEach((from, i) => {
    const to = starts[i + 1] ?? Infinity
    const section = words.filter((w) => w.t >= from && w.end <= to)
    const samples = []
    for (let j = 0; j + 5 <= section.length; j += 5) {
      const run = section.slice(j, j + 5)
      const t = run[0].t,
        end = run[4].end
      if (run.some((w) => w.end <= w.t) || end - t < 0.65) continue
      samples.push({ t, end, length: end - t, text: run.map((w) => w.text).join(' ') })
    }
    if (samples.length < 4) return
    const longest = samples.sort((a, b) => b.length - a.length)[0]
    const typical = median(samples.map((s) => s.length))
    const ratio = longest.length / typical
    if (ratio < 1.5 || longest.length - typical < 0.7 || (candidate && candidate.ratio >= ratio)) return
    const quiet = gaps.reduce(
      (n, g) => n + Math.max(0, Math.min(longest.end, g.end) - Math.max(longest.t, g.t)),
      0,
    )
    candidate = { ...longest, typical, ratio, quiet, n: samples.length }
  })
  return candidate
}
export function observations(s: Session): Observation[] {
  const r = s.result,
    marks = r.events.filter((m) => !m.dismiss)
  const gaps = marks.filter((m) => m.kind === 'Quiet gap').sort((a, b) => b.end - b.t - a.end + a.t)
  const repetitions = marks.filter((e) => e.kind === 'Possible restart')
  const rephrasing = marks.find((e) => e.kind === 'Rephrasing cue')
  const slips = marks.filter((e) => e.kind === 'Break inside word timing')
  const wrist = marks.filter((e) => e.kind === 'Wrist pause' || e.kind === 'Wrist reversal')
  const mouth = marks.filter((e) => e.kind === 'Quiet mouth opening')
  const out: Observation[] = []
  if (repetitions.length)
    out.push({
      title: 'Repeated wording',
      body:
        (repetitions.length > 1
          ? 'The transcript contains ' + repetitions.length + ' possible restarts. '
          : '') + repetitions[0].detail,
      mark: repetitions[0],
      tryThis:
        'Listen once at normal speed, then at 0.5×. Note whether you were changing the phrasing, emphasizing a point, or looking for a word.',
    })
  if (rephrasing)
    out.push({
      title: 'A possible change of wording',
      body: rephrasing.detail,
      mark: rephrasing,
      tryThis:
        'Write down the thought just before and after this point. Did the meaning change, or did you find a clearer way to say it?',
    })
  if (slips.length)
    out.push({
      title: 'A break the transcript may have missed',
      body: slips[0].detail,
      mark: slips[0],
      tryThis:
        'If you hear two attempts, select the word in Transcript. Type both attempts with a space between them and compare the updated count.',
    })
  const contrast = paceContrast(r.words, s.chapters, gaps)
  if (contrast)
    out.push({
      title: 'Where the pace changed',
      at: contrast.t,
      body:
        '“' +
        contrast.text +
        '” took about ' +
        contrast.length.toFixed(2) +
        ' seconds. The median for ' +
        contrast.n +
        ' consecutive groups of five words in this task was ' +
        contrast.typical.toFixed(2) +
        ' seconds. ' +
        (contrast.quiet >= 0.1
          ? 'Quiet gaps accounted for ' + contrast.quiet.toFixed(2) + ' seconds of that stretch. '
          : '') +
        'Long words, emphasis and transcription timing can change this comparison.',
      tryThis:
        'Replay this passage at normal speed. Listen for a deliberate pause or a change of wording. Try saying the same phrase again and compare.',
    })
  if (gaps.length) {
    const m = gaps[0],
      length = m.end - m.t
    const middle = median(gaps.map((g) => g.end - g.t))
    const boundary = s.chapters.find((c) => c.t > 0 && c.t > m.t - 0.4 && c.t < m.end + 0.4)
    const before = r.words.filter((w) => w.end <= m.t + 0.08 && w.end >= m.t - 1.5).slice(-3)
    const after = r.words.filter((w) => w.t >= m.end - 0.08 && w.t <= m.end + 1.5).slice(0, 3)
    const nearby =
      before.length && after.length && !boundary
        ? 'Nearby words in the transcript were “' +
          before.map((w) => w.text).join(' ') +
          ' … ' +
          after.map((w) => w.text).join(' ') +
          '”. '
        : ''
    out.push({
      title: 'Longest quiet gap',
      mark: m,
      body:
        (gaps.length === 1
          ? 'One quiet gap lasts '
          : 'The longest of ' + gaps.length + ' quiet gaps lasts ') +
        length.toFixed(2) +
        ' seconds at ' +
        fmt(m.t, 2) +
        '. ' +
        nearby +
        (gaps.length >= 3 ? 'The median gap here is ' + middle.toFixed(2) + ' seconds. ' : '') +
        (boundary
          ? 'This was near a change of prompt, so reading time may account for it.'
          : 'A gap can mark a breath, a sentence boundary, or time spent planning.'),
      tryThis:
        'Mark whether the phrase before this gap was complete. Retell it in a second take with one planned pause, then compare the timing.',
    })
  }
  if (wrist.length)
    out.push({
      title: 'Changes in gesture',
      mark: wrist[0],
      body:
        wrist.length +
        ' brief wrist ' +
        (wrist.length === 1 ? 'event was' : 'events were') +
        ' flagged. ' +
        wrist[0].detail,
      tryThis:
        'Turn on Trails and replay slowly. If the tracking points jump off your hand, dismiss that event. Otherwise, listen for the word the movement accompanied.',
    })
  if (mouth.length)
    out.push({
      title: 'Mouth movement during quiet audio',
      mark: mouth[0],
      body: mouth[0].detail,
      tryThis:
        'Check the microphone and watch at half speed. Does the movement come just before a phrase, or while you are taking a breath?',
    })
  const parts = segments(r, s.chapters)
  const paced = parts.filter((p) => p.pace != null && p.end - p.t >= 6 && p.words.length >= 5)
  if (paced.length >= 2) {
    const sorted = paced.sort((a, b) => b.pace! - a.pace!),
      fast = sorted[0],
      slow = sorted.at(-1)!
    out.push({
      title: s.chapters.length ? 'Speaking pace by task' : 'Speaking pace across the clip',
      body:
        fast.label +
        ' measured ' +
        fast.pace +
        ' words per minute and ' +
        slow.label.toLowerCase() +
        ' measured ' +
        slow.pace +
        '. The calculation includes quiet time. Prompt length and transcription errors can affect it.',
      tryThis: s.chapters.length
        ? 'Try both tasks again with the same time limit. Check whether the difference recurs.'
        : 'Repeat your explanation in one more take. Check whether your pace changes in the same direction.',
    })
  }
  if (!out.length)
    out.push({
      title: 'Start with a comparison',
      body: 'There are too few reviewable events for a specific pattern here. An absence of flags does not establish that speech or movement is unchanged.',
      tryThis:
        'Record a well-lit 30-second explanation and read the same explanation aloud. Listen for changes in your timing. Use notes to add missed moments.',
    })
  return out
}

export function contextAdvice(c: Context) {
  const advice: string[] = []
  if (c.focus === 'Recent changes after an injury')
    advice.push(
      'A video cannot establish or rule out a brain injury. Contact a clinician about new or worsening symptoms after a head injury. For sudden weakness, confused speech, a worsening severe headache, repeated vomiting, or difficulty staying awake, get emergency care now.',
    )
  if (c.focus === 'Mood, energy and stress')
    advice.push(
      'Compare a similar task across several days, noting your own mood and energy before looking at the results. If mood changes persist or affect your daily life, consider speaking with a mental health professional.',
    )
  if (c.focus === 'Speech and word finding')
    advice.push(
      'Try the Word finding interview. Compare a known passage with an unscripted explanation. Mark which word you meant to say before examining the transcript.',
    )
  if (c.focus === 'Movement and coordination')
    advice.push(
      'Repeat the movement task at the same camera distance with both wrists in view. Check the tracking overlay before interpreting a change in speed.',
    )
  if (c.age || c.focus === 'Changes over time')
    advice.push(
      'Use separate recordings of the same task to track changes over time. A difference between sessions does not establish aging or cognitive decline. The app does not apply age norms.',
    )
  if (c.sleep === 'Less than usual' || c.stress === 'High' || c.energy === 'Low')
    advice.push(
      'You reported ' +
        [
          c.sleep === 'Less than usual' && 'less sleep',
          c.stress === 'High' && 'high stress',
          c.energy === 'Low' && 'low energy',
        ]
          .filter(Boolean)
          .join(' and ') +
        '. Repeat the same prompt on a more typical day, holding lighting and setup constant. This can help you check for a pattern without assigning a cause.',
    )
  return advice
}
