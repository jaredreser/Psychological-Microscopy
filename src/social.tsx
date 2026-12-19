import { useState, useRef, useEffect } from 'react'
import { AudioLines, EyeOff, Headphones, LockKeyhole, Play, Users, RotateCcw } from 'lucide-react'
import { Modal } from './common'
import type { Session } from './session'
import { fmt } from './signals'
import { spans } from './patterns'
import { outline } from './exercises'
import type { Open } from './exercise-report'

type Ratings = { confidence: number; clarity: number }
type Feedback = Ratings & { recall: string; moment?: number }
export type Social = {
  points: string
  speaker: Ratings
  predict: string
  section: string
  feedback?: Feedback
  findings: Record<number, string>
}
const blank = { confidence: 0, clarity: 0 }
export const initialSocial: Social = {
  points: '',
  speaker: blank,
  predict: '',
  section: '',
  findings: {},
}
type Segment = { label: string; t: number; end: number }
function RatingFields({
  value,
  change,
  listener = false,
}: {
  value: Ratings
  change: (r: Ratings) => void
  listener?: boolean
}) {
  return (
    <div className="rate-rows">
      {(['clarity', 'confidence'] as const).map((key) => (
        <fieldset key={key}>
          <legend>
            {key === 'clarity'
              ? listener
                ? 'How clear was the explanation?'
                : 'How clear did you feel?'
              : listener
                ? 'How confident did the speaker sound?'
                : 'How confident did you feel?'}
          </legend>
          <div className="rating-scale">
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n}>
                <input
                  type="radio"
                  name={(listener ? 'other' : 'self') + key}
                  checked={value[key] === n}
                  onChange={() => change({ ...value, [key]: n })}
                />
                <span>{n}</span>
              </label>
            ))}
          </div>
          <small className="row spread">
            <span>Very little</span>
            <span>Very much</span>
          </small>
        </fieldset>
      ))}
    </div>
  )
}
function Listener({
  src,
  sample,
  section,
  close,
  save,
}: {
  src: string
  sample: boolean
  section: Segment
  close: () => void
  save: (f: Feedback) => void
}) {
  const [phase, step] = useState<'consent' | 'watch' | 'rate' | 'pass'>('consent')
  const [error, warn] = useState('')
  const media = useRef<HTMLMediaElement | null>(null)
  const [playing, play] = useState(false)
  const [ratings, rate] = useState(blank)
  const [recall, write] = useState('')
  const [moment, mark] = useState<number>()
  const [progress, tick] = useState(0)
  const [ready, setReady] = useState(false)
  function done() {
    media.current?.pause()
    step('rate')
  }
  useEffect(() => {
    if (!playing) return
    let id = 0
    const loop = () => {
      if (!media.current) return
      if (media.current.currentTime >= section.end - 0.015) done()
      else id = requestAnimationFrame(loop)
    }
    // A hidden tab may stop animation frames, so pause instead of playing
    // beyond the chosen answer when the listener switches applications.
    const hide = () => {
      if (document.hidden) media.current?.pause()
    }
    document.addEventListener('visibilitychange', hide)
    id = requestAnimationFrame(loop)
    return () => {
      document.removeEventListener('visibilitychange', hide)
      cancelAnimationFrame(id)
    }
  }, [playing, section.end])
  const shared = {
    ref: (el: HTMLMediaElement | null) => {
      media.current = el
    },
    preload: 'auto',
    src,
    // Do not show the first frame of a different answer while seeking.
    onLoadedMetadata: () => {
      if (!media.current) return
      if (section.t > 0) media.current.currentTime = section.t
      else setReady(true)
    },
    onSeeked: () => {
      if (media.current && Math.abs(media.current.currentTime - section.t) < 0.05) setReady(true)
    },
    onTimeUpdate: () => {
      const m = media.current
      if (!m || !ready) return
      tick(Math.max(0, m.currentTime - section.t))
      if (m.currentTime >= section.end - 0.03) done()
    },
    onPlay: () => play(true),
    onPause: () => play(false),
    onEnded: done,
    onError: () => warn('Playback unavailable. Please return the device to the speaker.'),
    onContextMenu: (e: React.MouseEvent) => e.preventDefault(),
  }
  return (
    <Modal wide title="Listener’s turn" close={close}>
      {phase === 'consent' && (
        <>
          <div className="notice">
            <Headphones />
            For the listener · You’ll hear {fmt(section.end - section.t, 0)} of{' '}
            {sample ? 'synthetic speech' : 'this recording'} once at normal speed.
          </div>
          <p>
            Please describe what you remember and how the explanation sounded. You can flag a moment you
            found hard to follow. Your feedback is shown to the speaker on this device and stays in this
            session.
          </p>
          <div className="row spread">
            <button onClick={close}>Decline</button>
            <button className="primary" onClick={() => step('watch')}>
              I agree to take part
            </button>
          </div>
        </>
      )}
      {phase === 'watch' && (
        <>
          <div className="listener-video">
            {sample ? (
              <>
                <audio {...shared} />
                <AudioLines size={42} />
              </>
            ) : (
              <video
                {...shared}
                style={{ visibility: ready ? 'visible' : 'hidden' }}
                playsInline
                disablePictureInPicture
                disableRemotePlayback
              />
            )}
          </div>
          <div className="row spread">
            <button
              className="primary"
              disabled={!ready}
              onClick={async () => {
                const m = media.current
                if (!m) return
                if (playing) {
                  m.pause()
                  return
                }
                try {
                  if (m.currentTime < section.t) m.currentTime = section.t
                  m.playbackRate = 1
                  await m.play()
                } catch {
                  warn('Playback failed. Check the media format and try again.')
                }
              }}
            >
              {playing ? 'Pause clip' : 'Play clip at 1×'}
            </button>
            <time>
              {fmt(progress, 1)} / {fmt(section.end - section.t, 1)}
            </time>
            <button
              disabled={!playing && progress === 0}
              onClick={() => mark(moment == null ? media.current?.currentTime : undefined)}
            >
              {moment == null ? 'Hard to follow here' : 'Clear marker'}
            </button>
          </div>
          <small>
            Recall the main points after the clip ends. Closing this screen cancels your feedback.
          </small>
          {error && <p role="alert">{error}</p>}
        </>
      )}
      {phase === 'rate' && (
        <>
          <label className="field">
            What do you remember?
            <textarea
              rows={4}
              maxLength={1200}
              value={recall}
              onChange={(e) => write(e.target.value)}
              placeholder="Use your own words. It’s fine to say you don’t remember."
            />
          </label>
          <RatingFields value={ratings} listener change={rate} />
          <button
            className="primary"
            disabled={!recall.trim() || !ratings.confidence || !ratings.clarity}
            onClick={() => step('pass')}
          >
            Finish feedback
          </button>
        </>
      )}
      {phase === 'pass' && (
        <>
          <h3>Hand the device back to the speaker.</h3>
          <small>You can review this feedback together. Closing now discards it.</small>
          <button
            className="primary"
            onClick={() => save({ ...ratings, recall: recall.trim(), moment })}
          >
            Speaker · Reveal comparison
          </button>
        </>
      )}
    </Modal>
  )
}

export function SocialMirror({
  s,
  value: v,
  change,
  open,
}: {
  s: Session
  value: Social
  change: (v: Social) => void
  open: Open
}) {
  const [listening, start] = useState(false)
  const [consent, agree] = useState(false)
  const [reset, ask] = useState(false)
  const topics = spans(s.result, s.chapters).filter(
    (p) => !['count', 'prepare', 'scene'].includes(p.key),
  )
  const section = topics.find((x) => x.key === v.section) ?? {
    label: 'Full recording',
    t: 0,
    end: s.result.duration,
  }
  const points = outline(v.points)
  const enough =
    points.length >= 1 &&
    points.length <= 3 &&
    v.predict !== '' &&
    Number(v.predict) <= points.length &&
    v.speaker.confidence &&
    v.speaker.clarity
  const f = v.feedback
  const count = points.filter((_, i) => v.findings[i] === 'Recalled').length
  const checked = points.length === Object.keys(v.findings).length
  return (
    <section className="stack social">
      <div className="row spread">
        <div>
          <div className="eyebrow">Social mirror</div>
          <h2>{f ? 'What reached your listener?' : 'How did it come across?'}</h2>
        </div>
        {(f || v.points) && (
          <button onClick={() => ask(true)}>
            <RotateCcw size={15} />
            Clear feedback
          </button>
        )}
      </div>
      {!f ? (
        <div className="report-columns">
          <article className="pane stack">
            <h3>
              <Users />
              First, your perspective
            </h3>
            {s.chapters.length > 0 && (
              <label className="field">
                Play for your listener
                <select
                  value={v.section}
                  onChange={(e) => {
                    agree(false)
                    change({ ...v, section: e.target.value })
                  }}
                >
                  <option value="">Full recording</option>
                  {topics.map((x) => (
                    <option value={x.key} key={x.t}>
                      {x.label} · {fmt(x.end - x.t, 0)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <label className="field">
              What are the main points? Enter 1–3, one per line.
              <textarea
                rows={4}
                value={v.points}
                maxLength={700}
                onChange={(e) =>
                  change({
                    ...v,
                    points: e.target.value,
                    predict: outline(e.target.value).length === points.length ? v.predict : '',
                  })
                }
                placeholder={
                  s.kind === 'Sample'
                    ? 'What would you want someone to remember about the morning walk?'
                    : 'One idea per line'
                }
              />
            </label>
            {points.length > 3 && <small>Choose up to three main ideas.</small>}
            <label className="field">
              How many will the listener recall?
              <select
                value={v.predict}
                disabled={!points.length || points.length > 3}
                onChange={(e) => change({ ...v, predict: e.target.value })}
              >
                <option value="">Your prediction</option>
                {Array.from({ length: Math.min(3, points.length) + 1 }, (_, i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </label>
            <RatingFields value={v.speaker} change={(speaker) => change({ ...v, speaker })} />
          </article>
          <div className="stack">
            <article className="pane stack">
              <h3>
                <Headphones />
                Independent listener
              </h3>
              <p>
                Pass this device to one willing listener. They’ll watch at normal speed, write what they
                remember and rate the delivery before they see your answers.
              </p>
              <div className="notice">
                <EyeOff />
                The listener screen hides your notes. Share only with someone you trust. They can exit to
                the session, and the clip may contain private details.
              </div>
              <label className="check">
                <input type="checkbox" checked={consent} onChange={(e) => agree(e.target.checked)} />I
                have permission to play this recording for this listener.
              </label>
              <button className="primary" disabled={!enough || !consent} onClick={() => start(true)}>
                Open listener screen
              </button>
            </article>
            <div className="notice">
              <LockKeyhole />
              Feedback stays in this open session. It’s excluded from saved summaries and exported files.
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="pane stack">
            <div className="row spread">
              <h3>
                <Headphones />
                {section.label}
              </h3>
              {f.moment != null && (
                <button className="link" onClick={() => open(f.moment!)}>
                  <Play size={13} />
                  Hard to follow at {fmt(f.moment, 2)}
                </button>
              )}
            </div>
            <p className="listener-quote">“{f.recall}”</p>
            <small>
              Listener’s own words. Check for paraphrases as you compare them with your intended points.
            </small>
            {points.map((point, i) => (
              <div key={i} className="listener-point">
                <strong>{point}</strong>
                <select
                  aria-label={'Listener recall for point ' + (i + 1)}
                  value={v.findings[i] || ''}
                  onChange={(e) => {
                    const findings = { ...v.findings }
                    if (e.target.value) findings[i] = e.target.value
                    else delete findings[i]
                    change({ ...v, findings })
                  }}
                >
                  <option value="">Check together</option>
                  {['Recalled', 'Partly recalled', 'Not mentioned'].map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              </div>
            ))}
            <p className="try">
              <b>
                Your prediction · {v.predict} of {points.length}
              </b>
              {checked
                ? 'Together you marked ' +
                  count +
                  ' of ' +
                  points.length +
                  ' fully recalled. Partial matches are listed above.'
                : 'Compare all points together to see how your prediction held up.'}
            </p>
          </div>
          <div className="pane stack">
            <h3>
              <AudioLines />
              Delivery and impression
            </h3>
            {(['clarity', 'confidence'] as const).map((key) => (
              <div className="rating-compare" key={key}>
                <strong>{key === 'clarity' ? 'Clarity' : 'Confidence'}</strong>
                {[v.speaker[key], f[key]].map((r, i) => (
                  <div key={i}>
                    <small>{i ? 'Listener' : 'You'}</small>
                    <b>
                      <i style={{ width: r * 20 + '%' }} />
                    </b>
                    <time>{r} / 5</time>
                  </div>
                ))}
              </div>
            ))}
            <p>
              One listener’s impression depends on their background and the topic. Sounding confident
              cannot establish factual accuracy or honesty.
            </p>
            <p className="try">
              <b>Try this</b>
              {f.moment != null
                ? 'Replay the marked moment at normal speed. Try a shorter sentence there, then check it with another listener.'
                : checked && count < points.length
                  ? 'State a less memorable point early and return to it at the end of your next take.'
                  : f.clarity > v.speaker.clarity
                    ? 'The listener rated your clarity higher than you did. Check whether the pauses you noticed actually affected their recall.'
                    : 'Try explaining one point with a concrete example. Compare recall with another listener before drawing a conclusion.'}
            </p>
          </div>
        </>
      )}
      {listening && (
        <Listener
          src={s.src}
          sample={s.kind === 'Sample'}
          section={section}
          close={() => {
            start(false)
            agree(false)
          }}
          save={(feedback) => {
            change({ ...v, feedback })
            start(false)
            agree(false)
          }}
        />
      )}
      {reset && (
        <Modal title="Clear feedback?" close={() => ask(false)}>
          <p>Remove the speaker’s entries and this listener’s answers from the current session.</p>
          <div className="row">
            <button onClick={() => ask(false)}>Keep feedback</button>
            <button
              className="danger"
              onClick={() => {
                change(initialSocial)
                agree(false)
                ask(false)
              }}
            >
              Clear both
            </button>
          </div>
        </Modal>
      )}
    </section>
  )
}
