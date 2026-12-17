import type { Footprint } from './district'
import type { Street } from './landscape'
import type { Site } from './deliverySites'
import { local, type Point } from './geometry'
import { replacesBuilding } from './landmarks'

// All measurements here are local game-space metres. A line in the context
// extract has no surveyed width, so fit its paving to the walls on either side.
function houseIndex(features: Footprint[], origin: Point) {
  const cells = new Map<number, Footprint[]>()
  const cell = (m: number) => Math.max(-16, Math.min(16, Math.floor(m / 20)))
  for (const f of features) {
    const { ring } = f
    if (f.kind !== 'building' || ring.length < 4) continue
    let west = Infinity,
      east = -Infinity,
      north = Infinity,
      south = -Infinity,
      x = 0,
      z = 0,
      area = 0
    const n = ring.length - 1
    for (let j = 0; j < n; j++) {
      const [u, v] = ring[j]
      west = Math.min(west, u)
      east = Math.max(east, u)
      north = Math.min(north, v)
      south = Math.max(south, v)
      x += u
      z += v
      area += u * ring[j + 1][1] - v * ring[j + 1][0]
    }
    if (
      Math.abs(area) < 19 ||
      Math.abs(x / n) > 330 ||
      Math.abs(z / n) > 330 ||
      replacesBuilding(x / n, z / n, origin)
    )
      continue
    for (let i = cell(west); i <= cell(east); i++)
      for (let j = cell(north); j <= cell(south); j++) {
        const key = i * 100 + j
        const list = cells.get(key)
        if (list) list.push(f)
        else cells.set(key, [f])
      }
  }
  return (a: Point, b: Point, radius: number) => {
    const houses = new Set<Footprint>()
    const x0 = Math.min(a[0], b[0]) - radius,
      x1 = Math.max(a[0], b[0]) + radius
    const z0 = Math.min(a[1], b[1]) - radius,
      z1 = Math.max(a[1], b[1]) + radius
    if (x0 > 308 || x1 < -308 || z0 > 308 || z1 < -308) return houses
    for (let i = cell(x0); i <= cell(x1); i++)
      for (let j = cell(z0); j <= cell(z1); j++) {
        const entries = cells.get(i * 100 + j)
        if (entries) for (const f of entries) houses.add(f)
      }
    return houses
  }
}
type Index = ReturnType<typeof houseIndex>

// Clip a closed footprint, expressed along and across a single street.
// Keep the same winding and a closing vertex for walls, roofs and collisions.
function clip(ring: Point[], axis: 0 | 1, value: number, sign: number) {
  const out: Point[] = []
  if (!ring.length) return out
  let d0 = (ring[0][axis] - value) * sign
  for (let i = 1; i < ring.length; i++) {
    const p = ring[i - 1],
      q = ring[i]
    const d1 = (q[axis] - value) * sign
    if (d0 >= 0) out.push(p)
    if (d0 * d1 < 0) {
      const u = d0 / (d0 - d1)
      out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u])
    }
    d0 = d1
  }
  if (out.length) out.push(out[0])
  return out
}

type Restriction = { from: number; to: number; left: number; right: number }
function section(
  a: Point,
  b: Point,
  half: number,
  houses: Index,
  keepRoute: boolean,
  draw?: (a: Point, b: Point, width: number) => void,
) {
  const dx = b[0] - a[0],
    dz = b[1] - a[1]
  const length = Math.hypot(dx, dz)
  if (length < 0.01) return
  const co = dx / length,
    si = dz / length
  const world = (u: number, v: number): Point => [a[0] + co * u - si * v, a[1] + si * u + co * v]
  const bounds: Restriction[] = []
  const cuts = [0, length]
  for (const house of houses(a, b, half + 0.2)) {
    const n = house.ring.length - 1
    if (n < 3) continue
    let from = Infinity,
      to = -Infinity,
      left = Infinity,
      right = -Infinity
    for (let j = 0; j < n; j++) {
      const x = house.ring[j][0] - a[0],
        z = house.ring[j][1] - a[1]
      const u = x * co + z * si,
        v = z * co - x * si
      from = Math.min(from, u)
      to = Math.max(to, u)
      left = Math.min(left, v)
      right = Math.max(right, v)
    }
    if (from >= length || to <= 0 || left >= half - 0.001 || right <= -half + 0.001) continue
    const ring = house.ring.map(([x, z]): Point => [
      (x - a[0]) * co + (z - a[1]) * si,
      (z - a[1]) * co - (x - a[0]) * si,
    ])
    // Consider only material actually intersecting the finite road section.
    let overlap = clip(clip(ring, 1, -half, 1), 1, half, -1)
    if (from < 0) overlap = clip(overlap, 0, 0, 1)
    if (to > length) overlap = clip(overlap, 0, length, -1)
    if (overlap.length < 4) continue
    if (keepRoute) {
      // The through graph and delivery door approaches must stay connected.
      // Set back the offending facade, never grant a pass-through collision.
      const side = right > -left ? 1 : -1
      const end = to - length > -from ? 1 : -1
      const fraction = (Math.max(right, -left) - half) / Math.max(0.01, right - left)
      // A street or doorway ending at the facade should set back only
      // the facing edge, not shear the entire building along its depth.
      const terminal = (Math.max(to - length, -from) - 0.55) / Math.max(0.01, to - from)
      const kept =
        terminal > fraction
          ? clip(ring, 0, end > 0 ? length + 0.55 : -0.55, end)
          : clip(ring, 1, side * half, side)
      house.ring = kept.map(([u, v]) => world(u, v))
      continue
    }
    from = Infinity
    to = -Infinity
    left = Infinity
    right = -Infinity
    for (const [u, v] of overlap) {
      from = Math.min(from, u)
      to = Math.max(to, u)
      left = Math.min(left, v)
      right = Math.max(right, v)
    }
    if (to - from < 0.01) continue
    bounds.push({ from, to, left, right })
    cuts.push(from, to)
  }
  if (!draw) return
  if (!bounds.length) {
    draw(a, b, half * 2)
    return
  }
  cuts.sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const from = cuts[i - 1],
      to = cuts[i]
    if (to - from < 0.01) continue
    const u = (from + to) / 2
    let low = -half,
      high = half
    for (const cut of bounds) {
      if (u < cut.from || u > cut.to) continue
      if (cut.left <= 0 && cut.right >= 0) {
        high = low
        break
      }
      if (cut.left > 0) high = Math.min(high, cut.left - 0.1)
      else low = Math.max(low, cut.right + 0.1)
    }
    if (high - low < 1.02) continue
    const mid = (high + low) * 0.5
    draw(world(from, mid), world(to, mid), high - low)
  }
}

// Run once before sending to the worker so pedestrians, placement, camera,
// rider and rendering see exactly the same gaps and walls.
export function fitStreets(
  features: Footprint[],
  paths: Street[],
  origin: Point,
  entrances: Site[] = [],
) {
  const houses = houseIndex(features, origin)
  for (const path of paths) {
    const clearance = path.width < 5 ? 1.05 : Math.min(3.8, path.width / 2)
    for (const { a, b } of path.segments) section(a, b, clearance, houses, true)
  }
  const [ox, oz] = local(origin, [85.32, 27.71])
  for (const { curb, road } of entrances) {
    const end: Point = [curb[0] - ox, curb[1] - oz]
    if (Math.abs(end[0]) > 300 || Math.abs(end[1]) > 300) continue
    section([road[0] - ox, road[1] - oz], end, 0.85, houses, true)
  }
  const fitted: Footprint[] = []
  for (const f of features) {
    if (f.kind !== 'lane' && f.kind !== 'local') {
      if (f.kind !== 'building' || f.ring.length >= 4) fitted.push(f)
      continue
    }
    const width = f.kind === 'lane' ? 2 : 4.5
    let last: Footprint | undefined
    const draw = (a: Point, b: Point, w: number) => {
      const tail = last?.ring.at(-1)
      if (
        last &&
        tail &&
        Math.abs((last.width ?? width) - w) < 0.01 &&
        Math.hypot(a[0] - tail[0], a[1] - tail[1]) < 0.01
      )
        last.ring.push(b)
      else {
        last = { ...f, ring: [a, b], width: w }
        fitted.push(last)
      }
    }
    for (let j = 1; j < f.ring.length; j++)
      section(f.ring[j - 1], f.ring[j], width / 2, houses, false, draw)
  }
  return fitted
}

// Patan's graph also includes residential links. Fit their roadbed to the
// remaining space without interrupting the centre path used for routes.
export function sharedPaving(features: Footprint[], origin: Point) {
  let index: Index | undefined
  return (path: Street, draw: (a: Point, b: Point, w: number) => void) => {
    index ??= houseIndex(features, origin)
    for (const { a, b } of path.segments) section(a, b, path.width / 2, index, false, draw)
  }
}
