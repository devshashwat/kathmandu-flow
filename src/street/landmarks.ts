import { pashupatinath, shivalayaSites, pashupatiBlocked, shivalaya } from './pashupati'
import { gaddiBaithak, shivaParvati, talejuBell } from './basantapur'
import { pavers } from './surfaces'
import { paving } from './facades'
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

// Recessed bronze wheel bays face the kora. The five wheels and their shafts
// follow the Boudha shrine photograph in Prayer_wheels_Boudnath,_1974.JPG.
// Use only the exposed half of each barrel, shaded inside its dark niche.
function wheelBays(b: Batch, x: number, z: number, large: boolean) {
  const count = large ? 16 : 20
  const radius = large ? 45.55 : 13.88
  for (let i = 0; i < count; i++) {
    // Leave the cardinal shrines and stairs open.
    if (!large && i % 5 === 0) continue
    const angle = (i * tau) / count + (large ? Math.PI / count - 0.13 : 0)
    const p = frame(x, z, angle)
    const base = large ? white : '#34424a'
    const lip = large ? '#d3b993' : '#202d37'
    const box = (h: number, d: number, w: number, height: number, depth: number, c: string) =>
      b.box(...p(0, h, radius + d), w, height, depth, c, angle)
    box(0.76, 0, 3.25, 1.69, 0.56, base)
    box(0.54, 0.29, 3.27, 0.12, 0.29, lip)
    box(1.56, 0.04, 3.42, 0.14, 0.88, lip)
    const face = (u: number, h: number, depth: number) => p(u, h, radius + depth)
    b.quad(
      face(-1.5, 0.6, 0.29),
      face(1.5, 0.6, 0.29),
      face(1.5, 1.49, 0.29),
      face(-1.5, 1.49, 0.29),
      '#2d1e19',
    )
    for (let j = -2; j <= 2; j++) {
      const u = j * 0.56
      const band = (
        l: number,
        r: number,
        h: number,
        top: number,
        a: number,
        d: number,
        c: string,
      ) => b.quad(face(u + l, h, a), face(u + r, h, d), face(u + r, top, d), face(u + l, top, a), c)
      band(-0.022, 0.022, 0.6, 1.49, 0.315, 0.315, brass)
      band(-0.18, -0.1, 0.77, 1.32, 0.32, 0.45, '#8a542f')
      band(-0.1, 0.1, 0.77, 1.32, 0.45, 0.45, '#bf8650')
      band(0.1, 0.18, 0.77, 1.32, 0.45, 0.32, '#764329')
      for (const y of [0.77, 1.03, 1.29]) band(-0.18, 0.18, y, y + 0.033, 0.455, 0.455, '#e4b873')
    }
  }
}

// Saffron lotus scallops painted on the lower dome. Interpolate along the
// actual facets so a narrow painted stroke follows the whitewashed surface.
function lotusPaint(
  b: Batch,
  x: number,
  z: number,
  spring: number,
  radius: number,
  height: number,
  sides: number,
  segments: number,
) {
  function point(i: number, rise: number): XYZ {
    const angle = Math.PI / 4 + (i * tau) / sides
    const step = 1.38 / segments
    const band = Math.floor(Math.asin(rise / height) / step) * step
    const f = (rise / height - Math.sin(band)) / (Math.sin(band + step) - Math.sin(band))
    const r = radius * ((1 - f) * Math.cos(band) + f * Math.cos(band + step)) + 0.044
    return [x + Math.cos(angle) * r, spring + rise, z + Math.sin(angle) * r]
  }
  for (let i = 0; i < sides; i++) {
    const arc = (j: number) => 0.24 + 2.3 * Math.sin((Math.PI * (j % 6)) / 6)
    const low = arc(i),
      high = arc(i + 1)
    b.quad(
      point(i, low),
      point(i + 1, high),
      point(i + 1, high + 0.39),
      point(i, low + 0.39),
      '#d9a755',
    )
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
      wheelBays(b, x, z, large)
      lotusPaint(b, x, z, spring, radius, h, sides, segments)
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
      drum(level, a + 0.16, a + 0.13, 0.14, large ? brass : '#41382d', n)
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
        // The pale stone stringers on Maju Dega frame a narrow stone stair.
        const maju = steps === 9
        if (maju)
          for (const sign of [-1, 1]) {
            const u = sign * width * 0.102
            const outer = w / 2 + run
            const inner = outer - run * steps
            const high = base + 0.56
            b.quad(
              p(u - 0.18, 0.56, outer),
              p(u + 0.18, 0.56, outer),
              p(u + 0.18, high, inner),
              p(u - 0.18, high, inner),
              '#eadfcf',
            )
            for (const v of [u - 0.18, u + 0.18])
              b.quad(
                p(v, 0.56, outer),
                p(v, high, inner),
                p(v, base - 0.38, inner),
                p(v, -0.38, outer),
                '#c1bbae',
              )
          }
        for (let i = 0; i < steps * 3; i++) {
          const [u, , v] = p(0, 0, w / 2 + run * (0.84 - i / 3))
          b.box(
            u,
            ((i + 0.5) * rise) / 3,
            v,
            width * 0.21,
            rise / 3 + 0.02,
            run * 0.36,
            maju ? '#998674' : '#c7825d',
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

// Modern palace by Benjamin Polk. The centre bay has a tall tapered glazed
// recess. The two broad, low roofs have a much shallower pitch than the temples.
const narayanhiti: Model = (b, x, z, close) => {
  const angle = 0.106,
    p = frame(x, z, angle)
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, c: string) =>
    b.box(...p(u, y, v), w, h, d, c, angle)
  const pink = '#f1c9b5',
    brick = '#bf6343',
    copper = '#52625e',
    dark = '#293539'
  const roof = (u: number, v: number, y: number, w: number, d: number, h: number) => {
    box(u, y - 0.18, v, w, 0.38, d, '#503c30')
    const hull = (s: number, t: number) => {
      const r = 1 - 0.61 * t
      return p(u + (s * w * r) / 2, y + h * t, v + (d * r) / 2)
    }
    for (const s of [-1, 1]) {
      b.quad(hull(-1, 0), hull(1, 0), hull(1, 1), hull(-1, 1), copper)
      b.quad(
        hull(s, 0),
        hull(s, 1),
        p(u + s * w * 0.195, y + h, v - d * 0.195),
        p(u + s * w * 0.5, y, v - d * 0.5),
        '#4a534e',
      )
    }
    b.quad(
      p(u - w / 2, y, v - d / 2),
      p(u + w / 2, y, v - d / 2),
      p(u + w * 0.195, y + h, v - d * 0.195),
      p(u - w * 0.195, y + h, v - d * 0.195),
      copper,
    )
    box(u, y + h, v, w * 0.4, 0.17, d * 0.4, '#384544')
    if (close)
      for (let i = -w / 2 + 1; i < w / 2; i += 1.2)
        box(u + i, y - 0.42, v + d / 2 - 0.98, 0.22, 0.41, 1.94, timber)
  }
  box(0, 4.8, 0, 94, 9.6, 12, brick)
  for (const side of [-1, 1]) {
    for (const [u, w, h, v] of [
      [15, 14, 16, 1],
      [29, 14, 12, 0],
      [43, 14, 9, -2],
    ]) {
      box(u * side, h / 2, v, w, h, 18, brick)
      roof(u * side, v, h, w + 1.8, 20, 1.55)
      for (let f = 3; f < h; f += 4) {
        box(u * side, f, v + 9.04, w - 0.6, 1.85, 0.17, dark)
        box(u * side, f - 1, v + 9.24, w, 0.21, 0.6, pink)
        for (let i = -6; i < 7; i += close ? 1.55 : 3)
          box(u * side + i, f, v + 9.15, 0.19, 2, 0.24, pink)
      }
    }
    for (let i = 0; i < 3; i++) {
      box(side * (2.5 - i * 1.15), 3.5, 12.88, 0.085, 6.95, 0.18, brass)
    }
    box(7.2 * side, 13, 8, 3.6, 26, 12, pink)
    box(4.5 * side, 4, 14, 0.74, 8, 2.4, pink)
  }
  box(0, 12.5, 3, 17.4, 25, 19, pink)
  box(0, 7.9, 13, 16, 0.75, 5.2, brick)
  for (const side of [-1, 1]) {
    // Recessed glass doors below the overhanging entrance canopy.
    box(5.6 * side, 5.1, 14, 0.48, 5.5, 0.48, pink)
    box(0, 5.1 + side * 1.9, 12.94, 7.9, 0.12, 0.21, brass)
  }
  box(0, 4, 12.61, 8, 7.9, 0.3, dark)
  for (let i = -6; i <= 6; i++) {
    const t = i / 6,
      h = 22 - 2.6 * t * t
    box(i * 0.51, (8 + h) / 2, 12.84, 0.53, h - 8, 0.16, dark)
    box(i * 0.51, (8 + h) / 2, 12.96, 0.058, h - 8, 0.1, '#b9afa5')
  }
  for (let i = 9; i <= 21; i += 1.7) box(0, i, 13, i > 20 ? 5 : 6.65, 0.09, 0.11, '#a4927b')
  roof(0, 6, 25.4, 23, 22, 2.85)
  box(0, 29, 6, 8.3, 1.65, 8.3, dark)
  roof(0, 6, 30, 11, 11, 1.5)
  b.drum(...p(0, 31.5, 6), 0.56, 0.03, 2.5, brass)
  // Faceted white tower and crowning finial to the east of the entrance.
  b.drum(...p(24, 0, 6), 4.4, 2.6, 19, pink, 8)
  b.drum(...p(24, 19, 6), 2.6, 2, 17, pink, 8)
  b.drum(...p(24, 36, 6), 2, 0.24, 2.4, '#938678', 8)
  b.drum(...p(24, 38, 6), 0.28, 0.04, 1.7, brass)
  for (let i = 0; i < 8; i++) {
    const a = (i * tau) / 8
    box(24 + 1.92 * Math.sin(a), 34.6, 6 + 1.92 * Math.cos(a), 0.52, 2, 0.52, dark)
  }
  for (let j = 0; j < 7; j++) box(0, 0.15 + j * 0.21, 20 - j * 0.68, 10, 0.3, 0.75, '#b89d88')
}
const palaceFence: Model = (b, x, z, close) => {
  const a = -0.055,
    p = frame(x, z, a)
  // Keep the drive through the central gates clear.
  for (const s of [-1, 1]) {
    b.box(...p(25 * s, 0.62, 0), 40, 1.25, 0.86, '#9e5440', a)
    b.box(...p(25 * s, 1.4, -1), 40, 2.8, 1.5, '#315028', a)
    for (let i = 5; i <= 45; i += close ? 1 : 4) {
      const post = i % 10 === 5
      b.box(
        ...p(i * s, post ? 2 : 1.94, 0),
        post ? 0.72 : 0.06,
        post ? 4 : 2,
        post ? 0.72 : 0.06,
        post ? '#dbb391' : timber,
        a,
      )
      if (post) b.drum(...p(i * s, 4, 0), 0.55, 0.05, 0.7, '#626d65', 4)
      if (i % 4 === 1) b.drum(...p(i * s, 0.05, -3), 0.084, 0.056, 7.6, '#cecbc1', 6)
    }
  }
}
const patanPalace: Model = (b, x, z, close) => {
  const a = 0.19,
    p = frame(x, z, a)
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, c: string) =>
    b.box(...p(u, y, v), w, h, d, c, a)
  box(0, 5.4, 0, 12, 10.8, 45, '#ae5737')
  for (const h of [0.55, 3.8, 7.2, 10.6]) box(-0.15, h, 0, 12.8, 0.28, 45.5, timber)
  for (let i = -6; i <= 6; i++) {
    for (const h of [2, 5.5, 8.9]) {
      const door = !i && h === 2
      box(-6.1, h, i * 3.25, 0.4, door ? 3.5 : 2, 2.6, door ? gold : timber)
      box(-6.36, h, i * 3.25, 0.2, door ? 3.1 : 1.65, 2.14, '#211513')
      if (close)
        for (const k of [-1, 0, 1])
          box(-6.5, h, i * 3.25 + k * 0.88, 0.17, 1.8, 0.12, door ? brass : '#7e492d')
    }
    if (close) box(-7.05, 10.4, i * 3.25, 2.65, 0.24, 0.24, '#43261a')
  }
  for (const s of [-1, 1]) {
    b.quad(p(8.6 * s, 10.8, -24), p(8.6 * s, 10.8, 24), p(0, 14, 20), p(0, 14, -20), '#8d4329')
    b.quad(
      p(-8.6, 10.8, 24 * s),
      p(8.6, 10.8, 24 * s),
      p(0, 14, 20 * s),
      p(0, 14, 20 * s),
      '#ab5734',
    )
  }
  box(0, 14, 0, 0.47, 0.44, 41, '#d48152')
  for (const i of [-1, 1]) b.drum(...p(0, 14, 19 * i), 0.37, 0.08, 1.43, gold)
}

const krishna: Model = (b, x, z, close) => {
  const a = 0.26,
    stone = '#847664',
    cap = '#b6a58c',
    shade = '#463d36'
  for (let i = 0; i < 6; i++)
    b.box(x, 0.24 + i * 0.42, z, 14.4 - 0.57 * i, 0.48, 14.4 - 0.57 * i, i % 2 ? stone : cap, a)
  for (const [floor, r, h, n] of [
    [2.55, 5.5, 3.6, 7],
    [6.6, 4.45, 3.2, 5],
    [10.25, 2.75, 2.9, 3],
  ]) {
    b.box(x, floor + h / 2, z, r * 1.18, h, r * 1.18, shade, a)
    for (let side = 0; side < 4; side++) {
      const yaw = a + (side * tau) / 4,
        p = frame(x, z, yaw)
      for (let i = 0; i < n; i++) {
        const u = r * ((i * 2) / n - 1),
          w = (2 * r) / n
        b.box(...p(u, floor + h / 2, r), 0.36, h, 0.36, stone, yaw)
        b.box(...p(u, floor + h - 0.49, r), 0.65, 0.46, 0.65, cap, yaw)
        if (close) {
          const arch = (t: number, top = false) =>
            p(u + t * w, floor + h - (top ? 0 : 0.2 + 0.68 * (2 * t - 1) ** 2), r + 0.09)
          for (let j = 0; j < 6; j++)
            b.quad(
              arch(j / 6),
              arch((j + 1) / 6),
              arch((j + 1) / 6, true),
              arch(j / 6, true),
              stone,
            )
        }
      }
    }
    b.box(x, floor + h + 0.2, z, 2 * r + 1.1, 0.45, 2 * r + 1.1, cap, a)
    b.box(x, floor + h + 0.09, z, 2 * r + 1.25, 0.14, 2 * r + 1.25, stone, a)
  }
  // Two rings of 12 and 8 satellite shrines around the dominant shikhara.
  for (const [n, r, y] of [
    [12, 5.3, 6.6],
    [8, 4, 10.25],
  ]) {
    for (let j = 0; j < n; j++) {
      const p = frame(x, z, a + (Math.floor((j * 4) / n) * tau) / 4)
      const [u, , v] = p(r * ((8 * (j % (n / 4))) / n - 1), 0, r)
      b.drum(u, y, v, 0.88, 0.83, 0.45, stone, 4, a + Math.PI / 4)
      b.drum(u, y + 0.45, v, 1, 0.33, 0.84, cap, 4, a + Math.PI / 4)
      b.drum(u, y + 1.29, v, 0.25, 0.02, 0.72, gold)
    }
  }
  b.drum(x, 13.55, z, 3.15, 2.34, 4.85, stone, 16)
  b.drum(x, 18.4, z, 2.34, 1.17, 2.72, cap, 16)
  if (close)
    for (let i = 0; i < 16; i++) {
      const p = frame(x, z, a + (tau * i) / 16)
      b.quad(
        p(-0.12, 13.56, 3.25),
        p(0.12, 13.56, 3.25),
        p(0.1, 18.4, 2.4),
        p(-0.1, 18.4, 2.4),
        cap,
      )
    }
  b.drum(x, 21.12, z, 1.45, 1.28, 0.66, shade, 16)
  b.drum(x, 21.78, z, 0.84, 0.075, 2.45, gold, 12)
}
const shahidGate: Model = (b, x, z, close) => {
  const p = frame(x, z, 0.07),
    stone = '#b29d78',
    ash = '#897c63'
  const arch = (center: number, w: number, y: number, h: number, sag: number) => {
    // Cross-section rises towards a pointed crown, with two lower flanking arches.
    for (const s of [-1, 1]) {
      const edge = (t: number, r: number, d: number) =>
        p(center + s * t * w, y + h * (1 - t ** 1.89) * (0.98 + 0.02 * Math.cos(t * 5)) + r, d)
      const count = close ? 18 : 7
      for (let i = 0; i < count; i++) {
        const t = i / count,
          k = (i + 1) / count
        for (const d of [-0.72, 0.72])
          b.quad(
            edge(t, 0, d),
            edge(k, 0, d),
            edge(k, sag, d),
            edge(t, sag, d),
            i % 3 ? stone : '#bea986',
          )
        for (const r of [0, sag])
          b.quad(edge(t, r, -0.72), edge(k, r, -0.72), edge(k, r, 0.72), edge(t, r, 0.72), ash)
      }
    }
  }
  arch(0, 6.8, 1.5, 6.7, 1.44)
  arch(0, 2.15, 9.52, 3.15, 0.59)
  for (const s of [-1, 1]) {
    b.box(...p(s * 2.06, 10.96, 0), 0.58, 4.05, 1.5, stone, 0.07)
    b.box(...p(s * 9.9, 0.86, 0), 5.8, 1.73, 1.45, stone, 0.07)
    b.box(...p(s * 9.9, 1.64, 0), 5.95, 0.21, 1.7, ash, 0.07)
    for (const u of [7.14, 12.69]) b.box(...p(s * u, 3.5, 0), 0.67, 3.64, 1.52, stone, 0.07)
    arch(s * 9.9, 2.9, 1.47, 3.05, 0.83)
    b.box(...p(s * 10, 5.38, 0), 6.3, 0.36, 1.89, ash, 0.07)
    for (const u of [6.8, 12.8]) b.box(...p(s * u, 1, 0), 1.32, 2.1, 1.68, stone, 0.07)
  }
  b.box(x, 13.22, z, 6.1, 0.44, 2, ash, 0.07)
  for (const [u, h] of [
    [0, 13.4],
    [10, 5.51],
    [-10, 5.51],
  ]) {
    for (const s of [-1, 1])
      for (const d of [-1, 1]) {
        const roof = (t: number, v: number) =>
          p(u + s * t * 3.1, h + (v === 0 ? 0 : v + (1 - t) ** 3 * 1.42), d)
        for (let j = 0; j < 6; j++)
          b.quad(
            roof(j / 6, 0),
            roof((j + 1) / 6, 0),
            roof((j + 1) / 6, 0.34),
            roof(j / 6, 0.34),
            stone,
          )
      }
  }
  const statue = (u: number, h: number) => {
    b.box(...p(u, h + 0.22, 0), 1, 0.44, 1, '#564b39')
    b.drum(...p(u, h + 0.44, 0), 0.32, 0.48, 0.66, '#39332d')
    b.drum(...p(u, h + 1.1, 0), 0.19, 0.24, 0.4, '#483629')
    b.drum(...p(u, h + 1.5, 0), 0.25, 0.05, 0.26, brass)
  }
  statue(0, 9.55)
  for (const u of [-10.65, -9.15, 9.15, 10.65]) statue(u, 1.7)
}
const kathesimbhu: Model = (b, x, z, close) => {
  for (let i = 0; i < 3; i++) b.drum(x, i * 0.37, z, 7 - i * 0.6, 7 - i * 0.6, 0.39, white, 24)
  for (let i = 0; i < 9; i++) {
    const r = (j: number) => 5.5 * Math.cos(j * 0.146)
    const h = (j: number) => 1.15 + 5.6 * Math.sin(j * 0.146)
    b.drum(x, h(i), z, r(i), r(i + 1), h(i + 1) - h(i), white, 24)
  }
  b.box(x, 7.73, z, 3.1, 2.46, 3.1, '#d5a953')
  wisdomEyes(b, x, z, 7.8, 3.1)
  for (let i = 0; i < 13; i++)
    b.drum(x, 8.96 + i * 0.42, z, 1.65 - i * 0.1, 1.44 - i * 0.1, 0.42, brass, 12)
  b.drum(x, 14.42, z, 1, 0.05, 1.4, gold)
  if (close) prayerFlags(b, x, z, 14.36, 9, 2, 10)
}
function monumentColumn(wings: boolean): Model {
  return (b, x, z) => {
    b.box(x, 0.38, z, 1.72, 0.82, 1.72, '#776651')
    b.drum(x, 0.78, z, 0.53, 0.41, 5.9, '#aba188', 8)
    b.drum(x, 6.68, z, 0.43, 0.96, 0.47, '#3f3935')
    b.drum(x, 7.15, z, 0.68, 0.38, 0.86, gold)
    b.drum(x, 8.01, z, 0.29, 0.24, 0.48, brass)
    b.drum(x, 8.49, z, 0.34, 0.03, 0.55, gold)
    if (wings) {
      for (const s of [-1, 1])
        b.quad(
          [x, 7.4, z],
          [x + 0.27, 7.85, z + s * 0.85],
          [x + 0.73, 8.67, z + s * 1.02],
          [x + 0.17, 7.97, z],
          brass,
        )
    } else {
      b.drum(x - 0.32, 7.66, z, 0.15, 0.24, 1.52, brass)
      b.drum(x - 0.22, 9.18, z, 0.65, 0.43, 0.26, brass)
      b.drum(x - 0.22, 9.44, z, 0.12, 0.03, 0.26, gold)
    }
  }
}

const sites: Site[] = [
  { center: [85.3180179, 27.7149086], radius: 51, model: narayanhiti },
  { center: [85.317849, 27.7133161], radius: 0, model: palaceFence },
  { center: [85.3149734, 27.69958], radius: 2, model: shahidGate },
  { center: [85.3097563, 27.7095419], radius: 6.3, model: kathesimbhu },
  { center: [85.312224, 27.7073663], radius: 3.5, model: pagoda(0.25, 7.2, 3, 2.1, 2, true) },
  { center: [85.3249641, 27.6736225], radius: 7.7, model: krishna },
  { center: [85.3253354, 27.6734438], radius: 15, model: patanPalace },
  { center: [85.325062, 27.6735977], radius: 1, model: monumentColumn(true) },
  { center: [85.3250167, 27.6732932], radius: 1, model: monumentColumn(false) },
  { center: [85.3251827, 27.6738729], radius: 7.1, model: pagoda(0.22, 14, 3, 4.5, 4) },
  { center: [85.3251336, 27.6737111], radius: 7, model: pagoda(0.27, 13.4, 2, 4.8, 4, true) },
  { center: [85.3249561, 27.6732096], radius: 6.2, model: pagoda(0.24, 12, 3, 4.5, 5) },
  { center: [85.3246111, 27.6731453], radius: 9.5, model: pagoda(0.14, 14, 3, 18, 8) },
  { center: [85.3252229, 27.6732017], radius: 8.5, model: pagoda(0.2, 15.5, 3, 5, 4, true) },
  { center: [85.3260464, 27.6765808], radius: 10, model: pagoda(0.18, 17, 5, 4, 4) },
  { center: [85.324622, 27.6752375], radius: 6, model: pagoda(0.2, 11, 3, 2, 2, true) },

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
  { center: [85.3486653, 27.7104646], radius: 41, model: pashupatinath },
  ...shivalayaSites,
  { center: [85.3121692, 27.700545], radius: 10, model: dharahara },
  { center: [85.3067571, 27.7040431], radius: 6, model: gaddiBaithak },
  { center: [85.3064918, 27.7044128], radius: 7.82, model: shivaParvati },
  { center: [85.3066961, 27.7045708], radius: 3.9, model: talejuBell },
  { center: [85.3063467, 27.7041616], radius: 3.9, model: shikhara },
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
export function replacesBuilding(x: number, z: number, origin: Point, collision = false): boolean {
  for (const { center, radius, model } of nearby(origin)) {
    if (collision && (model === pashupatinath || model === shivalaya)) continue
    const dx = (center[0] - origin[0]) * 98625 - x
    if (Math.abs(dx) > radius) continue
    const dz = (origin[1] - center[1]) * 110810 - z
    if (model === pashupatinath) {
      const u = 0.8 * dx + 0.6 * dz,
        v = 0.8 * dz - 0.6 * dx
      if (
        (Math.abs(u) < 34 && Math.abs(v) < 31) ||
        (Math.abs(u - 36.9) < 2.6 && Math.abs(v + 2.6) < 5)
      )
        return true
    } else if (model === narayanhiti || model === patanPalace) {
      const a = model === narayanhiti ? 0.106 : 0.19
      const along = dx * Math.cos(a) + dz * Math.sin(a)
      const depth = dz * Math.cos(a) - dx * Math.sin(a)
      if (
        model === narayanhiti ? Math.abs(depth) < 14 : Math.abs(along) < 7.4 && Math.abs(depth) < 23
      )
        return true
    } else if (dx * dx + dz * dz < radius * radius) return true
  }
  return collision && pashupatiBlocked(x, z, origin)
}

export function landmarks(b: Batch, origin: Point) {
  const [px, pz] = local([85.32504, 27.67334], origin)
  if (Math.hypot(px, pz) < 285) {
    // Brick court between the temple terraces and the museum, with stone edging.
    const start: Point = [px - 11.75, pz + 55],
      end: Point = [px + 11.75, pz - 55]
    pavers(b, start, end, 33, 0.048, paving.brick)
    for (const edge of [-1, 1]) pavers(b, start, end, 1.5, 0.05, paving.stone, edge * 17.25)
  }
  const [u, v] = local([85.30643, 27.70423], origin)
  if (Math.hypot(u, v) < 280) {
    // Brick courts with stone borders. Align the east passage with the
    // long facade of Gaddi Baithak and leave the shared lanes above it.
    function court(x: number, z: number, a: number, length: number, width: number, h: number) {
      const dx = (length * Math.cos(a)) / 2,
        dz = (length * Math.sin(a)) / 2
      const start: Point = [u + x - dx, v + z - dz],
        end: Point = [u + x + dx, v + z + dz]
      pavers(b, start, end, width, h, paving.brick)
      for (const side of [-1, 1])
        pavers(b, start, end, 0.84, h + 0.004, paving.stone, side * (width / 2 - 0.42))
    }
    court(-24, 3, 0.244, 81, 64, 0.052)
    court(49, 38, 0.193, 100, 14, 0.064)
    court(47, -29, -0.901, 72, 14, 0.058)
  }
  for (const { center, model } of nearby(origin)) {
    const [x, z] = local(center, origin)
    if (Math.abs(x) > 490 || Math.abs(z) > 490) continue
    model(b, x, z, Math.hypot(x, z) < 185)
  }
}
