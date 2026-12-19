import { useEffect, useRef, useState } from 'react'
import {
  Play,
  Pause,
  StepBack,
  StepForward,
  Volume2,
  VolumeX,
  ScanFace,
  PersonStanding,
  Route,
  Repeat2,
  NotebookPen,
  RotateCcw,
  Check,
  X,
  Pencil,
  LoaderCircle,
  Plus,
  AudioLines,
  ChevronDown,
  ListFilter,
} from 'lucide-react'
import { fmt, clamp, dur, ordered, frameAt, type Mark, type Result } from './signals'
import { repairTypes, outcomes, repairKinds } from './patterns'
import { routines, type ReturnStudy, type Mode } from './exercises'
import { targetAt } from './tracking'
import { prompts } from './session'
import { markColor, Timeline } from './timeline'
import { Overlay } from './mesh'
import { type Session } from './session'
import { editWord, replaceWords } from './transcript'

export type SpeechStatus = { run: () => void; stop: () => void; busy: string; error: string }
const reflections = [
  'Looking for a word',
  'Changing my wording',
  'Pausing on purpose',
  'Emphasizing a point',
  'Losing my place',
  'Taking a breath',
  'Reacting to a distraction',
  'Unsure',
]
type Props = {
  session: Session
  update: (result: Result) => void
  speech: SpeechStatus
  at: number
  onPosition: (t: number) => void
  target?: Mark
  setReturn: (study: ReturnStudy) => void
}
export function Inspector({ session, update, speech, at, onPosition, target, setReturn }: Props) {
  const r = session.result,
    synthetic = session.kind === 'Sample'
  const media = useRef<HTMLMediaElement | null>(null),
    endAt = useRef<number | undefined>(undefined)
  const [time, clock] = useState(at),
    [playing, setPlaying] = useState(false),
    [muted, setMuted] = useState(false)
  const [rate, speed] = useState(1),
    [ratio, setRatio] = useState(16 / 9),
    [error, warn] = useState('')
  const [show, toggle] = useState({ face: true, body: true, trails: false })
  const [mode, setMode] = useState<'Events' | 'Transcript'>('Events')
  const [filter, filterBy] = useState(target?.dismiss ? 'Dismissed' : 'All events'),
    [picked, pick] = useState<Mark | undefined>(target)
  const [adding, add] = useState(false),
    [note, write] = useState(target?.note || ''),
    [reflection, recall] = useState(target?.reflection || ''),
    [edit, setEdit] = useState(-1),
    [draft, type] = useState('')
  const [loop, repeat] = useState(false)
  const [pass, setPass] = useState(0)
  const sequence = useRef<{ mark: Mark; step: number } | null>(null)
  function abortSequence() {
    if (!sequence.current) return
    sequence.current = null
    setPass(0)
    endAt.current = undefined
    changeRate(1)
  }
  const active = useRef<HTMLButtonElement>(null),
    currentTime = useRef(at)
  const events = r.events.filter((m) =>
    filter === 'Dismissed' ? m.dismiss : !m.dismiss && (filter === 'All events' || m.kind === filter),
  )
  const kinds = Array.from(new Set(r.events.map((e) => e.kind)))
  const index = frameAt(r.frames, time)
  const currentWord = r.words.findIndex((w) => w.t <= time && w.end > time)
  const remaining = r.events.filter((m) => !m.dismiss).length
  const change = (t: number) => {
    clock(t)
    currentTime.current = t
  }
  const move = (t: number) => {
    const el = media.current
    if (!el) return
    const value = clamp(t, 0, r.duration)
    el.currentTime = value
    change(value)
  }
  const seek = (t: number) => {
    abortSequence()
    endAt.current = undefined
    media.current?.pause()
    move(t)
  }
  const step = (d: number) => {
    const idx = clamp(index + d, 0, r.frames.length - 1)
    const fr = r.frames[idx]
    seek(fr.t + 0.00015)
  }
  const play = async (selectedRate = rate) => {
    const el = media.current
    if (!el) return
    try {
      warn('')
      if (el.currentTime >= r.duration - 0.001) move(0)
      el.playbackRate = selectedRate
      await el.play()
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        abortSequence()
        endAt.current = undefined
        warn('Could not play this format at that speed. Try 1× or a different video.')
      }
    }
  }
  const playPause = () => {
    abortSequence()
    if (playing) media.current?.pause()
    else {
      endAt.current = undefined
      void play()
    }
  }
  const replay = (m: Mark, selectedRate = rate) => {
    endAt.current = Math.min(r.duration, m.end + 0.8)
    move(Math.max(0, m.t - 0.8))
    void play(selectedRate)
  }
  function nextPass() {
    const job = sequence.current
    if (!job) return false
    if (job.step === 3) {
      abortSequence()
      return false
    }
    const next = ++job.step
    setPass(next)
    const velocity = next === 2 ? 0.5 : 1
    changeRate(velocity)
    replay(job.mark, velocity)
    return true
  }
  function select(m: Mark) {
    if (filter !== 'All events' && filter !== m.kind && filter !== 'Dismissed') filterBy('All events')
    setMode('Events')
    pick(m)
    write(m.note || '')
    recall(m.reflection || '')
    add(false)
    seek(m.t)
  }
  function patch(m: Mark, p: Partial<Mark>) {
    const next = { ...m, ...p }
    if (p.dismiss === undefined) {
      pick(next)
      if (p.note != null) write(next.note || '')
      if (p.reflection != null) recall(next.reflection || '')
    } else pick(undefined)
    update({ ...r, events: r.events.map((e) => (e === m ? next : e)) })
  }
  useEffect(() => {
    const row = active.current?.parentElement
    const list = row?.parentElement
    if (picked && mode === 'Events' && row && list) {
      const y = row.getBoundingClientRect().top - list.getBoundingClientRect().top
      if (y < 0 || y + row.clientHeight > list.clientHeight) list.scrollTop += y
    }
  }, [picked, mode])
  useEffect(() => {
    const el = media.current!
    function key(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        (e.target as HTMLElement).closest('textarea,select,input,button,a,dialog,[contenteditable]') ||
        document.querySelector('dialog[open]')
      )
        return
      if (e.key === ' ') {
        abortSequence()
        e.preventDefault()
        if (el.paused) {
          endAt.current = undefined
          void el.play().catch(() => warn('Playback unavailable.'))
        } else el.pause()
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        const idx = frameAt(r.frames, currentTime.current)
        seek(
          r.frames[clamp(idx + (e.key === 'ArrowRight' ? 1 : -1), 0, r.frames.length - 1)].t + 0.00015,
        )
      }
    }
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('keydown', key)
      el.pause()
      onPosition(currentTime.current)
    }
  }, [])
  useEffect(() => {
    if (!playing) return
    let id = 0
    function updateTime() {
      const el = media.current!
      if (endAt.current !== undefined && el.currentTime >= endAt.current - 0.01) {
        if (nextPass()) {
          /* The next replay already started. */
        } else if (loop && picked) {
          move(Math.max(0, picked.t - 0.8))
        } else {
          el.pause()
          endAt.current = undefined
        }
      }
      change(el.currentTime)
      id = requestAnimationFrame(updateTime)
    }
    id = requestAnimationFrame(updateTime)
    return () => cancelAnimationFrame(id)
  }, [playing, loop, picked])
  function changeRate(n: number) {
    if (!media.current) return
    try {
      media.current.playbackRate = n
      speed(n)
    } catch {
      warn('Speed unavailable in this browser.')
    }
  }
  const attrs = {
    src: session.src,
    onPlay: () => setPlaying(true),
    onPause: () => {
      setPlaying(false)
      if (media.current) change(media.current.currentTime)
    },
    onLoadedMetadata: () => {
      const el = media.current as HTMLVideoElement
      if (el.videoWidth) setRatio(el.videoWidth / el.videoHeight)
      if (at > 0) move(at)
    },
    onEnded: () => {
      if (endAt.current != null && nextPass()) return
      if (loop && picked && endAt.current != null) replay(picked)
      else {
        endAt.current = undefined
        change(r.duration)
      }
    },
    onError: () =>
      warn('This browser cannot play the recording. You can still inspect the measurements.'),
    muted,
    preload: 'auto',
    ref: (el: HTMLMediaElement | null) => {
      media.current = el
    },
  }
  const frame = r.frames[index]
  const heldFrame = !synthetic && Math.abs(time - frame.t) > 0.2
  const currentChapter = session.chapters.findLastIndex((c) => c.t <= time)
  const chapter = session.chapters[currentChapter]
  const study = session.study
  const trialMode = chapter?.key.startsWith('resume-') ? (chapter.key.slice(7) as Mode) : null
  const trial = study?.type === 'tracking' ? study.trials[currentChapter] : null
  const reflectionField = (
    <label className="remember">
      What do you remember?
      <select value={reflection} onChange={(e) => recall(e.target.value)}>
        <option value="">Choose a label (optional)</option>
        {reflections.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  )
  return (
    <>
      <div className="review-grid">
        <section className="player pane">
          <div className="stage" onClick={playPause}>
            <div
              className="viewport"
              style={{ aspectRatio: ratio, width: 'min(100%, ' + ratio * 420 + 'px)' }}
            >
              {synthetic ? <audio {...attrs} /> : <video {...attrs} playsInline />}
              {!heldFrame && (
                <Overlay frames={r.frames} index={index} show={show} synthetic={synthetic} />
              )}
            </div>
            <div className="tag">
              {synthetic
                ? 'Synthetic sample'
                : heldFrame
                  ? 'Gap in frames'
                  : !frame?.eye
                    ? 'No face lock'
                    : 'Tracking'}
            </div>
            <span className="frame-number mono">F {String(index + 1).padStart(4, '0')}</span>
            {!playing && time === 0 && (
              <button className="center-play" aria-label="Start playback">
                <Play fill="currentColor" />
              </button>
            )}
          </div>
          <input
            className="scrub"
            type="range"
            min={0}
            max={r.duration}
            step={0.001}
            aria-label="Position"
            value={Math.min(time, r.duration)}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <div className="controls row spread">
            <div className="flex">
              <button
                className="icon"
                title="Previous frame (←)"
                aria-label="Previous frame"
                onClick={() => step(-1)}
                disabled={index === 0}
              >
                <StepBack />
              </button>
              <button aria-label={playing ? 'Pause' : 'Play'} className="play" onClick={playPause}>
                {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
              </button>
              <button
                className="icon"
                title="Next frame (→)"
                aria-label="Next frame"
                onClick={() => step(1)}
                disabled={index >= r.frames.length - 1}
              >
                <StepForward />
              </button>
              <time>
                {fmt(time, 3)} <span>/ {fmt(r.duration, 2)}</span>
              </time>
            </div>
            <div className="flex">
              <button
                className="icon"
                aria-label={muted ? 'Unmute' : 'Mute'}
                onClick={() => setMuted(!muted)}
              >
                {muted ? <VolumeX /> : <Volume2 />}
              </button>
              <select
                value={rate}
                aria-label="Playback speed"
                onChange={(e) => {
                  abortSequence()
                  changeRate(Number(e.target.value))
                }}
              >
                {[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map((n) => (
                  <option key={n} value={n}>
                    {n}×
                  </option>
                ))}
              </select>
            </div>
          </div>
          {chapter && (study || (chapter.key === 'detail' && session.followUp)) && (
            <div className="review-cue">
              <span>
                {chapter.key === 'detail' && session.followUp
                  ? session.followUp.title
                  : prompts[chapter.key]?.title}{' '}
                · {fmt(time - chapter.t, 1)}
              </span>
              {chapter.key === 'detail' && session.followUp && <small>{session.followUp.text}</small>}
              {trial && (
                <div className="target-replay" aria-label="Target shown on screen">
                  <i style={{ left: 50 + 42 * targetAt(trial, time - chapter.t) + '%' }} />
                </div>
              )}
              {study?.type === 'return' && trialMode && (
                <div className="row">
                  <small>
                    Seek to the start of step 3 ·{' '}
                    {routines[study.rounds.find((x) => x.mode === trialMode)!.index].steps[2]}
                  </small>
                  <button
                    disabled={time >= r.duration}
                    onClick={() => {
                      media.current?.pause()
                      setReturn({ ...study, returns: { ...study.returns, [trialMode]: time } })
                    }}
                  >
                    Mark step 3 here
                  </button>
                  {study.returns[trialMode] != null && (
                    <button
                      className="link"
                      onClick={() =>
                        setReturn({ ...study, returns: { ...study.returns, [trialMode]: undefined } })
                      }
                    >
                      Clear {fmt(study.returns[trialMode]!, 2)}
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
          {error && <div className="notice error">{error}</div>}
          <div className="layer-bar row">
            {(
              [
                ['face', 'Face mesh', ScanFace],
                ['body', 'Body', PersonStanding],
                ['trails', 'Trails', Route],
              ] as const
            ).map(([k, name, Icon]) => (
              <button
                disabled={k === 'body' && !r.frames.some((f) => f.body)}
                title={k === 'trails' ? 'Trace the nose and wrists for 650 ms' : name}
                key={k}
                aria-pressed={show[k]}
                className={show[k] ? 'active' : ''}
                onClick={() => toggle({ ...show, [k]: !show[k] })}
              >
                <Icon size={16} />
                {name}
              </button>
            ))}
          </div>
        </section>
        <section className="event-panel pane">
          <div className="tabs">
            {(['Events', 'Transcript'] as const).map((x) => (
              <button key={x} className={mode === x ? 'active' : ''} onClick={() => setMode(x)}>
                {x}
                {x === 'Events' && <b>{remaining}</b>}
              </button>
            ))}
          </div>
          {mode === 'Events' ? (
            <>
              <div className="flex spread filters">
                <label className="select-wrap">
                  <ListFilter size={15} />
                  <select
                    aria-label="Filter events"
                    value={filter}
                    onChange={(e) => {
                      filterBy(e.target.value)
                      pick(undefined)
                      add(false)
                    }}
                  >
                    {['All events', ...kinds, 'Dismissed'].map((k) => (
                      <option key={k}>{k}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} />
                </label>
                <button
                  className="link"
                  onClick={() => {
                    media.current?.pause()
                    add(true)
                    pick(undefined)
                    write('')
                    recall('')
                  }}
                >
                  <Plus size={15} />
                  Note
                </button>
              </div>
              {adding && (
                <div className="edit-event">
                  {reflectionField}
                  <label className="field">
                    Note at {fmt(time, 2)}
                    <textarea
                      autoFocus
                      value={note}
                      maxLength={1200}
                      onChange={(e) => write(e.target.value)}
                      placeholder="What were you doing here?"
                    />
                  </label>
                  <div className="row">
                    <button onClick={() => add(false)}>Cancel</button>
                    <button
                      disabled={!note.trim() && !reflection}
                      onClick={() => {
                        const m = {
                          t: time,
                          end: time,
                          kind: 'My note',
                          note: note.trim(),
                          reflection,
                          detail: 'Your observation at this point in the recording.',
                        }
                        update({ ...r, events: ordered([...r.events, m]) })
                        filterBy('All events')
                        select(m)
                      }}
                    >
                      Add note
                    </button>
                  </div>
                </div>
              )}
              <div className="event-list">
                {events.map((m, i) => (
                  <div
                    key={m.kind + '-' + m.t + '-' + i}
                    className={
                      'event ' + (picked === m ? 'selected ' : '') + (m.dismiss ? 'dismissed' : '')
                    }
                  >
                    <button
                      className="event-head"
                      ref={m === picked ? active : null}
                      onClick={() => (picked === m ? pick(undefined) : select(m))}
                    >
                      <span className="event-dot" style={{ background: markColor(m.kind) }} />
                      <time>{fmt(m.t, 2)}</time>
                      <strong>
                        {m.kind === 'My note' ? m.note || m.reflection || m.repair || m.kind : m.kind}
                      </strong>
                      {(m.note || m.reflection) && m.kind !== 'My note' ? (
                        <NotebookPen size={15} />
                      ) : (
                        <span className="mono">{m.kind !== 'My note' && dur(m)}</span>
                      )}
                    </button>
                    {picked === m && (
                      <div className="edit-event">
                        <p>{m.detail}</p>
                        <div className="row">
                          <button
                            onClick={() => {
                              abortSequence()
                              replay(m, pass ? 1 : rate)
                            }}
                          >
                            <Play size={14} />
                            Replay
                          </button>
                          <button
                            aria-label="Loop replay"
                            title="Loop replay"
                            aria-pressed={loop}
                            className={loop ? 'active' : ''}
                            onClick={() => {
                              abortSequence()
                              repeat(!loop)
                            }}
                          >
                            <Repeat2 size={15} />
                          </button>
                          <button
                            onClick={() => {
                              abortSequence()
                              patch(m, { dismiss: !m.dismiss })
                            }}
                          >
                            {m.dismiss ? (
                              <>
                                <RotateCcw size={13} />
                                Restore
                              </>
                            ) : (
                              <>
                                <X size={13} />
                                Dismiss
                              </>
                            )}
                          </button>
                        </div>
                        <button
                          className="speed-compare"
                          onClick={() => {
                            if (pass) {
                              media.current?.pause()
                              abortSequence()
                              return
                            }
                            repeat(false)
                            sequence.current = { mark: m, step: 0 }
                            nextPass()
                          }}
                        >
                          {pass ? 'Stop comparison · ' + pass + ' / 3' : 'Compare 1× → 0.5× → 1×'}
                        </button>
                        {!m.dismiss &&
                          (repairKinds.includes(m.kind) ||
                            m.kind === 'My note' ||
                            m.kind === 'Quiet gap') && (
                            <RepairControls
                              mark={m}
                              time={time}
                              end={session.chapters.find((c) => c.t > m.t)?.t ?? r.duration}
                              patch={(p) => patch(m, p)}
                            />
                          )}
                        {reflectionField}
                        <label>
                          <textarea
                            aria-label="Annotation"
                            rows={2}
                            placeholder="Add your context…"
                            value={note}
                            maxLength={1200}
                            onChange={(e) => write(e.target.value)}
                          />
                        </label>
                        {(note !== (m.note || '') || reflection !== (m.reflection || '')) && (
                          <button
                            disabled={!note.trim() && !reflection && m.kind === 'My note'}
                            onClick={() => patch(m, { note: note.trim(), reflection })}
                          >
                            <Check size={13} />
                            Save note
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
                {!events.length && (
                  <p className="empty">
                    {filter === 'Dismissed'
                      ? 'No dismissed events.'
                      : 'No matching events. You can add notes or transcribe audio to check for repetitions.'}
                  </p>
                )}
              </div>
            </>
          ) : (
            <div className="transcript">
              {r.words.length ? (
                <>
                  <small>
                    {synthetic
                      ? 'Scripted words with approximate timings.'
                      : 'English · estimated word timing.'}{' '}
                    Select a word to seek or correct it. Replace one word with several to restore a
                    missed repeat.
                  </small>
                  {edit >= 0 && (
                    <form
                      className="word-edit"
                      onSubmit={(e) => {
                        e.preventDefault()
                        update(replaceWords(r, editWord(r.words, edit, draft), session.chapters))
                        setEdit(-1)
                        pick(undefined)
                        filterBy('All events')
                      }}
                    >
                      <input
                        value={draft}
                        aria-label="Correct word"
                        maxLength={160}
                        onChange={(e) => type(e.target.value)}
                      />
                      <button type="submit" aria-label="Apply correction">
                        {draft.trim() ? <Check /> : 'Remove'}
                      </button>
                      <button type="button" aria-label="Cancel edit" onClick={() => setEdit(-1)}>
                        <X />
                      </button>
                    </form>
                  )}
                  <div className="wordflow">
                    {r.words.map((w, i) => (
                      <button
                        title={fmt(w.t, 2) + ' · edit'}
                        key={i}
                        className={i === edit ? 'editing' : currentWord === i ? 'speaking' : ''}
                        onClick={() => {
                          seek(w.t)
                          setEdit(i)
                          type(w.text)
                        }}
                      >
                        {w.text}
                        {edit === i && <Pencil size={11} />}
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="stack">
                  <AudioLines size={32} />
                  <h3>Speech transcript</h3>
                  {r.audio ? (
                    <>
                      <p>
                        Whisper runs in this browser. Load the English model to mark repeated words and
                        possible false starts. Short sounds can be missed or misheard.
                      </p>
                      {speech.busy ? (
                        <>
                          <span className="flex">
                            <LoaderCircle className="spin" size={18} />
                            {speech.busy}
                          </span>
                          <button onClick={speech.stop}>Stop</button>
                        </>
                      ) : (
                        <button className="primary" onClick={speech.run}>
                          Transcribe locally · ~64 MB
                        </button>
                      )}
                      {speech.error && <small role="alert">{speech.error}</small>}
                    </>
                  ) : (
                    <p>This recording has no readable audio.</p>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>
      <Timeline
        result={r}
        time={time}
        seek={seek}
        select={(m) => {
          filterBy('All events')
          select(m)
        }}
        chapters={session.chapters}
      />
      {synthetic && (
        <small className="footnote">
          Simulation with a synthesized voice, scripted words, and an animated face. This session never
          enters your personal baseline.
        </small>
      )}
    </>
  )
}

function RepairControls({
  mark,
  time,
  end,
  patch,
}: {
  mark: Mark
  time: number
  end: number
  patch: (p: Partial<Mark>) => void
}) {
  const editable = mark.repair === 'Restart' || mark.repair === 'Clarification'
  return (
    <details className="repair-controls">
      <summary>
        {editable ? mark.repair + ' · ' + (mark.outcome ?? 'Add outcome') : 'Review a possible repair'}
      </summary>
      <label className="remember">
        What happened?
        <select
          value={mark.repair ?? ''}
          onChange={(e) => {
            const repair = e.target.value as Mark['repair']
            patch({
              repair: repair || undefined,
              ...(repair === 'Restart' || repair === 'Clarification'
                ? {}
                : { outcome: undefined, returnAt: undefined }),
            })
          }}
        >
          <option value="">Unreviewed</option>
          {repairTypes.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      {editable && (
        <label className="remember">
          How did it continue?
          <select
            value={mark.outcome ?? ''}
            onChange={(e) => {
              const outcome = e.target.value as Mark['outcome']
              patch({
                outcome: outcome || undefined,
                returnAt: outcome === 'Same thought' ? mark.returnAt : undefined,
              })
            }}
          >
            <option value="">Choose an outcome</option>
            {outcomes.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      )}
      {editable && mark.outcome === 'Same thought' && (
        <>
          <small>Pause playback where you returned to the idea, within this task.</small>
          <button disabled={time <= mark.t || time >= end} onClick={() => patch({ returnAt: time })}>
            Mark return at {fmt(time, 2)}
          </button>
          {mark.returnAt != null && (
            <div className="row">
              <time>{Math.round((mark.returnAt - mark.t) * 1000)} ms from flag</time>
              <button className="link" onClick={() => patch({ returnAt: undefined })}>
                Clear return
              </button>
            </div>
          )}
        </>
      )}
      <small>Changes apply in this session immediately.</small>
    </details>
  )
}
