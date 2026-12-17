import type { Footprint } from './district'
import type { Street } from './landscape'
import type { Batch, Point, XYZ } from './geometry'
import type { planting } from './vegetation'
import { replacesBuilding } from './landmarks'

type Pole = { x: number; z: number; angle: number; side: number; near: boolean }
const wire = '#28292a',
  metal = '#485050',
  porcelain = '#b4beb2'
function attach(p: Pole, across: number, y: number): XYZ {
  return [p.x - Math.sin(p.angle) * across, y, p.z + Math.cos(p.angle) * across]
}

// Three conductors on a crossarm and a lower bundle of telecom leads.
// Each end is tied to its own pole, including when the street curves.
export function cables(b: Batch, a: Pole, c: Pole) {
  const length = Math.hypot(a.x - c.x, a.z - c.z)
  if (length < 5 || length > 39 || Math.cos(a.angle - c.angle) < 0.76) return
  const close = a.near || c.near
  const n = close ? 8 : 5
  function string(across: number, y: number, slack: number, width: number, drift = 0) {
    const [x, , z] = attach(a, across, y),
      [u, , v] = attach(c, across, y)
    const sag = Math.min(1, length / 25) * slack
    function sample(t: number, h: number): XYZ {
      const bow = 4 * t * (1 - t)
      return [
        x + (u - x) * t + ((z - v) / length) * drift * bow,
        y - sag * bow + h,
        z + (v - z) * t + ((u - x) / length) * drift * bow,
      ]
    }
    let low = sample(0, 0),
      high = sample(0, width)
    for (let i = 1; i <= n; i++) {
      const next = sample(i / n, 0),
        above = sample(i / n, width)
      b.quad(low, next, above, high, wire)
      low = next
      high = above
    }
  }
  for (const x of [-0.73, 0, 0.73]) string(x, 8.29, 0.42, 0.033)
  string(-0.14, 6.67, 1.07, 0.083, 0.04)
  string(0.13, 6.8, 1.36, 0.046, -0.25)
  if (close) {
    string(0.12, 7.21, 0.68, 0.03)
    string(-0.15, 6.66, 1.58, 0.046, 0.19)
    string(0.13, 6.58, 0.77, 0.035, 0.08)
  }
}

function infrastructure(b: Batch, p: Pole, avenue: boolean, lamp: boolean, boxOn: boolean) {
  const { x, z, angle, side, near } = p
  const post = avenue ? '#46565b' : '#a99c8c'
  const box = (d: number, h: number, w: number, height: number, depth: number, col: string) =>
    b.box(...attach(p, d, h), w, height, depth, col, angle)
  const first = b.positions.length
  b.drum(x, -0.15, z, 0.15, 0.078, avenue ? 7.85 : 8.53, post, near ? 7 : 5)
  b.drum(x, 0.1, z, 0.175, 0.168, 0.78, '#505355', 6)
  if (lamp || avenue) {
    const reach = avenue ? 1.95 : 1.44
    const height = avenue ? 7.62 : 6.02
    box(-side * reach * 0.5, height, 0.097, 0.112, reach + 0.1, metal)
    box(-side * reach, height - 0.04, 0.36, 0.14, 0.86, '#627177')
    box(-side * reach, height - 0.13, 0.32, 0.058, 0.76, '#fbefcc')
  }
  if (!avenue) {
    box(0, 8.06, 0.116, 0.105, 1.81, metal)
    box(0, 6.7, 0.22, 0.26, 0.41, '#47484a')
    if (near) {
      // Stacked porcelain sheds, pole identification bands, junction box.
      for (const v of [-0.73, 0, 0.73]) {
        box(v, 8.2, 0.081, 0.23, 0.087, metal)
        for (const h of [8.17, 8.255]) box(v, h, 0.143, 0.048, 0.14, porcelain)
      }
      for (const h of [0.92, 1.24]) box(0, h, 0.279, 0.125, 0.279, '#cb9233')
      if (boxOn) {
        box(side * 0.193, 4.62, 0.353, 0.56, 0.252, metal)
        box(side * 0.193, 4.49, 0.369, 0.07, 0.27, '#958976')
        const ring = (i: number, r: number): XYZ => {
          const t = (i * Math.PI) / 6,
            d = 0.4 + r * Math.cos(t)
          return [x + Math.cos(angle) * d, 5.21 + 1.16 * r * Math.sin(t), z + Math.sin(angle) * d]
        }
        for (let i = 0; i < 12; i++)
          b.quad(ring(i, 0.36), ring(i, 0.299), ring(i + 1, 0.299), ring(i + 1, 0.36), wire)
      }
    } else for (const v of [-0.73, 0, 0.73]) box(v, 8.19, 0.089, 0.235, 0.107, metal)
  }
  b.levelFrom(first, x, z)
}

export function powerLines(
  b: Batch,
  paths: Street[],
  features: Footprint[],
  plants: ReturnType<typeof planting>,
  origin?: Point,
) {
  const poles: Pole[] = []
  const existing = features
    .filter((f) => ['lamp', 'bench', 'gate', 'tap'].includes(f.kind))
    .map((f) => f.ring[0])
  function site(x: number, z: number, angle: number, side: number, max: number) {
    const r = x * x + z * z
    if (r > max * max || plants.occupied(x, z) || (origin && replacesBuilding(x, z, origin))) return
    if (
      existing.some(([u, v]) => (x - u) ** 2 + (z - v) ** 2 < 2.25) ||
      poles.some((p) => (x - p.x) ** 2 + (z - p.z) ** 2 < 40)
    )
      return
    return { x, z, angle, side, near: r < 110 * 110 }
  }
  function plant(p: Pole, prev: Pole | undefined, avenue: boolean, i: number) {
    poles.push(p)
    const pt: Point = [p.x, p.z]
    plants.reserve([pt, pt], 0.8, false)
    infrastructure(b, p, avenue, i % 2 === 0, i % 3 !== 1)
    if (prev && !avenue) cables(b, prev, p)
  }
  // Try alternate points along the same curb before skipping a span.
  for (const path of paths) {
    const avenue = path.road.name === 'Durbar Marg',
      narrow = path.width < 5
    const spacing = narrow ? 20 : avenue ? 27 : 23
    const side = avenue ? 1 : (path.road.osmWayId ?? 0) % 2 === 0 ? 1 : -1
    let prev: Pole | undefined
    for (let d = spacing * 0.46, i = 0; d < path.length - 5; d += spacing, i++) {
      let pole: Pole | undefined
      for (const shift of [0, 2.5, -2.5, 5, -5]) {
        const { x, z, angle } = path.at(d + shift, side * (path.width * 0.5 + 0.41))
        pole = site(x, z, angle, side, 218)
        if (pole) break
      }
      if (pole) plant(pole, prev, avenue, i)
      prev = pole
    }
  }
  // Secondary alleys may have just enough room for a run on one side.
  for (const { kind, ring, paint } of features) {
    if (kind !== 'local' && kind !== 'lane') continue
    if (poles.length >= 128) break
    const side = paint % 2 === 0 ? 1 : -1
    const width = side * (kind === 'lane' ? 1.24 : 2.51)
    let prev: Pole | undefined
    let d = 5 + (paint % 8)
    for (let j = 1; j < ring.length; j++) {
      const a = ring[j - 1],
        c = ring[j],
        dx = c[0] - a[0],
        dz = c[1] - a[1],
        span = Math.hypot(dx, dz)
      if (span < 0.02) continue
      for (; d < span; d += 19.5) {
        const p = site(
          a[0] + (dx * d - dz * width) / span,
          a[1] + (dz * d + dx * width) / span,
          Math.atan2(dz, dx),
          side,
          116,
        )
        if (p) plant(p, prev, false, paint + j)
        prev = p
      }
      d -= span
    }
  }
  return poles
}
