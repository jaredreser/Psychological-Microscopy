// Mono 16 kHz, 40 ms windows, 20 ms hop. A normalized autocorrelation
// estimate for periodic portions, with a local peak rule to reduce octave errors.
export function pitchTrack(audio: Float32Array): number[] {
  const result: number[] = [],
    buf = new Float32Array(320),
    scores = new Float32Array(132)
  for (let offset = 0; offset < audio.length; offset += 320) {
    if (offset + 640 > audio.length) {
      result.push(0)
      continue
    }
    let mean = 0
    for (let i = 0; i < 320; i++)
      mean += buf[i] = (audio[offset + 2 * i] + audio[offset + 2 * i + 1]) / 2
    mean /= 320
    let energy = 0
    for (let i = 0; i < 320; i++) {
      buf[i] -= mean
      energy += buf[i] ** 2
    }
    if (energy / 320 < 0.000016) {
      result.push(0)
      continue
    }
    let peak = 0
    for (let lag = 15; lag <= 130; lag++) {
      let product = 0,
        norm = 0
      for (let i = 0; i < 320 - lag; i++) {
        const a = buf[i],
          b = buf[i + lag]
        product += a * b
        norm += a * a + b * b
      }
      scores[lag] = (2 * product) / norm
      if (lag > 16 && scores[lag - 1] > scores[lag - 2] && scores[lag - 1] >= scores[lag])
        peak = Math.max(peak, scores[lag - 1])
    }
    let hz = 0
    if (peak > 0.68) {
      for (let i = 16; i <= 129; i++) {
        const a = scores[i - 1],
          b = scores[i],
          c = scores[i + 1]
        if (b >= peak * 0.92 && b > a && b >= c) {
          hz = 8000 / (i + (0.5 * (a - c)) / (a - 2 * b + c))
          break
        }
      }
    }
    result.push(Math.round(hz))
  }
  return result
}
