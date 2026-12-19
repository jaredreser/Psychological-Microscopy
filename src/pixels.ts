import type { Point } from './signals.ts'

// Independent check on pose jitter. Compare a small grayscale preview with
// the last changed frame so slow motion accumulates across near duplicates.
export function grayscale(data: Uint8ClampedArray) {
  const out = new Uint8Array(data.length / 4)
  for (let i = 0; i < out.length; i++)
    out[i] = (data[i * 4] * 3 + data[i * 4 + 1] * 6 + data[i * 4 + 2]) / 10
  return out
}
export function changed(previous: Uint8Array, current: Uint8Array, width: number, center?: Point) {
  const height = current.length / width
  const [x, y] = center ?? [0.5, 0.5],
    radius = center ? 0.075 : 0.5
  const left = Math.max(0, Math.floor((x - radius) * width)),
    right = Math.min(width, Math.ceil((x + radius) * width))
  const top = Math.max(0, Math.floor((y - radius) * height)),
    bottom = Math.min(height, Math.ceil((y + radius) * height))
  if (right <= left || bottom <= top) return false
  let total = 0,
    large = 0
  const count = (right - left) * (bottom - top)
  for (let j = top; j < bottom; j++)
    for (let i = left; i < right; i++) {
      const k = j * width + i
      const delta = Math.abs(previous[k] - current[k])
      total += delta
      if (delta >= 14) large++
    }
  return center
    ? large / count > 0.018 || total / count > 2.6
    : large / count > 0.0002 || total / count > 0.85
}
export function inView(v: { x: number; y: number; visibility: number }) {
  return v.x > 0.01 && v.x < 0.99 && v.y > 0.01 && v.y < 0.99 && v.visibility >= 0.72
}
