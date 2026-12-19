import type { Frame } from './signals.ts'

// Fit x(t) and y(t) for each wrist separately. Time is centered on the
// frame being inspected and scaled to [-1,1] before fitting. A cubic
// window is less sensitive to frame jitter than three raw differences.
const radius = 0.2
function derivatives(fs: Frame[], time: number, hand: number, aspect: number) {
  const normal = Array.from({ length: 4 }, () => Array<number>(6).fill(0))
  let localChange = false
  for (const f of fs) {
    const p = f.body?.[hand]
    if (!p) return
    if (!f.frozen && (!f.wristMotion || f.wristMotion[hand - 15])) localChange = true
    const u = (f.t - time) / radius
    const row = [1, u, u * u, u * u * u, p[0] * aspect, p[1]]
    for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) normal[i][j] += row[i] * row[j]
  }
  if (!localChange) return
  // Solve the two least-squares fits together, with partial pivoting.
  for (let i = 0; i < 4; i++) {
    let p = i
    for (let j = i + 1; j < 4; j++) if (Math.abs(normal[j][i]) > Math.abs(normal[p][i])) p = j
    const scale = normal[p][i]
    if (Math.abs(scale) < 1e-8) return
    ;[normal[i], normal[p]] = [normal[p], normal[i]]
    for (let j = i; j < 6; j++) normal[i][j] /= scale
    for (let k = 0; k < 4; k++) {
      if (k === i) continue
      const factor = normal[k][i]
      for (let j = i; j < 6; j++) normal[k][j] -= factor * normal[i][j]
    }
  }
  const magnitude = (n: number) => Math.hypot(normal[n][4], normal[n][5]) / radius ** n
  return [magnitude(1), 2 * magnitude(2), 6 * magnitude(3)]
}

export function wristKinematics(frames: Frame[], aspect: number) {
  if (!(aspect > 0 && Number.isFinite(aspect))) return
  let a = 0,
    b = 0
  for (const f of frames) {
    if (!f.body?.[15] && !f.body?.[16]) continue
    while (a < frames.length && f.t - frames[a].t > radius + 1e-6) a++
    while (b < frames.length && frames[b].t - f.t <= radius + 1e-6) b++
    if (b - a < 5 || f.t - frames[a].t < 0.12 || frames[b - 1].t - f.t < 0.12) continue
    const window = frames.slice(a, b)
    if (window.some((v, i) => i > 0 && v.t - window[i - 1].t > 0.115)) continue
    const estimates = [15, 16]
      .map((hand) => derivatives(window, f.t, hand, aspect))
      .filter((v): v is number[] => !!v)
    if (!estimates.length) continue
    const mean = (i: number) => estimates.reduce((n, row) => n + row[i], 0) / estimates.length
    f.speed = mean(0)
    f.acceleration = mean(1)
    f.jerk = mean(2)
  }
}
