import { useEffect, useRef, useState } from 'react'
import { FileVideo, Video, Mic, Square, AlertCircle, Upload, Camera } from 'lucide-react'
import { Modal, ContextFields } from './common'
import { fmt, clamp } from './signals'
import { type Kind, type Chapter, type Preferences, protocols, prompts, type Protocol } from './session'
import { StudySetup, StudyCue } from './exercise-capture'
import { guided as exercises, outline, createStudy, plan, adaptivePrompt, type Study } from './exercises'
import { listenForFollowUp, questionFromAnswer, type FollowUp } from './followup'
import './capture.css'

export type Take = {
  file: Blob
  kind: Exclude<Kind, 'Sample'>
  chapters: Chapter[]
  protocol?: Protocol
  prefs: Preferences
  study?: Study
  followUp?: FollowUp
}
type Props = {
  file?: File
  initialProtocol?: Protocol
  kind: Take['kind']
  prefs: Preferences
  close: () => void
  submit: (t: Take) => void
}
export function Capture(props: Props) {
  const { kind, close, submit } = props
  const [prefs, setPrefs] = useState(props.prefs),
    [file, setFile] = useState(props.file)
  const [consent, agree] = useState(false),
    [error, warn] = useState(''),
    [requesting, ask] = useState(false)
  const [protocol, choose] = useState<Protocol>(props.initialProtocol || 'Everyday speech')
  const [draft, edit] = useState('')
  const [study, setStudy] = useState<Study>()
  const run = useRef<Study | undefined>(undefined)
  const chosenPrompt = useRef<FollowUp | undefined>(undefined)
  function changeStudy(value?: Study) {
    run.current = value
    setStudy(value)
  }
  const visual = kind === 'Interview' && protocol === 'Visual tracking'
  const special = kind === 'Interview' && exercises.some((x) => x === protocol)
  const invalidDraft =
    protocol === 'Write & retell' && (outline(draft).length < 3 || outline(draft).length > 5)

  const [phase, step] = useState<'setup' | 'ready' | 'recording' | 'finishing'>('setup')
  const [livePreview, showPreview] = useState(false)
  const [elapsed, tick] = useState(0),
    [level, meter] = useState(0),
    [chapters, setChapters] = useState<Chapter[]>([])
  const stream = useRef<MediaStream | null>(null),
    recorder = useRef<MediaRecorder | null>(null),
    video = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false),
    start = useRef(0),
    clock = useRef(0),
    audio = useRef<AudioContext | null>(null)
  const chapterList = useRef<Chapter[]>([])
  const guided = kind === 'Interview',
    upload = kind === 'Upload'
  const [gaps, setGaps] = useState(0)
  const speech = useRef({ last: 0, count: 0 })
  const [confirm, setConfirm] = useState(false)
  const confirming = useRef(false)
  const [pending, hold] = useState<Take>()
  function confirmDiscard(open: boolean) {
    confirming.current = open
    setConfirm(open)
  }
  const protocolSteps = plan(study, protocols[protocol]),
    current = chapters.at(-1)
  const listener = useRef<ReturnType<typeof listenForFollowUp> | null>(null)
  const [adaptive, respond] = useState<FollowUp | null>(null)
  const question =
    current?.key === 'detail' && chosenPrompt.current
      ? chosenPrompt.current
      : prompts[current?.key || protocolSteps[0]]
  const answer =
    study?.type === 'recall' &&
    current &&
    (current.key.startsWith('fact') || current.key === 'reconsider')
      ? study.answers[current.key] || { choice: '', confidence: -1 }
      : null
  const needsAnswer = !!answer && (!answer.choice || answer.confidence < 0)
  const onlyPlan = study?.type === 'tracking' || study?.type === 'recall'
  const follow =
    adaptive ||
    adaptivePrompt(study, [], gaps) ||
    (study?.type === 'write' ? prompts.perspectiveCheck : null)
  const buttonText = () => {
    if (chapters.length === protocolSteps.length) return adaptive ? 'AI follow-up' : 'Optional follow-up'
    if (current?.key.startsWith('lead-')) return 'Finished step 2'
    if (current?.key === 'prepare') return 'Start routine'
    if (current?.key?.startsWith('resume-')) return 'Next routine'
    if (current?.key === 'scene') return 'Hide tiles'
    if (current?.key === 'describe') return 'Answer questions'
    if (current?.key === 'draft') return 'Hide draft'
    if (current?.key === 'retell') return 'Shorten it'
    if (current?.key?.startsWith('fact')) return 'Save answer'
    return 'Next prompt'
  }

  const release = () => {
    listener.current?.dispose()
    listener.current = null
    clearInterval(clock.current)
    if (recorder.current?.state === 'recording') recorder.current.stop()
    stream.current?.getTracks().forEach((t) => t.stop())
    stream.current = null
    if (audio.current) {
      void audio.current.close()
      audio.current = null
    }
  }
  useEffect(
    () => () => {
      stopped.current = true
      release()
    },
    [],
  )
  useEffect(() => {
    if (phase !== 'ready' || !video.current) return
    const preview = video.current
    preview.srcObject = stream.current
    // A permission grant can precede the first decoded frame by hundreds of
    // milliseconds. Do not start a prompt clock while the camera is warming up.
    let timer = 0
    function available() {
      if (preview.readyState < 2 || !preview.videoWidth || preview.paused) return
      clearTimeout(timer)
      showPreview(true)
    }
    function failPreview() {
      clearTimeout(timer)
      showPreview(false)
      release()
      step('setup')
      warn('No live camera preview. Check that the camera is connected and available, then try again.')
    }
    timer = window.setTimeout(failPreview, 15000)
    preview.addEventListener('playing', available)
    preview.addEventListener('loadeddata', available)
    preview.addEventListener('error', failPreview)
    return () => {
      clearTimeout(timer)
      preview.removeEventListener('playing', available)
      preview.removeEventListener('loadeddata', available)
      preview.removeEventListener('error', failPreview)
    }
  }, [phase])
  function cancel(discard = false) {
    if ((phase === 'recording' || pending) && !discard) {
      confirmDiscard(true)
      return
    }
    stopped.current = true
    release()
    close()
  }
  async function prepare() {
    warn('')
    if (upload && file) {
      if (file.size > 512 * 1024 * 1024) return warn('Choose a video under 512 MB.')
      submit({ file, kind, prefs, chapters: [] })
      return
    }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
      return warn(
        'Recording needs a secure browser with camera support. Try Chrome on localhost or HTTPS.',
      )
    ask(true)
    try {
      const s = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 }, frameRate: { ideal: 30, max: 60 } },
        audio: visual ? false : { echoCancellation: true, noiseSuppression: true },
      })
      if (stopped.current) {
        s.getTracks().forEach((t) => t.stop())
        return
      }
      stream.current = s
      const ctx = (audio.current = visual ? null : new AudioContext())
      await ctx?.resume()
      if (stopped.current) {
        release()
        return
      }
      const source = ctx?.createMediaStreamSource(s),
        analyzer = ctx?.createAnalyser()
      if (analyzer) {
        analyzer.fftSize = 2048
        source?.connect(analyzer)
      }
      const samples = new Float32Array(2048)
      clock.current = window.setInterval(
        () => {
          analyzer?.getFloatTimeDomainData(samples)
          const rms = Math.sqrt(samples.reduce((a, x) => a + x * x, 0) / samples.length)
          meter(clamp(rms * 9))
          if (recorder.current?.state === 'recording') {
            const now = (performance.now() - start.current) / 1000
            tick(now)
            if (rms > 0.02) {
              const st = speech.current
              if (st.last && now - st.last > 0.8) {
                st.count++
                setGaps(st.count)
              }
              st.last = now
            }
            if (now >= 179.5) finish()
          }
        },
        visual ? 25 : 65,
      )
      if (stopped.current) {
        release()
        return
      }
      changeStudy(guided ? createStudy(protocol, draft) : undefined)
      confirmDiscard(false)
      hold(undefined)
      setChapters([])
      chosenPrompt.current = undefined
      respond(null)
      tick(0)
      showPreview(false)
      step('ready')
    } catch (e) {
      release()
      warn(
        e instanceof DOMException && e.name === 'NotAllowedError'
          ? 'Camera or microphone access was denied. Allow access in browser settings, or use Upload video.'
          : 'Camera or microphone unavailable. Check that both devices are connected and free, then try again.',
      )
    } finally {
      ask(false)
    }
  }
  function begin() {
    if (!livePreview || !stream.current?.getVideoTracks().some((t) => t.readyState === 'live')) {
      release()
      step('setup')
      warn('The camera is no longer available. Reconnect it and try again.')
      return
    }
    try {
      const type = [
        visual ? 'video/webm;codecs=vp8' : 'video/webm;codecs=vp8,opus',
        'video/webm',
        'video/mp4',
      ].find((t) => MediaRecorder.isTypeSupported(t))
      const r = (recorder.current = new MediaRecorder(stream.current!, {
        mimeType: type || '',
        videoBitsPerSecond: 3500000,
      }))
      const chunks: Blob[] = []
      r.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data)
      }
      r.onerror = () => {
        if (stopped.current) return
        r.onstop = null
        release()
        step('setup')
        warn('Recording failed. Check your camera and microphone, then retry.')
      }
      r.onstop = () => {
        if (stopped.current) return
        release()
        if (!chunks.length) {
          step('setup')
          warn('No video was captured. Record for a few seconds before finishing.')
          return
        }
        const take: Take = {
          kind,
          file: new Blob(chunks, { type: r.mimeType }),
          prefs: visual ? { ...prefs, pose: false, transcribe: false } : prefs,
          study: run.current,
          followUp: chosenPrompt.current,
          protocol: guided ? protocol : undefined,
          chapters: chapterList.current,
        }
        // A timer or an ended track can stop the recorder while the user is
        // deciding whether to discard. Stop capture, then wait for their choice.
        if (confirming.current) {
          step('finishing')
          hold(take)
        } else submit(take)
      }
      chapterList.current = guided ? [{ key: protocolSteps[0], t: 0 }] : []
      setChapters(chapterList.current)
      start.current = performance.now()
      r.start(1000)
      step('recording')
    } catch {
      release()
      step('setup')
      warn('Your browser could not start recording. Try desktop Chrome.')
    }
  }
  function advance(key: string) {
    if (recorder.current?.state !== 'recording' || chapterList.current.length !== chapters.length) return
    if (key === 'detail' && follow) chosenPrompt.current = follow
    if (
      chapters.length === 1 &&
      prefs.transcribe &&
      stream.current &&
      (!study || study.type === 'write')
    ) {
      try {
        listener.current = listenForFollowUp(
          stream.current,
          respond,
          (words) => adaptivePrompt(study, words, 0) ?? questionFromAnswer(words),
        )
      } catch {
        listener.current = null
      }
    }
    if (chapters.length === 2) listener.current?.end()
    if (chapters.length >= protocolSteps.length) listener.current?.dispose()
    chapterList.current = [...chapters, { key, t: (performance.now() - start.current) / 1000 }]
    setChapters(chapterList.current)
    speech.current = { last: 0, count: 0 }
    setGaps(0)
  }
  function finish() {
    if (recorder.current?.state !== 'recording') return
    step('finishing')
    recorder.current.stop()
  }
  const title = upload ? 'Upload video' : guided ? 'Guided interview' : 'Record yourself'
  const seconds = Math.max(0, elapsed - (current?.t || 0))
  const index = Math.max(0, chapters.length - 1)
  useEffect(() => {
    if (phase !== 'recording' || !current) return
    const wait =
      study?.type === 'tracking'
        ? study.trials[index]?.duration
        : current.key === 'count'
          ? 3
          : undefined
    if (wait != null && seconds >= wait) {
      const key = protocolSteps[chapters.length]
      if (key) advance(key)
      else finish()
    }
  }, [phase, elapsed, chapters.length])
  useEffect(() => {
    if (!visual || phase !== 'recording') return
    const invalidate = () => {
      if (run.current?.type === 'tracking') changeStudy({ ...run.current, interrupted: true })
    }
    window.addEventListener('resize', invalidate)
    document.addEventListener('visibilitychange', invalidate)
    return () => {
      window.removeEventListener('resize', invalidate)
      document.removeEventListener('visibilitychange', invalidate)
    }
  }, [visual, phase])
  useEffect(() => {
    document.querySelector('dialog[open]')?.scrollTo(0, 0)
  }, [phase])

  return (
    <Modal title={title} wide={phase !== 'setup'} close={() => cancel()}>
      {error && (
        <div className="notice error" role="alert">
          <AlertCircle />
          {error}
        </div>
      )}
      {phase === 'setup' ? (
        <>
          {upload ? (
            <label
              className="file-drop"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                const f = e.dataTransfer.files[0]
                if (f) setFile(f)
              }}
            >
              <input
                aria-label="Choose video file"
                type="file"
                accept="video/*,.mov,.webm,.mp4"
                onChange={(e) => {
                  warn('')
                  setFile(e.target.files?.[0])
                }}
              />
              {file ? <FileVideo /> : <Upload />}
              <strong>{file ? file.name : 'Choose a video or drop it here'}</strong>
              <small>
                {file ? 'Choose another file' : 'MP4, WebM, or MOV · Up to 3 minutes · 512 MB'}
              </small>
            </label>
          ) : visual ? null : (
            <p>
              Record up to three minutes in a quiet space. Face the light and keep your hands in view.
              You’ll see a preview before you start.
            </p>
          )}
          {guided && (
            <div className="stack">
              <label className="field">
                Interview type
                <select
                  value={protocol}
                  onChange={(e) => {
                    choose(e.target.value as Protocol)
                    changeStudy()
                    agree(false)
                    warn('')
                  }}
                >
                  {Object.keys(protocols).map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </label>
              {special ? (
                <StudySetup protocol={protocol} draft={draft} change={edit} />
              ) : (
                <>
                  <ol className="prompts">
                    {protocolSteps.map((x) => (
                      <li key={x}>{prompts[x].title}</li>
                    ))}
                  </ol>
                  <small>
                    Finish at any time. With English transcription on, the app can ask about a word in
                    your second answer. Otherwise, the optional follow-up adapts to pauses.
                  </small>
                </>
              )}
            </div>
          )}
          <details>
            <summary>Session context · optional</summary>
            <ContextFields
              context={prefs.context}
              update={(context) => setPrefs({ ...prefs, context })}
            />
          </details>
          {!visual && (
            <details open>
              <summary>Tracking and transcription</summary>
              <div className="stack">
                <label className="check">
                  <input
                    type="checkbox"
                    checked={prefs.pose}
                    onChange={(e) => setPrefs({ ...prefs, pose: e.target.checked })}
                  />
                  Track upper body and wrists
                </label>
                <label className="check">
                  <input
                    type="checkbox"
                    checked={prefs.transcribe}
                    onChange={(e) => setPrefs({ ...prefs, transcribe: e.target.checked })}
                  />
                  <span>
                    Transcribe in English
                    <small>Find repeated words with on-device Whisper. First load is about 64 MB.</small>
                  </span>
                </label>
              </div>
            </details>
          )}
          <label className="check consent">
            <input type="checkbox" checked={consent} onChange={(e) => agree(e.target.checked)} />
            <span>
              This is me or one person who agreed to this analysis.
              <small>Recording stays on this device. Use for self-reflection only.</small>
            </span>
          </label>
          <button
            className="primary"
            disabled={!consent || (upload && !file) || requesting || invalidDraft}
            onClick={prepare}
          >
            {upload ? (
              <>Analyze video</>
            ) : (
              <>
                <Video />
                {requesting ? 'Waiting for permission…' : 'Preview camera'}
              </>
            )}
          </button>
        </>
      ) : (
        <>
          <div
            className={
              'capture-video' +
              (study && phase !== 'ready' ? ' exercise-preview' : '') +
              (visual && phase !== 'ready' ? ' target-preview' : '')
            }
          >
            <video ref={video} muted autoPlay playsInline />
            {!visual && (
              <div className="meter">
                <Mic size={15} />
                <i>
                  <b style={{ width: level * 100 + '%' }} />
                </i>
              </div>
            )}
            <span className="timer">
              {pending ? (
                'Camera off'
              ) : phase === 'ready' ? (
                <>
                  <Camera size={16} /> {livePreview ? 'Preview' : 'Starting camera…'}
                </>
              ) : (
                <>
                  <i className="dot" />
                  {fmt(elapsed, 0)} / 03:00
                </>
              )}
            </span>
          </div>
          {pending ? null : study ? (
            <StudyCue
              study={study}
              change={changeStudy}
              index={index}
              step={current?.key || protocolSteps[0]}
              seconds={seconds}
              ready={phase === 'ready'}
              question={question}
            />
          ) : (
            guided && (
              <div className="prompt">
                <div className="eyebrow">
                  {chapters.length > protocolSteps.length
                    ? 'Follow-up'
                    : String(Math.max(1, chapters.length)) + ' / ' + protocolSteps.length}{' '}
                  · {question.title} {phase === 'recording' && ' · ' + fmt(seconds, 0)}
                </div>
                <p>{question.text}</p>
                <small>{question.tip}</small>
                {current?.key === 'fluency' && seconds >= 30 && (
                  <b>30 seconds reached. Move on when ready.</b>
                )}
              </div>
            )
          )}
          {phase === 'ready' ? (
            <button className="primary" disabled={!livePreview} onClick={begin}>
              <i className="record-light" />
              Start recording
            </button>
          ) : confirm ? (
            <>
              <p>
                {pending
                  ? 'Recording ended. Keep this take for analysis or discard it?'
                  : 'Discard this recording? The camera is still running.'}
              </p>
              <div className="row">
                {pending ? (
                  <button onClick={() => submit(pending)}>Analyze recording</button>
                ) : (
                  <button onClick={() => confirmDiscard(false)}>Keep recording</button>
                )}
                <button className="danger" onClick={() => cancel(true)}>
                  Discard
                </button>
              </div>
            </>
          ) : (
            <div className="row spread">
              <button
                className={guided ? '' : 'primary'}
                onClick={finish}
                disabled={phase === 'finishing' || elapsed < 1 || (guided && !visual && seconds < 1)}
              >
                <Square size={14} fill="currentColor" />
                {needsAnswer ? 'Finish without this answer' : 'Finish & analyze'}
              </button>
              {guided &&
                !visual &&
                current?.key !== 'count' &&
                (chapters.length < protocolSteps.length ||
                  (!onlyPlan && chapters.length === protocolSteps.length)) && (
                  <button
                    className="primary"
                    disabled={seconds < 1 || phase === 'finishing' || needsAnswer}
                    onClick={() =>
                      advance(
                        protocolSteps[chapters.length] ||
                          (follow ? 'detail' : null) ||
                          (gaps >= 2
                            ? 'paced'
                            : protocol === 'Movement and timing'
                              ? 'story'
                              : 'perspective'),
                      )
                    }
                  >
                    {buttonText()}
                  </button>
                )}
            </div>
          )}
        </>
      )}
    </Modal>
  )
}
