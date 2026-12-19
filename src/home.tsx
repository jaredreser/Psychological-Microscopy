import { useState } from 'react'
import { Upload, Video, MessagesSquare, Play, LockKeyhole, Activity, Shapes } from 'lucide-react'
import { Exercises } from './exercise-capture'
import type { ExerciseName } from './exercises'
import { FaceArt } from './mesh'
import type { Kind } from './session'
const cards = [
  { icon: Upload, label: 'Upload video', text: 'Drop a file or browse your device.', kind: 'Upload' },
  {
    icon: Video,
    label: 'Record yourself',
    text: 'Capture a short webcam recording.',
    kind: 'Recording',
  },
  {
    icon: MessagesSquare,
    label: 'Guided interview',
    text: 'Follow a set of speaking prompts.',
    kind: 'Interview',
  },
] as const
export function Home({
  start,
  exercise,
  upload,
  busy,
  method,
}: {
  method: () => void
  exercise: (name: ExerciseName) => void
  start: (k: Kind) => void
  upload: (f: File) => void
  busy: boolean
}) {
  const [list, show] = useState(false)
  const [drag, setDrag] = useState(false)
  return (
    <div
      className="landing"
      onDragOver={(e) => {
        e.preventDefault()
        setDrag(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrag(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDrag(false)
        if (e.dataTransfer.files.length) upload(e.dataTransfer.files[0])
      }}
    >
      <section className="hero">
        <div className="intro">
          <div className="eyebrow">
            <Activity size={18} /> Behavioral analysis
          </div>
          <h1>
            See yourself
            <br />
            <span>frame by frame.</span>
          </h1>
          <p>Explore the pauses, false starts, and small movements that slip by at normal speed.</p>
          <div className="row intro-actions">
            <button className="primary" onClick={() => start('Sample')} disabled={busy}>
              <Play fill="currentColor" size={16} />
              {busy ? 'Loading sample…' : 'Explore sample session'}
            </button>
            <button className="exercise-cta" onClick={() => show(true)} disabled={busy}>
              <Shapes size={17} />
              Try an exercise
            </button>
          </div>
        </div>
        <div className="visual">
          <div className="grid-lines" />
          <div className="reticle" />
          <FaceArt />
        </div>
      </section>
      <section className="choices">
        <div className="flex spread">
          <h2>Start a session</h2>
          <span className="privacy">
            <LockKeyhole /> Recordings stay on this device
          </span>
        </div>
        <div className="cards">
          {cards.map(({ kind, label, text, icon: Icon }) => (
            <button
              key={kind}
              disabled={busy}
              className={'card ' + kind + (drag && kind === 'Upload' ? ' dragging' : '')}
              onClick={() => start(kind)}
            >
              <span className="flex spread">
                <i>
                  <Icon size={23} />
                </i>
              </span>
              <strong>{drag && kind === 'Upload' ? 'Drop your video here' : label}</strong>
              <span className="description">{text}</span>
            </button>
          ))}
        </div>
      </section>
      {list && (
        <Exercises
          choose={(name) => {
            show(false)
            exercise(name)
          }}
          close={() => show(false)}
        />
      )}
      <div className="home-note">
        New to the lab?{' '}
        <button className="link" onClick={method}>
          Learn how it works
        </button>
      </div>
    </div>
  )
}
