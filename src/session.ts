import { studyPrompts, studyProtocols, type Study } from './exercises.ts'
import type { metrics, Result } from './signals'
export type Kind = 'Upload' | 'Recording' | 'Interview' | 'Sample'
export type Prompt = { title: string; text: string; tip: string }
export const prompts: Record<string, Prompt> = {
  ...studyPrompts,
  reading: {
    title: 'Read aloud',
    text: '“At the edge of town, a narrow path leads to the water. In the morning, the river is almost still. By noon, little waves cover its surface and the trees along the bank seem to dance.”',
    tip: 'Read once at a comfortable pace. Keep the same passage for each session.',
  },
  story: {
    title: 'Tell a story',
    text: 'Walk me through yesterday, from the time you woke up until dinner.',
    tip: 'Speak freely for about 30 seconds. You can leave out private details.',
  },
  compress: {
    title: 'Summarize',
    text: 'Tell the same story in about half the time. What would you keep?',
    tip: 'Focus on the essential moments. Notice when you rephrase.',
  },
  teaching: {
    title: 'Teach a skill',
    text: 'Explain how to do something you know well, step by step.',
    tip: 'Imagine a friend trying it for the first time.',
  },
  movement: {
    title: 'Describe a space',
    text: 'Describe the layout of your favorite room. Use your hands if that feels natural.',
    tip: 'Keep your hands in view. Stay seated if you prefer.',
  },
  fluency: {
    title: 'Word fluency',
    text: 'Name as many different animals as come to mind in 30 seconds.',
    tip: 'This is a speech sample. There is no score or pass mark.',
  },
  perspective: {
    title: 'Change perspective',
    text: 'Tell me about a time you changed your mind. What made a difference?',
    tip: 'Choose an everyday decision you feel comfortable discussing.',
  },
  detail: {
    title: 'Follow-up detail',
    text: 'Tell me more about something you left out of your answer.',
    tip: 'Explain it to someone who was not there.',
  },
  paced: {
    title: 'Try a pause',
    text: 'Explain that again. Take a full breath between the two most important points.',
    tip: 'Compare a planned pause with the quiet gaps in your first take.',
  },
}
export const protocols = {
  'Everyday speech': ['reading', 'story', 'compress', 'movement'],
  'Word finding': ['reading', 'fluency', 'teaching', 'compress'],
  'Movement and timing': ['teaching', 'movement', 'perspective', 'compress'],
  ...studyProtocols,
}
export type Protocol = keyof typeof protocols
export type Chapter = { t: number; key: string }
export type Preferences = { pose: boolean; transcribe: boolean; context: Context }
export type Context = { age: string; sleep: string; stress: string; energy: string; focus: string }
export const initial: Preferences = {
  pose: true,
  transcribe: true,
  context: { age: '', sleep: '', stress: '', energy: '', focus: '' },
}
export type Session = {
  id: string
  date: string
  name: string
  kind: Kind
  protocol?: Protocol
  chapters: Chapter[]
  study?: Study
  followUp?: Prompt
  src: string
  result: Result
  context: Context
}
export type SessionTags = Partial<Pick<Context, 'sleep' | 'stress' | 'energy'>>
export type TaskMeasures = {
  key: string
  duration: number
  pace: number | null
  quiet: number | null
  gap: number | null
  voiced: number | null
  firstWord: number | null
  restarts: number | null
  marked: number | null
  coverage: number | null
}
export type Summary = {
  tags?: SessionTags
  tasks?: TaskMeasures[]
  id: string
  date: string
  name: string
  kind: Kind
  protocol?: Protocol
  duration: number
  measures: ReturnType<typeof metrics>
}
export const storageKey = 'pm-local-v1'
export function readHistory(): Summary[] {
  try {
    const list = JSON.parse(localStorage.getItem(storageKey) || '[]')
    return Array.isArray(list)
      ? list.filter((x) => x && x.measures && typeof x.name === 'string' && typeof x.date === 'string')
      : []
  } catch {
    return []
  }
}
export function download(text: string, type: string, name: string) {
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([text], { type }))
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
export function errorMessage(e: unknown) {
  return e instanceof Error ? e.message : 'Something went wrong. Try again.'
}
