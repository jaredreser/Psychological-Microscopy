// Deliberately takes answers only. There is no reference to the media, session,
// demographic context, baseline, or model outputs in this module.
export const frequencies = ['Not at all', 'Several days', 'More than half the days', 'Nearly every day']
export const scales = [
  {
    code: 'PHQ-2',
    title: 'Low mood and interest',
    topic: 'depression',
    href: 'https://www.hiv.uw.edu/page/mental-health-screening/phq-2',
    questions: ['Little interest or pleasure in doing things', 'Feeling down, depressed or hopeless'],
  },
  {
    code: 'GAD-2',
    title: 'Anxiety and worry',
    topic: 'anxiety',
    href: 'https://www.hiv.uw.edu/page/mental-health-screening/gad-2',
    questions: ['Feeling nervous, anxious or on edge', 'Not being able to stop or control worrying'],
  },
]
export function screen(answers: (number | null)[]) {
  const [a, b] = answers
  if (
    answers.length !== 2 ||
    a === null ||
    b === null ||
    ![a, b].every((x) => Number.isInteger(x) && x >= 0 && x <= 3)
  )
    return null
  return { total: a + b, review: a + b >= 3 }
}
