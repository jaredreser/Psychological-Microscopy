import { useEffect, useRef, useState } from 'react'
import {
  Plus,
  Bookmark,
  Check,
  Download,
  AlertCircle,
  LoaderCircle,
  ChartNoAxesCombined,
  ScanLine,
  TextSearch,
  Layers,
  Users,
} from 'lucide-react'
import { Modal } from './common'
import { Inspector } from './inspector'
import { DataPanel, ExportPanel, Report } from './report'
import { summary, selectedTags } from './insights'
import { fmt, type Mark, type Result, type Word, q } from './signals'
import { align, replaceWords } from './transcript'
import { type Summary, type Session } from './session'
import { SocialMirror, initialSocial } from './social'
import { Patterns } from './patterns-view'
import './workspace.css'
import './patterns.css'
type Props = {
  active: boolean
  session: Session
  history: Summary[]
  update: (s: Session) => void
  save: (s: Summary) => boolean
  exit: () => void
  auto: boolean
}
export function Workspace({ active, session: s, history, update, save, exit, auto }: Props) {
  const r = s.result
  const [page, view] = useState(s.study ? 'Patterns' : 'Review'),
    [dialog, setDialog] = useState(''),
    [name, rename] = useState(s.name)
  const [section, selectSection] = useState(s.study ? 'Exercise' : 'Pauses')
  const [social, setSocial] = useState(initialSocial)
  const [target, choose] = useState<Mark>(),
    at = useRef(0)
  const [busy, progress] = useState(''),
    [error, fail] = useState('')
  const worker = useRef<Worker | null>(null),
    latest = useRef(s)
  latest.current = s
  const [tags, keepTags] = useState(false)
  const saved = history.find((h) => h.id === s.id)
  const dirty = saved && JSON.stringify(summary(s, !!saved.tags)) !== JSON.stringify(saved)
  const stop = () => {
    worker.current?.terminate()
    worker.current = null
    progress('')
  }
  const transcribe = () => {
    if (!r.audio || worker.current || s.kind === 'Sample') return
    if (q(r.levels, 0.95) < 0.002) {
      fail('The audio is too quiet to transcribe reliably.')
      return
    }
    fail('')
    progress('Preparing local speech model…')
    const w = (worker.current = new Worker(new URL('./asr.worker.ts', import.meta.url), {
      type: 'module',
    }))
    function problem(msg: string) {
      stop()
      fail(msg)
    }
    w.onerror = () => problem('Speech model could not load. Retry in a current desktop browser.')
    w.onmessage = ({ data }) => {
      if (w !== worker.current) return
      if (data.progress) {
        progress(data.progress)
        return
      }
      if (data.error) {
        problem('Transcription failed. Verify that the local speech model is installed and try again.')
        return
      }
      const words = align(data.words as Word[], r.duration)
      if (!words.length) {
        problem('No English words found. Check the audio and try again.')
        return
      }
      const now = latest.current
      update({ ...now, result: replaceWords(now.result, words, now.chapters) })
      stop()
    }
    w.postMessage({ samples: r.audio, base: new URL('.', location.href).href })
  }
  useEffect(() => {
    if (auto && !r.words.length) transcribe()
    return () => {
      worker.current?.terminate()
      worker.current = null
    }
  }, [])
  const open = (t: number, m?: Mark) => {
    at.current = t
    choose(m)
    view('Review')
    window.scrollTo({ top: 0 })
  }
  const close = () => setDialog('')
  function changePage(x: string) {
    if (x !== 'Review') choose(undefined)
    view(x)
  }
  return (
    <div className="workspace stack">
      <div className="row spread">
        <div className="flex workspace-title">
          <button aria-label="New session" title="New session" className="icon" onClick={exit}>
            <Plus />
          </button>
          <div>
            <h1>{s.name}</h1>
            <small>
              {s.kind === 'Sample' ? 'Synthetic example' : s.protocol || s.kind} · {fmt(r.duration, 2)} ·{' '}
              {r.frames.length.toLocaleString()} frames
            </small>
          </div>
        </div>
        <div className="row actions">
          {s.kind !== 'Sample' && (
            <button
              onClick={() => {
                keepTags(!!saved?.tags)
                setDialog('save')
              }}
            >
              {saved && !dirty ? (
                <>
                  <Check />
                  Saved
                </>
              ) : (
                <>
                  <Bookmark />
                  {saved ? 'Update summary' : 'Save summary'}
                </>
              )}
            </button>
          )}
          <button onClick={() => setDialog('export')}>
            <Download /> Export
          </button>
        </div>
      </div>
      <div className="tabs main-tabs">
        {(
          [
            ['Review', ScanLine],
            ['Patterns', Layers],
            ['Honest mirror', TextSearch],
            ['Social mirror', Users],
            ['Measurements', ChartNoAxesCombined],
          ] as const
        )
          .filter(([x]) => x !== 'Social mirror' || s.study?.type !== 'tracking')
          .map(([text, Icon]) => (
            <button
              aria-pressed={page === text}
              className={page === text ? 'active' : ''}
              key={text}
              onClick={() => changePage(text)}
            >
              <Icon size={17} />
              {text}
            </button>
          ))}
      </div>
      {!!r.warnings.length && (
        <div className="notice warning">
          <AlertCircle />
          {r.warnings.join(' ')}
        </div>
      )}
      {busy && (
        <div className="notice row" aria-live="polite">
          <LoaderCircle className="spin" />
          {busy}{' '}
          <button className="link" onClick={stop}>
            Stop
          </button>
        </div>
      )}
      {error && <div className="notice error">{error}</div>}
      {active && page === 'Review' && (
        <Inspector
          session={s}
          at={at.current}
          onPosition={(t) => {
            at.current = t
          }}
          target={target}
          setReturn={(study) => update({ ...s, study })}
          speech={{ run: transcribe, busy, error, stop }}
          update={(result: Result) => update({ ...s, result })}
        />
      )}
      {page === 'Social mirror' && active && (
        <SocialMirror s={s} open={open} value={social} change={setSocial} />
      )}
      {page === 'Patterns' && (
        <Patterns
          s={s}
          tab={section}
          set={selectSection}
          open={open}
          change={(study) => update({ ...s, study })}
        />
      )}
      {page === 'Honest mirror' && (
        <Report
          session={s}
          history={history}
          open={open}
          context={(context) => update({ ...s, context })}
        />
      )}
      {page === 'Measurements' && <DataPanel session={s} open={open} />}
      {dialog === 'export' && <ExportPanel session={s} close={close} />}
      {dialog === 'save' && (
        <Modal title="Save summary" close={close}>
          <p>
            Save the title, date, duration, task and numerical measures in this browser, including
            per-prompt timing and marked returns. Recordings, transcripts, notes, drafts and listener
            feedback are excluded.
          </p>
          <label className="field">
            Session title
            <input value={name} maxLength={60} onChange={(e) => rename(e.target.value)} />
          </label>
          {Object.keys(selectedTags(s.context)).length > 0 ? (
            <label className="check">
              <input type="checkbox" checked={tags} onChange={(e) => keepTags(e.target.checked)} />
              <span>
                Include sleep, energy and stress
                <small>
                  {Object.entries(selectedTags(s.context))
                    .map(([k, v]) => k + ' · ' + v)
                    .join(' / ')}
                  . Age and focus are excluded.
                </small>
              </span>
            </label>
          ) : (
            <small>
              Add optional sleep, energy and stress in Honest mirror → Your context to include them when
              saving.
            </small>
          )}
          <small>
            Local storage is unencrypted. Avoid identifying details on shared devices. Clearing browser
            data removes summaries.
          </small>
          <button
            className="primary"
            disabled={!name.trim()}
            onClick={() => {
              const next = { ...s, name: name.trim() }
              if (save(summary(next, tags))) {
                update(next)
                close()
              } else {
                setDialog('failure')
              }
            }}
          >
            Save on this device
          </button>
        </Modal>
      )}
      {dialog === 'failure' && (
        <Modal title="Browser storage unavailable" close={close}>
          <p>Your summary could not be saved. Export your session to keep a copy.</p>
          <button onClick={() => setDialog('export')}>Export instead</button>
        </Modal>
      )}
    </div>
  )
}
