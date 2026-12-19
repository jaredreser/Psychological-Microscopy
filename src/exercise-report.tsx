import { useState } from 'react'
import { Check, Focus, ListChecks, Play, ScanEye, ArrowRight, Timer, Sparkles } from 'lucide-react'
import type { Session } from './session'
import {
  factResults,
  recallSummary,
  type Study,
  type Writing,
  type ReturnStudy,
  type Tracking,
  type Recall,
  type Review,
} from './exercises'
import { fmt, type Mark } from './signals'
import { millis, pointResults, returns, studyAdvice } from './study-results'
import { sideLabel, trackingReport } from './tracking'
import { Scene } from './exercise-capture'
export type Open = (t: number, mark?: Mark) => void
type Props = { s: Session; open: Open; change: (value: Study) => void }
function Jump({ t, open, children }: { t: number; open: Open; children?: React.ReactNode }) {
  return (
    <button className="link" onClick={() => open(t)}>
      <Play size={13} />
      {children || fmt(t, 2)}
    </button>
  )
}
function Points({ s, open, change, study }: { study: Writing | ReturnStudy } & Props) {
  const phases = pointResults(study, s.chapters, s.result)
  const [selected, choose] = useState('')
  const active =
    phases.find((p) => p.key === selected) ??
    phases.find((p) => p.key === 'retell' || p.key.startsWith('resume')) ??
    phases[0]
  if (!active) return <p>Finish a speaking prompt to compare ideas.</p>
  const writing = study.type === 'write'
  const original = writing ? study.points.join(' ').split(/\s+/).length : null
  return (
    <>
      {writing && (
        <article className="pane stack">
          <h3>
            <ListChecks />
            From a draft to a shorter explanation
          </h3>
          <p>
            Written draft · {original} words across {study.points.length} points. Each bar shows the
            number of spoken words the transcript captured. A shorter explanation can still carry every
            point.
          </p>
          <div className="phase-bars">
            {phases.map((x) => (
              <div key={x.key}>
                <Jump t={x.start} open={open}>
                  {x.label}
                </Jump>
                <span>
                  <i
                    style={{
                      width:
                        (100 * x.count) / Math.max(1, ...phases.map((m) => m.count), original!) + '%',
                    }}
                  />
                </span>
                <b>{x.count || '—'} words</b>
              </div>
            ))}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Take</th>
                  <th>Length</th>
                  <th>Words / min</th>
                  <th>Quiet</th>
                  <th>Mid-phrase gaps</th>
                  <th>Ideas included*</th>
                </tr>
              </thead>
              <tbody>
                {phases.map((x) => (
                  <tr key={x.key}>
                    <td>{x.label}</td>
                    <td>{x.seconds} s</td>
                    <td>{x.pace ?? '—'}</td>
                    <td>{x.quiet == null ? '—' : x.quiet + '%'}</td>
                    <td>{x.inside ?? '—'}</td>
                    <td>{x.reviewed ? x.covered + ' of ' + x.reviewed : 'Unreviewed'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <small>
            * Only points you’ve reviewed count. Included and revised ideas are combined. Only prompts
            you reach appear in the table. Punctuation and timing are estimated.
          </small>
        </article>
      )}
      <article className="pane stack point-review">
        <div className="row spread">
          <h3>
            <ListChecks />
            Check each idea
          </h3>
          <label className="field">
            Speaking prompt
            <select value={active.key} onChange={(e) => choose(e.target.value)}>
              {phases.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
        </div>
        <p>
          {writing
            ? 'Exact wording can change. Look for the meaning of each idea, even when the words differ.'
            : 'Listen for each step in this part of the routine. A cue word can occur before or after the actual idea.'}{' '}
          Matching words are only leads for replay.
        </p>
        <div className="row spread">
          <Jump open={open} t={active.start}>
            Review this prompt
          </Jump>
          <small aria-live="polite">
            {active.reviewed} / {active.expected.length} checked · {active.covered} included or revised
          </small>
        </div>
        {active.expected.map((p) => (
          <div className="point-row" key={p.id}>
            <span className="point-no">{String(p.i + 1).padStart(2, '0')}</span>
            <div>
              <strong>{p.point}</strong>
              <small>
                {p.words.length
                  ? 'Matching words · ' + p.words.join(', ')
                  : active.count
                    ? 'No matching words found'
                    : 'No words available for matching'}
              </small>
            </div>
            {p.t != null ? <Jump open={open} t={p.t} /> : <small>—</small>}
            <select
              aria-label={'Review point ' + (p.i + 1)}
              value={p.checked ?? ''}
              onChange={(e) => {
                const checks: Review = { ...study.checks }
                if (!e.target.value) delete checks[p.id]
                else checks[p.id] = e.target.value as Review[string]
                change({ ...study, checks })
              }}
            >
              <option value="">Unreviewed</option>
              {['Included', 'Revised', 'Omitted'].map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </div>
        ))}
        {!active.count && (
          <small>
            Use the recording to review manually. If speech recognition is available, you can also run it
            in Review → Transcript.
          </small>
        )}
      </article>
    </>
  )
}
function ReturnPanel({ s, study, open }: { s: Session; study: ReturnStudy; open: Open }) {
  const list = returns(study, s.chapters, s.result)
  return (
    <article className="pane stack">
      <h3>
        <Timer />
        From the signal to step three
      </h3>
      <p>
        The clock starts when “Continue” appears. Select a condition, pause the recording at the start of
        the third step, and use “Mark step 3 here”.
      </p>
      {list.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Condition</th>
                <th>Break</th>
                <th>Sound</th>
                <th>Voicing</th>
                <th>Word</th>
                <th>Cue word</th>
                <th>Your mark</th>
              </tr>
            </thead>
            <tbody>
              {list.map((x) => (
                <tr key={x.mode}>
                  <td>
                    <Jump t={x.start} open={open}>
                      {x.label}
                    </Jump>
                  </td>
                  <td>{x.duration ? (x.duration / 1000).toFixed(1) + ' s' : 'None'}</td>
                  <td>{millis(x.delay)}</td>
                  <td>{millis(x.voiced)}</td>
                  <td>{millis(x.word)}</td>
                  <td>
                    {x.candidateTime == null ? (
                      '—'
                    ) : (
                      <Jump t={x.candidateTime} open={open}>
                        {millis(x.candidate)}
                      </Jump>
                    )}
                  </td>
                  <td>
                    {x.at == null ? (
                      '—'
                    ) : (
                      <Jump t={x.at} open={open}>
                        {millis(x.marked)}
                      </Jump>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {list.map((x) => (
        <div className="trial-note" key={x.mode}>
          <div>
            <strong>
              {x.task} · {x.label}
            </strong>
            <p>
              Step 3 · {x.expected}. We looked for “{x.cue}”.
            </p>
            <small>
              Step cues in transcript order · {x.ordered.join(' → ') || 'None found'}
              {x.repeated.length ? ' · Repeated cues for ' + x.repeated.join(', ') : ''}
              {x.earlier.length ? ' · Earlier cues for ' + x.earlier.join(', ') : ''}
            </small>
          </div>
          <Jump open={open} t={x.start}>
            {x.at == null ? 'Find step 3' : 'Review return'}
          </Jump>
        </div>
      ))}
      <small>
        Voicing uses sustained periodic sound. Word timing skips common fillers. A click can count as
        sound. Missing, repeated or out-of-order words can reflect paraphrases or transcript errors.
        Breaks are timed on this device.
      </small>
    </article>
  )
}
function RecallPanel({ s, study, open }: { s: Session; study: Recall; open: Open }) {
  const result = factResults(study)
  const summary = recallSummary(study)
  return (
    <article className="pane stack">
      <h3>
        <Focus />
        What was in the scene?
      </h3>
      <Scene tiles={study.tiles} />
      {result.length > 0 && (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Choices</th>
                <th>Match</th>
                <th>Different</th>
                <th>Unsure</th>
              </tr>
            </thead>
            <tbody>
              {[summary.initial, ...(result.some((x) => x.revisited) ? [summary.final] : [])].map(
                (row, i) => (
                  <tr key={i}>
                    <td>{i ? 'After review' : 'First answer'}</td>
                    <td>{row.matches}</td>
                    <td>{row.mismatches}</td>
                    <td>{row.unsure}</td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>
      )}
      {s.chapters.find((x) => x.key === 'describe') && (
        <div>
          <Jump t={s.chapters.find((x) => x.key === 'describe')!.t} open={open}>
            Replay your free description
          </Jump>
        </div>
      )}
      {result.map((x) => {
        const start = s.chapters.find((c) => c.key === 'fact' + x.i)?.t
        const revised = s.chapters.find((c) => c.key === 'reconsider')?.t
        return (
          <div className="fact-result" key={x.i}>
            <strong>{x.question}</strong>
            <div className="row">
              {start != null ? (
                <Jump open={open} t={start}>
                  {x.original.choice} · {x.original.confidence}%
                </Jump>
              ) : (
                <small>
                  {x.original.choice} · {x.original.confidence}% (no video)
                </small>
              )}
              {x.revisited && (
                <>
                  <ArrowRight size={15} />
                  {revised != null ? (
                    <Jump open={open} t={revised}>
                      {x.final.choice} · {x.final.confidence}%
                    </Jump>
                  ) : (
                    <small>
                      {x.final.choice} · {x.final.confidence}% (no video)
                    </small>
                  )}
                </>
              )}
              <span className={x.correct == null ? '' : x.correct ? 'match' : 'difference'}>
                {x.correct && <Check size={14} />}Scene · {x.answerKey}
              </span>
            </div>
          </div>
        )
      })}
      <small>
        Links show your choices and stated confidence. The least certain choice is revisited first, with
        ties in question order. The comparison uses your selections, independent of the transcript.
        “Unsure” is counted separately. A few choices cannot measure the reliability of your confidence
        or establish honesty.
      </small>
    </article>
  )
}
function Trace({ trace }: { trace: ReturnType<typeof trackingReport>['trace'] }) {
  if (!trace.length) return null
  const y = (v: number) => 64 - v * 40
  const path = (key: 'target' | 'value') =>
    trace
      .map((v, i) => {
        const n = v[key]
        return n == null ? '' : (trace[i - 1]?.[key] == null ? 'M' : 'L') + (12 + i * 30) + ' ' + y(n)
      })
      .join(' ')
  return (
    <div className="target-chart stack">
      <div className="row spread">
        <strong>Moving target</strong>
        <small>{trace.filter((x) => x.value != null).length} / 20 usable windows</small>
      </div>
      <div className="chart-keys">
        <span>Target</span>
        <span>Iris estimate</span>
      </div>
      <div className="chart-area">
        <div>
          <small>Right</small>
          <small>Center</small>
          <small>Left</small>
        </div>
        <svg
          viewBox="0 0 594 128"
          role="img"
          aria-label="Target and camera estimates over eight seconds"
        >
          {[24, 64, 104].map((y) => (
            <path key={y} d={'M0 ' + y + 'H594'} stroke="#38384d" strokeDasharray="3 4" />
          ))}
          <path d={path('target')} fill="none" stroke="var(--purple)" strokeWidth="2.5" />
          <path d={path('value')} fill="none" stroke="var(--mint)" strokeWidth="2" />
          {trace.map(
            (x, i) =>
              x.value != null && (
                <circle key={i} cx={12 + i * 30} cy={y(x.value)} r="3" fill="var(--mint)" />
              ),
          )}
        </svg>
      </div>
      <small>
        Each point covers 400 ms. Gaps indicate missing estimates. The trace shows coarse position only.
      </small>
    </div>
  )
}
function TrackingPanel({ s, study, open }: { s: Session; study: Tracking; open: Open }) {
  const result = trackingReport(s.result, s.chapters, study)
  return (
    <article className="pane stack">
      <h3>
        <ScanEye />
        Screen targets
      </h3>
      <div className="row">
        {s.chapters
          .filter((c, i) => !i || c.key !== s.chapters[i - 1].key)
          .map((c) => (
            <Jump key={c.t} t={c.t} open={open}>
              Review {c.key}
            </Jump>
          ))}
      </div>
      {result.valid ? (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Trial</th>
                  <th>Filled dot</th>
                  <th>Requested side</th>
                  <th>Late estimate</th>
                  <th>Usable frames</th>
                </tr>
              </thead>
              <tbody>
                {result.rows.map((x, i) => (
                  <tr key={x.t}>
                    <td>
                      <Jump t={x.t} open={open}>
                        {i + 1} · {x.key}
                      </Jump>
                    </td>
                    <td>{sideLabel(x.target)}</td>
                    <td>{sideLabel(x.expected)}</td>
                    <td>{x.estimate == null ? '—' : sideLabel(x.estimate)}</td>
                    <td>{x.coverage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Trace trace={result.trace} />
        </>
      ) : (
        <p>
          Direction results withheld. You can still replay the recording and compare it with each target.
        </p>
      )}
      <small>
        Six initial targets set the scale. Three new targets check it. The app compares the later part of
        each trial with broad screen regions. Even a successful check cannot establish how fast your eyes
        moved, their initial direction, or your clinical status.
      </small>
    </article>
  )
}

export function ExerciseReport(props: Props) {
  const { s } = props,
    study = s.study
  if (!study) return null
  const advice = studyAdvice(s)!
  return (
    <div className="stack">
      <article className="pane stack study-summary">
        <div className="eyebrow">
          <Sparkles size={16} />
          {s.protocol}
        </div>
        <h2>{advice.title}</h2>
        <p>{advice.body}</p>
        <p className="try">
          <b>Try this</b>
          {advice.tryThis}
        </p>
      </article>
      {study.type === 'tracking' ? (
        <TrackingPanel {...props} study={study} />
      ) : study.type === 'recall' ? (
        <RecallPanel {...props} study={study} />
      ) : (
        <>
          {study.type === 'return' && <ReturnPanel {...props} study={study} />}
          <Points {...props} study={study} />
        </>
      )}
      {s.followUp && (
        <article className="pane stack">
          <h3>{s.followUp.title}</h3>
          <p>{s.followUp.text}</p>
          <small>{s.followUp.tip}</small>
          <Jump open={props.open} t={s.chapters.at(-1)!.t}>
            Review follow-up
          </Jump>
        </article>
      )}
    </div>
  )
}
