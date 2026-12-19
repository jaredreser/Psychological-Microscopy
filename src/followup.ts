import type { Word } from './signals.ts'
import { repairs, levelsOf, q } from './signals.ts'

const stopWords = new Set(
  'about after again always another before being because between could every first going having hello kinda maybe might other really right should something sometimes start stuff thank thanks there these think those today usually very wanted which while would yesterday thing things never'.split(
    ' ',
  ),
)
export type FollowUp = { title: string; text: string; tip: string }
export function questionFromAnswer(words: Word[]): FollowUp | null {
  if (words.length < 5) return null
  const repeats = repairs(words).filter((m) => m.kind === 'Possible restart')
  if (repeats.length >= 2)
    return {
      title: 'Rephrase a point',
      text: 'Choose one thing from your second answer and explain it in one complete sentence.',
      tip: 'The transcript had repeated wording. Compare this version with your first attempt.',
    }
  const counts = new Map<string, number>()
  for (const w of words) {
    const token = w.text.toLowerCase().replace(/[^a-z]/g, '')
    if (token.length < 5 || token.length > 20 || stopWords.has(token)) continue
    counts.set(token, (counts.get(token) ?? 0) + 1)
  }
  const best = [...counts].sort(([x, a], [y, b]) => b - a || y.length - x.length)[0]?.[0]
  if (!best) return null
  return {
    title: 'Expand a detail',
    text:
      'I heard “' +
      best +
      '” in your second answer. What is one detail about that part you left out the first time?',
    tip: 'The speech model can mishear words. If it did, choose another detail from your answer.',
  }
}

// Make an independent, temporary audio clip of the second guided response.
// Removing this recorder never stops the tracks used by the main recording.
export function listenForFollowUp(
  stream: MediaStream,
  ready: (p: FollowUp) => void,
  select: (words: Word[]) => FollowUp | null = questionFromAnswer,
) {
  const chunks: Blob[] = []
  const rec = new MediaRecorder(new MediaStream(stream.getAudioTracks()))
  let active = true,
    worker: Worker | undefined
  function end() {
    if (rec.state === 'recording') rec.stop()
  }
  const timeout = window.setTimeout(end, 20000)
  function dispose() {
    active = false
    clearTimeout(timeout)
    end()
    worker?.terminate()
  }
  rec.ondataavailable = (e) => {
    if (active && e.data.size) chunks.push(e.data)
  }
  rec.onerror = dispose
  rec.onstop = async () => {
    clearTimeout(timeout)
    if (!active || !chunks.length) return
    try {
      const ctx = new OfflineAudioContext(1, 1, 16000)
      const decoded = await ctx.decodeAudioData(
        await new Blob(chunks, { type: rec.mimeType }).arrayBuffer(),
      )
      if (!active || decoded.duration < 3) return
      const samples = decoded.getChannelData(0)
      if (q(levelsOf(samples), 0.95) < 0.002) return
      worker = new Worker(new URL('./asr.worker.ts', import.meta.url), { type: 'module' })
      worker.onmessage = ({ data }) => {
        if (data.progress) return
        if (active && data.words) {
          const result = select(data.words)
          if (result) ready(result)
        }
        dispose()
      }
      worker.onerror = dispose
      worker.postMessage({ samples, base: new URL('.', location.href).href })
    } catch {
      dispose()
    }
  }
  rec.start()
  return { end, dispose }
}
