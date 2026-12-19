import { useEffect, useId, useRef, type ReactNode } from 'react'
import {
  X,
  Info,
  ShieldCheck,
  BookOpen,
  ScanFace,
  AudioLines,
  Activity,
  History,
  ScanEye,
  Users,
  NotebookPen,
} from 'lucide-react'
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
  const heading = useId()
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
      aria-labelledby={heading}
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
          <h2 id={heading}>{title}</h2>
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
        Age and focus stay out of saved summaries. Sleep, stress and energy are saved only if you opt in.
        File exports exclude context. Printed reports can show it.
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
        For personal reflection. No video here can establish deception, a psychiatric condition, autism,
        brain injury, cognitive decline, intent or age. The app has no clinical or population norms.
      </div>
      <h2>
        <ScanFace /> Motion
      </h2>
      <p>
        MediaPipe estimates facial landmarks and, optionally, body landmarks on each decoded frame. The
        app compares the distance between eyelids with eye width and checks how mouth opening changes
        during quiet audio. A narrowing of the eyes is a blink candidate. A sideways change in wrist
        direction is a reversal. The timeline also shows brow-to-lid distance and mouth width relative to
        the distance between the outer eye corners. Lighting and head position matter. Wrist speed,
        acceleration and jerk come from fitting a curve to each visible wrist’s positions over 400 ms.
        Jerk is the rate of change of acceleration. Camera movement and tracking jitter can create large
        spikes.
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
      <p>
        In Patterns, pause locations depend on prompt changes, nearby repair cues and transcript
        punctuation. The three start times in the report measure different things. A click can register
        as sound. A sustained periodic sound may be a voice. A first word depends on the transcript and
        skips common fillers. All three can include reading and recording delays.
      </p>
      <h2>
        <Activity /> Continuity and repair
      </h2>
      <p>
        Inspired by Jared Reser’s Iterative Updating Model, the sequence view shows how speech and
        movement unfold together. It asks whether one action seems to persist, stop, or resume. A cluster
        of events does not establish a lapse in thought. Use Review to confirm a restart, a clarification
        or deliberate emphasis. If you returned to the same idea, mark where it happened.
      </p>
      <p>
        Replay a moment at normal speed, half speed and normal speed again. Slow motion can make an
        action look more deliberate. Patterns → Face &amp; voice checks how often blinks would still
        group with speech events if the blinks shifted together within the same task. A high percentage
        means other alignments often produced as many groups. A low percentage cannot tell you the cause.
      </p>
      <h2>
        <NotebookPen />
        Compare your own attempts
      </h2>
      <p>
        In <b>Write &amp; retell</b>, read three to five ideas, explain them from memory and make a
        shorter version. Word matches are leads for replay. You decide whether each idea survived,
        including paraphrases the transcript missed.
      </p>
      <p>
        In <b>Return to a thought</b>, try a routine without interruption. Then count stars between steps
        in two other routines, once with reminder words and once without. Mark when you begin step three.
        Compare these times with the first sounds and words. Different routines, practice and distraction
        can all affect the result.
      </p>
      <p>
        In <b>Recall &amp; confidence</b>, describe a scene, choose three details and reconsider the one
        you felt least sure of. The answer key comes from the objects shown. A mismatch can be a simple
        memory error. A confident answer can be wrong.
      </p>
      <h2>
        <ScanEye />
        What a webcam can measure
      </h2>
      <p>
        <b>Visual tracking</b> is a camera-only exercise. Six targets calibrate horizontal iris position.
        Three additional targets check that calibration. If one check fails, the app withholds direction
        estimates. It can show broad regions late in a trial and a moving target in 400 ms windows. It
        cannot measure the first rapid eye movement, attention or social eye contact. Other recordings
        lack screen targets and have no gaze estimates.
      </p>
      <h2>
        <Users />
        What a listener heard
      </h2>
      <p>
        In <b>Social mirror</b>, predict how many ideas will be remembered and rate how clear and
        confident you felt. One consenting listener can hear the clip at normal speed on the same device,
        recall your points and describe their impression before seeing your entries. Compare your ratings
        and review any moment they flagged. Their impression cannot establish accuracy or honesty.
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
        summaries or remove their saved context in Sessions. Listener answers and drafts stay out of
        saved summaries and file downloads. Spoken words can appear in a transcript. Printouts can
        include your context and notes.
      </p>
      <p>
        Discuss persistent or concerning changes with a qualified clinician. Sudden trouble speaking,
        confusion, facial drooping, or weakness can be an emergency. Seek immediate medical help instead
        of waiting for an analysis.
      </p>
      <h2>
        <BookOpen />
        Research behind the exercises
      </h2>
      <p>
        These papers motivate the comparisons. None validates this app as a clinical or forensic
        instrument.
      </p>
      <div className="method-sources">
        <details>
          <summary>Deception, impressions and slow motion</summary>
          <p>
            Nonverbal cues are weak and unreliable indicators of deception. The way a voice sounds can
            influence judgments of certainty. Playback speed can influence judgments of intent. That is
            why this app separates recall, confidence, listener impression and observable timing.
          </p>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.1146/annurev-psych-010418-103135">
            Vrij and colleagues · Nonverbal cues and deception
          </a>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.1038/s41467-020-20649-4">
            Goupil and colleagues · Perceived certainty
          </a>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.1073/pnas.1603865113">
            Caruso and colleagues · Slow motion and perceived intent
          </a>
        </details>
        <details>
          <summary>Interruptions, disfluency and memory</summary>
          <p>
            Brief interruptions can disrupt the order of actions. In conversation, some hesitations can
            help listeners remember the words around them. Check what happened after a pause before
            deciding whether it mattered.
          </p>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.1037/a0030986">
            Altmann and colleagues · Brief interruptions
          </a>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.3758/s13423-023-02440-w">
            Diachek and Brown-Schmidt · Conversational recall
          </a>
        </details>
        <details>
          <summary>Gaze research, autism, schizophrenia and head injury</summary>
          <p>
            Studies of social gaze in autism use defined interactions. Differences in rapid eye movements
            appear across several clinical groups, including people with schizophrenia. Those group
            findings cannot identify an individual’s condition. Even a specialized concussion device has
            a specified clinical use with a neurological assessment. This webcam exercise cannot assess
            an injury.
          </p>
          <a target="_blank" rel="noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11289066/">
            Van der Cruyssen and colleagues · Webcam tracking limits
          </a>
          <a target="_blank" rel="noreferrer" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13248665/">
            Yankowitz and colleagues · Social gaze in conversation
          </a>
          <a target="_blank" rel="noreferrer" href="https://doi.org/10.1016/j.neubiorev.2024.105840">
            Breuer and colleagues · Antisaccade research
          </a>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.accessdata.fda.gov/cdrh_docs/reviews/DEN170091.pdf"
          >
            FDA · EyeBOX decision summary (PDF)
          </a>
        </details>
      </div>
      <a className="button" target="_blank" rel="noreferrer" href={article}>
        <BookOpen />
        Read the original essay
      </a>
    </section>
  )
}
