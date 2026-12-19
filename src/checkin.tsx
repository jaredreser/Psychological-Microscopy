import { useState } from 'react'
import { ShieldCheck, RotateCcw, Info, BookOpen, Brain, NotebookPen } from 'lucide-react'
import { frequencies, scales, screen } from './selfcheck'
import './checkin.css'
function SelfReport() {
  const [answers, answer] = useState<(number | null)[]>([null, null, null, null])
  return (
    <div className="stack">
      <div className="row spread">
        <h2>Mood and worry</h2>
        <button className="plain" onClick={() => answer([null, null, null, null])}>
          <RotateCcw size={15} />
          Clear answers
        </button>
      </div>
      <p>
        These two brief questionnaires are for adults answering about themselves. You can complete either
        one. A result can suggest what to discuss with a professional. It cannot confirm or rule out a
        disorder.
      </p>
      <strong>Over the last 2 weeks, how often have you been bothered by the following problems?</strong>
      {scales.map(({ code, title, topic, href, questions }, i) => {
        const result = screen(answers.slice(i * 2, i * 2 + 2))
        return (
          <article className="pane stack" key={code}>
            <h3>
              {title}{' '}
              <a href={href} target="_blank" rel="noreferrer">
                {code}
              </a>
            </h3>
            {questions.map((q, j) => (
              <fieldset key={q}>
                <legend>{q}</legend>
                <div className="answers">
                  {frequencies.map((x, n) => (
                    <label key={x}>
                      <input
                        type="radio"
                        name={code + j}
                        checked={answers[i * 2 + j] === n}
                        onChange={() => answer(answers.map((prev, k) => (k === i * 2 + j ? n : prev)))}
                      />
                      {x}
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div aria-live="polite">
              {result ? (
                <div className="notice">
                  <Info />
                  <div>
                    <strong>
                      {code} · {result.total} of 6
                    </strong>
                    <br />
                    {result.review
                      ? 'Your answers reach the screening threshold of 3. Consider asking a clinician for a fuller assessment of ' +
                        topic +
                        ' symptoms.'
                      : 'Your answers are below the usual screening threshold of 3. If symptoms concern you or interfere with daily life, you can still ask a clinician for support.'}
                  </div>
                </div>
              ) : (
                <small>Answer both questions above to see this screening score.</small>
              )}
            </div>
          </article>
        )
      })}
      <small>
        PHQ and GAD measures developed by Robert L. Spitzer, Janet B. W. Williams, Kurt Kroenke and
        colleagues. Wording and scoring follow the University of Washington references linked above.
      </small>
      <a
        href="https://www.nimh.nih.gov/health/publications/my-mental-health-do-i-need-help"
        target="_blank"
        rel="noreferrer"
      >
        NIMH guide to getting help
      </a>
    </div>
  )
}
const memoryQuestions = [
  'Remembering appointments or recent conversations',
  'Finding familiar routes or following the steps of a familiar task',
  'Managing medication, bills, or other everyday responsibilities',
  'Retrieving words or following a conversation',
]
function Memory() {
  const [selected, select] = useState<string[]>([])
  return (
    <div className="stack">
      <h2>Memory and aging</h2>
      <p>
        It can take longer to learn something new or recall a word as people age. A single recording
        cannot tell you why a change is happening. Changes that affect everyday functioning are worth
        discussing with a clinician.
      </p>
      <article className="pane stack">
        <h3>What feels harder than usual?</h3>
        <p>
          Select any areas where you’ve noticed a change. These are prompts for a conversation, with no
          score or age comparison.
        </p>
        {memoryQuestions.map((q) => (
          <label key={q} className="check">
            <input
              type="checkbox"
              checked={selected.includes(q)}
              onChange={(e) =>
                select(e.target.checked ? [...selected, q] : selected.filter((x) => x !== q))
              }
            />
            {q}
          </label>
        ))}
        {!!selected.length && (
          <div className="notice">
            <NotebookPen />
            <div>
              <b>A question to bring to your next visit</b>
              <p>
                “I’ve noticed changes in {selected.map((x) => x.toLowerCase()).join(' and ')}. Which
                changes should I track, and what should we check first?”
              </p>
            </div>
          </div>
        )}
      </article>
      <p>
        Bring an example, when it began, how often it happens, and any recent changes in sleep,
        medications or illness. Seek immediate care for sudden confusion, trouble speaking, or weakness.
      </p>
      <a
        href="https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging"
        target="_blank"
        rel="noreferrer"
      >
        National Institute on Aging guide to memory changes
      </a>
    </div>
  )
}
function Injury() {
  return (
    <div className="stack">
      <h2>After a head injury</h2>
      <div className="notice warning">
        <Info />
        <div>
          <strong>Seek emergency medical care now for danger signs.</strong> These include a worsening
          headache that will not go away, repeated vomiting, seizures, new weakness or numbness, slurred
          speech, unusual behavior or confusion, one pupil larger than the other, loss of consciousness,
          or difficulty waking up. Do not wait for video analysis.
        </div>
      </div>
      <p>
        Symptoms can be delayed. If you suspect a concussion, contact a healthcare professional promptly.
        A video, a normal-looking recording, or an unchanged baseline cannot show whether your brain is
        injured or whether it is safe to return to sport, driving, or work.
      </p>
      <article className="pane stack">
        <h3>What to tell your clinician</h3>
        <p>
          Describe when and how the injury happened, whether you lost consciousness, any memory gap, what
          has changed since then, and whether you take blood thinners. Bring a list of symptoms and when
          each one began.
        </p>
      </article>
      <a
        href="https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html"
        target="_blank"
        rel="noreferrer"
      >
        CDC guide to concussion symptoms and danger signs
      </a>
    </div>
  )
}
export function CheckIn() {
  const [section, choose] = useState(0)
  return (
    <section className="check-in page stack">
      <div>
        <div className="eyebrow">
          <ShieldCheck size={17} />
          Private · optional
        </div>
        <h1>Personal check-in</h1>
        <p>
          No video needed. Only your own answers inform this page. The app never sends or saves them, and
          clears them when you leave Check-in.
        </p>
      </div>
      <div className="row topic-buttons">
        {(
          [
            ['Mood and worry', BookOpen],
            ['Memory and aging', Brain],
            ['Head injury', Info],
          ] as const
        ).map(([name, Icon], i) => (
          <button
            key={name}
            aria-pressed={section === i}
            className={section === i ? 'active' : ''}
            onClick={() => choose(i)}
          >
            <Icon size={17} />
            {name}
          </button>
        ))}
      </div>
      <div hidden={section !== 0}>
        <SelfReport />
      </div>
      <div hidden={section !== 1}>
        <Memory />
      </div>
      <div hidden={section !== 2}>
        <Injury />
      </div>
    </section>
  )
}
