import { useEffect, useRef } from 'react'
import { Circle, Square, Triangle, Star, Eye, ShieldCheck } from 'lucide-react'
import { Modal } from './common'
import {
  conditions,
  guided,
  introductions,
  exampleDraft,
  outline,
  revisit,
  routines,
  type ExerciseName,
  type Study,
  type TrackingTrial,
  type Tile,
  type Recall,
  type Answer,
} from './exercises'
import { targetAt } from './tracking'
import type { Prompt, Protocol } from './session'
import './exercises.css'

function Diagram({ name }: { name: ExerciseName }) {
  const shape = [<Circle />, <Square />, <Triangle />, <Star />]
  return (
    <svg width="190" height="53" viewBox="0 0 190 53" fill="none" aria-hidden="true" className="diagram">
      {name === 'Write & retell' &&
        [0, 1, 2].map((i) => (
          <g key={i} transform={'translate(5 ' + (7 + i * 18) + ')'}>
            <circle cx="2" cy="0" r="2.5" fill="currentColor" />
            {[0, 1, 2].map((j) => (
              <rect
                key={j}
                x={14 + [0, 48, 112][j]}
                y={-3}
                width={[37, 53, 29][j] - ((i + j) % 3) * 7}
                height={6}
                rx={3}
                fill="currentColor"
                opacity={1 - j * 0.24}
              />
            ))}
          </g>
        ))}
      {name === 'Return to a thought' && (
        <g stroke="currentColor" strokeWidth="1.8">
          <path d="M8 33 H60 M117 33 H178" />
          <path strokeDasharray="3 5" d="M60 33 C80 33 75 6 90 6 S99 33 117 33" />
          {[8, 36, 60, 117, 147, 178].map((x) => (
            <circle key={x} cx={x} cy="33" r="4" fill="currentColor" />
          ))}
          <path d="m171 25 8 8 -8 8" />
        </g>
      )}
      {name === 'Recall & confidence' &&
        shape.map((x, i) => (
          <g key={i} transform={'translate(' + (2 + i * 46) + ' 5)'}>
            <rect rx={9} width="38" height="38" fill="currentColor" opacity={0.1 + i * 0.025} />
            <g transform="translate(7 7)">{x}</g>
          </g>
        ))}
      {name === 'Visual tracking' && (
        <g stroke="currentColor">
          <path d="M5 27 Q27 -13 50 27 T95 27 T140 27 T185 27" strokeWidth="2" strokeDasharray="3 4" />
          <circle cx="95" cy="27" r="18" opacity=".25" />
          <circle cx="95" cy="27" r="7" fill="currentColor" />
        </g>
      )}
    </svg>
  )
}
export function Exercises({ choose, close }: { choose: (p: ExerciseName) => void; close: () => void }) {
  return (
    <Modal title="Choose an exercise" wide close={close}>
      <p>Start with a question you want to explore. You can stop any exercise early.</p>
      <div className="exercise-grid">
        {guided.map((name, i) => (
          <button className="exercise-choice" key={name} onClick={() => choose(name)}>
            <Diagram name={name} />
            <strong>{name}</strong>
            <span>{introductions[name]}</span>
            <small>
              {['60–90 sec', '90–150 sec', '60–90 sec', '42 sec'][i]} ·{' '}
              {i === 3 ? 'Camera only' : 'Camera + mic'}
            </small>
          </button>
        ))}
      </div>
      <small className="flex">
        <ShieldCheck size={16} />
        On this device. No medical or honesty scores.
      </small>
    </Modal>
  )
}

export function WriteSetup({ draft, change }: { draft: string; change: (s: string) => void }) {
  const n = outline(draft).length
  return (
    <div className="stack draft-setup">
      <label className="field">
        Write 3–5 short sentences, one idea per line
        <textarea
          value={draft}
          rows={5}
          maxLength={600}
          onChange={(e) => change(e.target.value)}
          placeholder={'What would you like to explain?\nHow does it work?\nWhy does it matter?'}
        />
      </label>
      <div className="row spread">
        <small aria-live="polite">
          {n} of 3–5 lines · {draft.length}/600
        </small>
        <button className="link" onClick={() => change(draft ? '' : exampleDraft)}>
          {draft ? 'Clear draft' : 'Use example text'}
        </button>
      </div>
      <small>
        Your draft stays in this session. The recording and transcript may contain words you read aloud.
      </small>
    </div>
  )
}

export function StudySetup({
  protocol,
  draft,
  change,
}: {
  protocol: Protocol
  draft: string
  change: (s: string) => void
}) {
  const intro = introductions[protocol as ExerciseName]
  return (
    <>
      {intro && <p>{intro}</p>}
      {protocol === 'Write & retell' && <WriteSetup draft={draft} change={change} />}
      {protocol === 'Return to a thought' && (
        <small>
          Learn each five-step routine first. Tap after step two, then resume at the “Continue” signal.
          The order of the last two conditions is randomized. Use a keyboard or mouse.
        </small>
      )}
      {protocol === 'Recall & confidence' && (
        <small>
          Study four tiles. Then speak and select an answer for each detail. A follow-up revisits your
          least certain answer before revealing the scene.
        </small>
      )}
      {protocol === 'Visual tracking' && (
        <>
          <div className="notice">
            <Eye />
            Use a wide screen at arm’s length. Keep your head still and your eyes well lit. The dot will
            move across the screen. Stop if uncomfortable.
          </div>
          <small>
            Camera only. Allow about 42 seconds for calibration, a separate check, looking toward and
            opposite a dot, and following a moving dot. This cannot assess an injury or measure rapid eye
            movements.
          </small>
        </>
      )}
    </>
  )
}
const symbols = { circle: Circle, square: Square, triangle: Triangle, star: Star }
export function Scene({ tiles }: { tiles: Tile[] }) {
  return (
    <div className="scene" role="group" aria-label="Study tiles, left to right">
      {tiles.map(({ count, shape, color }) => {
        const Icon = symbols[shape]
        return (
          <div
            className={color}
            key={shape}
            role="img"
            aria-label={count + ' ' + color + ' ' + shape + (count > 1 ? 's' : '')}
          >
            <div>
              {Array.from({ length: count }, (_, i) => (
                <Icon key={i} fill="currentColor" aria-hidden />
              ))}
            </div>
            <small>{color}</small>
          </div>
        )
      })}
    </div>
  )
}
function AnswerCard({
  study,
  phase,
  answer,
}: {
  study: Recall
  phase: string
  answer: (a: Answer) => void
}) {
  const revise = phase === 'reconsider'
  const i = revise ? revisit(study) : Number(phase.slice(-1))
  const fact = study.facts[i]
  const value = study.answers[phase] || { choice: '', confidence: -1 }
  return (
    <div className="answer-card stack">
      <strong>{fact.question}</strong>
      {revise && (
        <small>You first chose “{study.answers['fact' + i]?.choice}”. Select your final answer.</small>
      )}
      <div className="row">
        {[...fact.choices, 'Unsure'].map((x) => (
          <button
            key={x}
            aria-pressed={value.choice === x}
            onClick={() => answer({ ...value, choice: x })}
          >
            {x}
          </button>
        ))}
      </div>
      <label className="field">
        Confidence in your choice
        <select
          value={value.confidence}
          onChange={(e) => answer({ ...value, confidence: Number(e.target.value) })}
        >
          <option value="-1">Choose a level</option>
          {[0, 25, 50, 75, 100].map((n) => (
            <option key={n} value={n}>
              {n}%{n === 0 ? ' · No confidence' : n === 100 ? ' · Certain' : ''}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}
export function Target({
  trial,
  time,
  index,
  total,
}: {
  trial: TrackingTrial
  time: number
  index: number
  total: number
}) {
  const x = targetAt(trial, time)
  const opposite = trial.key === 'opposite'
  return (
    <div className="target-stage">
      <div className="eyebrow">
        {index + 1} / {total} ·{' '}
        {trial.key === 'align'
          ? 'Calibration'
          : trial.key === 'validate'
            ? 'Calibration check'
            : trial.key === 'sweep'
              ? 'Pursuit'
              : opposite
                ? 'Opposite'
                : 'Toward'}
      </div>
      <strong>
        {opposite
          ? 'Look at the empty ring opposite the dot'
          : trial.key === 'sweep'
            ? 'Follow the moving dot'
            : 'Look at the filled dot'}
      </strong>
      <div className="target-line" aria-hidden>
        <i className="track-ring" style={{ left: '8%' }} />
        <i className="track-ring" style={{ left: '92%' }} />
        <i className="track-dot" style={{ left: 50 + 42 * x + '%' }} />
      </div>
      <small>
        {opposite
          ? 'Begin at center. When the dot moves, look to the other side.'
          : 'Keep your head still. Move only your eyes.'}
      </small>
    </div>
  )
}
export function StudyCue({
  study,
  index,
  step,
  seconds,
  ready,
  change,
  question,
}: {
  study: Study
  index: number
  step: string
  seconds: number
  ready: boolean
  change: (s: Study) => void
  question: Prompt
}) {
  const cue = useRef<HTMLDivElement>(null)
  useEffect(() => {
    cue.current?.scrollIntoView({ block: 'nearest' })
  }, [index, ready])
  if (study.type === 'tracking') {
    return ready ? (
      <div className="notice">
        <Eye />
        Position your face at the center of the preview. Once you start, the video preview will give way
        to a target. Recording ends automatically.
      </div>
    ) : (
      <div ref={cue}>
        <Target trial={study.trials[index]} time={seconds} index={index} total={study.trials.length} />
      </div>
    )
  }
  if (study.type === 'return' && step !== 'detail') {
    const idx = index < 2 ? 0 : index < 6 ? 1 : 2
    const round = study.rounds[idx]
    const routine = routines[round.index]
    const prep = ready || step === 'prepare'
    const counting = step === 'count'
    return (
      <div className="prompt study-cue" ref={cue}>
        <div className="eyebrow">
          Round {idx + 1} / 3 · {conditions[round.mode]}
        </div>
        {counting ? (
          <div className="star-task">
            <p>Count the stars silently</p>
            <div className="row">
              {[0, 4, 2, 6, 1, 5, 3].map((i) =>
                i < round.stars ? <Star key={i} fill="currentColor" /> : <Circle key={i} />,
              )}
            </div>
            <progress max="3" value={seconds} />
          </div>
        ) : prep ? (
          <>
            <p>{routine.name}</p>
            <ol className="step-list">
              {routine.steps.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
            <small>
              Learn the five steps. The list disappears when you start. After step two, press the button{' '}
              {round.mode === 'control'
                ? 'and keep talking.'
                : 'and count stars until you see Continue.'}
            </small>
          </>
        ) : (
          <>
            <p>
              {step.startsWith('lead')
                ? routine.name + ' · Explain steps 1 and 2.'
                : 'Continue · Explain the last three steps.'}
            </p>
            {step === 'resume-cued' && (
              <strong className="cue-words">{routine.cues.slice(2).join('   ·   ')}</strong>
            )}
            <small>{question.tip}</small>
          </>
        )}
      </div>
    )
  }
  return (
    <div className="prompt study-cue" ref={cue}>
      <div className="eyebrow">{question.title}</div>
      <p>{question.text}</p>
      {study.type === 'write' && step === 'draft' && (
        <div className="manuscript">
          {study.points.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}
      {study.type === 'recall' &&
        (step === 'scene' ? (
          ready ? (
            <small>Four tiles will appear after you start recording.</small>
          ) : (
            <Scene tiles={study.tiles} />
          )
        ) : (
          step !== 'describe' && (
            <AnswerCard
              study={study}
              phase={step}
              answer={(a) => change({ ...study, answers: { ...study.answers, [step]: a } })}
            />
          )
        ))}
      <small>{question.tip}</small>
    </div>
  )
}
