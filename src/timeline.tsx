import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ZoomIn,
  ZoomOut,
  AudioLines,
  Activity,
  Eye,
  Hand,
  Flag,
  MoveHorizontal,
  ChartSpline,
} from 'lucide-react'
import { fmt, q, clamp, frameAt, type Frame, type Result, type Mark } from './signals'
import { type Chapter, prompts } from './session'
export const colors = {
  audio: '#75dfcb',
  face: '#b09afc',
  wrist: '#8abaff',
  speech: '#f9c388',
  note: '#ff9db3',
}
export function markColor(kind: string) {
  if (kind.includes('Wrist')) return colors.wrist
  if (kind.startsWith('Blink') || kind.includes('mouth')) return colors.face
  if (['Quiet gap', 'Short sound'].includes(kind)) return colors.audio
  if (kind === 'My note') return colors.note
  return colors.speech
}
type Track = {
  name: string
  color: string
  values: number[]
  x: (i: number) => number
  wave?: boolean
  icon: typeof Eye
}
function trace(
  frames: Frame[],
  field: 'motion' | 'eye' | 'lip' | 'spread' | 'brow' | 'speed' | 'acceleration' | 'jerk',
) {
  return frames.map((f) => f[field] ?? NaN)
}
function Trace({ track, start, end }: { track: Track; start: number; end: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const top = useMemo(() => q(track.values.filter(Number.isFinite), 0.98) || 1, [track])
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext('2d')!,
      { values, x, wave, color } = track
    const render = () => {
      const w = (canvas.width = Math.ceil(canvas.clientWidth * 2)),
        h = (canvas.height = 64)
      ctx.strokeStyle = color
      ctx.lineWidth = 2.4
      ctx.lineJoin = 'round'
      let begun = false,
        previous = -1
      ctx.beginPath()
      for (let i = 0; i < values.length; i++) {
        const t = x(i)
        if (t < start) continue
        if (t > end) break
        if (!Number.isFinite(values[i]) || t - previous > 0.14) {
          begun = false
          if (!Number.isFinite(values[i])) continue
        }
        const u = (w * (t - start)) / (end - start),
          v = clamp(values[i] / top) * 0.87 + 0.035
        if (wave) {
          ctx.lineWidth = Math.max(1.6, (w / (end - start) / 100) * 0.7)
          ctx.moveTo(u, (h * (1 - v)) / 2)
          ctx.lineTo(u, (h * (1 + v)) / 2)
        } else {
          if (!begun) ctx.moveTo(u, h * (1 - v))
          else ctx.lineTo(u, h * (1 - v))
          begun = true
        }
        previous = t
      }
      ctx.stroke()
    }
    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    render()
    return () => observer.disconnect()
  }, [track, start, end, top])
  return <canvas className="trace" ref={ref} />
}
type TimelineProps = {
  result: Result
  time: number
  seek: (t: number) => void
  chapters: Chapter[]
  select: (m: Mark) => void
}
export function Timeline({ result, time, seek, chapters, select }: TimelineProps) {
  const { frames, levels, pitch, events, duration } = result
  const [zoom, setZoom] = useState(1)
  const [expanded, setExpanded] = useState(false)
  const tracks = useMemo(() => {
    const x = (i: number) => frames[i].t
    const all: Track[] = [
      {
        name: 'Audio',
        icon: AudioLines,
        color: colors.audio,
        values: levels,
        x: (i) => i / 100,
        wave: true,
      },
      { name: 'Eyes', icon: Eye, color: colors.face, values: trace(frames, 'eye'), x },
      { name: 'Mouth', icon: Activity, color: '#da9df6', values: trace(frames, 'lip'), x },
      { name: 'Wrists', icon: Hand, color: colors.wrist, values: trace(frames, 'speed'), x },
      { name: 'Head', icon: MoveHorizontal, color: '#85c8f9', values: trace(frames, 'motion'), x },
      {
        name: 'Pitch',
        icon: ChartSpline,
        color: colors.speech,
        values: pitch.map((v) => v || NaN),
        x: (i) => i / 50,
      },
      { name: 'Brow', icon: Eye, color: '#c8b1ff', values: trace(frames, 'brow'), x },
      { name: 'Width', icon: MoveHorizontal, color: '#eea1ca', values: trace(frames, 'spread'), x },
      { name: 'Accel.', icon: Activity, color: '#a5dffe', values: trace(frames, 'acceleration'), x },
      { name: 'Jerk', icon: ChartSpline, color: '#b4b6ff', values: trace(frames, 'jerk'), x },
    ]
    return all.filter((a) => a.values.some(Number.isFinite))
  }, [frames, levels, pitch])
  const windowSize = duration / zoom
  // Keep the playhead in a stable window while scrubbing or playing back.
  const [anchor, pan] = useState(0)
  const start = zoom === 1 ? 0 : clamp(anchor, 0, duration - windowSize),
    end = start + windowSize
  useEffect(() => {
    if (time < start - 0.001 || time > end + 0.001)
      pan(clamp(time - windowSize * 0.4, 0, duration - windowSize))
  }, [time, start, end, windowSize, duration])
  function resize(z: number) {
    pan(Math.max(0, time - duration / z / 2))
    setZoom(z)
  }
  const pos = (t: number) => (100 * (t - start)) / windowSize + '%'
  const visible = events.filter((m) => !m.dismiss && m.end >= start && m.t <= end)
  const labels = [0, 0.25, 0.5, 0.75, 1]
  const shown = expanded ? tracks : tracks.slice(0, 4)
  const closest = frames[frameAt(frames, time)]
  const frame = closest && Math.abs(closest.t - time) <= 0.2 ? closest : undefined
  return (
    <section className="timeline pane">
      <div className="row spread">
        <h3>Behavioral timeline</h3>
        <div className="flex">
          {tracks.length > 0 && (
            <button className="link" onClick={() => setExpanded(!expanded)}>
              {tracks.length > 4
                ? expanded
                  ? 'Fewer tracks'
                  : 'All tracks'
                : expanded
                  ? 'Hide values'
                  : 'Show values'}
            </button>
          )}
          <button
            aria-label="Zoom out"
            className="icon"
            disabled={zoom <= 1}
            onClick={() => resize(zoom / 2)}
          >
            <ZoomOut />
          </button>
          <span className="mono">{zoom}×</span>
          <button
            className="icon"
            aria-label="Zoom in"
            disabled={windowSize < 1 || zoom >= 128}
            onClick={() => resize(zoom * 2)}
          >
            <ZoomIn />
          </button>
        </div>
      </div>
      {chapters.length > 0 && (
        <div className="chapters row">
          {chapters
            .filter((c, i) => !i || chapters[i - 1].key !== c.key)
            .map((c) => (
              <button key={c.t} onClick={() => seek(c.t)}>
                {prompts[c.key].title}
              </button>
            ))}
        </div>
      )}
      <div className="plot">
        <div className="track-labels">
          <span />
          <span>
            <Flag size={15} />
            Events
          </span>
          {shown.map((t) => (
            <span key={t.name}>
              <t.icon color={t.color} size={15} />
              {t.name}
            </span>
          ))}
        </div>
        <div className="graphs">
          <div className="ruler">
            {labels.map((f) => (
              <time key={f}>{fmt(start + windowSize * f, windowSize < 5 ? 2 : 1)}</time>
            ))}
          </div>
          <div className="markers">
            {visible.map((m, i) => (
              <button
                key={i}
                aria-label={m.kind + ' at ' + fmt(m.t, 2)}
                title={m.kind + ' · ' + fmt(m.t, 2)}
                style={{
                  left: pos(Math.max(m.t, start)),
                  width: pos(start + Math.min(end, m.end) - Math.max(start, m.t)),
                  background: markColor(m.kind),
                  top: 5 + 7 * (i % 3),
                }}
                onClick={() => select(m)}
              />
            ))}
          </div>
          {shown.map((t) => (
            <Trace track={t} start={start} end={end} key={t.name} />
          ))}
          <div className="needle" style={{ left: pos(clamp(time, start, end)) }} />
          <input
            aria-label="Seek on timeline"
            className="graph-seek"
            type="range"
            min={start}
            max={end}
            step=".001"
            value={clamp(time, start, end)}
            onChange={(e) => seek(Number(e.target.value))}
          />
        </div>
      </div>
      {zoom > 1 && (
        <input
          type="range"
          aria-label="Pan timeline"
          min={0}
          max={duration - windowSize}
          value={start}
          step=".01"
          onChange={(e) => {
            const v = Number(e.target.value)
            pan(v)
            seek(v + windowSize / 2)
          }}
        />
      )}
      {expanded && frame && (
        <div className="frame-readings row">
          <time>{fmt(time, 3)}</time>
          {(
            [
              ['Audio', levels[Math.floor(time * 100)], ' RMS'],
              ['Eyes', frame.eye, ''],
              ['Mouth', frame.lip, ''],
              ['Brow to lid', frame.brow, ''],
              ['Mouth width', frame.spread, ''],
              ['Head', frame.motion, ' height/s'],
              ['Wrists', frame.speed, ' height/s'],
              ['Accel.', frame.acceleration, ' height/s²'],
              ['Jerk', frame.jerk, ' height/s³'],
              ['Pitch', pitch[Math.floor(time * 50)] || undefined, ' Hz'],
            ] as const
          ).map(([name, value, unit]) =>
            value == null ? null : (
              <span key={name}>
                {name}{' '}
                <b>
                  {value.toFixed(name === 'Pitch' ? 0 : 3)}
                  {unit}
                </b>
              </span>
            ),
          )}
        </div>
      )}
      <small>
        {expanded &&
          tracks.some((x) => x.name === 'Width') &&
          'The Eyes track shows eyelid opening. Brow and Width show brow-to-lid distance and mouth width relative to the span between outer eye corners. '}
        {tracks.length
          ? 'Drag across a track to seek. Each trace uses its own scale.'
          : 'No continuous signals available. Use the player to add observations.'}
      </small>
    </section>
  )
}
