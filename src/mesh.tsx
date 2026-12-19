import { useRef, useEffect } from 'react'
import model from './canonical.obj?raw'
import { pitchTrack } from './acoustics'
import {
  unpack,
  briefSounds,
  avg,
  clamp,
  features,
  levelsOf,
  movements,
  ordered,
  quiet,
  repairs,
  type Frame,
  type Word,
  type Result,
  type Point,
} from './signals'

// Geometry from the MediaPipe canonical mesh. See THIRD_PARTY.md.
// Both the illustration and sample use these synthetic vertices.
const rows = model.split('\n')
const vertices = rows.filter((s) => s.startsWith('v ')).map((s) => s.split(' ').slice(1).map(Number))
const tris = rows
  .filter((s) => s.startsWith('f '))
  .map((s) =>
    s
      .split(' ')
      .slice(1)
      .map((v) => Number(v.split('/')[0]) - 1),
  )
const { sin, cos, abs, exp } = Math
function projection(yaw: number, pitch: number, roll: number, open: number, blink: number) {
  return vertices.map(([x, y, z]) => {
    const eyelid = exp(-((abs(x) - 3.2) ** 2 / 2.5 + (y - 2.63) ** 2 / 0.62))
    const jaw = clamp((-y - 3.8) * 1.65) * exp((-x * x) / 20)
    y -= (y - 2.63) * blink * eyelid * 1.25 + jaw * open
    z -= jaw * open * 0.32
    const u = x * cos(yaw) + (z - 2) * sin(yaw)
    const w = (z - 2) * cos(yaw) - x * sin(yaw)
    const v = y * cos(pitch) - w * sin(pitch)
    return [
      u * cos(roll) - v * sin(roll),
      v * cos(roll) + u * sin(roll),
      w * cos(pitch) + y * sin(pitch),
    ]
  })
}
const eyeRings = [
  [33, 160, 158, 133, 153, 144, 33],
  [263, 387, 385, 362, 380, 373, 263],
]
const lipRings = [
  [61, 37, 0, 267, 291, 314, 17, 84, 61],
  [78, 82, 13, 312, 308, 317, 14, 87, 78],
]
const brow = [
  [70, 63, 105, 66, 107],
  [336, 296, 334, 293, 300],
]
const outline = [
  10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176,
  149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109, 10,
]
const limbs = [
  [11, 12, 24, 23, 11],
  [11, 13, 15, 17, 19, 15, 21],
  [12, 14, 16, 18, 20, 16, 22],
  [23, 25, 27, 29, 31, 27],
  [24, 26, 28, 30, 32, 28],
]
const paths = (
  c: CanvasRenderingContext2D,
  ps: Point[],
  indices: number[][],
  scaleX = 1,
  scaleY = 1,
) => {
  c.beginPath()
  for (const arr of indices) {
    let drawing = false
    for (const i of arr) {
      const pt = ps[i]
      if (!pt) {
        drawing = false
        continue
      }
      const x = pt[0] * scaleX,
        y = pt[1] * scaleY
      if (!drawing) c.moveTo(x, y)
      else c.lineTo(x, y)
      drawing = true
    }
  }
  c.stroke()
}
export function Overlay({
  frames,
  index,
  show,
  synthetic,
}: {
  frames: Frame[]
  index: number
  show: { face: boolean; body: boolean; trails: boolean }
  synthetic: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const paint = () => {
      const c = canvas.getContext('2d')!,
        w = (canvas.width = canvas.clientWidth * 2),
        h = (canvas.height = canvas.clientHeight * 2)
      const f = frames[index]
      if (!f) return
      c.lineWidth = 1.8
      const face = unpack(f)
      if (face && (show.face || synthetic)) {
        c.strokeStyle = synthetic ? '#998cff72' : '#b3b1ff40'
        if (show.face) paths(c, face, tris, w, h)
        c.strokeStyle = synthetic ? '#c6bdff' : '#c9fffa'
        c.lineWidth = 2.4
        paths(c, face, [...eyeRings, ...lipRings, ...brow, outline, [6, 197, 5, 1, 2]], w, h)
        c.fillStyle = '#e9e3ff'
        if (show.face)
          for (const [x, y] of face) {
            c.fillRect(x * w - 1.5, y * h - 1.5, 3, 3)
          }
      }
      if (f.body && show.body) {
        c.strokeStyle = '#65f5d2'
        c.lineWidth = 3
        paths(c, f.body, limbs, w, h)
        c.fillStyle = '#b2ffed'
        f.body.forEach(([x, y], i) => {
          if (i > 10) {
            c.beginPath()
            c.arc(x * w, y * h, 5, 0, Math.PI * 2)
            c.fill()
          }
        })
      }
      if (show.trails) {
        c.lineWidth = 3
        for (let i = index; i > 0 && f.t - frames[i].t < 0.65; i--) {
          const a = frames[i],
            b = frames[i - 1]
          if (a.t - b.t > 0.12) continue
          for (const [p, q] of [
            [a.nose || a.face?.[1], b.nose || b.face?.[1]],
            [a.body?.[15], b.body?.[15]],
            [a.body?.[16], b.body?.[16]],
          ]) {
            if (p && q) {
              c.strokeStyle = 'rgba(255,197,113,' + (1 - (f.t - a.t) / 0.65) + ')'
              paths(c, [p, q], [[0, 1]], w, h)
            }
          }
        }
      }
    }
    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [index, frames, show, synthetic])
  return <canvas ref={ref} aria-hidden="true" className="tracking" />
}

export function FaceArt() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!.getContext('2d')!
    c.setTransform(2, 0, 0, 2, 0, 0)
    c.clearRect(0, 0, 600, 430)
    let seed = 8324
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return seed / 2147483647
    }
    const pos = projection(-0.65, -0.02, 0.065, -0.27, 0)
    const screen: Point[] = pos.map(([x, y]) => [278 + x * 21.8, 203 - y * 21.8])
    // Redistribute points by projected surface area, fading toward the back.
    const faces = tris
      .map((ids) => {
        const [a, b, d] = ids.map((i) => pos[i])
        const [x, y, z] = b.map((v, k) => v - a[k]),
          [u, v, w] = d.map((j, k) => j - a[k])
        const nx = y * w - z * v,
          ny = z * u - x * w,
          nz = x * v - y * u,
          len = Math.hypot(nx, ny, nz)
        return {
          ids,
          z: (a[2] + b[2] + d[2]) / 3,
          nz: nz / len,
          light: clamp((-0.77 * nx + 0.52 * ny + 0.24 * nz) / len),
          area: len * 210,
        }
      })
      .sort((a, b) => a.z - b.z)
    // Faint particle field and crosshairs
    for (let i = 0; i < 1800; i++) {
      const rad = 30 + random() ** 0.6 * 275,
        angle = random() * 6.283,
        x = 300 + rad * cos(angle),
        y = 211 + 0.77 * rad * sin(angle)
      c.fillStyle = 'rgba(164,146,255,' + random() * 0.34 + ')'
      const r = random() * 1.55
      c.fillRect(x, y, r, r)
    }
    for (const { ids, light, nz, area, z } of faces) {
      const [a, b, d] = ids.map((i) => screen[i])
      const shade = (light * 0.73 + 0.27) * clamp(0.68 + z * 0.055, 0.12, 1) * (nz < 0 ? 0.24 : 1)
      const grad = clamp((a[0] - 150) / 230)
      c.beginPath()
      c.moveTo(...a)
      c.lineTo(...b)
      c.lineTo(...d)
      c.closePath()
      c.fillStyle = 'rgba(91,58,200,' + shade * 0.23 + ')'
      c.fill()
      c.strokeStyle = 'rgba(164,140,255,' + (shade * 0.38 + 0.024) + ')'
      c.lineWidth = 0.62
      c.stroke()
      for (let j = 0; j < area * 0.24; j++) {
        const p = random(),
          q = random(),
          r = p + q > 1 ? 1 - p : p,
          s = p + q > 1 ? 1 - q : q
        const x = a[0] + r * (b[0] - a[0]) + s * (d[0] - a[0]),
          y = a[1] + r * (b[1] - a[1]) + s * (d[1] - a[1])
        const t = 0.45 + random() * 0.82
        c.fillStyle =
          'rgba(' +
          Math.floor(102 + grad * 90 + light * 54) +
          ',' +
          Math.floor(139 - grad * 40 + light * 75) +
          ',255,' +
          shade * (0.3 + random()) +
          ')'
        c.fillRect(x, y, t, t)
        if (random() < grad * 0.14) {
          c.globalAlpha = 0.4
          c.fillRect(x + random() ** 2 * 100, y + (random() - 0.5) * 50, t * 1.3, t)
          c.globalAlpha = 1
        }
      }
    }
    c.globalCompositeOperation = 'lighter'
    c.lineWidth = 0.85
    c.strokeStyle = '#887dff99'
    paths(c, screen, [...eyeRings, ...lipRings, ...brow])
    for (const [i, [x, y]] of screen.entries()) {
      const bright = clamp((pos[i][2] + 3) * 0.18, 0.1, 1)
      c.fillStyle = 'rgba(189,170,255,' + bright + ')'
      c.beginPath()
      c.arc(x, y, random() * 1.15 + 0.45, 0, Math.PI * 2)
      c.fill()
    }
    for (const i of [
      10, 284, 152, 1, 61, 263, 386, 291, 70, 234, 400, 200, 330, 67, 107, 145, 118, 172, 50, 127, 374,
      168,
    ]) {
      const [x, y] = screen[i],
        r = 8 + random() * 10
      const halo = c.createRadialGradient(x, y, 0, x, y, r)
      halo.addColorStop(0, '#bcb2ff')
      halo.addColorStop(0.19, '#6445ff70')
      halo.addColorStop(1, '#684aff00')
      c.fillStyle = halo
      c.fillRect(x - r, y - r, r * 2, r * 2)
      c.fillStyle = '#e8e4ff'
      c.beginPath()
      c.arc(x, y, 2.2, 0, 6.29)
      c.fill()
    }
    c.globalCompositeOperation = 'source-over'
    for (const [i, x, y, label] of [
      [386, 463, 114, 'EYE  /  386'],
      [291, 438, 318, 'LIP  /  291'],
      [1, 30, 209, 'NOSE  /  01'],
    ] as const) {
      const [cx, cy] = screen[i],
        side = x > 300 ? 1 : -1
      c.lineWidth = 0.9
      c.strokeStyle = '#b4a4ffa1'
      c.beginPath()
      c.arc(cx, cy, 6.8, 0, Math.PI * 2)
      c.stroke()
      c.beginPath()
      c.moveTo(cx + side * 7, cy)
      const tip = x + (side < 0 ? 80 : 0)
      c.lineTo(tip - side * (16 + Math.abs(cy - y)), cy)
      c.lineTo(tip - side * 16, y)
      c.lineTo(tip, y)
      c.stroke()
      c.fillStyle = '#b8adf7'
      c.font = '11px "IBM Plex Mono",monospace'
      c.fillText(label, x + (side > 0 ? 6 : 0), y + 3.8)
    }
  }, [])
  return <canvas ref={ref} width={1200} height={860} aria-hidden="true" className="face-art" />
}

const script: [number, number, string][] = [
  [0.35, 2.38, 'I usually start my day with a walk.'],
  [2.73, 4.83, 'I take the, the path by the river.'],
  [5.925, 8.82, 'On weekends I, I like to get there early.'],
  [9.225, 11.12, 'Sometimes I stop at the bridge.'],
  [11.83, 13.67, 'Then I turn around and walk home.'],
]
export async function example(): Promise<Result> {
  const raw = await (await fetch('./example.wav')).arrayBuffer()
  const buffer = await new OfflineAudioContext(1, 1, 16000).decodeAudioData(raw)
  const duration = buffer.duration,
    audio = buffer.getChannelData(0),
    levels = levelsOf(audio),
    frames: Frame[] = []
  const words: Word[] = script.flatMap(([start, end, text]) => {
    const ws = text.split(' '),
      dt = (end - start) / ws.length
    return ws.map((text, i) => ({ text, t: start + dt * i, end: start + dt * (i + 1) }))
  })
  for (let i = 0; i < duration * 30; i++) {
    const t = i / 30,
      l = Math.floor(t * 100),
      a = clamp(avg(levels.slice(l, l + 6)) * 12)
    const blink = [1.16, 3.8, 5.3, 6.65, 9.3, 12.2].reduce(
      (n, when) => n + exp(-(((t - when) / 0.079) ** 2)),
      0,
    )
    const face: Point[] = projection(
      0.27 * sin(t * 1.6) - 0.18,
      0.08 * cos(t * 3) + 0.06 * a,
      0.05 * sin(t),
      a * 1.32 - 0.44,
      blink,
    ).map(([x, y]) => [0.5 + x * 0.027, 0.47 - y * 0.048])
    const f: Frame = { t, face }
    features(f, frames.at(-1), 16 / 9)
    frames.push(f)
  }
  return {
    duration,
    levels,
    words,
    frames,
    audio,
    pitch: pitchTrack(audio),
    events: ordered([
      ...briefSounds(levels),
      ...movements(frames, levels),
      ...repairs(words),
      ...quiet(levels),
    ]),
    warnings: [],
  }
}
