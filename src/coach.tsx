import { useState, useEffect } from 'react'
import { Sparkles } from 'lucide-react'
import { type Session } from './session'
import { metrics } from './signals'
import { Modal } from './common'

const plans = {
  contrast: [
    'Reading and retelling',
    'Read a short paragraph for 30 seconds. Put it away, then describe it in your own words for 30 seconds.',
    'Did you pause inside sentences more during the retelling?',
  ],
  pacing: [
    'Planned pause',
    'Explain a familiar task twice. On the second take, stop for a breath at the end of every step.',
    'Which take is easier to follow at normal speed?',
  ],
  gestures: [
    'Gesture timing',
    'Keep the camera still and your hands in view. Describe how to arrange three objects on a table.',
    'Do your hands stop at the same time as your words? Check the wrist tracks.',
  ],
  setup: [
    'Repeat with a stable setup',
    'Move the camera to eye level, use even lighting and record 30 seconds without music.',
    'Do the tracking gaps persist when you play back this take?',
  ],
  repair: [
    'Finish the thought',
    'Retell the same story twice. On the second take, write down three key points first.',
    'Do you still return to the same words or abandon the same phrase?',
  ],
}
type Plan = keyof typeof plans
export function Coach({ session }: { session: Session }) {
  const [available, enable] = useState(false),
    [ask, setAsk] = useState(false),
    [busy, setBusy] = useState(false),
    [response, setResponse] = useState<Plan>(),
    [error, setError] = useState(false)
  const m = metrics(session.result)
  const local: Plan =
    (m['Face coverage (%)'] ?? 0) < 70
      ? 'setup'
      : (m['Restarts / 100 words'] ?? 0) > 0
        ? 'repair'
        : (m['Wrist turns / min'] ?? 0) > 0
          ? 'gestures'
          : (m['Quiet time (%)'] ?? 0) > 12
            ? 'pacing'
            : 'contrast'
  const [title, action, question] = plans[response ?? local]
  useEffect(() => {
    if (['localhost', '127.0.0.1'].includes(location.hostname))
      fetch('./api/coach', { cache: 'no-store' })
        .then((r) => r.json())
        .then((x) => enable(x.available === true))
        .catch(() => {})
  }, [])
  const data = {
    seconds: Math.round(session.result.duration),
    quietPercent: m['Quiet time (%)'],
    gapMs: m['Median gap (ms)'],
    wordsPerMinute: m['Words / min'],
    repeatsPer100: m['Restarts / 100 words'],
    coveragePercent: m['Face coverage (%)'],
    turnsPerMinute: m['Wrist turns / min'],
  }
  async function request() {
    setBusy(true)
    setAsk(false)
    setError(false)
    try {
      const res = await fetch('./api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(28000),
      })
      const { plan } = await res.json()
      if (!res.ok || !Object.hasOwn(plans, plan)) throw Error()
      setResponse(plan)
    } catch {
      setError(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <article className="pane stack">
      <div className="eyebrow">
        <Sparkles size={16} />
        {response ? 'AI-selected exercise' : 'Follow-up exercise'}
      </div>
      <h3>{title}</h3>
      <p>{action}</p>
      <p className="try">
        <b>Review question</b>
        {question}
      </p>
      {available && !response && (
        <button disabled={busy} onClick={() => setAsk(true)}>
          {busy ? 'Choosing…' : 'Ask OpenAI to choose an exercise'}
        </button>
      )}
      {error && (
        <small role="alert">Cloud request failed. Your local exercise is still available.</small>
      )}
      {ask && (
        <Modal title="Share seven measurements?" close={() => setAsk(false)}>
          <p>
            Send only these summary values to OpenAI to choose one of five exercises. Your local API
            account may be charged. Recordings, transcripts, names, notes, and personal context stay
            here.
          </p>
          <pre>{JSON.stringify(data, null, 2)}</pre>
          <button className="primary" onClick={request}>
            Send these values once
          </button>
          <button onClick={() => setAsk(false)}>Keep local</button>
        </Modal>
      )}
    </article>
  )
}
