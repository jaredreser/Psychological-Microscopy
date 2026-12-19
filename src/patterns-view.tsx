import { useMemo, useState } from 'react'
import { AudioLines, Rewind, Timer, Play, Activity, Layers, ScanFace } from 'lucide-react'
import { fmt, median } from './signals'
import { coordination, pauseReview, repairReview } from './patterns'
import { type Session } from './session'
import { ExerciseReport, type Open } from './exercise-report'
import type { Study } from './exercises'
import { millis } from './study-results'
import { episodes } from './insights'
import { markColor } from './timeline'
type Props = { s: Session; open: Open }
function Pauses({ s, open }: Props) {
  const list = pauseReview(s.result, s.chapters)
  const [filter, choose] = useState('')
  const groups = Array.from(new Set(list.map((x) => x.kind)))
    .map((kind) => {
      const gaps = list.filter((x) => x.kind === kind)
      return {
        kind,
        n: gaps.length,
        ms: median(gaps.map((x) => x.ms)),
        total: gaps.reduce((a, b) => a + b.ms, 0),
      }
    })
    .sort((a, b) => b.total - a.total)
  const all = groups.reduce((n, g) => n + g.total, 0)
  const shown = list.filter((x) => !filter || x.kind === filter)
  return (
    <div className="stack">
      <article className="pane stack">
        <h3>
          <Timer />
          Where the pauses fall
        </h3>
        <p>
          {!list.length
            ? 'No interior quiet gaps to place. Try a longer recording in a quiet room.'
            : list.length +
              ' quiet gaps cover ' +
              (all / 1000).toFixed(2) +
              ' seconds. Select a bar to inspect those moments.'}
        </p>
        {groups.length > 0 && (
          <div className="pause-bars">
            {groups.map((g) => (
              <button
                key={g.kind}
                aria-pressed={filter === g.kind}
                className="plain"
                onClick={() => choose(g.kind === filter ? '' : g.kind)}
              >
                <span>
                  {g.kind} <small>· {g.n}</small>
                </span>
                <b>
                  <i style={{ width: (100 * g.total) / groups[0].total + '%' }} />
                </b>
                <time>{(g.total / 1000).toFixed(2)} s</time>
                <small>Median {g.ms} ms</small>
              </button>
            ))}
          </div>
        )}
        <small>
          Bars show total quiet time. Prompt changes, breaks inside estimated word timings and nearby
          repair cues take priority over punctuation. Unclear locations need a transcript or a closer
          listen. Words and punctuation may be wrong.
        </small>
      </article>
      {!!list.length && (
        <article className="pane stack">
          <div className="row spread">
            <h3>
              <AudioLines />
              {filter || 'Pause locations'} · {shown.length}
            </h3>
            {filter && (
              <button className="link" onClick={() => choose('')}>
                Show all gaps
              </button>
            )}
          </div>
          {shown.map(({ mark, kind, context, ms, task }) => (
            <div className="pause-row" key={mark.t}>
              <button className="link" onClick={() => open(mark.t, mark)}>
                <Play size={14} />
                <time>{fmt(mark.t, 2)}</time>
              </button>
              <div>
                <strong>{context || kind}</strong>
                <small>
                  {task}
                  {context ? ' · ' + kind : ''}
                  {mark.reflection ? ' · ' + mark.reflection : ''}
                </small>
              </div>
              <time>{ms} ms</time>
            </div>
          ))}
          <p className="try">
            <b>Try this</b>Pick a gap in the middle of an idea. Mark whether you were planning, taking a
            breath, searching for a word or deliberately pausing. Repeat the idea with a planned pause.
          </p>
        </article>
      )}
    </div>
  )
}
function Repairs({ s, open }: Props) {
  const rows = repairReview(s.result, s.chapters)
  const accepted = rows.filter((x) => x.mark.repair === 'Restart' || x.mark.repair === 'Clarification')
  const timed = accepted.flatMap((x) => (x.returnMs == null ? [] : [x.returnMs]))
  return (
    <div className="stack">
      <div className="pane stack">
        <h3>
          <Rewind />
          How did the thought continue?
        </h3>
        <p>
          Review a flag, label what happened, then pause the recording where you picked up the idea
          again. A repeated word can also be intentional.
        </p>
        <div className="mini-stats">
          <div>
            <b>{rows.length}</b>Review points
          </div>
          <div>
            <b>{accepted.length}</b>Repairs you confirmed
          </div>
          <div>
            <b>{accepted.filter((x) => x.mark.outcome === 'Same thought').length}</b>Same thought
          </div>
          <div>
            <b>{millis(timed.length ? median(timed) : null)}</b>Median marked return · {timed.length}{' '}
            timed
          </div>
        </div>
        <small>
          Next word means time from the end of a flag to the next estimated word. Your return is timed
          from the beginning of the flag. The two measure different things.
        </small>
        {!rows.length && (
          <p>
            No repair candidates here. Add a note in Review to mark a missed attempt, or run English
            transcription.
          </p>
        )}
      </div>
      {rows.map(({ mark, task, left, center, right, next, gapMs, returnMs }, i) => (
        <article className="pane stack repair-row" key={i}>
          <div className="row spread">
            <strong>
              {mark.kind} · {fmt(mark.t, 2)}
            </strong>
            <small>{task}</small>
          </div>
          <div className="word-window">
            <span>{left || '…'}</span> <mark>{center || 'Audio break'}</mark> <span>{right || '…'}</span>
          </div>
          <div className="row">
            <button className="link" onClick={() => open(mark.t, mark)}>
              <Play size={14} />
              Review repair
            </button>
            {next != null && (
              <button className="link" onClick={() => open(next, mark)}>
                Next word · {millis(gapMs)}
              </button>
            )}
            {returnMs != null && (
              <button className="link" onClick={() => open(mark.returnAt!, mark)}>
                Your return · {returnMs} ms
              </button>
            )}
          </div>
          <small>
            {[mark.repair || 'Unreviewed', mark.outcome, mark.reflection].filter(Boolean).join(' · ')}
          </small>
        </article>
      ))}
    </div>
  )
}
function Coordination({ s, open }: Props) {
  const rows = useMemo(() => coordination(s.result, s.chapters), [s.result, s.chapters])
  const [t, set] = useState<number>()
  const part = rows.find((x) => x.t === t) ?? rows[0]
  if (!part) return <p>Record a speaking prompt to compare these signals.</p>
  const shift = part.timing
  const combined = episodes(s.result.events.filter((e) => e.t >= part.t && e.end <= part.end))
  return (
    <div className="stack">
      <div className="pane stack">
        <div className="row spread">
          <h3>
            <ScanFace />
            Face and voice together
          </h3>
          {rows.length > 1 && (
            <select
              aria-label="Choose a task"
              value={part.t}
              onChange={(e) => set(Number(e.target.value))}
            >
              {rows.map((x) => (
                <option key={x.t} value={x.t}>
                  {x.label}
                </option>
              ))}
            </select>
          )}
        </div>
        <p>
          How closely do the lips and audio move together? Compare the recorded timing with the same
          audio shifted in time.
        </p>
        <div className="mini-stats">
          <div>
            <b>{part.synchronous ?? '—'}</b>Lip and audio correlation
          </div>
          <div>
            <b>{part.offsetMedian ?? '—'}</b>Median of 39 shifts
          </div>
          <div>
            <b>{part.face}%</b>Usable face frames
          </div>
          <div>
            <b>{millis(part.blinkMs)}</b>Median blink candidate
          </div>
        </div>
        <small>
          Correlation ranges from −1 to 1. Positive values mean louder audio tends to coincide with more
          open lips. Estimates require enough movement, sound and usable frames. The shared timing can
          also reflect recording delay.
        </small>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Lip opening</th>
                <th>Mouth width</th>
                <th>Brow height</th>
                <th>Pitch (Hz)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x.t}>
                  <td>
                    <button className="link" onClick={() => open(x.t)}>
                      <Play size={12} />
                      {x.label}
                    </button>
                  </td>
                  <td>{x.lip ?? '—'}</td>
                  <td>{x.spread ?? '—'}</td>
                  <td>{x.brow ?? '—'}</td>
                  <td>{x.pitch ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <small>
          Each range spans the 10th to 90th percentile. Lip opening is relative to mouth width. Mouth
          width and brow-to-lid distance use the span between outer eye corners. Lighting, head rotation
          and speech affect these ratios.
        </small>
      </div>
      <article className="pane stack">
        <h3>
          <Activity />
          Would the blinks line up anyway?
        </h3>
        {shift ? (
          <>
            <p>
              {shift.seen} groups of blinks and speech events occurred within 450 ms. In{' '}
              {shift.atLeast.toLocaleString()} of {shift.n.toLocaleString()} alternative alignments,
              there were at least as many groups.
            </p>
            <div className="shift-comparison">
              <span>{Math.round((100 * shift.atLeast) / shift.n)}% of shifts</span>
              <b>
                <i style={{ width: (100 * shift.atLeast) / shift.n + '%' }} />
              </b>
            </div>
            <p>
              Typical shifted count · {shift.usual}. The comparison moves all {shift.blinks} blinks
              together within this task and keeps the {shift.anchors} speech events fixed.
            </p>
            <small>
              Nearby shifts overlap. This percentage is a timing check, not a probability of a cause or a
              statistical significance test.
            </small>
          </>
        ) : (
          <p>
            Insufficient evidence for a timing check. Use at least six seconds of steady face and audio
            tracking with two blink candidates and two speech events in the same task.
          </p>
        )}
      </article>
      <article className="pane stack">
        <h3>
          <Layers />
          Speech and movement sequences
        </h3>
        <p>
          Review nearby events in order. These sequences can include wrists and mouth movements as well
          as blinks.
        </p>
        {!combined.length && <small>No close pairs in this part of the recording.</small>}
        {combined.slice(0, 12).map((group, i) => (
          <div className="sequence" key={i}>
            {group.map((m, j) => (
              <button className="link" key={j} onClick={() => open(m.t, m)}>
                <i style={{ background: markColor(m.kind) }} />
                <time>{fmt(m.t, 2)}</time>
                {m.kind}
              </button>
            ))}
          </div>
        ))}
      </article>
    </div>
  )
}
export function Patterns({
  s,
  open,
  change,
  tab,
  set,
}: Props & { change: (value: Study) => void; tab: string; set: (value: string) => void }) {
  const tabs =
    s.study?.type === 'tracking'
      ? ['Exercise']
      : [...(s.study ? ['Exercise'] : []), 'Pauses', 'Repairs', 'Face & voice']
  return (
    <div className="stack pattern-panel">
      <div className="row spread">
        <div>
          <div className="eyebrow">{s.kind === 'Sample' ? 'Synthetic example' : 'Session analysis'}</div>
          <h2>{tab === 'Exercise' ? 'Exercise review' : 'Patterns in this take'}</h2>
        </div>
        {tabs.length > 1 && (
          <div className="pattern-tabs row">
            {tabs.map((x) => (
              <button key={x} aria-pressed={x === tab} onClick={() => set(x)}>
                {x}
              </button>
            ))}
          </div>
        )}
      </div>
      {tab === 'Exercise' ? (
        <ExerciseReport s={s} open={open} change={change} />
      ) : tab === 'Pauses' ? (
        <Pauses s={s} open={open} />
      ) : tab === 'Repairs' ? (
        <Repairs s={s} open={open} />
      ) : (
        <Coordination s={s} open={open} />
      )}
    </div>
  )
}
