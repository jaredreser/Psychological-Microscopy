import type { Protocol, Prompt, Chapter } from './session.ts'
import type { Word } from './signals.ts'

export const guided = [
  'Write & retell',
  'Return to a thought',
  'Recall & confidence',
  'Visual tracking',
] as const
export type ExerciseName = (typeof guided)[number]
export const introductions: Record<ExerciseName, string> = {
  'Write & retell':
    'Read your own words, put them away, then explain the same ideas twice. Review what survived the shorter version.',
  'Return to a thought':
    'Explain three five-step routines. After step two, continue normally or count stars for three seconds. See what changes with a reminder.',
  'Recall & confidence':
    'Study a simple scene, then describe it and answer three questions. Compare what you remember with how sure you felt.',
  'Visual tracking':
    'Follow screen targets with your eyes. A second set of targets checks the calibration before any result is shown.',
}
export const studyProtocols: Record<ExerciseName, string[]> = {
  'Write & retell': ['draft', 'retell', 'shorten'],
  'Return to a thought': [
    'lead-control',
    'resume-control',
    'lead-memory',
    'resume-memory',
    'lead-cued',
    'resume-cued',
  ],
  'Recall & confidence': ['scene', 'describe', 'fact0', 'fact1', 'fact2', 'reconsider'],
  'Visual tracking': ['align', 'validate', 'toward', 'opposite', 'sweep'],
}
export const studyPrompts: Record<string, Prompt> = {
  draft: {
    title: 'Read your draft',
    text: 'Read each point aloud at a comfortable pace.',
    tip: 'Take about 20 seconds.',
  },
  retell: {
    title: 'From memory',
    text: 'Explain the ideas in your own words without looking back.',
    tip: 'Take about 30 seconds. Paraphrases are welcome.',
  },
  shorten: {
    title: 'Short version',
    text: 'Give the same explanation in half the time. Keep the key ideas.',
    tip: 'Leave out details that do not help the listener.',
  },
  perspectiveCheck: {
    title: 'Check a detail',
    text: 'Which detail was hardest to express? Try it once more.',
    tip: 'Check your wording against the idea you wanted to convey.',
  },
  scene: {
    title: 'Study the scene',
    text: 'Look carefully at the objects. You will be asked about them later.',
    tip: 'The scene will disappear when you continue.',
  },
  describe: {
    title: 'Describe from memory',
    text: 'Tell someone what you saw. What do you remember seeing, and what are you guessing?',
    tip: 'Try 15–20 seconds. It’s fine to say you don’t know.',
  },
  reconsider: {
    title: 'One more look',
    text: 'Reconsider one answer from memory. What led you to it?',
    tip: 'Keep the original choice or revise it. The original will remain visible in the comparison.',
  },
  count: {
    title: 'Count the stars',
    text: 'Silently count the stars until the signal changes.',
    tip: 'Continue as soon as the next prompt appears.',
  },
  prepare: {
    title: 'Next routine',
    text: 'Read the steps silently. They will disappear when you start.',
    tip: 'Learn the sequence first.',
  },
  align: { title: 'Calibrate', text: 'Look at each dot.', tip: 'Keep your head still.' },
  validate: {
    title: 'Check calibration',
    text: 'Keep looking at each dot.',
    tip: 'These targets check a different part of the recording.',
  },
  toward: { title: 'Look toward', text: 'Look at the dot.', tip: 'Start at the center.' },
  opposite: {
    title: 'Look opposite',
    text: 'Look at the empty ring opposite the dot.',
    tip: 'Start at the center.',
  },
  sweep: { title: 'Follow the dot', text: 'Follow the moving dot.', tip: 'Keep your head still.' },
}
export const conditions = {
  control: 'No interruption',
  memory: 'Without a cue',
  cued: 'With a cue',
} as const
export type Mode = keyof typeof conditions
for (const [mode, title] of Object.entries(conditions)) {
  studyPrompts['lead-' + mode] = {
    title: 'Begin · ' + title,
    text: 'Describe the first two steps. Press the button as you finish step two.',
    tip: 'The next part begins immediately.',
  }
  studyPrompts['resume-' + mode] = {
    title: 'Continue · ' + title,
    text: 'Continue with the last three steps.',
    tip: 'Take your time. Finish when you’ve explained the routine.',
  }
}
for (let i = 0; i < 3; i++)
  studyPrompts['fact' + i] = {
    title: 'Detail ' + (i + 1),
    text: 'Say your answer aloud, then choose it below.',
    tip: 'How certain are you about this choice?',
  }
export const routines = [
  {
    name: 'Pack a parcel',
    steps: ['Choose a box', 'Wrap the gift', 'Add a card', 'Seal the package', 'Write the address'],
    cues: ['box', 'gift', 'card', 'seal', 'address'],
  },
  {
    name: 'Plant a seed',
    steps: ['Choose a pot', 'Fill it with soil', 'Make a hole', 'Drop in the seed', 'Add water'],
    cues: ['pot', 'soil', 'hole', 'seed', 'water'],
  },
  {
    name: 'Plan a picnic',
    steps: ['Choose a park', 'Check the weather', 'Pack the food', 'Bring a blanket', 'Invite a friend'],
    cues: ['park', 'weather', 'food', 'blanket', 'friend'],
  },
]
export type Round = { index: number; mode: Mode; stars: number }
export const shapes = ['circle', 'square', 'triangle', 'star'] as const
export const colors = ['mint', 'violet', 'orange', 'blue'] as const
export const positions = ['far left', 'middle left', 'middle right', 'far right']
export type Tile = { shape: (typeof shapes)[number]; color: (typeof colors)[number]; count: number }
export type Fact = { question: string; correct: string; choices: string[] }
export type Answer = { choice: string; confidence: number }
export type Review = Record<string, 'Included' | 'Omitted' | 'Revised'>
export type Writing = { type: 'write'; points: string[]; checks: Review }
export type ReturnStudy = {
  type: 'return'
  rounds: Round[]
  checks: Review
  returns: Partial<Record<Mode, number>>
}
export type Recall = {
  type: 'recall'
  tiles: Tile[]
  facts: Fact[]
  answers: Partial<Record<string, Answer>>
}
export type TrackingTrial = {
  key: 'align' | 'validate' | 'toward' | 'opposite' | 'sweep'
  side: -1 | 0 | 1
  duration: number
}
export type Tracking = { type: 'tracking'; trials: TrackingTrial[]; interrupted?: boolean }
export type Study = Writing | ReturnStudy | Recall | Tracking

function shuffle<T>(list: readonly T[], random: () => number) {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
export const outline = (draft: string) =>
  draft
    .split(/\n/)
    .map((x) => x.trim())
    .filter(Boolean)
export const exampleDraft =
  'A river carries sand and small stones downhill.\nThe current slows when the water enters a lake.\nThe sand settles and gradually forms a delta.'
export function createStudy(protocol: Protocol, draft = '', random = Math.random): Study | undefined {
  switch (protocol) {
    case 'Write & retell':
      return { type: 'write', points: outline(draft), checks: {} }
    case 'Return to a thought': {
      const ids = shuffle([0, 1, 2], random)
      const modes: Mode[] = ['control', ...shuffle<Mode>(['memory', 'cued'], random)]
      return {
        type: 'return',
        rounds: modes.map((mode, i) => ({ index: ids[i], mode, stars: 2 + Math.floor(random() * 4) })),
        checks: {},
        returns: {},
      }
    }
    case 'Recall & confidence': {
      const hues = shuffle(colors, random),
        counts = shuffle([1, 2, 3, 4], random)
      const tiles = shuffle(shapes, random).map((shape, i) => ({
        shape,
        color: hues[i],
        count: counts[i],
      }))
      const [a, b, c] = shuffle([0, 1, 2, 3], random)
      return {
        type: 'recall',
        tiles,
        answers: {},
        facts: [
          {
            question: 'What shape was on the ' + positions[a] + '?',
            correct: tiles[a].shape,
            choices: [...shapes],
          },
          {
            question: 'What color was the ' + tiles[b].shape + ' tile?',
            correct: tiles[b].color,
            choices: [...colors],
          },
          {
            question: 'How many ' + tiles[c].shape + 's did you see?',
            correct: String(tiles[c].count),
            choices: ['1', '2', '3', '4'],
          },
        ],
      }
    }
    case 'Visual tracking': {
      const trials: TrackingTrial[] = []
      function add(key: TrackingTrial['key'], sides: (-1 | 0 | 1)[], duration: number) {
        for (const side of sides) trials.push({ key, side, duration })
      }
      add('align', [0, -1, 1, 0, 1, -1], 1.65)
      add('validate', [1, 0, -1], 1.6)
      for (const key of ['toward', 'opposite'] as const)
        add(key, shuffle<1 | -1>([-1, 1, 1, -1], random), 2.35)
      add('sweep', [0], 8)
      return { type: 'tracking', trials }
    }
  }
}
export function plan(study: Study | undefined, standard: string[]) {
  if (study?.type === 'return')
    return study.rounds.flatMap(({ mode }, i) => [
      ...(i ? ['prepare'] : []),
      'lead-' + mode,
      ...(mode === 'control' ? [] : ['count']),
      'resume-' + mode,
    ])
  if (study?.type === 'tracking') return study.trials.map((t) => t.key)
  return standard
}
// A low-confidence answer is revisited without revealing whether it was correct.
export function revisit(study: Recall) {
  return [0, 1, 2].sort(
    (a, b) =>
      (study.answers['fact' + a]?.confidence ?? 101) - (study.answers['fact' + b]?.confidence ?? 101),
  )[0]
}
export function factResults(study: Recall) {
  const review = revisit(study)
  return study.facts.flatMap((fact, i) => {
    const original = study.answers['fact' + i]
    if (!original?.choice || original.confidence < 0) return []
    const redo = study.answers.reconsider
    const final = i === review && redo?.choice && redo.confidence >= 0 ? redo : original
    const match = (a: Answer) => (a.choice === 'Unsure' ? null : a.choice === fact.correct)
    return [
      {
        ...fact,
        i,
        original,
        final,
        answerKey: fact.correct,
        revisited: final !== original,
        changed: final.choice !== original.choice,
        originalCorrect: match(original),
        correct: match(final),
      },
    ]
  })
}

// Keep uncertainty separate from a mismatch. Compare the same details twice,
// without treating a second look as an independent fourth question.
export function recallSummary(study: Recall) {
  const rows = factResults(study)
  const count = (key: 'originalCorrect' | 'correct') => ({
    matches: rows.filter((x) => x[key] === true).length,
    mismatches: rows.filter((x) => x[key] === false).length,
    unsure: rows.filter((x) => x[key] == null).length,
  })
  return { initial: count('originalCorrect'), final: count('correct'), total: rows.length }
}

// Exact words support a review. Missing words include synonyms and ASR errors.
// A repeated match to an ambiguous word never confirms an idea on its own.
const ignore = new Set(
  'about after again also and are because before being can could did does for from had has have here how into its just like more one our over some that the their them then there these they this those through very was were what when where which while will with would you your'.split(
    ' ',
  ),
)
export function terms(x: string) {
  return [
    ...new Set(
      (x.toLowerCase().match(/[\p{L}\p{N}’']+/gu) || []).filter((w) => w.length >= 3 && !ignore.has(w)),
    ),
  ]
}
export function evidence(point: string, words: Word[], all: string[] = [], cue?: string) {
  const keys = terms(point)
  const specific = keys.filter((k) => !all.some((row) => row !== point && terms(row).includes(k)))
  const search = specific.length ? specific : keys
  const hits = words.filter((w) => terms(w.text).some((x) => search.includes(x)))
  const matches = [...new Set(hits.flatMap((w) => terms(w.text)).filter((x) => search.includes(x)))]
  const located = cue ? hits.find((w) => terms(w.text).includes(cue)) : hits[0]
  return {
    words: matches,
    total: search.length,
    t: located?.t,
    hits: cue ? hits.filter((w) => terms(w.text).includes(cue)).length : hits.length,
  }
}
export function phaseWords(words: Word[], chapters: Chapter[], key: string) {
  const i = chapters.findIndex((c) => c.key === key)
  return i < 0 ? [] : words.filter((w) => w.t >= chapters[i].t && w.t < (chapters[i + 1]?.t ?? Infinity))
}
export function pointRows(study: Writing | ReturnStudy, chapters: Chapter[], words: Word[]) {
  const phases =
    study.type === 'write'
      ? ['draft', 'retell', 'shorten']
      : study.rounds.flatMap(({ mode }) => ['lead-' + mode, 'resume-' + mode])
  return phases.flatMap((key) => {
    const start = chapters.find((c) => c.key === key)?.t
    if (start == null) return []
    const ws = phaseWords(words, chapters, key)
    const routine =
      study.type === 'return'
        ? routines[study.rounds.find((r) => key.endsWith('-' + r.mode))!.index]
        : undefined
    const points = study.type === 'write' ? study.points : routine!.steps
    const rows = points.map((point, i) => {
      const id = key + '-' + i
      return {
        id,
        point,
        i,
        checked: study.checks[id],
        ...evidence(point, ws, points, routine?.cues[i]),
      }
    })
    const expected = routine ? (key.startsWith('lead-') ? rows.slice(0, 2) : rows.slice(2)) : rows
    return [
      {
        key,
        start,
        count: ws.length,
        expected,
        rows,
        covered: expected.filter((row) => row.checked === 'Included' || row.checked === 'Revised')
          .length,
        reviewed: expected.filter((row) => !!row.checked).length,
      },
    ]
  })
}
export function adaptivePrompt(study: Study | undefined, words: Word[], gaps: number): Prompt | null {
  if (study?.type === 'write' && words.length >= 5) {
    const weakest = study.points
      .map((point, i) => {
        const hit = evidence(point, words, study.points)
        return { i, coverage: hit.total ? hit.words.length / hit.total : 1 }
      })
      .sort((a, b) => a.coverage - b.coverage)[0]
    if (weakest && weakest.coverage < 0.5)
      return {
        title: 'Revisit one idea',
        text: 'Try point ' + (weakest.i + 1) + ' again. What would an example add?',
        tip: 'The second answer used few matching words for this point. You may have paraphrased it, or the transcript may be incomplete.',
      }
    return {
      title: 'Explain the link',
      text: 'How does the first point lead to the last one?',
      tip: 'The second answer shared words with your outline. Now try to connect the ideas.',
    }
  }
  if (study?.type === 'return')
    return {
      title: 'Explain the strategy',
      text: 'What helped you pick up the thread after the stars?',
      tip: 'Describe any cue you used or what made the transition difficult.',
    }
  if (gaps >= 2)
    return {
      title: 'Try a pause',
      text: 'Try your last answer again, pausing between the two main ideas.',
      tip: 'This answer had several breaks in sound. Listen for a planned pause versus a break mid-phrase.',
    }
  return null
}
