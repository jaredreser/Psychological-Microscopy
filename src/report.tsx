import { HistoryDetail } from './history-detail'
import { trackingReport } from './tracking'
import { studyAdvice, evidenceExport, millis } from './study-results'
import { repairAdvice, spans } from './patterns'
import { useMemo, useState } from 'react'
import {
  Activity,
  BookOpen,
  Clock,
  Download,
  FileJson,
  FileText,
  History,
  Info,
  ListVideo,
  Play,
  Printer,
  ScanFace,
  ShieldCheck,
  Table2,
  Trash2,
} from 'lucide-react'
import { type Summary, type Session, type Context, download } from './session'
import { fmt, q, metrics, type Mark, type Frame } from './signals'
import {
  type Observation,
  summary,
  promptComparison,
  compare,
  contextAdvice,
  observations,
  episodes,
  segments,
  readback,
} from './insights'
import { ContextFields, Modal } from './common'
import { markColor } from './timeline'
import { Coach } from './coach'
type Open = (t: number, m?: Mark) => void
type ReportProps = { session: Session; history: Summary[]; open: Open; context: (c: Context) => void }
export const dateLabel = (v: string) =>
  new Date(v).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
type Baseline = ReturnType<typeof compare>
function HistoryChart({ rows, series }: Baseline) {
  const [field, select] = useState('')
  const [id, choose] = useState('')
  const choices = rows.filter((row) => row.base != null && row.now != null)
  const row = choices.find((x) => x.key === field) ?? choices[0]
  if (!row) return null
  const active = series.find((s) => s.id === id) ?? series.at(-1)!
  const value = active.measures[row.key]
  const ceiling = Math.max(row.high, row.now!) || 1
  return (
    <div className="history-chart">
      <select aria-label="Chart measure" value={row.key} onChange={(e) => select(e.target.value)}>
        {choices.map((x) => (
          <option key={x.key}>{x.key}</option>
        ))}
      </select>
      <div className="bars" role="group" aria-label="Sessions from oldest to most recent">
        {series.map((s) => {
          const v = s.measures[row.key]
          const label = dateLabel(s.date) + ' · ' + (v ?? 'Unavailable')
          return (
            <button
              key={s.id}
              title={label}
              aria-label={label}
              onClick={() => choose(s.id)}
              aria-pressed={active.id === s.id}
            >
              {v == null ? (
                <span>—</span>
              ) : (
                <i style={{ height: Math.max(2, (100 * v) / ceiling) + '%' }} />
              )}
            </button>
          )
        })}
        <div className="median-rule" style={{ bottom: (row.base! * 100) / ceiling + '%' }} />
      </div>
      <small className="flex spread">
        <span>Oldest</span>
        <span>Dashed line · median {row.base}</span>
        <span>Here</span>
      </small>
      <div className="chart-value" aria-live="polite">
        <b>{value ?? '—'}</b>{' '}
        <small>
          {dateLabel(active.date)} · {active.name}
        </small>
      </div>
    </div>
  )
}
export function Reference({ item, history }: { item: Summary; history: Summary[] }) {
  const result = compare(item, history)
  const { n, rows } = result
  const shifted = rows.filter(
    (x) => x.diff != null && x.now != null && (x.now < x.low || x.now > x.high),
  )
  return (
    <div className="pane stack reference">
      <h3>
        <History /> Personal baseline
      </h3>
      {item.kind === 'Sample' ? (
        <p>
          This example shows how session measures are calculated. Only your own saved sessions can form a
          baseline.
        </p>
      ) : n < 3 ? (
        <p>
          {n} of 3 earlier sessions available. Save {3 - n} more{' '}
          {item.protocol || item.kind.toLowerCase()} {n === 2 ? 'summary' : 'summaries'} before your next
          comparison. Repeat the same task with similar lighting and sound.
        </p>
      ) : (
        <p>
          Comparing with the median of {n} previous {item.protocol || item.kind.toLowerCase()} sessions.
          Only measures available at least three times are compared. A change in the task or recording
          quality can change the result.
        </p>
      )}
      <HistoryChart {...result} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Here</th>
              <th>Median</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {rows
              .filter((x) => item.protocol !== 'Visual tracking' || x.now != null || x.base != null)
              .map(({ key, now, base, diff }) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{now ?? '—'}</td>
                  <td>{base ?? '—'}</td>
                  <td className={diff ? 'delta' : ''}>
                    {diff != null && diff > 0 ? '+' : ''}
                    {diff ?? '—'}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {shifted.length > 0 && (
        <div>
          <strong>Outside your recent range</strong>
          {shifted.map((x) => (
            <p key={x.key}>
              {x.key} was {x.now}. Your previous {x.n} values ranged from {x.low} to {x.high}.
            </p>
          ))}
          <small>This is a descriptive difference. It cannot tell you the cause.</small>
        </div>
      )}
      <HistoryDetail item={item} history={history} />
      <small>— means insufficient evidence. Rates from short clips can vary widely.</small>
    </div>
  )
}
function SegmentTable({ session, open }: { session: Session; open: Open }) {
  const r = session.result,
    parts = segments(r, session.chapters).filter((p) => !['count', 'scene', 'prepare'].includes(p.key))
  if (session.study?.type === 'tracking' || !parts.length) return null
  const reading = parts.find((p) => p.key === 'reading')
  const diffs = reading?.words.length ? readback(reading.words) : []
  return (
    <div className="pane stack">
      <h3>
        <Clock /> {session.chapters.length ? 'Prompt comparison' : 'Timing across the recording'}
      </h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Section</th>
              <th>WPM</th>
              <th>Quiet</th>
              <th>Restarts</th>
              {session.chapters.length > 0 && (
                <>
                  <th>First sound</th>
                  <th>Voicing</th>
                  <th>First word</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {parts.map((p) => (
              <tr key={p.t}>
                <td>
                  <button className="link" onClick={() => open(p.t)}>
                    <Play size={12} />
                    {p.label}
                  </button>
                </td>
                <td>{p.pace ?? '—'}</td>
                <td>{p.quiet == null ? '—' : p.quiet + '%'}</td>
                <td>{p.restarts ?? '—'}</td>
                {session.chapters.length > 0 && (
                  <>
                    <td>{millis(p.delay)}</td>
                    <td>{millis(p.voiced)}</td>
                    <td>{millis(p.firstWord)}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <small>
        WPM includes pauses. Restarts count transcript repeats. Quiet time covers interior gaps.{' '}
        {session.chapters.length > 0 &&
          'First sound includes noises. Voicing needs 60 ms of periodic sound. First word skips common fillers. All three can include time spent reading.'}
      </small>
      {reading && !!reading.words.length && (
        <details>
          <summary>Read-aloud differences ({diffs.length})</summary>
          <p>Check each difference against the recording. The transcript can miss or change words.</p>
          <div className="row">
            {diffs.map((step, i) => (
              <button key={i} onClick={() => open(Math.max(0, step.t - 0.2))}>
                {step.expected || '∅'} → {step.heard || '∅'} · {fmt(step.t, 1)}
              </button>
            ))}
          </div>
        </details>
      )}
    </div>
  )
}
export function Report({ session, history, open, context }: ReportProps) {
  const r = session.result,
    measures = metrics(r)
  const visual =
    session.study?.type === 'tracking' ? trackingReport(r, session.chapters, session.study) : null
  const insights: Observation[] = [
      studyAdvice(session),
      promptComparison(session, history),
      repairAdvice(r, session.chapters),
      ...(session.study?.type === 'tracking' ? [] : observations(session)),
    ].filter((x): x is NonNullable<typeof x> => x != null),
    advice = contextAdvice(session.context)
  const groups = spans(r, session.chapters).flatMap((p) =>
    episodes(r.events.filter((e) => e.t >= p.t && e.end <= p.end)),
  )
  const reflections = r.events.filter((m) => !m.dismiss && (m.note || m.reflection || m.repair))
  const counts = Array.from(new Set(reflections.map((m) => m.reflection).filter(Boolean)))
  return (
    <div className="stack report">
      <div className="row spread">
        <div>
          <div className="eyebrow">Honest mirror</div>
          <h2>What stood out</h2>
        </div>
        <button className="print" onClick={() => window.print()}>
          <Printer size={16} /> Print report
        </button>
      </div>
      <div className="notice">
        <Info />
        {session.kind === 'Sample'
          ? 'This is a simulation. The face is animated and the speech is synthesized. '
          : ''}
        These observations describe this recording only. They cannot establish honesty, intent, brain
        injury, age, cognitive decline, or a mental health condition.
      </div>
      <div className="stat-grid">
        {(visual
          ? ([
              ['Face coverage', measures['Face coverage (%)'], '%'],
              ['Calibration check', visual.valid ? visual.checks : null, ' / 3'],
              [
                'Direction estimates',
                visual.valid
                  ? visual.rows.filter((x) => x.key !== 'validate' && x.estimate != null).length
                  : null,
                ' / 8',
              ],
              [
                'Moving target',
                visual.valid ? visual.trace.filter((x) => x.value != null).length : null,
                ' / 20',
              ],
            ] as const)
          : ([
              ['Quiet time', measures['Quiet time (%)'], '%'],
              ['Median gap', measures['Median gap (ms)'], ' ms'],
              ['Words / min', measures['Words / min'], ''],
              ['Face coverage', measures['Face coverage (%)'], '%'],
            ] as const)
        ).map(([title, x, unit]) => (
          <div className="pane" key={title}>
            <small>{title}</small>
            <strong>{x == null ? '—' : x + unit}</strong>
          </div>
        ))}
      </div>
      <div className="report-columns">
        <div className="stack">
          {insights.map(({ title, body, tryThis, mark, at }) => (
            <article className="pane stack finding" key={title}>
              <div className="row spread">
                <h3>{title}</h3>
                {(mark || at != null) && (
                  <button className="link mono" onClick={() => open(mark?.t ?? at!, mark)}>
                    <Play size={13} />
                    {fmt(mark?.t ?? at!, 2)}
                  </button>
                )}
              </div>
              <p>{body}</p>
              <p className="try">
                <b>Try this</b>
                {tryThis}
              </p>
            </article>
          ))}
          {session.study?.type !== 'tracking' && (
            <div className="pane stack">
              <h3>
                <Activity /> Continuity and repair
              </h3>
              <p>
                {groups.length
                  ? 'Speech and movement overlapped or occurred within 450 ms of one another. Compare normal and slow playback. Check shifted timing in Patterns → Face & voice. Did you resume the same gesture or start a new one?'
                  : 'No close pair of speech and movement events to review. Try a longer clip with both hands in view.'}
              </p>
              {groups.slice(0, 5).map((arr, i) => (
                <div className="sequence" key={i}>
                  {arr.map((m, j) => (
                    <button className="link" key={j} onClick={() => open(m.t, m)}>
                      <i style={{ background: markColor(m.kind) }} />
                      <time>{fmt(m.t, 2)}</time>
                      {m.kind}
                    </button>
                  ))}
                </div>
              ))}
              <small>
                Exploratory lens based on iterative updating. Coincidence in time is not evidence of
                unconscious intent.
              </small>
            </div>
          )}
          <SegmentTable session={session} open={open} />
        </div>
        <div className="stack">
          {reflections.length > 0 && (
            <article className="pane stack reflections">
              <h3>
                <FileText />
                What you remember
              </h3>
              <small>From your own notes. Only you can say what you were doing at these moments.</small>
              {counts.length > 0 && (
                <div className="row">
                  {counts.map((x) => (
                    <span key={x}>
                      {x} · {reflections.filter((m) => m.reflection === x).length}
                    </span>
                  ))}
                </div>
              )}
              {reflections.map((m, i) => (
                <div key={i}>
                  <button className="link" onClick={() => open(m.t, m)}>
                    <Play size={12} />
                    <time>{fmt(m.t, 2)}</time>
                    {m.kind}
                  </button>
                  {m.reflection && <strong>{m.reflection}</strong>}
                  {m.repair && (
                    <p>
                      {[
                        m.repair,
                        m.outcome,
                        m.returnAt != null ? 'Marked return at ' + fmt(m.returnAt, 2) : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                  {m.note && <p>{m.note}</p>}
                </div>
              ))}
            </article>
          )}
          <div className="pane stack">
            <h3>
              <BookOpen /> Your context
            </h3>
            <p>
              {advice.length
                ? 'Based on what you entered.'
                : 'Add information about this take to choose a follow-up exercise. Only you supply this context.'}
            </p>
            <details>
              <summary>
                {Object.values(session.context).some(Boolean) ? 'Review context' : 'Add context'}
              </summary>
              <ContextFields context={session.context} update={context} />
            </details>
            {advice.map((text) => (
              <div className="notice" key={text}>
                {text}
              </div>
            ))}
          </div>
          <Reference
            item={{ ...summary(session), tags: history.find((h) => h.id === session.id)?.tags }}
            history={history}
          />
          {session.study?.type !== 'tracking' && <Coach session={session} />}
          <div className="pane stack">
            <h3>
              <ShieldCheck /> What to check
            </h3>
            <p>
              {visual
                ? 'A dash means there was too little usable information. Check the replay for camera movement or reflections. Even a clear recording cannot assess an injury.'
                : 'Verify events in the original audio. Dismiss tracking errors and correct the transcript before saving a baseline.'}
            </p>
            <p>
              New or worsening changes in speech, movement, memory, or mood deserve professional
              attention. Sudden weakness, confusion, or trouble speaking can be an emergency. Seek
              immediate medical care.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
const fields = [
  ['motion', 'Nose speed', 'height/s'],
  ['eye', 'Eye opening', 'ratio'],
  ['lip', 'Lip opening', 'ratio'],
  ['spread', 'Mouth width', 'ratio'],
  ['brow', 'Brow height', 'ratio'],
  ['speed', 'Mean wrist speed', 'height/s'],
  ['acceleration', 'Mean wrist acceleration magnitude', 'height/s²'],
  ['jerk', 'Mean wrist jerk magnitude', 'height/s³'],
] as const
export function DataPanel({ session, open }: { session: Session; open: Open }) {
  const r = session.result
  const stats = useMemo(() => {
    const values = fields.map(([k, label, u]) => ({
      label,
      u,
      v: r.frames.flatMap((f) => (f[k] == null ? [] : [f[k] as number])),
    }))
    return [
      ...values,
      { label: 'Estimated pitch', u: 'Hz', v: r.pitch.filter(Boolean) },
      {
        label: 'Audio level',
        u: 'dBFS',
        v: r.levels.map((x) => 20 * Math.log10(Math.max(x, 0.000001))),
      },
    ].map(({ label, u, v }) => ({
      label,
      u,
      n: v.length,
      stats: [0.1, 0.5, 0.9].map((p) => (v.length ? q(v, p).toFixed(3) : '—')),
    }))
  }, [r])
  return (
    <section className="stack">
      <div className="pane stack">
        <div className="row spread">
          <h3>
            <ScanFace /> Signal measurements
          </h3>
          <small>
            {r.frames.length.toLocaleString()} decoded frames ·{' '}
            {(r.frames.length / r.duration).toFixed(1)} fps on average
          </small>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {['Signal', 'Units', 'Samples', '10th percentile', 'Median', '90th percentile'].map(
                  (t) => (
                    <th key={t}>{t}</th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {stats.map(({ label, u, n, stats }) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{u}</td>
                  <td>{n}</td>
                  {stats.map((x, i) => (
                    <td key={i}>{x}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <small>
          Positions use the video frame, so camera motion matters. Distances use frame height. Wrist
          derivatives use a local 400 ms fit and can magnify tracking jitter. Pitch uses periodic audio
          windows only. A dash means unavailable.
        </small>
      </div>
      <SegmentTable session={session} open={open} />
      <div className="pane stack">
        <h3>
          <ListVideo /> Event log
        </h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Start</th>
                <th>End</th>
                <th>Duration</th>
                <th>Event</th>
                <th>Status</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {r.events.map((m, i) => (
                <tr key={i}>
                  <td>
                    <button className="link mono" onClick={() => open(m.t, m)}>
                      {fmt(m.t, 3)}
                    </button>
                  </td>
                  <td>{fmt(m.end, 3)}</td>
                  <td>{Math.round(1000 * (m.end - m.t))} ms</td>
                  <td>{m.kind}</td>
                  <td>{m.dismiss ? 'Dismissed' : 'Included'}</td>
                  <td>
                    {[
                      m.reflection,
                      m.repair,
                      m.outcome,
                      m.returnAt != null ? 'Return ' + fmt(m.returnAt, 2) : null,
                      m.note,
                    ]
                      .filter(Boolean)
                      .join(' · ') || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!r.events.length && <p>No events yet.</p>}
      </div>
    </section>
  )
}
export function ExportPanel({ session, close }: { session: Session; close: () => void }) {
  const r = session.result
  const base = 'microscopy-' + session.date.slice(0, 10)
  const saveJSON = () =>
    download(
      JSON.stringify(
        {
          ...summary(session),
          chapters: session.chapters,
          events: r.events,
          words: r.words,
          warnings: r.warnings,
          observations: [
            studyAdvice(session),
            repairAdvice(r, session.chapters),
            ...(session.study?.type === 'tracking' ? [] : observations(session)),
          ].filter(Boolean),
          analysis: evidenceExport(session),
        },
        null,
        2,
      ),
      'application/json',
      base + '.json',
    )
  const saveCSV = () => {
    const v = (f: Frame) => fields.map(([key]) => f[key] ?? '')
    const rows = r.frames.map((f) =>
      [f.t, ...v(f), r.levels[Math.floor(f.t * 100)] ?? '', r.pitch[Math.floor(f.t * 50)] || ''].join(
        ',',
      ),
    )
    download(
      [
        'time_sec,nose_speed,eye_ratio,lip_ratio,mouth_width_ratio,brow_height_ratio,wrist_speed,wrist_acceleration,wrist_jerk,audio_rms,pitch_hz',
        ...rows,
      ].join('\n'),
      'text/csv',
      base + '-frames.csv',
    )
  }
  return (
    <Modal title="Export session" close={close}>
      <p>
        Downloads can contain personal data. Keep these files private. Session context and raw landmark
        coordinates, listener feedback and draft text are excluded. JSON includes exercise results.
        Spoken text can appear in the transcript.
      </p>
      <button onClick={saveJSON}>
        <FileJson />
        Report, events, notes & transcript · JSON
      </button>
      <button onClick={saveCSV}>
        <Table2 />
        Frame measurements · CSV
      </button>
      {r.words.length > 0 && (
        <button
          onClick={() =>
            download(
              r.words.map((w) => fmt(w.t, 3) + ' ' + w.text).join('\n'),
              'text/plain',
              base + '-words.txt',
            )
          }
        >
          <FileText />
          Timed transcript · TXT
        </button>
      )}
      {['Recording', 'Interview'].includes(session.kind) && (
        <a className="button" download={base} href={session.src}>
          <Download />
          Original camera recording
        </a>
      )}
    </Modal>
  )
}

export function HistoryPage({
  history,
  update,
  start,
}: {
  history: Summary[]
  update: (list: Summary[]) => void
  start: () => void
}) {
  const [selection, select] = useState<string>()
  const selected = history.find((h) => h.id === selection)
  const [trash, remove] = useState<Summary>()
  return (
    <div className="page stack">
      <div>
        <div className="eyebrow">On this device</div>
        <h1>Saved sessions</h1>
        <p>
          This browser stores titles, dates, tasks, duration and overall and per-prompt measures. Sleep,
          energy and stress are optional. Recordings, listener feedback, notes, drafts and transcripts
          are excluded.
        </p>
      </div>
      {history.length === 0 ? (
        <div className="pane stack no-history">
          <History size={30} />
          <h2>No saved sessions yet</h2>
          <p>Analyze a recording, then choose Save summary to start building a personal baseline.</p>
          <button className="primary" onClick={start}>
            Go to workspace
          </button>
        </div>
      ) : (
        <div className="stack">
          {history.map((h) => (
            <div className="pane" key={h.id}>
              <div className="flex spread">
                <button className="history-row plain" onClick={() => select(h.id)}>
                  <span>
                    <strong>{h.name}</strong>
                    <small>
                      {dateLabel(h.date)} · {h.protocol || h.kind} · {fmt(h.duration, 0)}
                      {h.tags ? ' · Context saved' : ''}
                    </small>
                  </span>
                </button>
                <button className="icon" aria-label={'Delete ' + h.name} onClick={() => remove(h)}>
                  <Trash2 />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {selected && (
        <Modal title={selected.name} wide close={() => select(undefined)}>
          <p>{dateLabel(selected.date)}</p>
          <Reference item={selected} history={history} />
          {selected.tags && (
            <button
              onClick={() => {
                const { tags, ...without } = selected
                update(history.map((h) => (h.id === selected.id ? without : h)))
              }}
            >
              Remove saved context only
            </button>
          )}
        </Modal>
      )}
      {trash && (
        <Modal title="Delete saved summary?" close={() => remove(undefined)}>
          <p>
            {trash.name} · {dateLabel(trash.date)} will be removed from this browser and future
            baselines.
          </p>
          <button
            className="danger"
            onClick={() => {
              update(history.filter((x) => x.id !== trash.id))
              remove(undefined)
            }}
          >
            <Trash2 />
            Delete summary
          </button>
        </Modal>
      )}
    </div>
  )
}
