import './base.css'
import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import {
  HeartPulse,
  Settings2,
  PanelsTopLeft,
  History,
  BookOpen,
  LoaderCircle,
  ShieldCheck,
} from 'lucide-react'
import { Settings, Method, Modal, github, article } from './common'
import {
  initial,
  readHistory,
  storageKey,
  errorMessage,
  type Summary,
  type Kind,
  type Session,
} from './session'
import { Home } from './home'
import type { ExerciseName } from './exercises'
import { example } from './mesh'
import { Capture, type Take } from './capture'
import { Workspace } from './workspace'
import { HistoryPage } from './report'
import { CheckIn } from './checkin'
const navigation = [
  ['Workspace', PanelsTopLeft],
  ['Sessions', History],
  ['Check-in', HeartPulse],
  ['Method', BookOpen],
] as const
function App() {
  const [page, navigate] = useState('Workspace')
  const [prefs, setPrefs] = useState(initial)
  const [options, setOptions] = useState(false),
    [leaving, confirmExit] = useState(false)
  const [capture, prepare] = useState<{
    kind: Take['kind']
    file?: File
    initialProtocol?: ExerciseName
  }>()
  const [history, store] = useState(readHistory)
  const [session, review] = useState<Session>(),
    [auto, setAuto] = useState(false)
  const [busy, load] = useState(false),
    [error, fail] = useState('')
  const [task, showTask] = useState<{ label: string; p: number }>(),
    controller = useRef<AbortController | null>(null)
  function go(name: string) {
    if (name !== page) navigate(name)
    window.scrollTo({ top: 0 })
  }
  function save(list: Summary[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(list))
      store(list)
      return true
    } catch {
      return false
    }
  }
  useEffect(() => {
    const refresh = () => store(readHistory())
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [])
  useEffect(() => {
    if (!session || session.kind === 'Sample') return
    const src = session.src
    const ask = (e: BeforeUnloadEvent) => {
      e.preventDefault()
      e.returnValue = true
    }
    window.addEventListener('beforeunload', ask)
    return () => {
      URL.revokeObjectURL(src)
      window.removeEventListener('beforeunload', ask)
    }
  }, [session?.src])
  function leave() {
    review(undefined)
    confirmExit(false)
    go('Workspace')
  }
  async function start(kind: Kind) {
    if (kind !== 'Sample') {
      prepare({ kind })
      return
    }
    load(true)
    try {
      const result = await example()
      setAuto(false)
      review({
        id: 'example',
        date: new Date().toISOString(),
        name: 'Morning walk',
        kind,
        chapters: [],
        src: './example.wav',
        result,
        context: { ...initial.context },
      })
      go('Workspace')
    } catch (e) {
      fail(errorMessage(e))
    } finally {
      load(false)
    }
  }
  function cancel() {
    controller.current?.abort()
    controller.current = null
    showTask(undefined)
  }
  async function submit({ file, kind, prefs: conf, chapters, protocol, study, followUp }: Take) {
    prepare(undefined)
    const job = (controller.current = new AbortController())
    function progress(label: string, p: number) {
      if (!job.signal.aborted) showTask({ label, p })
    }
    progress('Opening video', 0)
    try {
      if (!window.isSecureContext || !('VideoDecoder' in window))
        throw Error(
          'Use the HTTPS site or localhost in current desktop Chrome or Edge to access video analysis.',
        )
      const { analyze, seekable } = await import('./analyze')
      job.signal.throwIfAborted()
      const blob = kind !== 'Upload' ? await seekable(file) : file
      job.signal.throwIfAborted()
      const result = await analyze(blob, conf.pose, job.signal, progress, study?.type === 'tracking')
      job.signal.throwIfAborted()
      const date = new Date().toISOString()
      const name = protocol || (kind === 'Upload' ? 'Uploaded video' : 'Webcam recording')
      setAuto(conf.transcribe)
      review({
        id: crypto.randomUUID(),
        date,
        name,
        kind,
        src: URL.createObjectURL(blob),
        result,
        context: conf.context,
        study,
        followUp: chapters.some((c) => c.key === 'detail' && c.t < result.duration)
          ? followUp
          : undefined,
        chapters: chapters.filter((c) => c.t < result.duration),
        protocol,
      })
      go('Workspace')
    } catch (e) {
      if (!job.signal.aborted) fail(errorMessage(e))
    } finally {
      if (controller.current === job) {
        showTask(undefined)
        controller.current = null
      }
    }
  }
  return (
    <>
      <header className="top">
        <div className="top-inner">
          <button
            className="brand plain"
            onClick={() => {
              if (session && page === 'Workspace') {
                if (session.kind === 'Sample') leave()
                else confirmExit(true)
              } else go('Workspace')
            }}
          >
            <img alt="" src="./iris.svg" />
            Psychological Microscopy
          </button>
          <nav>
            {navigation.map(([x, I]) => (
              <button
                key={x}
                id={x.toLowerCase()}
                aria-current={page === x ? 'page' : undefined}
                className={page === x ? 'active' : ''}
                onClick={() => go(x)}
              >
                <I size={16} />
                {x}
              </button>
            ))}
          </nav>
          <div className="status">
            <span className="local">
              <i className="dot" />
              On device
            </span>
            <button className="icon" aria-label="Settings" onClick={() => setOptions(true)}>
              <Settings2 />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        {page === 'Check-in' ? (
          <CheckIn />
        ) : page === 'Method' ? (
          <Method />
        ) : page === 'Sessions' ? (
          <HistoryPage
            history={history}
            update={(list) => {
              if (!save(list)) fail('Could not update browser storage.')
            }}
            start={() => go('Workspace')}
          />
        ) : null}
        <div hidden={page !== 'Workspace'}>
          {session ? (
            <Workspace
              key={session.id}
              session={session}
              auto={auto}
              active={page === 'Workspace'}
              update={review}
              history={history}
              save={(item) => save([item, ...history.filter((h) => h.id !== item.id)])}
              exit={() => (session.kind === 'Sample' ? leave() : confirmExit(true))}
            />
          ) : (
            <Home
              start={start}
              exercise={(initialProtocol) => prepare({ kind: 'Interview', initialProtocol })}
              method={() => go('Method')}
              upload={(file) => prepare({ kind: 'Upload', file })}
              busy={busy}
            />
          )}
        </div>
      </main>
      {options && (
        <Modal title="Settings" close={() => setOptions(false)}>
          <Settings prefs={prefs} update={setPrefs} />
          <button className="primary" onClick={() => setOptions(false)}>
            Done
          </button>
        </Modal>
      )}
      {capture && (
        <Capture {...capture} prefs={prefs} close={() => prepare(undefined)} submit={submit} />
      )}
      {task && (
        <Modal title="Analyzing locally" close={cancel}>
          <div className="flex progress-label">
            <LoaderCircle className="spin" />
            <p role="status">{task.label}</p>
            <time>{Math.floor(task.p * 100)}%</time>
          </div>
          <progress value={task.p} max={1} />
          <div className="notice">
            <ShieldCheck />
            Keep this tab open. Processing every frame can take longer than the recording itself. Your
            video stays on this device.
          </div>
          <button onClick={cancel}>Cancel analysis</button>
        </Modal>
      )}
      {leaving && (
        <Modal title="Close this session?" close={() => confirmExit(false)}>
          <p>
            The recording and unsaved results will be discarded. Saved summaries will stay in Sessions.
          </p>
          <div className="row spread">
            <button onClick={() => confirmExit(false)}>Return to session</button>
            <button className="danger" onClick={leave}>
              Close session
            </button>
          </div>
        </Modal>
      )}
      {error && (
        <Modal title="Couldn’t complete that step" close={() => fail('')}>
          <p role="alert">{error}</p>
          <button onClick={() => fail('')}>Back</button>
        </Modal>
      )}
      <footer>
        <div className="wrap row spread">
          <span>For self-observation only. No medical diagnoses.</span>
          <span className="flex">
            <a href={article} target="_blank" rel="noreferrer">
              Original essay
            </a>
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
        </div>
      </footer>
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
