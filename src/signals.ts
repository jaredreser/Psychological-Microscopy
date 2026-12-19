export type Point = [number, number]
export type Frame = {
  t: number
  frozen?: boolean
  wristMotion?: boolean[]
  face?: Point[]
  mesh?: Float32Array
  nose?: Point
  body?: Point[]
  eye?: number
  lip?: number
  brow?: number
  spread?: number
  // Horizontal iris position and pose are retained only during the visual task.
  iris?: { x: number; head: number; width: number; y: number }
  motion?: number
  speed?: number
  acceleration?: number
  jerk?: number
}
export type Word = { text: string; t: number; end: number }
export type Mark = {
  t: number
  end: number
  kind: string
  detail: string
  dismiss?: boolean
  note?: string
  reflection?: string
  repair?: 'Restart' | 'Clarification' | 'Emphasis' | 'No repair' | 'Uncertain'
  outcome?: 'Same thought' | 'Changed direction' | 'Left unfinished'
  returnAt?: number
}
export type Result = {
  duration: number
  pitch: number[]
  frames: Frame[]
  levels: number[]
  events: Mark[]
  words: Word[]
  warnings: string[]
  audio?: Float32Array
}
export const avg = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0)
export const q = (xs: number[], p: number) =>
  [...xs].sort((a, b) => a - b)[Math.floor((xs.length - 1) * p)] || 0
export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))
export const fmt = (t: number, digits = 1) => {
  const n = Math.round(Math.max(0, t) * 10 ** digits) / 10 ** digits
  return (
    String(Math.floor(n / 60)).padStart(2, '0') +
    ':' +
    (n % 60).toFixed(digits).padStart(digits ? 3 + digits : 2, '0')
  )
}
export const dur = (m: Mark) => Math.round((m.end - m.t) * 1000) + ' ms'
export function levelsOf(samples: Float32Array) {
  const out: number[] = []
  for (let i = 0; i < samples.length; i += 160) {
    let total = 0
    for (let j = i; j < Math.min(i + 160, samples.length); j++) total += samples[j] ** 2
    out.push(Math.sqrt(total / 160))
  }
  return out
}
// Find interior low-energy runs. Bridge short transients before testing length.
export function quiet(levels: number[]): Mark[] {
  const top = q(levels, 0.95)
  if (top < 0.002) return []
  const cutoff = Math.max(0.001, Math.min(top * 0.22, Math.max(top * 0.065, q(levels, 0.1) * 2)))
  const out: Mark[] = []
  let prev = -1
  for (let i = 1; i < levels.length - 1; i++) {
    if (levels[i] < cutoff || levels[i - 1] < cutoff || levels[i + 1] < cutoff) continue
    if (prev >= 0 && i - prev >= 35)
      out.push({
        kind: 'Quiet gap',
        t: (prev + 2) / 100,
        end: (i - 1) / 100,
        detail:
          'Low audio energy between louder sounds. Listen for a breath, a deliberate pause or a break in a phrase.',
      })
    prev = i
  }
  return out
}
const filler = /^(uh+|um+|erm+|hmm+)$/
const cuePhrases = [
  'let me rephrase',
  'what i meant',
  'or rather',
  'i meant',
  'let me start again',
  'let me try again',
  'i mean',
]
export function repairs(words: Word[]) {
  const out: Mark[] = []
  const tokens = words.map((w) => w.text.toLowerCase().replace(/[^a-z']/g, ''))
  let next = 0,
    nextCue = 0
  for (let i = 0; i < words.length; i++) {
    const w = words[i]
    if (!tokens[i]) continue
    if (filler.test(tokens[i])) {
      out.push({
        kind: 'Possible filler',
        t: w.t,
        end: w.end,
        detail: 'Transcript contains “' + w.text + '”. Check against the audio.',
      })
      continue
    }
    if (i >= nextCue) {
      const cue = cuePhrases.find((x) => {
        const count = x.split(' ').length
        return tokens.slice(i, i + count).join(' ') === x && words[i + count - 1].end - w.t <= 3
      })
      if (cue) {
        nextCue = i + cue.split(' ').length
        out.push({
          kind: 'Rephrasing cue',
          t: w.t,
          end: words[nextCue - 1].end,
          detail:
            'The transcript includes “' +
            words
              .slice(i, nextCue)
              .map((v) => v.text)
              .join(' ') +
            '”. Listen for a clarification, a correction or an ordinary turn of phrase.',
        })
      }
    }
    if (i < next) continue
    // Permit one intervening filler so “I was, um, I was” stays reviewable.
    const split = i > 0 && filler.test(tokens[i - 1]) ? i - 1 : i
    for (let n = Math.min(4, split, words.length - i); n > 0; n--) {
      if (w.t - words[split - 1].end > 1.8) break
      const phrase = tokens.slice(i, i + n)
      if (phrase.some((v, j) => !v || filler.test(v) || v !== tokens[split - n + j])) continue
      const span = words.slice(split - n, i + n)
      if (span.some((v, j) => j > 0 && v.t - span[j - 1].end > 1.8)) continue
      out.push({
        kind: 'Possible restart',
        t: span[0].t,
        end: span.at(-1)!.end,
        detail:
          'The transcript reads “' +
          span.map((v) => v.text).join(' ') +
          '”. Check whether this was emphasis, a restart or a transcript error.',
      })
      next = i + n
      break
    }
  }
  return ordered(out)
}
const dist = (a: Point, b: Point, aspect: number) => Math.hypot((a[0] - b[0]) * aspect, a[1] - b[1])
export function features(f: Frame, last: Frame | undefined, aspect: number) {
  const x = f.face
  if (x) {
    const d = (i: number, j: number) => dist(x[i], x[j], aspect)
    if (d(33, 133) > 0.002 && d(362, 263) > 0.002)
      f.eye = (d(159, 145) / d(33, 133) + d(386, 374) / d(362, 263)) / 2
    const width = d(33, 263)
    if (d(61, 291) > 0.002) f.lip = d(13, 14) / d(61, 291)
    if (width > 0.01 && x[105] && x[334]) {
      f.spread = d(61, 291) / width
      f.brow = (d(105, 159) + d(334, 386)) / (2 * width)
    }
  }
  if (last && f.t - last.t < 0.15 && f.t > last.t) {
    const dt = f.t - last.t
    if (x && last.face) f.motion = dist(x[1], last.face[1], aspect) / dt
  }
}
export function movements(fs: Frame[], levels: number[]) {
  const out: Mark[] = []
  const eyes = fs.flatMap((f) => (f.eye == null ? [] : [f.eye])),
    open = q(eyes, 0.8)
  let start: number | undefined,
    lipStart: number | undefined,
    lipPeak = 0
  let lastTurn = -1
  for (let i = 0; i < fs.length; i++) {
    const f = fs[i],
      x = f.t
    if (i && x - fs[i - 1].t > 0.15) {
      start = undefined
      lipStart = undefined
    }
    if (f.eye == null) start = undefined
    else if (f.eye < open * 0.56) start ??= x
    else if (start != null) {
      if (x - start >= 0.045 && x - start <= 0.55)
        out.push({
          t: start,
          end: x,
          kind: 'Blink candidate',
          detail:
            'Eye opening fell below 56% of this session’s reference opening and recovered. Head angle can affect the estimate.',
        })
      start = undefined
    }
    if (f.lip == null) lipStart = undefined
    else if (
      f.lip > 0.12 &&
      levels.length &&
      x < levels.length / 100 &&
      levels[Math.floor(x * 100)] < 0.004
    ) {
      if (lipStart == null) {
        lipStart = x
        lipPeak = 0
      }
      lipPeak = Math.max(lipPeak, f.lip)
    } else if (lipStart != null) {
      if (x - lipStart >= 0.16 && lipPeak > 0.2)
        out.push({
          t: lipStart,
          end: x,
          kind: 'Quiet mouth opening',
          detail: 'Lips separated while audio was quiet. Review for preparatory movement or a breath.',
        })
      lipStart = undefined
    }
    // Check both sides of a turn using a time window rather than consecutive noisy pixels.
    if (!f.body || x - lastTurn < 0.45) continue
    let a = i,
      b = i
    while (a > 0 && x - fs[a].t < 0.14) a--
    while (b + 1 < fs.length && fs[b].t - x < 0.14) b++
    if (x - fs[a].t < 0.12 || fs[b].t - x < 0.12 || fs[b].t - fs[a].t > 0.5) continue
    for (const h of [15, 16]) {
      const p = fs[a].body?.[h],
        m = f.body[h],
        n = fs[b].body?.[h]
      if (!p || !m || !n || fs.slice(a, b + 1).some((v) => !v.body?.[h])) continue
      const motion = (v: Frame) => !v.frozen && (!v.wristMotion || v.wristMotion[h - 15])
      if (!fs.slice(a + 1, i + 1).some(motion) || !fs.slice(i + 1, b + 1).some(motion)) continue
      const u = m[0] - p[0],
        v = n[0] - m[0]
      if (u * v < 0 && Math.min(Math.abs(u), Math.abs(v)) > 0.035) {
        out.push({
          t: fs[a].t,
          end: fs[b].t,
          kind: 'Wrist reversal',
          detail:
            'The tracked ' +
            (h === 15 ? 'left' : 'right') +
            ' wrist changed horizontal direction. This may be part of an intentional gesture.',
        })
        lastTurn = x
        break
      }
    }
  }
  return out
}
export function metrics(r: Result) {
  const marks = r.events.filter((m) => !m.dismiss)
  const gaps = marks.filter((m) => m.kind === 'Quiet gap'),
    repeats = marks.filter((m) => m.kind === 'Possible restart')
  const coverage = r.frames.filter((f) => f.eye != null).length / Math.max(1, r.frames.length)
  const verified = marks.filter((x) => x.repair === 'Restart' || x.repair === 'Clarification')
  const marked = verified.flatMap((x) =>
    x.outcome === 'Same thought' && x.returnAt != null && x.returnAt >= x.t && x.returnAt <= r.duration
      ? [1000 * (x.returnAt - x.t)]
      : [],
  )
  const minutes = r.duration / 60
  const usableMotion = r.frames.filter((f) => f.frozen).length <= r.frames.length * 0.5
  const voiced = r.pitch.filter((h) => h > 0),
    usable = q(r.levels, 0.95) >= 0.002
  const speeds = r.frames.flatMap((f) => (f.speed == null ? [] : [f.speed]))
  const wrists = usableMotion && speeds.length >= Math.max(5, r.frames.length * 0.7)
  return {
    'Quiet time (%)': usable
      ? Math.round((gaps.reduce((n, m) => n + m.end - m.t, 0) / r.duration) * 100)
      : null,
    'Median gap (ms)': gaps.length ? Math.round(median(gaps.map((m) => m.end - m.t)) * 1000) : null,
    'Words / min': r.words.length ? Math.round(r.words.length / minutes) : null,
    'Restarts / 100 words': r.words.length
      ? Math.round((repeats.length / r.words.length) * 1000) / 10
      : null,
    'Blinks / min':
      usableMotion && coverage >= 0.7
        ? Math.round(marks.filter((m) => m.kind === 'Blink candidate').length / (minutes * coverage))
        : null,
    'Face coverage (%)': Math.round(coverage * 100),
    'Median pitch (Hz)': voiced.length >= 25 ? Math.round(median(voiced)) : null,
    'Wrist turns / min': wrists
      ? Math.round(marks.filter((m) => m.kind === 'Wrist reversal').length / minutes)
      : null,
    'Repairs you confirmed': marks.some((x) => x.repair) ? verified.length : null,
    'Marked return (ms)': marked.length ? Math.round(median(marked)) : null,
    'Wrist speed (height/s)': wrists ? Number(median(speeds).toFixed(3)) : null,
  }
}
export function ordered(events: Mark[]) {
  return events.sort((a, b) => a.t - b.t)
}

// Store landmarks compactly once their per-frame features have been computed.
// A 3 minute session at 30 fps then needs ~20 MB for facial points.
export function pack(f: Frame | undefined) {
  if (!f?.face) return
  f.mesh = new Float32Array(f.face.length * 2)
  for (let i = 0; i < f.face.length; i++) {
    f.mesh[2 * i] = f.face[i][0]
    f.mesh[2 * i + 1] = f.face[i][1]
  }
  f.nose = f.face[1]
  delete f.face
}
export function unpack(f: Frame) {
  if (f.face) return f.face
  const m = f.mesh
  if (!m) return
  return Array.from({ length: m.length / 2 }, (_, i) => [m[i * 2], m[i * 2 + 1]] as Point)
}
export function frameAt(fs: Frame[], t: number) {
  let a = 0,
    b = fs.length
  while (a < b) {
    const mid = (a + b) >> 1
    if (fs[mid].t <= t + 0.00001) a = mid + 1
    else b = mid
  }
  return Math.max(0, a - 1)
}

export function briefSounds(levels: number[]): Mark[] {
  const active = q(levels, 0.95)
  if (active < 0.002) return []
  const threshold = Math.max(0.001, active * 0.09, q(levels, 0.15) * 2)
  let last = -1,
    start = -1
  const out: Mark[] = []
  for (let i = 0; i < levels.length; i++) {
    if (levels[i] >= threshold) {
      if (start < 0) start = i
      last = i
    } else if (start >= 0 && i - last > 15) {
      const length = last + 1 - start
      if (
        length >= 6 &&
        length <= 27 &&
        start >= 15 &&
        i + 75 < levels.length &&
        levels.slice(i, i + 75).filter((x) => x >= threshold).length >= 12
      ) {
        out.push({
          t: start / 100,
          end: (last + 1) / 100,
          kind: 'Short sound',
          detail:
            'A short isolated sound preceded a longer stretch of audio. Replay for a cut-off word, filler, breath or background noise.',
        })
      }
      start = -1
    }
  }
  return out
}
export function median(xs: number[]) {
  if (!xs.length) return 0
  const sorted = [...xs].sort((a, b) => a - b)
  return (sorted[Math.floor(xs.length / 2)] + sorted[Math.floor((xs.length - 1) / 2)]) / 2
}

export function wristStops(frames: Frame[]): Mark[] {
  const out: Mark[] = []
  for (const index of [15, 16]) {
    let start = -1,
      wasMoving = false,
      previous: Point | undefined,
      lastT = 0
    for (let i = 0; i < frames.length; i++) {
      const t = frames[i].t,
        now = frames[i].body?.[index]
      if (!now || !previous || t - lastT > 0.12) {
        start = -1
        wasMoving = false
      } else {
        const speed = Math.hypot(now[0] - previous[0], now[1] - previous[1]) / (t - lastT)
        if (
          speed > 0.38 &&
          !frames[i].frozen &&
          (!frames[i].wristMotion || frames[i].wristMotion![index - 15])
        ) {
          if (start >= 0 && t - frames[start].t >= 0.2 && t - frames[start].t < 1.6) {
            out.push({
              kind: 'Wrist pause',
              t: frames[start].t,
              end: t,
              detail:
                'The ' +
                (index === 15 ? 'left' : 'right') +
                ' wrist slowed between two faster movements. Check whether the gesture stopped or changed direction.',
            })
          }
          start = -1
          wasMoving = true
        } else if (speed < 0.12 && wasMoving) {
          if (start < 0) start = i
        } else if (start >= 0 && speed > 0.2) {
          start = -1
          wasMoving = false
        }
      }
      lastT = t
      previous = now
    }
  }
  return out
}
