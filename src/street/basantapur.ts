import type { Batch, XYZ } from './geometry'

// A local facade frame, with positive depth pointing out into the square.
function face(b: Batch, x: number, z: number, angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const p = (u: number, y: number, v: number): XYZ => [x + u * c - v * s, y, z + u * s + v * c]
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, tint: string) =>
    b.box(...p(u, y, v), w, h, d, tint, angle)
  const round = (
    u: number,
    y: number,
    v: number,
    r: number,
    t: number,
    h: number,
    tint: string,
    n = 8,
  ) => b.drum(...p(u, y, v), r, t, h, tint, n, angle)
  function arch(
    u: number,
    y: number,
    v: number,
    r: number,
    w: number,
    tint: string,
    inside: string,
  ) {
    const point = (i: number, radius: number, d: number) =>
      p(u + radius * Math.cos((i * Math.PI) / 8), y + radius * Math.sin((i * Math.PI) / 8), v + d)
    for (let i = 0; i < 8; i++) {
      b.quad(p(u, y, v), point(i, r + 0.01, 0), point(i + 1, r + 0.01, 0), p(u, y, v), inside)
      b.quad(
        point(i, r + w, 0.03),
        point(i + 1, r + w, 0.03),
        point(i + 1, r, 0.03),
        point(i, r, 0.03),
        tint,
      )
    }
  }
  return { p, box, round, arch }
}

const ivory = '#fff8e9',
  lime = '#e6ded2',
  glass = '#394141',
  timber = '#44241b',
  gilt = '#d69439'

// Gaddi Baithak wraps the south and west sides of Nucha Chok. Keep the
// courtyard open and put the triple-arched portico on the short western face.
export function gaddiBaithak(b: Batch, x: number, z: number, close: boolean) {
  const a = 0.193
  const { box, round, arch, p } = face(b, x, z, a + Math.PI / 2)
  box(-2.85, 7.65, 12.54, 35.9, 15.6, 6.65, lime)
  box(7.53, 7.6, -9.55, 15.06, 15.5, 37.7, lime)
  for (const y of [1.25, 5.32, 10.35, 15.36, 16.55]) {
    box(-2.85, y, 12.54, 36.44, 0.33, 7.24, ivory)
    box(7.53, y, -9.55, 15.67, 0.33, 38.3, ivory)
  }
  // Projecting corner piers, terrace and double cornice.
  box(6.3, 1.04, 16.56, 17.48, 2.25, 2, ivory)
  for (const u of [-1.48, 14.08]) {
    box(u, 8.15, 16.4, 1.74, 16.4, 1.3, ivory)
    box(u, 16.71, 16.48, 2.02, 1.1, 1.78, lime)
  }
  for (const y of [14.5, 15.02, 16.8]) box(6.3, y, 16.12, 18.18, 0.31, 3.49, ivory)
  for (const u of [-1.9, -0.92, 0.78, 4.46, 8.14, 11.82, 13.52, 14.5]) {
    round(u, 2.03, 17.11, 0.46, 0.35, 12.41, ivory, close ? 10 : 6)
    if (close)
      for (const y of [2.51, 3.26, 13.58, 14.09]) {
        box(u, y, 17.11, 1.07, 0.3, 1.08, ivory)
        round(u, y + 0.13, 17.11, 0.56, 0.44, 0.16, lime)
      }
  }
  for (const u of [2.62, 6.3, 9.98]) {
    box(u, 5.06, 15.91, 2, 4.26, 0.15, glass)
    box(u, 9.39, 15.93, 2.92, 3.05, 0.15, glass)
    arch(u, 10.9, 16.03, 1.46, 0.26, ivory, glass)
    if (close) {
      for (const j of [-1, 0, 1]) box(u + j * 0.77, 9.51, 16.055, 0.095, 3.23, 0.1, lime)
      for (const y of [3.03, 7.42, 10.93]) box(u, y, 16.18, 3.1, 0.22, 0.59, ivory)
      for (const j of [-1, 0, 1]) box(u + j * 0.98, 5.1, 16.055, 0.13, 4.3, 0.14, ivory)
    }
  }
  for (const y of [2.22, 3.18]) box(6.3, y, 17.67, 17.47, 0.23, 0.26, ivory)
  if (close)
    for (let j = 0; j < 16; j++) {
      const u = 6.3 + (j - 7.5) * 1.07
      box(u - 0.51, 2.7, 17.64, 0.13, 0.85, 0.18, ivory)
      for (const d of [-1, 1])
        b.quad(
          p(u - d * 0.5, 2.2, 17.7),
          p(u - d * 0.5 + 0.14, 2.2, 17.7),
          p(u + d * 0.5 + 0.14, 3.12, 17.7),
          p(u + d * 0.5, 3.12, 17.7),
          ivory,
        )
    }
  // Tall sash windows on the south return and north wing.
  const south = face(b, x, z, a)
  for (const wing of [false, true]) {
    const part = wing ? south : { box }
    const v = wing ? 15.1 : 15.9
    const n = wing ? 13 : 5
    for (let j = 0; j < n; j++) {
      const u = wing ? -13.76 + j * 3.29 : -18.69 + j * 3.36
      for (const y of [3.1, 8.05, 13.01]) {
        part.box(u, y, v, 1.68, 3.29, 0.18, glass)
        if (!close) continue
        part.box(u, y, v + 0.14, 0.13, 3.33, 0.12, ivory)
        part.box(u, y + 0.58, v + 0.14, 1.77, 0.12, 0.12, ivory)
        part.box(u, y - 1.72, v + 0.14, 2.13, 0.25, 0.48, ivory)
      }
    }
  }
}

// Five carved doorways below a wide, shallow hipped roof. The paired
// figures look down from the small window directly above the middle door.
export function shivaParvati(b: Batch, x: number, z: number, close: boolean) {
  const { p, box, round, arch } = face(b, x, z, 0.341)
  for (let i = 0; i < 3; i++) {
    box(0, 0.39 + i * 0.79, 0, 15.84 - i * 1.58, 0.83, 10.88 - i * 1.37, '#a95c43')
    box(0, 0.79 + i * 0.79, 0, 16 - i * 1.58, 0.12, 11.05 - i * 1.37, '#daa480')
  }
  for (let i = 0; i < 12; i++)
    box(0, 0.095 + i * 0.2, 6.31 - i * 0.228, 2.43, 0.21, 0.25, '#b59c80')
  box(0, 4.64, 0, 11.5, 4.58, 6.26, '#b76645')
  box(0, 7.77, 0, 11.82, 2.14, 6.82, timber)
  for (const [y, w] of [
    [2.59, 11.9],
    [6.61, 12.03],
    [6.88, 12.5],
    [8.8, 13.63],
  ])
    box(0, y, 0, w, 0.2, w - 4.95, '#623323')
  for (let j = -2; j <= 2; j++) {
    const u = j * 1.96,
      inside = j === 0 ? '#211912' : timber
    box(u, 3.95, 3.16, 1.57, 2.75, 0.15, inside)
    arch(u, 5.31, 3.26, 0.78, 0.15, timber, inside)
    if (!close) continue
    for (const s of [-1, 1]) {
      box(u + s * 0.84, 4.06, 3.28, 0.14, 3, 0.23, '#713e29')
      box(u + s * 0.84, 5.27, 3.38, 0.29, 0.16, 0.21, '#a66442')
    }
    if (j !== 0) for (const h of [2.91, 4.37, 5.17]) box(u, h, 3.29, 1.51, 0.085, 0.1, '#8a4d34')
  }
  for (const u of [-6.59, 6.59]) for (const v of [-4, 4]) round(u, 9.67, v, 0.086, 0.02, 0.5, gilt)
  const corner = (i: number, top: boolean) => {
    const u = i === 0 || i === 3 ? -1 : 1,
      v = i < 2 ? -1 : 1
    return p(u * (top ? 2.65 : 7.16), top ? 11.12 : 9.53, top ? 0 : v * 4.57)
  }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    b.quad(corner(j, false), corner(i, false), corner(i, true), corner(j, true), '#995539')
  }
  box(0, 11.15, 0, 5.62, 0.2, 0.34, '#c27c42')
  box(0, 9.31, 0, 14.35, 0.45, 9.17, '#6b321f')
  box(0, 9.37, 0, 14.42, 0.17, 9.23, '#a93b2c')
  for (const u of [-0.87, 0, 0.87]) {
    round(u, 11.2, 0, 0.28, 0.16, 0.49, gilt)
    round(u, 11.69, 0, 0.14, 0.018, 0.48, '#ffcf53')
  }
  if (!close) return
  for (let i = -10; i <= 10; i++) {
    const u = i * 0.56
    box(u, 7.92, 3.45, 0.08, 1.86, 0.1, '#7c4833')
    b.quad(
      p(u - 0.07, 6.99, 3.42),
      p(u + 0.07, 6.99, 3.42),
      p(u + 0.07, 9.16, 4.49),
      p(u - 0.07, 9.16, 4.49),
      '#61301c',
    )
  }
  box(0, 7.81, 3.69, 1.74, 1.42, 0.19, '#1f1713')
  arch(0, 8.27, 3.83, 0.68, 0.18, '#995b2d', '#1f1713')
  for (const s of [-1, 1]) {
    round(0.29 * s, 7.19, 3.88, 0.26, 0.19, 0.47, s === 1 ? '#9d4b29' : '#c1bfaa')
    round(0.29 * s, 7.66, 3.9, 0.17, 0.17, 0.28, '#e5c389')
    round(0.29 * s, 7.94, 3.89, 0.22, 0.06, 0.31, gilt)
    const u = 1.85 * s
    box(u, 0.35, 6, 1.12, 0.73, 1.55, '#857468')
    box(u, 0.85, 6, 1.27, 0.23, 1.68, '#b9a18b')
    box(u, 1.59, 5.95, 0.82, 0.82, 1.08, '#5e5653')
    round(u, 1.92, 6.28, 0.51, 0.4, 0.67, '#665c55')
    box(u, 2.1, 6.76, 0.52, 0.28, 0.35, '#958675')
    for (const side of [-1, 1]) round(u + side * 0.31, 0.96, 6.35, 0.14, 0.16, 0.74, '#76685e')
  }
  box(0, 7.12, 3.73, 2.04, 0.17, 0.74, '#874823')
}

// The freestanding bronze bell lies on the narrow passage north of the
// Shiva Parvati terrace, with its swing contained by two masonry uprights.
export function talejuBell(b: Batch, x: number, z: number, close: boolean) {
  const { box, round } = face(b, x, z, 0.377)
  for (const i of [0, 1, 2])
    box(0, 0.18 + 0.32 * i, 0, 7.37 - 0.56 * i, 0.35, 6.86 - 0.57 * i, '#a65b42')
  for (const side of [-1, 1]) {
    const u = side * 2.2
    box(u, 3.46, 0, 1.39, 5, 2.2, '#9d4b35')
    box(u, 5.83, 0, 1.76, 0.41, 2.54, '#d3996f')
    box(u, 6.21, 0, 1.35, 0.36, 2.37, timber)
    round(u, 6.4, 0, 0.21, 0.03, 0.57, gilt)
  }
  box(0, 5.4, 0, 5.58, 0.44, 0.47, timber)
  round(0, 4.48, 0, 0.16, 0.15, 0.81, '#493c2c')
  round(0, 2.31, 0, 1.24, 0.89, 0.64, '#554737', 14)
  round(0, 2.95, 0, 0.89, 0.7, 1.24, '#594c38', 14)
  round(0, 4.19, 0, 0.7, 0.26, 0.38, '#5c4d34', 14)
  if (close)
    for (const [y, r] of [
      [2.33, 1.26],
      [2.8, 1],
      [3.72, 0.8],
      [4.1, 0.75],
    ])
      round(0, y, 0, r, r, 0.086, '#8a714a', 14)
}
