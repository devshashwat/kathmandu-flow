import sights from './sights.json'
import { Batch, local, type Point, type XYZ } from './geometry'

// Horizontal dimensions in metres. Site records below use the footprint centres
// and bearings of the Nepal OSM extract. See docs/LANDMARKS.md for references.
type Model = (b: Batch, x: number, z: number, close: boolean) => void
const white = '#fff9e9',
  gold = '#edb845',
  brass = '#a86521',
  timber = '#40261d'
const tau = 2 * Math.PI
const flags = ['#216ebe', '#fff7e8', '#dc3f2d', '#149467', '#ffcc32']

function frame(x: number, z: number, angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  return (u: number, h: number, v: number): XYZ => [x + c * u - s * v, h, z + s * u + c * v]
}

function wisdomEyes(b: Batch, x: number, z: number, y: number, w: number) {
  for (let i = 0; i < 4; i++) {
    const map = frame(x, z, (i * tau) / 4)
    const p = (u: number, v: number, d: number) => map(u * w, y + v * w, (0.502 + d) * w)
    for (const s of [-1, 1]) {
      // Almonds, irises and the sweeping brows above them.
      const band = (
        x0: number,
        x1: number,
        y0: number,
        y1: number,
        h0: number,
        h1: number,
        d: number,
        c: string,
      ) =>
        b.quad(p(s * x0, y0, d), p(s * x1, y1, d), p(s * x1, y1 + h1, d), p(s * x0, y0 + h0, d), c)
      band(0.035, 0.235, 0.01, -0.057, 0.024, 0.134, 0.002, '#812f1d')
      band(0.235, 0.445, -0.057, 0.04, 0.134, 0.002, 0.002, '#812f1d')
      band(0.055, 0.235, 0.01, -0.041, 0.007, 0.098, 0.006, white)
      band(0.235, 0.418, -0.041, 0.04, 0.098, 0.003, 0.006, white)
      band(0.182, 0.281, -0.035, -0.035, 0.097, 0.097, 0.009, '#215d82')
      band(0.205, 0.258, -0.008, -0.008, 0.07, 0.07, 0.012, '#132138')
      band(0.03, 0.115, 0.06, 0.112, 0.026, 0.02, 0.002, '#252132')
      band(0.115, 0.425, 0.112, 0.076, 0.02, 0.005, 0.002, '#252132')
    }
    b.quad(
      p(-0.033, -0.02, 0.003),
      p(0, 0.02, 0.003),
      p(0.033, -0.02, 0.003),
      p(0, -0.072, 0.003),
      '#953823',
    )
    b.quad(
      p(-0.009, -0.04, 0.003),
      p(0.009, -0.04, 0.003),
      p(0.006, -0.153, 0.003),
      p(-0.015, -0.117, 0.003),
      '#953823',
    )
  }
}

function prayerFlags(
  b: Batch,
  x: number,
  z: number,
  height: number,
  radius: number,
  end: number,
  count: number,
) {
  for (let j = 0; j < count; j++) {
    const map = frame(x, z, (j * tau) / count + 0.18)
    const n = Math.round(radius * 0.95)
    const p = (t: number, h: number) =>
      map(
        0.65 + (radius - 0.65) * t,
        height + (end - height) * t - 6 * t * (1 - t) - h,
        0.15 * Math.sin(13 * t + j) * Math.sin(Math.PI * t),
      )
    const [ax, , az] = map(radius, 0, 0)
    b.drum(ax, 0, az, 0.085, 0.06, end + 0.16, timber, 5)
    for (let k = 0; k < n; k++) {
      const a = k / n,
        d = (k + 0.89) / n
      b.quad(p(a, 0), p(d, 0), p(d, 0.58), p(a, 0.62), flags[(k + j) % 5])
    }
  }
}

function stupa(large: boolean): Model {
  return (b, x, z, close) => {
    const sides = close ? 36 : 18
    const base = large ? 6.7 : 1.05,
      radius = large ? 18 : 12.6
    const spring = base + (large ? 1.7 : 1.1)
    const h = large ? 11.2 : 9.9
    const drum = (y: number, r: number, t: number, height: number, c: string, n = sides) =>
      b.drum(x, y, z, r, t, height, c, n, Math.PI / 4)
    if (large) {
      drum(-0.16, 49.5, 49.5, 0.32, '#c89e7b')
      // The stepped mandala has projecting arms, recessed corners and
      // additional narrow, square-edged parapets.
      for (let i = 0; i < 3; i++) {
        const r = 36 - i * 6.3
        for (let j = 0; j < 3; j++) {
          const w = r * (2 - j * 0.36),
            d = r * (1.28 + j * 0.36)
          const y = i * 2.05 + j * 0.012
          b.box(x, y + 1.05, z, w, 2.1, d, white, -0.13)
          b.box(x, y + 2.02, z, w + 0.35, 0.22, d + 0.35, '#e0d2b8', -0.13)
        }
      }
      for (let i = 0; i < 16; i++) {
        const [u, , v] = frame(x, z, (i * tau) / 16 - 0.13)(47, 0.1, 0)
        b.drum(u, 0.12, v, 1.02, 0.63, 1.15, white, 8)
        b.drum(u, 1.27, v, 0.59, 0.08, 1.22, gold, 8)
      }
    }
    drum(large ? 6 : -0.15, radius + 1.05, radius + 1.05, large ? 0.7 : 1.2, white)
    drum(base, radius + 0.54, radius, 0.3, large ? '#d9c6a4' : '#3f5360')
    drum(base + 0.3, radius, radius, spring - base - 0.3, white)
    const segments = close ? 9 : 5
    for (let i = 0; i < segments; i++) {
      const a = (1.38 * i) / segments,
        d = (1.38 * (i + 1)) / segments
      drum(
        spring + h * Math.sin(a),
        radius * Math.cos(a),
        radius * Math.cos(d),
        h * (Math.sin(d) - Math.sin(a)),
        white,
      )
    }
    if (close) {
      // Four small gilded shrines face the cardinal approaches.
      for (let i = 0; i < 4; i++) {
        const yaw = (i * tau) / 4
        const p = frame(x, z, yaw)
        const [sx, , sz] = p(0, 0, radius + 0.08)
        b.box(sx, base + 1.2, sz, 2.1, 2.45, 1.27, brass, yaw)
        b.box(sx, base + 2.5, sz, 2.37, 0.25, 1.6, gold, yaw)
        b.drum(sx, base + 2.6, sz, 1.24, 0.2, 1.36, gold, 4, Math.PI / 4)
        b.drum(sx, base + 3.96, sz, 0.19, 0.01, 0.64, brass, 6)
        const niche = (a: number, h: number) => p(a, base + h, radius + 0.73)
        b.quad(
          niche(-0.67, 0.19),
          niche(0.67, 0.19),
          niche(0.67, 2.04),
          niche(-0.67, 2.04),
          '#4e3023',
        )
      }
    }
    const y = spring + h * 0.97,
      w = large ? 7.25 : 5.6
    b.box(x, y + 0.16, z, w + 0.5, 0.55, w + 0.5, brass)
    b.box(x, y + w * 0.23, z, w, w * 0.46, w, large ? white : gold)
    if (close) wisdomEyes(b, x, z, y + w * 0.24, w)
    b.box(x, y + w * 0.46, z, w + 0.43, 0.35, w + 0.43, '#a02d1b')
    b.box(x, y + w * 0.46 + 0.27, z, w + 0.62, 0.21, w + 0.62, gold)
    const start = y + w * 0.46 + 0.36,
      rise = large ? 10.5 : 8.4
    const rings = close ? 13 : 7
    for (let i = 0; i < rings; i++) {
      const a = (1 - i / rings) * w * 0.5 + 0.55,
        t = a - (w * 0.5) / rings,
        dy = rise / rings
      const level = start + i * dy,
        n = large ? 4 : 14
      drum(level, a + 0.16, a + 0.13, 0.14, brass, n)
      drum(level + 0.14, a, t, dy - 0.14, gold, n)
    }
    const top = start + rise
    drum(top, 0.67, 0.72, 0.76, '#972e23', 14)
    drum(top + 0.76, 1.62, 0.72, 0.79, gold, 14)
    drum(top + 1.55, 0.6, 0.02, 1.58, gold, 12)
    if (close)
      prayerFlags(b, x, z, top + 0.68, large ? 43 : 15.8, large ? 3.6 : 3.1, large ? 14 : 12)
  }
}

function shikhara(b: Batch, x: number, z: number, close: boolean) {
  b.drum(x, -0.15, z, 4.1, 4, 1.25, '#a18876', 12)
  b.drum(x, 1.1, z, 3.68, 3.63, 3.9, white, 12)
  b.drum(x, 5, z, 3.9, 3.8, 0.4, '#c3af8b', 12)
  b.drum(x, 5.4, z, 3.7, 1.18, 8.74, white, 12)
  if (close)
    for (let i = 0; i < 12; i++) {
      const p = frame(x, z, (tau * i) / 12)
      b.quad(
        p(3.9, 5.4, -0.22),
        p(1.2, 14.14, -0.1),
        p(1.2, 14.14, 0.1),
        p(3.9, 5.4, 0.22),
        '#d2b893',
      )
    }
  b.drum(x, 14.14, z, 1.44, 0.97, 0.62, brass, 12)
  b.drum(x, 14.76, z, 0.82, 0.02, 2.24, gold, 10)
}

// Each roof rises in two pitches and has swept corners, a dark fascia,
// tiled slopes and a raised ridge at each hip.
function pagoda(
  angle: number,
  width: number,
  levels: number,
  plinth: number,
  steps: number,
  gilded = false,
): Model {
  return (b, x, z, close) => {
    const base = plinth * 0.34,
      w = plinth > width * 1.2 ? plinth : width
    let y = 0
    for (let i = 0; i < steps; i++) {
      const d = w - ((w - width * 0.77) * i) / steps,
        h = base / steps
      b.box(x, y + h * 0.5 - 0.08, z, d, h + 0.16, d, i % 2 ? '#a4583f' : '#b76442', angle)
      y += h
      if (close) b.box(x, y, z, d + 0.09, 0.105, d + 0.09, '#d39267', angle)
    }
    if (close && steps >= 8) {
      // Narrow flights of stairs cut across the taller brick terraces.
      const run = (w - width * 0.77) / steps / 2
      const rise = base / steps
      for (let side = 0; side < 4; side++) {
        const yaw = angle + (side * tau) / 4,
          p = frame(x, z, yaw)
        for (let i = 0; i < steps * 3; i++) {
          const [u, , v] = p(0, 0, w / 2 + run * (0.84 - i / 3))
          b.box(
            u,
            ((i + 0.5) * rise) / 3,
            v,
            width * 0.21,
            rise / 3 + 0.02,
            run * 0.36,
            '#c7825d',
            yaw,
          )
        }
      }
    }
    for (let i = 0; i < levels; i++) {
      const r = width * 0.5 * Math.pow(0.72, i)
      const eave = y + r * (i === 0 ? (gilded ? 0.74 : 0.54) : 0.49)
      const apex = eave + r * (i === levels - 1 ? 0.65 : 0.39)
      const wall = r * 0.59
      b.box(x, (y + eave) / 2, z, wall * 2, eave - y, wall * 2, i === 0 ? '#8d462d' : timber, angle)
      b.box(x, eave - 0.18, z, 1.47 * r, 0.4, 1.47 * r, '#321c17', angle)
      for (let j = 0; j < 4; j++) {
        const side = angle + (j * tau) / 4,
          p = frame(x, z, side)
        // Curved eaves. Share the heights at the joins to avoid light leaks.
        const edge = (u: number, t: number, dy = 0) => {
          const span = r * (1 - (i === levels - 1 ? 0.95 : 0.67) * t)
          const curve = u * u * 0.076 * r * (1 - t)
          return p(u * span, eave + curve + (apex - eave) * (0.65 * t + 0.35 * t * t) + dy, span)
        }
        const n = close ? 6 : 2
        for (let k = 0; k < n; k++) {
          const a = (2 * k) / n - 1,
            d = (2 * (k + 1)) / n - 1
          b.quad(
            edge(a, 0, -0.19),
            edge(d, 0, -0.19),
            edge(d, 0),
            edge(a, 0),
            gilded ? brass : '#6d3423',
          )
          b.quad(
            edge(a, 0),
            edge(d, 0),
            edge(d, 0.48),
            edge(a, 0.48),
            gilded ? '#edae41' : '#7c5643',
          )
          b.quad(
            edge(a, 0.48),
            edge(d, 0.48),
            edge(d, 1),
            edge(a, 1),
            gilded ? '#d78d29' : '#533e36',
          )
          if (close)
            b.quad(
              edge(a, 0, 0.025),
              edge(d, 0, 0.025),
              edge(d, 0.045, 0.025),
              edge(a, 0.045, 0.025),
              gilded ? gold : '#c48861',
            )
        }
        if (!close) continue
        for (const t of [0, 0.48]) {
          const t1 = t === 0 ? 0.48 : 1
          b.quad(
            edge(0.945, t, 0.045),
            edge(1, t, 0.045),
            edge(1, t1, 0.045),
            edge(0.945, t1, 0.045),
            gilded ? '#ffd678' : '#b68361',
          )
        }
        const bays = i === 0 ? 5 : 3
        for (let k = 0; k < bays; k++) {
          const mid = wall * ((2 * k + 1) / bays - 1),
            a = mid - (wall * 0.71) / bays,
            d = mid + (wall * 0.71) / bays
          const y0 = y + (eave - y) * (i === 0 ? 0.07 : 0.19)
          const y1 = eave - (eave - y) * 0.2
          b.quad(
            p(a, y0, wall + 0.02),
            p(d, y0, wall + 0.02),
            p(d, y1, wall + 0.02),
            p(a, y1, wall + 0.02),
            '#231916',
          )
          const [u, , v] = p(mid, y1, wall + 0.06)
          b.box(u, y1, v, (wall * 1.68) / bays, 0.14, 0.16, gilded ? gold : '#b06031', side)
          const [cx, , cz] = p(mid, 0, wall * 1.19)
          b.box(cx, (y + eave) * 0.5, cz, 0.19, eave - y, 0.19, timber, side)
          // Angled roof struts spring out from the colonnade.
          b.quad(
            p(mid - 0.1, y1, wall * 1.19),
            p(mid + 0.1, y1, wall * 1.19),
            p(mid + 0.1, eave, r * 0.92),
            p(mid - 0.1, eave, r * 0.92),
            timber,
          )
        }
      }
      y = apex - 0.035
    }
    const cap = width * 0.042
    b.drum(x, y, z, cap, cap * 0.56, cap, gold, 8)
    b.drum(x, y + cap, z, cap * 0.54, 0.02, cap * 2.4, gold, 8)
  }
}

function dharahara(b: Batch, x: number, z: number, close: boolean) {
  const sides = close ? 32 : 16
  const band = (y: number, r: number, t: number, h: number, c: string) =>
    b.drum(x, y, z, r, t, h, c, sides)
  band(-0.2, 12, 12, 0.65, '#c0ab96')
  band(0.45, 10, 9.8, 0.75, white)
  band(1.2, 7.8, 7.8, 3.8, '#e8dece')
  band(5, 8.2, 7.9, 0.73, white)
  band(5.73, 6.1, 4.82, 50.27, '#fcf7ed')
  for (let j = 0; j < 8; j++) {
    const y = 6.1 + j * 6.21,
      r = 6.1 - ((y - 5.73) * 1.28) / 50.27
    band(y, r + 0.19, r + 0.25, 0.21, '#ac9e87')
    band(y + 0.21, r + 0.25, r + 0.15, 0.19, white)
    if (close)
      for (let i = 0; i < 6; i++) {
        const a = (tau * (i + (j % 2) * 0.5)) / 6,
          p = frame(x, z, a)
        b.quad(
          p(-0.2, y + 2.35, r),
          p(0.2, y + 2.35, r),
          p(0.2, y + 3.12, r),
          p(-0.2, y + 3.12, r),
          '#39414a',
        )
      }
  }
  band(55.5, 5, 7.52, 1.54, '#dbcdba')
  band(57.04, 7.62, 7.62, 0.52, white)
  band(57.56, 4.56, 4.56, 4.1, '#434d56')
  band(58.58, 7.62, 7.62, 0.15, '#805932')
  for (let i = 0; i < sides; i++) {
    const a = (tau * i) / sides,
      p = frame(x, z, a)
    if (i % (close ? 2 : 1) === 0) {
      const [u, , v] = p(0, 0, 4.55)
      b.box(u, 59.61, v, 0.48, 4.1, 0.55, white, a)
    }
    const [u, , v] = p(0, 0, 7.48)
    b.box(u, 58.12, v, 0.095, 1.11, 0.095, '#806145', a)
  }
  band(61.66, 5.28, 5.28, 0.48, white)
  band(62.14, 4.56, 4.56, 0.65, '#c9b69c')
  band(62.79, 4.7, 4.41, 1.35, white)
  band(64.14, 4.41, 3.62, 1.5, white)
  band(65.64, 3.62, 1.4, 1.7, white)
  band(67.34, 1.4, 0.62, 0.42, brass)
  band(67.76, 0.48, 0, 4.24, gold)
}

type Site = { center: Point; radius: number; model: Model }

function palace(b: Batch, x: number, z: number, close: boolean) {
  const a = 0.21,
    p = frame(x, z, a)
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, c: string) =>
    b.box(...p(u, y, v), w, h, d, c, a)
  const stone = '#f6e8d3',
    ivory = '#fff8eb',
    dark = '#433937'
  box(0, 7, 0, 37, 14, 29, stone)
  for (const y of [1, 7.5, 13.9, 14.5, 15.6]) box(0, y, 0, 38.4, 0.38, 30.4, ivory)
  for (const side of [-1, 1]) {
    for (let i = -4; i <= 4; i++) {
      for (const y of [4, 10.4]) {
        box(side * 18.55, y, i * 3, 0.18, 4.1, 1.72, dark)
        box(side * 18.7, y, i * 3, 0.17, 4.3, 0.13, ivory)
        box(side * 18.7, y - 2.14, i * 3, 0.35, 0.3, 2.35, ivory)
      }
      box(i * 4, 9.4, side * 14.6, 1.6, 4, 0.23, dark)
    }
  }
  for (let i = 0; i < 9; i++) box(-22 - i * 0.42, 1 - i * 0.12, 0, 1, 0.24, 18, stone)
  for (let i = -3; i <= 3; i++) {
    const [u, , v] = p(-21.6, 0, i * 2.65)
    b.drum(u, 1, v, 0.52, 0.4, 12.6, ivory, 12)
    for (const y of [1.1, 1.7, 12.9, 13.4]) box(-21.6, y, i * 2.65, 1.36, 0.38, 1.36, stone)
  }
  for (const y of [13.8, 14.3, 16]) box(-20.35, y, 0, 5.3, 0.48, 19.7, ivory)
  if (close) for (let i = -18; i <= 18; i++) box(-22.7, 15, i * 0.5, 0.24, 1.8, 0.24, stone)
}
function smallSite(kind: string, w: number): Model {
  return (b, x, z) => {
    const r = w * 0.46
    b.box(x, 0.22, z, w, 0.5, w, '#ad6850')
    if (kind === 'statue') {
      b.box(x, 1.2, z, 1, 2, 1, '#67564d')
      b.drum(x, 2.2, z, 0.42, 0.28, 1.2, '#344339', 8)
      b.drum(x, 3.4, z, 0.23, 0.2, 0.4, '#485c49', 8)
    } else if (kind === 'stupa' || kind === 'buddhist') {
      b.drum(x, 0.48, z, r, r * 0.84, r * 0.55, white, 12)
      b.drum(x, 0.48 + r * 0.55, z, r * 0.84, r * 0.32, r * 0.45, white, 12)
      b.box(x, 0.48 + r * 1.16, z, r * 0.53, r * 0.35, r * 0.53, brass)
      b.drum(x, 0.48 + r * 1.33, z, r * 0.33, 0.035, r * 1.06, gold, 8)
    } else {
      b.box(x, 0.48 + r * 0.55, z, r * 1.03, r * 1.1, r * 1.03, '#a44c30')
      b.box(x, 0.48 + r * 0.43, z + r * 0.53, r * 0.49, r * 0.87, 0.1, timber)
      for (let i = 0; i < 2; i++) {
        const span = r * (1.47 - 0.52 * i),
          y = 0.48 + r * (1.1 + 0.52 * i)
        b.drum(x, y, z, span, span * 0.31, r * 0.55, '#99422a', 4, Math.PI / 4)
        b.drum(x, y - 0.09, z, span, span, 0.11, timber, 4, Math.PI / 4)
      }
      b.drum(x, 0.48 + r * 2.1, z, r * 0.18, 0.015, r * 0.48, gold, 8)
    }
  }
}

const sites: Site[] = [
  { center: [85.30633, 27.704257], radius: 3.5, model: smallSite('shrine', 4) },
  {
    center: [85.3066962, 27.704578],
    radius: 4.5,
    model: (b, x, z) => {
      for (const side of [-1, 1]) b.box(x + side * 1.95, 2.5, z, 0.56, 5, 0.56, timber)
      b.box(x, 5, z, 5.3, 0.54, 0.76, timber)
      b.drum(x, 1.9, z, 1.39, 1.03, 0.46, brass, 16)
      b.drum(x, 2.36, z, 1.03, 0.76, 1.65, '#685338', 16)
      b.drum(x, 4, z, 0.38, 0.14, 0.8, brass, 12)
    },
  },

  { center: [85.3067955, 27.7040503], radius: 21, model: palace },
  { center: [85.3064918, 27.7044129], radius: 8, model: pagoda(0.21, 14, 2, 10, 5) },
  { center: [85.3074257, 27.7049812], radius: 6, model: pagoda(0.23, 10, 2, 7, 4) },
  { center: [85.3055938, 27.7038342], radius: 4, model: pagoda(0.2, 6, 1, 4, 3) },
  { center: [85.3057089, 27.7040972], radius: 5, model: pagoda(0.2, 8, 2, 4, 3) },

  { center: [85.3619719, 27.7214802], radius: 46, model: stupa(true) }, // Boudhanath
  { center: [85.290391, 27.7149311], radius: 13, model: stupa(false) }, // Swayambhunath
  { center: [85.2905803, 27.7149855], radius: 4, model: shikhara }, // Pratappur
  { center: [85.2904846, 27.7147584], radius: 4.3, model: shikhara }, // Anantapur
  { center: [85.2902097, 27.7150452], radius: 3.8, model: pagoda(0.224, 7, 2, 2, 2, true) }, // Hariti
  { center: [85.3486653, 27.7104646], radius: 10.8, model: pagoda(0.65, 19.3, 2, 4.3, 3, true) }, // Pashupatinath
  { center: [85.3121692, 27.700545], radius: 10, model: dharahara },
  { center: [85.3061733, 27.7042636], radius: 11, model: pagoda(0.293, 13.5, 3, 22.2, 9) }, // Maju Dega
  { center: [85.3057787, 27.7039337], radius: 10.7, model: pagoda(0.201, 21.4, 3, 2.7, 2) }, // Kasthamandap
  { center: [85.3079574, 27.7049025], radius: 22, model: pagoda(0.22, 22, 3, 45.2, 12) }, // Taleju
  { center: [85.30722, 27.7046466], radius: 7, model: pagoda(0.192, 14.5, 2, 6, 3) }, // Jagan Nath
  { center: [85.3073069, 27.7047896], radius: 5, model: pagoda(0.218, 10.2, 2, 5, 3) }, // Gopinath
  { center: [85.3062815, 27.704451], radius: 6.4, model: pagoda(0.37, 12.5, 2, 5, 3) }, // Narayan
  { center: [85.3062745, 27.7039584], radius: 5, model: pagoda(0.26, 12, 3, 5, 3) }, // Trailokya Mohan
]

const cache = new WeakMap<Point, Site[]>()
function nearby(origin: Point) {
  const existing = cache.get(origin)
  if (existing) return existing
  const list = sites.filter((s) => Math.hypot(...local(s.center, origin)) < 780)
  for (const [lon, lat, kind, w] of sights as [number, number, string, number, string][]) {
    const center: Point = [lon, lat]
    if (Math.hypot(...local(center, origin)) > 720) continue
    if (list.some((s) => Math.hypot(...local(center, s.center)) < s.radius + w / 2)) continue
    if (Math.hypot(...local(center, [85.31531, 27.70781])) < 15) continue
    list.push({ center, radius: w * 0.57, model: smallSite(kind, w) })
  }
  cache.set(origin, list)
  return list
}
export function replacesBuilding(x: number, z: number, origin: Point): boolean {
  for (const { center, radius } of nearby(origin)) {
    const dx = (center[0] - origin[0]) * 98625 - x
    if (Math.abs(dx) > radius) continue
    const dz = (origin[1] - center[1]) * 110810 - z
    if (dx * dx + dz * dz < radius * radius) return true
  }
  return false
}

export function landmarks(b: Batch, origin: Point) {
  const [u, v] = local([85.30643, 27.70423], origin)
  if (Math.hypot(u, v) < 280) {
    const p = frame(u, v, 0.21)
    const colors = ['#a2583b', '#af6041', '#b4664a', '#b87055', '#9e5036']
    for (let i = -36; i < 25; i++)
      for (let j = -35; j < 31; j++) {
        const a = i * 1.3 + (j % 2) * 0.65,
          c = j * 1.35
        b.quad(
          p(a, 0.065, c),
          p(a, 0.065, c + 1.35),
          p(a + 1.3, 0.065, c + 1.35),
          p(a + 1.3, 0.065, c),
          colors[Math.abs(i * 23 + j * 17 + i * j) % 5],
        )
      }
  }
  for (const { center, model } of nearby(origin)) {
    const [x, z] = local(center, origin)
    if (Math.abs(x) > 490 || Math.abs(z) > 490) continue
    model(b, x, z, Math.hypot(x, z) < 185)
  }
}
