import { Batch, local, type Point, type XYZ } from './geometry'
import { paving } from './facades'
import { pavers } from './surfaces'

// East-facing side = +u. The temple plan and surrounding buildings are
// rotated about 37 degrees to the east/south metre grid. See LANDMARKS.md.
const center: Point = [85.3486653, 27.7104646]
const bearing = Math.atan2(0.6, 0.8)
const brass = '#bf792d',
  gold = '#f4c764',
  pale = '#f5ead3',
  dark = '#281817',
  red = '#96462f',
  wood = '#543021'
const pi = Math.PI

function frame(x: number, z: number, a: number) {
  const c = Math.cos(a),
    s = Math.sin(a)
  return (u: number, h: number, v: number): XYZ => [x + c * u - s * v, h, z + s * u + c * v]
}

// An open skirt under each curled metal roof, with standing seams running
// down to the lip. The two storeys have different crown heights and spans.
function roof(
  b: Batch,
  x: number,
  z: number,
  r: number,
  base: number,
  rise: number,
  peak: number,
  close: boolean,
  gilt: boolean,
) {
  const count = close ? (gilt ? 16 : 6) : 3
  for (let j = 0; j < 4; j++) {
    const point = frame(x, z, bearing + (j * pi) / 2)
    const at = (s: number, t: number, h = 0) => {
      const w = r + (peak - r) * t
      return point(s * w, base + rise * t * (0.75 + 0.25 * t) + r * 0.055 * s * s * (1 - t) + h, w)
    }
    for (let i = 0; i < count; i++) {
      const l = (i * 2) / count - 1,
        u = ((i + 1) * 2) / count - 1
      b.quad(at(l, 0, -0.24), at(u, 0, -0.24), at(u, 0), at(l, 0), gilt ? brass : '#632723')
      b.quad(
        at(l, 0, -0.23),
        at(u, 0, -0.23),
        point(u * r * 0.51, base - 0.45, r * 0.51),
        point(l * r * 0.51, base - 0.45, r * 0.51),
        dark,
      )
      for (const t of [0, 0.5]) {
        const tin = i % 3 === 1 ? '#637170' : '#777c76'
        const copper = ['#d6a042', '#dfad4f', '#d6a54f', '#e7b04f'][i % 4]
        b.quad(at(l, t), at(u, t), at(u, t + 0.5), at(l, t + 0.5), gilt ? copper : tin)
        if (close) {
          const k = i === 0 ? 0.046 : 0.012
          b.quad(
            at(l, t, 0.035),
            at(l + k, t, 0.035),
            at(l + k, t + 0.5, 0.035),
            at(l, t + 0.5, 0.035),
            gilt ? gold : '#989993',
          )
        }
      }
      if (close && gilt) {
        b.quad(at(l, 0, 0.04), at(u, 0, 0.04), at(u, 0.025, 0.04), at(l, 0.025, 0.04), '#fddf89')
        const m = (l + u) / 2
        const [a, h, c] = at(m, 0, -0.31)
        b.drum(a, h - 0.22, c, 0.11, 0.043, 0.22, '#936026', 5)
      }
    }
  }
}

function pinnacle(b: Batch, x: number, z: number, y: number, r: number) {
  b.drum(x, y, z, r, r * 0.5, r * 0.56, brass, 8)
  b.drum(x, y + r * 0.56, z, r * 0.5, r * 0.72, r * 0.48, gold, 8)
  b.drum(x, y + r * 1.04, z, r * 0.72, r * 0.31, r * 0.53, brass, 8)
  b.drum(x, y + r * 1.57, z, r * 0.34, r * 0.04, r * 1.83, gold, 8)
}

function sanctuary(b: Batch, x: number, z: number, close: boolean) {
  const start = b.positions.length
  const square = (y: number, w: number, h: number, col: string) =>
    b.box(x, y, z, w, h, w, col, bearing)
  for (let i = 0; i < 5; i++)
    square(0.15 + i * 0.245, 16.4 - i * 0.64, 0.34, i % 2 ? '#978378' : '#b4a295')
  for (const [level, h, w, r] of [
    [1.3, 8.6, 5.88, 9.72],
    [12, 15.26, 3.66, 7.26],
  ]) {
    square((h + level) / 2, w * 2, h - level, wood)
    square(h - 0.74, 2 * w + 0.88, 0.62, dark)
    square(h - 0.35, w * 2.54, 0.32, brass)
    square(level + 0.24, w * 2 + 0.32, 0.48, dark)
    if (!close) continue
    for (let side = 0; side < 4; side++) {
      const a = bearing + (side * pi) / 2
      const point = frame(x, z, a)
      const box = (
        u: number,
        y: number,
        d: number,
        width: number,
        height: number,
        depth: number,
        c: string,
      ) => b.box(...point(u, y, d), width, height, depth, c, a)
      const door = level < 2
      const span = h - level
      const panel = (u: number, y: number, wid: number, ht: number, depth: number, c: string) =>
        b.quad(
          point(u - wid / 2, y, w + depth),
          point(u + wid / 2, y, w + depth),
          point(u + wid / 2, y + ht, w + depth),
          point(u - wid / 2, y + ht, w + depth),
          c,
        )
      for (let i = -3; i <= 3; i++) {
        const u = (i * w) / 3.6
        const silver = door && Math.abs(i) <= 1
        panel(u, level + 0.48, w * 0.244, span * 0.65, 0.03, silver ? '#b6b0a2' : dark)
        if (silver) {
          for (let k = 0; k < 4; k++) {
            panel(u, level + 0.66 + k * 1.13, 1.18, 0.99, 0.05, '#797363')
            panel(u, level + 0.75 + k * 1.13, 1.02, 0.81, 0.07, '#d3cdbc')
            panel(u, level + 1.09 + k * 1.13, 0.15, 0.15, 0.09, brass)
          }
        } else {
          for (let k = -1; k <= 1; k++)
            panel(u + k * w * 0.065, level + 0.48, 0.05, span * 0.65, 0.05, '#815234')
        }
        panel(u, level + span * 0.715, w * 0.27, 0.18, 0.06, gold)
        const q = u * 1.18
        box(q, level + span * 0.47, w + 0.89, 0.21, span * 0.94, 0.24, wood)
        for (const y of [level + 0.5, h - 1.45]) box(q, y, w + 0.89, 0.31, 0.2, 0.32, brass)
        for (const d of [-0.09, 0.09])
          b.quad(
            point(q - 0.13, h - 1.95, w + 1 + d),
            point(q + 0.13, h - 1.95, w + 1 + d),
            point(q + 0.13, h - 0.16, r - 0.53 + d),
            point(q - 0.13, h - 0.16, r - 0.53 + d),
            d > 0 ? wood : brass,
          )
      }
      box(0, h - 0.83, w + 0.9, w * 2.18, 0.32, 0.32, dark)
      box(0, h - 0.69, w + 0.91, w * 2.26, 0.09, 0.37, gold)
      // Gilt tympanum above each of the four silver doors.
      if (door)
        for (let k = 0; k < 12; k++) {
          const arc = (i: number, d: number) =>
            point(
              Math.cos((pi * i) / 12) * d,
              level + 5.28 + Math.sin((pi * i) / 12) * 0.44 * d,
              w + 0.17,
            )
          b.quad(arc(k, 2.22), arc(k + 1, 2.22), arc(k + 1, 1.89), arc(k, 1.89), gold)
        }
    }
  }
  roof(b, x, z, 9.72, 8.6, 3.61, 3.64, close, true)
  roof(b, x, z, 7.26, 15.26, 4.6, 0.73, close, true)
  pinnacle(b, x, z, 19.83, 1.09)
  if (close)
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const [u, , v] = frame(x, z, bearing)(i * 6.88, 0, j * 6.88)
        pinnacle(b, u, v, 15.66, 0.38)
      }
  b.levelFrom(start, x, z)
}

// The white dharmashala windows, low tile bands and stone courtyard are
// deliberately lower than the brass roofs seen from the opposite bank.
const ranges = [
  [-19.6, -21.95, 30.6, 8.7, 8.5],
  [-31.5, -11.55, 5.8, 11.4, 6.9],
  [-27.6, 7.4, 7.6, 12.1, 7.5],
  [-14.5, 20.3, 21.6, 7.5, 7.6],
  [26.6, -20.5, 10.5, 21.5, 7.35],
  [23.1, 19.4, 16.7, 10.8, 5.4],
  [20.3, -17.1, 5.1, 22.3, 6.7],
  [20.4, -28.4, 8.5, 7.1, 7.2],
]
function gallery(b: Batch, x: number, z: number, w: number, d: number, h: number, close: boolean) {
  const start = b.positions.length
  b.box(x, h * 0.5 - 0.25, z, w, h + 0.5, d, pale, bearing)
  for (const [y, c] of [
    [0.45, red],
    [h - 0.14, '#d3c5aa'],
    [h * 0.5, '#ddceae'],
  ] as const)
    b.box(x, y, z, w + 0.22, 0.26, d + 0.22, c, bearing)
  b.box(x, h + 0.06, z, w + 0.52, 0.18, d + 0.52, '#a65138', bearing)
  if (close)
    for (let i = 0; i < 4; i++) {
      const a = bearing + (i * pi) / 2
      const extent = i % 2 ? d : w,
        half = (i % 2 ? w : d) / 2
      const at = frame(x, z, a)
      const n = Math.floor(extent / 2.1)
      for (let j = 0; j < n; j++) {
        const u = extent * ((j + 0.5) / n - 0.5)
        for (const y of [h * 0.12, h * 0.59]) {
          const panel = (v: number, height: number, depth: number, c: string) =>
            b.quad(
              at(u - 0.51, v, half + depth),
              at(u + 0.51, v, half + depth),
              at(u + 0.51, v + height, half + depth),
              at(u - 0.51, v + height, half + depth),
              c,
            )
          panel(y, h * 0.248, 0.022, dark)
          panel(y - 0.09, 0.11, 0.034, red)
          panel(y + h * 0.248, 0.14, 0.034, wood)
          b.quad(
            at(u - 0.034, y, half + 0.043),
            at(u + 0.034, y, half + 0.043),
            at(u + 0.034, y + h * 0.248, half + 0.043),
            at(u - 0.034, y + h * 0.248, half + 0.043),
            '#a16042',
          )
        }
      }
    }
  b.levelFrom(start, x, z)
}

function mandap(b: Batch, x: number, z: number, close: boolean, shrine: boolean) {
  const start = b.positions.length
  b.box(x, 0.15, z, 9.3, 0.69, 9.3, '#84644f', bearing)
  b.box(x, 0.53, z, 9, 0.16, 9, '#c59e79', bearing)
  if (shrine) b.box(x, 2.7, z, 6.45, 4.28, 6.45, red, bearing)
  for (let i = 0; i < 4; i++) {
    const a = bearing + (i * pi) / 2
    const at = frame(x, z, a)
    b.box(...at(0, 4.66, 3.98), 8.28, 0.55, 0.31, wood, a)
    for (let j = -2; j < 2; j++) {
      const u = j * 2
      b.box(...at(u, 2.56, 4), 0.31, 4.12, 0.31, dark, a)
      if (close) {
        b.box(...at(u, 4.17, 4), 1.14, 0.28, 0.34, wood, a)
        b.box(...at(u, 0.81, 4), 0.44, 0.46, 0.44, '#a47149', a)
        b.box(...at(u, 4.46, 4), 1.78, 0.11, 0.36, brass, a)
      }
    }
  }
  roof(b, x, z, 5.14, 4.95, 2.58, 0.42, close, false)
  pinnacle(b, x, z, 7.52, 0.42)
  b.levelFrom(start, x, z)
}

function gate(b: Batch, x: number, z: number, close: boolean, east: boolean) {
  const a = bearing - pi / 2
  const at = frame(x, z, a)
  const block = (u: number, y: number, v: number, w: number, h: number, d: number, c: string) =>
    b.box(...at(u, y, v), w, h, d, c, a)
  const start = b.positions.length
  for (const sign of [-1, 1]) {
    const u = sign * 2.18
    block(u, 2.54, 0, 1.04, 5.74, 1.4, pale)
    block(u, 0.45, 0, 1.23, 1, 1.56, '#978472')
    block(u, 5.44, 0, 1.49, 0.28, 1.64, pale)
    if (close) {
      block(u, 5.7, 0, 1.26, 0.26, 1.56, red)
      const [v, , w] = at(u, 0, 0)
      pinnacle(b, v, w, 5.8, 0.36)
      for (const side of [-1, 1]) block(u, 2.93, side * 0.71, 0.13, 4.22, 0.15, '#c7b69d')
    }
  }
  block(0, 5.1, 0, 4.21, 1.34, 1.37, pale)
  block(0, 5.78, 0, 5.83, 0.19, 1.72, '#d2c3a9')
  block(0, 5.91, 0, 5.61, 0.12, 1.69, red)
  b.drum(x, 5.97, z, 1.48, 0.56, 1.15, east ? gold : '#695548', 4, a + pi / 4)
  pinnacle(b, x, z, 7.12, 0.43)
  if (close)
    for (const sign of [-1, 1]) {
      block(0, 4.66, sign * 0.72, 3.24, 0.45, 0.085, '#32566b')
      for (let j = 0; j < 12; j++) {
        const arc = (k: number, r: number) =>
          at(Math.cos((pi * k) / 12) * r, 4.41 + 0.61 * Math.sin((pi * k) / 12) * r, sign * 0.78)
        b.quad(arc(j, 1.72), arc(j + 1, 1.72), arc(j + 1, 1.38), arc(j, 1.38), gold)
        b.quad(arc(j, 1.38), arc(j + 1, 1.38), arc(j + 1, 0), arc(j, 0), '#407381')
      }
      for (let j = -3; j <= 3; j++) block(j * 0.39, 4.68, sign * 0.789, 0.053, 0.23, 0.023, gold)
    }
  b.levelFrom(start, x, z)
}

const courtShrines: Point[] = [
  [7.1, -17.6],
  [15.5, -21.1],
  [1.59, -21.27],
  [10.1, -29],
  [6.2, -28.4],
  [1.8, -28],
]

export function pashupatinath(b: Batch, x: number, z: number, close: boolean) {
  const at = frame(x, z, bearing)
  const place = (u: number, v: number): Point => {
    const [a, , c] = at(u, 0, v)
    return [a, c]
  }
  if (Math.hypot(x, z) < 290) {
    pavers(b, place(-33, -0.25), place(32, -0.25), 53, 0.086, paving.stone)
    for (const s of [-1, 1])
      pavers(b, place(-33, s * 10.3), place(32, s * 10.3), 2.2, 0.096, paving.brick)
    pavers(b, place(-33, 0), place(32, 0), 3.2, 0.098, paving.block)
  }
  sanctuary(b, x, z, close)
  for (const [u, v, w, d, h] of ranges) gallery(b, ...place(u, v), w, d, h, close)
  mandap(b, ...place(23.25, 6.65), close, false)
  mandap(b, ...place(4.7, 17.54), close, true)
  gate(b, ...place(29.4, -2.02), close, true)
  gate(b, ...place(-36.9, 2.6), close, false)
  // A long white parapet with red coping beside the eastern stairs.
  for (const s of [-1, 1]) {
    const along = s === 1 ? 5.92 : 4.2
    const v = -2.02 + s * (2.64 + along / 2)
    for (const [h, y, c] of [
      [2.17, 0.84, pale],
      [0.15, 1.97, red],
    ] as const)
      b.box(...at(29.4, y, v), 0.49, h, along, c, bearing)
    if (close)
      for (let i = 0; i < along; i += 1.02)
        b.box(...at(29.4, 2.19, v + i - along / 2 + 0.4), 0.51, 0.38, 0.49, pale, bearing)
  }
  // Stone shrines in the northern court. Keep the walkways between them clear.
  if (close)
    for (const [u, v] of courtShrines) {
      const [cx, cz] = place(u, v)
      b.box(cx, 1.25, cz, 3.15, 2.8, 3.15, '#968879', bearing)
      b.box(cx, 2.68, cz, 3.42, 0.21, 3.42, '#716454', bearing)
      b.drum(cx, 2.78, cz, 2.2, 0.62, 1.84, '#c4b9a4', 4, bearing + pi / 4)
      pinnacle(b, cx, cz, 4.62, 0.28)
    }
  if (close) {
    // Recumbent brass Nandi faces the four silver doors.
    const start = b.positions.length
    b.box(...at(-15, 0.46, 0), 4.54, 1.17, 2.91, '#635545', bearing)
    b.box(...at(-15, 1.16, 0), 4.76, 0.21, 3.15, '#968771', bearing)
    const disc = (u: number, y: number, v: number, r: number, t: number, h: number, c: string) => {
      const [a, , d] = at(u, y, v)
      b.drum(a, y, d, r, t, h, c, 8)
    }
    for (const s of [-1, 1]) {
      disc(-15.1 + s * 0.66, 1.24, 0, 0.86, 0.91, 0.85, brass)
      disc(-15.1 + s * 0.66, 2.08, 0, 0.91, 0.37, 0.53, gold)
      b.box(...at(-14.93, 1.45, s * 0.72), 2.85, 0.33, 0.35, gold, bearing)
      disc(-13.42, 3.56, s * 0.33, 0.17, 0.024, 0.52, gold)
      b.box(...at(-13.5, 3.38, s * 0.51), 0.29, 0.13, 0.43, gold, bearing)
      disc(-13.22, 3.31, s * 0.4, 0.084, 0.06, 0.09, dark)
    }
    disc(-14.18, 2.26, 0, 0.79, 0.31, 0.96, gold)
    disc(-13.52, 2.16, 0, 0.58, 0.45, 1.43, brass)
    disc(-13.38, 3, 0, 0.59, 0.43, 0.64, gold)
    b.box(...at(-12.98, 3.05, 0), 0.57, 0.34, 0.58, brass, bearing)
    b.levelFrom(start, ...place(-15, 0))
  }
}

// Eleven Shiva shrines across the Bagmati. Positions are measured from
// OSM ways 1032548353 through 1032548363 in the same order.
const row: Point[] = [
  [44.51, 51.8],
  [47.46, 45.7],
  [50.36, 39.71],
  [53.29, 33.63],
  [56.77, 26.45],
  [59.87, 20.02],
  [63.12, 13.3],
  [66.2, 6.94],
  [69.29, 0.54],
  [72.41, -5.89],
  [75.41, -12.1],
]
const tilt = 0.451
export function shivalaya(b: Batch, x: number, z: number, close: boolean) {
  const start = b.positions.length
  const stone = '#80756a'
  const square = (w: number, y: number, h: number, c: string) => b.box(x, y, z, w, h, w, c, tilt)
  square(4.72, 0.24, 1.02, stone)
  square(4.44, 0.81, 0.2, '#50473e')
  square(3.45, 2.13, 2.52, stone)
  square(4.3, 3.52, 0.34, '#dfd3ba')
  square(4.72, 3.76, 0.16, pale)
  if (close)
    for (let j = 0; j < 4; j++) {
      const a = tilt + (j * pi) / 2
      const at = frame(x, z, a)
      b.box(...at(0, 1.75, 1.764), 1.22, 1.87, 0.08, dark, a)
      for (const s of [-1, 1]) {
        b.box(...at(s * 1.49, 2.06, 1.83), 0.27, 2.49, 0.29, '#a19482', a)
        b.box(...at(s * 0.69, 1.8, 1.84), 0.14, 2, 0.14, '#aba08c', a)
        b.box(...at(s * 1.49, 3.22, 1.83), 0.5, 0.18, 0.49, '#b0a38c', a)
      }
      for (let i = 0; i < 6; i++) {
        const top = (k: number, r: number) =>
          at(Math.cos((k * pi) / 6) * r, 2.65 + Math.sin((k * pi) / 6) * r * 0.71, 1.83)
        b.quad(top(i, 0.78), top(i + 1, 0.78), top(i + 1, 0.6), top(i, 0.6), '#c8bca4')
        b.quad(top(i, 0.6), top(i + 1, 0.6), top(i + 1, 0), top(i, 0), dark)
      }
    }
  const cap = (y: number, r: number, t: number, h: number, c: string) =>
    b.drum(x, y, z, r, t, h, c, 4, tilt + pi / 4)
  cap(3.84, 3.13, 2.03, 0.71, pale)
  cap(4.54, 2.2, 1.55, 0.44, '#e1dac7')
  cap(4.98, 1.65, 0.67, 0.71, pale)
  if (close) pinnacle(b, x, z, 5.69, 0.32)
  b.levelFrom(start, x, z)
}

export const shivalayaSites = row.map(([x, z]) => ({
  center: [center[0] + x / 98625, center[1] - z / 110810] as Point,
  model: shivalaya,
  radius: 3.22,
}))

export function pashupatiBlocked(x: number, z: number, origin: Point) {
  const [cx, cz] = local(center, origin)
  const dx = x - cx,
    dz = z - cz
  if (Math.abs(dx) > 81 || Math.abs(dz) > 58) return false
  const u = 0.8 * dx + 0.6 * dz,
    v = 0.8 * dz - 0.6 * dx
  if (Math.max(Math.abs(u), Math.abs(v)) < 6.96) return true
  if (Math.abs(u + 15) < 2.38 && Math.abs(v) < 1.6) return true
  if (Math.abs(u - 4.7) < 4.55 && Math.abs(v - 17.54) < 4.55) return true
  if (
    ranges.some(([a, c, w, d]) => Math.abs(u - a) < w / 2 + 0.14 && Math.abs(v - c) < d / 2 + 0.14)
  )
    return true
  if (Math.abs(u - 29.4) < 0.55 && Math.abs(v + 2.02) > 1.59 && v > -8.9 && v < 6.6) return true
  if (Math.abs(u + 36.9) < 0.9 && Math.abs(Math.abs(v - 2.6) - 2.18) < 0.69) return true
  if (v < -15 && courtShrines.some(([a, c]) => Math.abs(u - a) < 1.64 && Math.abs(v - c) < 1.64))
    return true
  const co = Math.cos(tilt),
    si = Math.sin(tilt)
  return row.some(
    ([a, c]) =>
      Math.abs((dx - a) * co + (dz - c) * si) < 2.33 &&
      Math.abs((dz - c) * co - (dx - a) * si) < 2.33,
  )
}
