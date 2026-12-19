import { useEffect, useRef, type ReactNode } from 'react'
import { X, Info, ShieldCheck, BookOpen, ScanFace, AudioLines, Activity, History } from 'lucide-react'
import type { Context, Preferences } from './session'
export const article =
  'https://iteratedinsights.com/2026/01/05/psychological-super-resolution-what-ai-could-infer-from-minutes-of-interaction/'
export const github = 'https://github.com/jaredreser/Psychological-Microscopy'
export function Modal({
  title,
  children,
  close,
  wide = false,
}: {
  title: string
  children: ReactNode
  close: () => void
  wide?: boolean
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const requestClose = useRef(close)
  requestClose.current = close
  useEffect(() => {
    const d = ref.current!
    d.showModal()
    // Successive browser close requests can become non-cancelable. Keep a
    // repeated Escape from closing a live recorder behind the user's back.
    function handleKey(e: KeyboardEvent) {
      if (e.key !== 'Escape' || e.isComposing || !d.open) return
      const dialogs = document.querySelectorAll('dialog[open]')
      if (dialogs[dialogs.length - 1] !== d) return
      e.preventDefault()
      if (!e.repeat) requestClose.current()
    }
    document.addEventListener('keydown', handleKey, true)
    return () => {
      document.removeEventListener('keydown', handleKey, true)
      d.close()
    }
  }, [])
  return (
    <dialog
      className={wide ? 'wide' : ''}
      ref={ref}
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="modal-inner">
        <div className="flex spread">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Settings({ prefs, update }: { prefs: Preferences; update: (p: Preferences) => void }) {
  return (
    <div className="stack">
      <div>
        <h3>Analysis options</h3>
        <p>Applies to new sessions in this tab.</p>
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={prefs.pose}
          onChange={(e) => update({ ...prefs, pose: e.target.checked })}
        />
        <span>
          Track body and wrists
          <small>Include upper body movement. Turning this off makes analysis faster.</small>
        </span>
      </label>
      <label className="check">
        <input
          type="checkbox"
          checked={prefs.transcribe}
          onChange={(e) => update({ ...prefs, transcribe: e.target.checked })}
        />
        <span>
          Transcribe English speech
          <small>
            Load the bundled Whisper Tiny model (about 64 MB with runtime) on first use. Audio stays in
            your browser. You can also do this during review.
          </small>
        </span>
      </label>
      <div className="notice">
        <ShieldCheck />
        Video, audio, and text stay on this device. Summaries are saved only when you choose. Closing
        this tab discards unsaved work.
      </div>
    </div>
  )
}
const fields: { key: keyof Context; label: string; options: string[] }[] = [
  {
    key: 'focus',
    label: 'What would you like to explore?',
    options: [
      'Speech and word finding',
      'Movement and coordination',
      'Changes over time',
      'Recent changes after an injury',
      'Mood, energy and stress',
    ],
  },
  {
    key: 'age',
    label: 'Age range',
    options: ['Under 18', '18–29', '30–39', '40–49', '50–59', '60–69', '70–79', '80+'],
  },
  {
    key: 'sleep',
    label: 'Last night’s sleep',
    options: ['Less than usual', 'About usual', 'More than usual'],
  },
  { key: 'energy', label: 'Energy', options: ['Low', 'Typical', 'High'] },
  { key: 'stress', label: 'Stress', options: ['Low', 'Typical', 'High'] },
]
export function ContextFields({ context, update }: { context: Context; update: (c: Context) => void }) {
  return (
    <div className="context">
      {fields.map(({ key, label, options }) => (
        <label key={key}>
          {label}
          <select value={context[key]} onChange={(e) => update({ ...context, [key]: e.target.value })}>
            <option value="">Skip</option>
            {options.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      ))}
      <small>
        Age is self-reported. Context is excluded from summaries and data exports. Printed reports may
        include your context.
      </small>
      {context.focus === 'Recent changes after an injury' && (
        <div className="notice warning">
          <Info />
          If you suspect a concussion, contact a healthcare professional promptly. Seek emergency care
          now for worsening headache, repeated vomiting, new weakness, slurred speech, confusion, or
          difficulty staying awake. Do not wait for analysis.
        </div>
      )}
    </div>
  )
}
export function Method() {
  return (
    <section className="page reading">
      <div className="eyebrow">Method</div>
      <h1>What the microscope sees</h1>
      <p className="lead">
        Slow a recording down, inspect an interruption, and ask what changes when you try the same thing
        again.
      </p>
      <div className="notice">
        <Info />
        For personal reflection. This tool cannot detect brain injury, psychiatric disorders, cognitive
        decline, intent, or age from a video. It has no clinical or population norms.
      </div>
      <h2>
        <ScanFace /> Motion
      </h2>
      <p>
        MediaPipe estimates facial landmarks and, optionally, body landmarks on each decoded frame. The
        app compares the distance between eyelids with eye width and checks how mouth opening changes
        during quiet audio. A narrowing of the eyes is a blink candidate. A sideways change in wrist
        direction is a reversal. Both can have ordinary explanations. Wrist speed, acceleration and jerk
        come from fitting a curve to each visible wrist’s positions over 400 ms. Jerk is the rate of
        change of acceleration. Camera movement and tracking jitter can create large spikes.
      </p>
      <h2>
        <AudioLines /> Sound and language
      </h2>
      <p>
        Each 10 ms audio window contributes a loudness measurement. A quiet gap is at least 320 ms of low
        energy between sounds. Background noise, breathing, and microphone gain can change the result.
        The optional English transcript uses local Whisper and checks for repeated sequences of one to
        four words, including a repeat separated by a short filler. It can omit false starts or invent
        repetitions. Listen before accepting a flag. In a guided interview, the local speech model can
        transcribe up to 20 seconds of your second answer. A simple rule picks a word or repeated phrase
        for an optional follow-up.
      </p>
      <h2>
        <Activity /> Continuity and repair
      </h2>
      <p>
        Inspired by Jared Reser’s Iterative Updating Model, the sequence view shows how speech and
        movement unfold together. It asks whether one action seems to persist, stop, or resume. A cluster
        of events does not establish a lapse in thought. Use notes to capture what you remember.
      </p>
      <h2>
        <History /> Your own reference
      </h2>
      <p>
        Repeat a guided protocol on separate days. Use similar lighting, distance, sound, and pacing.
        After three saved summaries of the same type and protocol, the report compares your measurements
        with the median of your recent sessions. Results can vary with task, equipment, sleep, and the
        recording setting. Use the same browser profile and site address for each comparison.
      </p>
      <h2>
        <ShieldCheck /> Privacy and care
      </h2>
      <p>
        Use recordings of yourself or one consenting participant. Avoid high-stakes evaluations or
        screening. Measurements and recordings stay in memory unless you explicitly save or export. Local
        browser storage is accessible to anyone with access to this browser profile. Delete saved
        summaries in Sessions.
      </p>
      <p>
        Discuss persistent or concerning changes with a qualified clinician. Sudden trouble speaking,
        confusion, facial drooping, or weakness can be an emergency. Seek immediate medical help instead
        of waiting for an analysis.
      </p>
      <a className="button" target="_blank" rel="noreferrer" href={article}>
        <BookOpen />
        Read the original essay
      </a>
    </section>
  )
}
