// Fixed, minimal wire format. No file, transcript, note, free text, or context accepted.
const keys = {
  seconds: 182,
  quietPercent: 100,
  gapMs: 182000,
  wordsPerMinute: 1500,
  repeatsPer100: 100,
  coveragePercent: 100,
  turnsPerMinute: 300,
}
const plans = ['contrast', 'pacing', 'gestures', 'setup', 'repair']
export function valid(data) {
  return (
    !!data &&
    typeof data === 'object' &&
    Object.keys(data).length === Object.keys(keys).length &&
    Number.isInteger(data.seconds) &&
    Object.entries(keys).every(
      ([k, max]) =>
        data[k] === null ||
        (Number.isFinite(data[k]) && data[k] >= 0 && data[k] <= max && Number.isInteger(data[k] * 10)),
    )
  )
}
export async function selectPlan(data, key, request = fetch) {
  if (!valid(data) || !key) throw Error('Invalid request')
  const res = await request('https://api.openai.com/v1/responses', {
    method: 'POST',
    signal: AbortSignal.timeout(24000),
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      store: false,
      max_output_tokens: 100,
      instructions:
        'Choose one self-observation exercise from these options based only on measurement usefulness. No diagnosis, no mental or medical inference. setup for poor face coverage, gestures for frequent wrist turns, contrast to compare reading with spontaneous speech, repair to explore repeated wording or pacing to explore planned pauses. Null means unavailable. Use greater caution for brief samples.',
      input: JSON.stringify(data),
      text: {
        format: {
          type: 'json_schema',
          name: 'plan_choice',
          strict: true,
          schema: {
            type: 'object',
            properties: { plan: { type: 'string', enum: plans } },
            required: ['plan'],
            additionalProperties: false,
          },
        },
      },
    }),
  })
  if (!res.ok) throw Error('Request failed')
  const body = await res.json()
  const text = body.output
    ?.find((m) => m.type === 'message')
    ?.content?.find((c) => c.type === 'output_text')?.text
  const { plan } = JSON.parse(text)
  if (!plans.includes(plan)) throw Error('Unknown result')
  return { plan }
}
