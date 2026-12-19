import { useState } from 'react'
import { prompts, type Summary } from './session'
import {
  taskFields,
  type TaskField,
  taskHistory,
  tagNames,
  contextHistory,
  tagValues,
  earlier,
} from './insights'

export function HistoryDetail({ item, history }: { item: Summary; history: Summary[] }) {
  const [taskField, choose] = useState<TaskField>('quiet')
  const [tag, pick] = useState<(typeof tagNames)[number]>('sleep')
  const [field, measure] = useState<keyof Summary['measures']>('Quiet time (%)')
  const [section, select] = useState('')
  if (item.kind === 'Sample') return null
  const task = taskHistory(item, history, taskField)
  const active = task.find((t) => t.key === section)
  const matches = contextHistory(
    item,
    history,
    tag,
    field,
    active ? { key: active.key, field: taskField } : undefined,
  )
  const usable = matches.filter((m) => m.mid != null)
  const tags = tagNames.flatMap((k) =>
    item.tags?.[k] && tagValues[k].includes(item.tags[k]!) ? [k + ' · ' + item.tags[k]] : [],
  )
  const n = earlier(item, history).filter((v) => v.tags).length
  const chooser = (
    <select
      value={taskField}
      aria-label="Prompt measure"
      onChange={(e) => choose(e.target.value as TaskField)}
    >
      {Object.entries(taskFields).map(([k, name]) => (
        <option key={k} value={k}>
          {name}
        </option>
      ))}
    </select>
  )
  return (
    <>
      {task.length > 0 && (
        <details className="history-details">
          <summary>Compare the same prompt</summary>
          <div className="stack">
            {chooser}
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Prompt</th>
                    <th>Here</th>
                    <th>Prior n</th>
                    <th>Median</th>
                    <th>Change</th>
                  </tr>
                </thead>
                <tbody>
                  {task.map((t) => (
                    <tr key={t.key}>
                      <td>{prompts[t.key]?.title || t.key}</td>
                      <td>{t.now ?? '—'}</td>
                      <td>{t.n}</td>
                      <td>{t.base ?? '—'}</td>
                      <td>
                        {t.diff != null && t.diff > 0 ? '+' : ''}
                        {t.diff ?? '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <small>
              Uses up to ten earlier summaries with the same protocol and prompt type. Three usable
              values are needed for a median. Drafts, details and routines can vary.
            </small>
          </div>
        </details>
      )}
      <details className="history-details">
        <summary>Sleep, energy and stress · {n} earlier summaries</summary>
        <div className="stack">
          <p>
            {tags.length
              ? 'Saved with this take · ' + tags.join(' / ')
              : 'Use the optional checkbox in Save summary to keep these three context fields for future comparisons.'}
          </p>
          <div className="row">
            <select
              value={tag}
              aria-label="Context field"
              onChange={(e) => pick(e.target.value as typeof tag)}
            >
              <option value="sleep">Sleep</option>
              <option value="energy">Energy</option>
              <option value="stress">Stress</option>
            </select>
            {task.length > 0 && (
              <select
                value={active?.key || ''}
                onChange={(e) => select(e.target.value)}
                aria-label="Context scope"
              >
                <option value="">Whole session</option>
                {task.map((p) => (
                  <option key={p.key} value={p.key}>
                    {prompts[p.key]?.title || p.key}
                  </option>
                ))}
              </select>
            )}
            {active ? (
              chooser
            ) : (
              <select
                value={field}
                aria-label="Context measure"
                onChange={(e) => measure(e.target.value as typeof field)}
              >
                {Object.keys(item.measures).map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </select>
            )}
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>{tag}</th>
                  <th>Prior n</th>
                  <th>Median</th>
                </tr>
              </thead>
              <tbody>
                {matches.map((g) => (
                  <tr key={g.label}>
                    <td>{g.label}</td>
                    <td>{g.n}</td>
                    <td>{g.mid ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {usable.length > 1 ? (
            <p>
              Earlier medians for {active ? taskFields[taskField] : field} ·{' '}
              {usable.map((m) => m.label + ' ' + m.mid).join(' / ')}. These are descriptive associations.
              Task, setting and other factors can differ.
            </p>
          ) : (
            <p>
              For a comparison, save at least three usable takes in each of two groups. Keep the task and
              setting similar.
            </p>
          )}
          <small>
            Only earlier takes of the same type and protocol are included. Each group uses up to ten
            values. Missing fields are skipped.
          </small>
        </div>
      </details>
    </>
  )
}
