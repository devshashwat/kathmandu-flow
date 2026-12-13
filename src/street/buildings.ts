import { Batch, local, rng, type Point, type XYZ } from './geometry'
import type { Footprint } from './district'

const plaster = [
  '#be7560',
  '#f2deba',
  '#dfb1a1',
  '#efe8d8',
  '#b3cecd',
  '#e5c188',
  '#cb9574',
  '#e4d2bd',
  '#eab9a5',
  '#bd7864',
]
const roofs = ['#b5a79a', '#bbb3a9', '#bfada1', '#aab5b1', '#889eac', '#c49782']
const glass = ['#485866', '#504649', '#324251', '#45565a', '#627782']
const shops = ['#c34e36', '#33587c', '#00837f', '#d68e42', '#8a3439', '#476885']
const tower = [85.3168186, 27.7075063],
  shrine = [85.31531, 27.70781]
export function buildings(b: Batch, features: Footprint[], origin: Point) {
  const [tx, tz] = local(tower, origin),
    [sx, sz] = local(shrine, origin)
  for (const { kind, ring, h: height, paint } of features) {
    if (kind !== 'building' || ring.length < 4) continue
    const n = ring.length - 1
    let x = 0,
      z = 0,
      area = 0
    for (let i = 0; i < n; i++) {
      x += ring[i][0] / n
      z += ring[i][1] / n
      area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]
    }
    if (Math.abs(area) < 19 || Math.hypot(x - tx, z - tz) < 6 || Math.hypot(x - sx, z - sz) < 9)
      continue
    const random = rng(Math.round(x * 30) * 199 + Math.round(z * 30)),
      dist = Math.hypot(x, z)
    const campus = Math.hypot(x - tx - 19, z - tz) < 22
    const h = campus ? 11 : height
    const tint = campus ? '#f6ecd5' : plaster[paint]
    const floors = Math.max(1, Math.round(h / 3.25))
    const frame = paint % 3 === 0 ? '#ead9bb' : '#f8efdc'
    const pane = glass[paint % 5],
      awning = shops[Math.floor(random() * shops.length)]
    b.polygon(ring, h, roofs[Math.floor(random() * roofs.length)])
    for (let i = 0; i < n; i++) {
      const [u, v] = ring[i],
        [a, c] = ring[i + 1]
      const l = Math.hypot(a - u, c - v)
      if (l < 0.1) continue
      const cos = (a - u) / l,
        sin = (c - v) / l
      const side = area > 0 ? 1 : -1
      const at = (d: number, y: number, o: number): XYZ => [
        u + cos * d + side * sin * o,
        y,
        v + sin * d - side * cos * o,
      ]
      function panel(
        start: number,
        end: number,
        bottom: number,
        top: number,
        o: number,
        col: string,
      ) {
        b.quad(at(start, bottom, o), at(end, bottom, o), at(end, top, o), at(start, top, o), col)
      }
      panel(0, l, 0, h, 0, tint)
      if (dist > 205 || l < 1.5) continue
      panel(0, l, h - 0.33, h + 0.45, 0.04, frame)
      const bays = Math.max(1, Math.floor(l / 2.9)),
        step = l / bays
      for (let j = 0; j < floors; j++) {
        const y = (h * j) / floors
        if (dist < 150 || campus) panel(0, l, y + 0.02, y + 0.24, 0.06, frame)
        for (let k = 0; k < bays; k++) {
          const mid = step * (k + 0.5),
            w = Math.min(1.2, step * 0.29)
          if (j === 0 && h > 6 && !campus && dist < 140 && paint % 3 !== 0) {
            panel(
              mid - step * 0.46,
              mid + step * 0.46,
              0.12,
              2.38,
              0.12,
              k % 3 === 0 ? '#736e67' : '#383c3d',
            )
            panel(mid - step * 0.5, mid + step * 0.5, 2.32, 2.96, 0.14, awning)
            if (dist < 95) {
              for (let m = 0; m < 5; m++)
                panel(
                  mid - w * 0.84 + m * 0.36,
                  mid - w * 0.62 + m * 0.36,
                  2.57,
                  2.76,
                  0.17,
                  '#f2d6ae',
                )
              b.quad(
                at(mid - step * 0.5, 2.38, 0.1),
                at(mid + step * 0.5, 2.38, 0.1),
                at(mid + step * 0.5, 2.15, 0.88),
                at(mid - step * 0.5, 2.15, 0.88),
                awning,
              )
            }
          } else {
            if (dist < 120) panel(mid - w - 0.11, mid + w + 0.11, y + 0.76, y + 2.58, 0.09, frame)
            panel(mid - w, mid + w, y + 0.87, y + 2.48, 0.13, pane)
            if (dist < 140) {
              panel(mid - 0.045, mid + 0.045, y + 0.87, y + 2.48, 0.155, frame)
              panel(mid - w, mid + w, y + 2.35, y + 2.48, 0.16, '#2f3437')
            }
          }
        }
        if (dist < 135 && l > 5 && j > 0 && paint % 3 === 1) {
          const pt = at(l / 2, y, 0.44)
          b.box(pt[0], y, pt[2], l, 0.21, 1.15, frame, Math.atan2(sin, cos))
          panel(0, l, y, y + 0.6, 1, '#6d7776')
          panel(0, l, y + 0.83, y + 0.92, 1, '#383634')
        }
      }
    }
    if (dist < 180 && Math.abs(area) > 93 && h >= 6 && random() > 0.24) {
      const offset = (random() - 0.5) * 3
      x += offset
      z -= offset
      b.box(x, h + 1.2, z, 3.4, 2.4, 3.3, tint)
      b.box(x, h + 2.44, z, 3.65, 0.18, 3.6, frame)
      b.drum(x, h + 2.5, z, 0.79, 0.79, 1.27, random() > 0.24 ? '#31393c' : '#547f9f', 8)
      b.drum(x, h + 3.77, z, 0.79, 0.44, 0.22, '#42494a', 8)
      if (random() < 0.53) b.box(x - 2.4, h + 0.34, z, 1.32, 0.13, 2.7, '#45596c')
    }
  }
  if (Math.hypot(tx, tz) < 440) clockTower(b, tx, tz)
  if (Math.hypot(sx, sz) < 440) temple(b, sx, sz)
}

function clockTower(b: Batch, x: number, z: number) {
  const ivory = '#fff4da',
    trim = '#ddac53',
    shadow = '#4e4442',
    angle = 0.25
  const band = (y: number, w: number, h: number, c: string) => b.box(x, y, z, w, h, w, c, angle)
  band(13, 8.1, 26, ivory)
  band(1.2, 9.6, 2.4, '#ba8a62')
  for (const i of [5, 18.6, 19.3, 25.3, 26, 29.3, 29.8])
    band(i, i === 29.8 ? 11 : i > 24 ? 9.8 : 8.7, 0.38, i === 18.6 || i === 25.3 ? trim : ivory)
  for (let face = 0; face < 4; face++) {
    const a = angle + (face * Math.PI) / 2
    const at = (d: number, y: number, o: number): XYZ => [
      x + Math.cos(a) * d - Math.sin(a) * o,
      y,
      z + Math.sin(a) * d + Math.cos(a) * o,
    ]
    for (const j of [-1, 0, 1]) {
      b.box(...at(j * 1.75, 11.8, 4.09), 0.52, 12, 0.18, trim, a)
      b.box(...at(j * 1.75, 12, 4.22), 0.62, 2.6, 0.1, shadow, a)
    }
    for (const j of [-1.5, -0.5, 0.5, 1.5])
      b.box(...at(j * 2.35, 27.74, 3.5), 0.58, 3.3, 0.58, ivory, a)
    for (const [r, o, c] of [
      [2.55, 4.12, trim],
      [2.1, 4.16, '#2b456d'],
      [1.78, 4.2, ivory],
    ] as const) {
      const pt = (i: number) =>
        at(Math.cos((i * Math.PI) / 12) * r, 22.35 + Math.sin((i * Math.PI) / 12) * r, o)
      for (let i = 0; i < 12; i++) b.quad(pt(i), pt(i + 1), pt(23 - i), pt(24 - i), c)
    }
    for (let j = 0; j < 12; j++)
      b.box(
        ...at(Math.cos((j * Math.PI) / 6) * 1.51, 22.35 + Math.sin((j * Math.PI) / 6) * 1.51, 4.25),
        0.22,
        0.22,
        0.08,
        shadow,
        a,
      )
    b.box(...at(0, 22.97, 4.28), 0.2, 1.35, 0.1, shadow, a)
    b.box(...at(0.47, 22.35, 4.28), 1.1, 0.21, 0.1, shadow, a)
  }
  b.drum(x, 30, z, 4.35, 4.1, 1.5, ivory, 12)
  b.drum(x, 31.5, z, 4.1, 3.4, 1.45, '#e6decb', 12)
  b.drum(x, 32.95, z, 3.4, 1.8, 1.36, '#d1c3b1', 12)
  b.drum(x, 34.31, z, 1.8, 0.5, 0.5, ivory, 12)
  b.drum(x, 34.8, z, 0.56, 0.03, 2.8, trim)
}
function temple(b: Batch, x: number, z: number) {
  for (let i = 0; i < 3; i++) b.box(x, 1 + i * 0.5, z, 15 - i * 2, 1, 15 - i * 2, '#dbcec0')
  b.box(x, 5, z, 8, 5, 8, '#fcefdc')
  for (let j = 0; j < 3; j++) {
    b.drum(x, 7.5 + j * 2.3, z, 8 - j * 1.9, 4 - j * 1.1, 2.3, '#986343', 4, Math.PI / 4)
    b.drum(x, 7.45 + j * 2.3, z, 8.1 - j * 1.9, 8.1 - j * 1.9, 0.21, '#e1b760', 4, Math.PI / 4)
  }
  b.drum(x, 14, z, 1, 0.08, 3, '#dfa337')
}
