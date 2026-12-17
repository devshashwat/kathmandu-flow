import { segmentDistance } from '../map/model'
import type { Footprint } from './district'
import { local, rng, type Point } from './geometry'
import type { Street } from './landscape'
import { crosswalks } from './roadFurniture'

type Crossing = ReturnType<typeof crosswalks>[number] & {
  busy: boolean
  occupied: boolean
}
type Spot = { x: number; z: number; d: number }
type Track = {
  points: Spot[]
  length: number
  height: number
  loop: boolean
  crossing?: Crossing
}
type Walker = {
  track: Track
  d: number
  speed: number
  model: number
  travel: number
  wait: number
  fall: number
  fallYaw: number
  heading: number
  glance: number
}

// The same buffer protects against all carriageways, including adjacent
// parallel roads and roads on the other side of a junction. A 24 m lookup
// cell keeps this test local when sampling the many alleys in the core.
function carriageways(paths: Street[]) {
  type Edge = { a: Point; b: Point; path: Street }
  const cells = new Map<number, Edge[]>()
  const cell = (x: number) => Math.floor(x / 24)
  for (const path of paths) {
    if (path.width < 5) continue
    const r = path.width / 2 + 1
    for (const { a, b } of path.segments) {
      const minX = Math.max(-14, cell(Math.min(a[0], b[0]) - r)),
        maxX = Math.min(14, cell(Math.max(a[0], b[0]) + r))
      const minZ = Math.max(-14, cell(Math.min(a[1], b[1]) - r)),
        maxZ = Math.min(14, cell(Math.max(a[1], b[1]) + r))
      for (let x = minX; x <= maxX; x++)
        for (let z = minZ; z <= maxZ; z++) {
          const key = x * 100 + z
          const list = cells.get(key)
          if (list) list.push({ a, b, path })
          else cells.set(key, [{ a, b, path }])
        }
    }
  }
  return (p: Point, permitted?: Street) =>
    cells
      .get(cell(p[0]) * 100 + cell(p[1]))
      ?.some(
        ({ a, b, path }) => path !== permitted && segmentDistance(p, a, b) < path.width / 2 + 0.74,
      )
}

// Build continuous, bounded itineraries once per district. A bend uses the
// actual connecting line, never a jump between offset samples at the vertex.
export function footTraffic(
  paths: Street[],
  features: Footprint[],
  origin?: Point,
  blocked?: (x: number, z: number) => boolean,
  ride = true,
) {
  const onRoad = carriageways(paths)
  const walkers: Walker[] = []
  const crossings: Crossing[] = []
  function populate(track: Track, spacing: number, seed: number) {
    const random = rng(seed)
    const count = track.crossing ? 1 : Math.floor(track.length / spacing + random())
    for (let i = 0; i < count; i++) {
      const dir = track.loop || random() < 0.5 ? 1 : -1
      const d = track.crossing
        ? dir > 0
          ? 0
          : track.length
        : (track.length * (i + random())) / count
      walkers.push({
        track,
        d,
        model: Math.floor(random() * 4),
        speed: dir * ((track.crossing ? 1.28 : track.loop ? 0.75 : 0.95) + random() * 0.46),
        travel: random(),
        wait: track.crossing ? 2 + random() * 11 : 0,
        fall: -10,
        fallYaw: 0,
        heading: NaN,
        glance: 0,
      })
    }
  }

  function route(line: Point[], height: number, spacing: number, seed: number, circle = false) {
    let points: Spot[] = []
    let length = 0
    function finish() {
      if (length >= 7) {
        const first = points[0],
          last = points[points.length - 1]
        const loop = circle && Math.hypot(first.x - last.x, first.z - last.z) < 0.01
        populate({ points, length, height, loop }, spacing, seed++)
      }
      points = []
      length = 0
    }
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i]
      if (segmentDistance([0, 0], a, b) > 293) {
        finish()
        continue
      }
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        span = Math.hypot(dx, dz)
      if (span < 0.01) continue
      // Even halfway between probes the centre stays at least 0.29 m
      // outside the vehicle lane. Never sidestep into the road at runtime.
      const n = Math.ceil(span / 0.9)
      for (let j = points.length ? 1 : 0; j <= n; j++) {
        const x = a[0] + (dx * j) / n,
          z = a[1] + (dz * j) / n
        if (x * x + z * z > 293 ** 2 || onRoad([x, z]) || blocked?.(x, z)) {
          if (points.length) finish()
          continue
        }
        if (points.length) length += span / n
        points.push({ x, z, d: length })
      }
    }
    finish()
  }
  for (const path of paths) {
    const narrow = path.width < 5
    for (const side of [-1, 1]) {
      const offset = side * (narrow ? path.width * 0.28 : path.width / 2 + 1.06)
      const line: Point[] = []
      for (const { a, b, angle } of path.segments) {
        const dx = -Math.sin(angle) * offset,
          dz = Math.cos(angle) * offset
        line.push([a[0] + dx, a[1] + dz], [b[0] + dx, b[1] + dz])
      }
      route(
        line,
        narrow ? 0.094 : 0.205,
        ride ? 22 : 32,
        (path.road.osmWayId ?? 731) * 29 + side * 1379,
      )
    }
  }
  for (const { kind, ring, paint } of features) {
    if (kind !== 'lane' || ring.length < 2) continue
    route(
      ring,
      0.035,
      32,
      paint * 293 + Math.round(Math.hypot(ring[0][0] - ring[1][0], ring[0][1] - ring[1][1]) * 100),
    )
  }
  if (origin) {
    // Use clockwise loops when the whole Boudhanath circuit is clear.
    // Keep ordinary foot traffic on the unobstructed sections otherwise.
    const [x, z] = local([85.3619719, 27.7214802], origin)
    if (Math.hypot(x, z) < 250)
      for (const r of [50.9, 52.1, 53.3]) {
        route(
          Array.from({ length: 401 }, (_, i) => [
            x + r * Math.cos((i * Math.PI) / 200),
            z + r * Math.sin((i * Math.PI) / 200),
          ]),
          0.16,
          11,
          r * 100,
          true,
        )
      }
    const [u, v] = local([85.30639, 27.70423], origin)
    if (Math.hypot(u, v) < 250)
      for (let i = 0; i < 6; i++) {
        route(
          [
            [u + 2 + i, v - 10],
            [u + 2 + i, v + 19],
          ],
          0.205,
          8,
          903 + i,
        )
      }
  }
  for (const mark of crosswalks(features, paths)) {
    const { path, along, x, z } = mark
    if (Math.hypot(x, z) > 275) continue
    const reach = path.width / 2 + 1.02
    const a = path.at(along, -reach),
      b = path.at(along, reach)
    if (blocked?.(a.x, a.z) || blocked?.(b.x, b.z)) continue
    // Skip paint with an obstructed exit or a second overlapping main road.
    if (onRoad([a.x, a.z]) || onRoad([b.x, b.z])) continue
    let usable = true
    for (let d = -reach; d < reach; d += 0.75) {
      const p = path.at(along, d)
      if (onRoad([p.x, p.z], path)) {
        usable = false
        break
      }
    }
    if (!usable) continue
    const crossing = { ...mark, busy: false, occupied: false }
    crossings.push(crossing)
    const length = reach * 2
    populate(
      {
        points: [
          { ...a, d: 0 },
          { ...b, d: length },
        ],
        length,
        height: 0.136,
        loop: false,
        crossing,
      },
      length,
      Math.round(along * 1000) + (path.road.osmWayId ?? 82),
    )
  }
  return { walkers, crossings }
}

export function walkStep(w: Walker, dt: number, age: number) {
  const { points, length, loop, crossing, height } = w.track
  let moving = age - w.fall >= 3.35 && w.wait <= 0
  if (w.wait > 0) w.wait -= dt
  if (crossing && (w.d === 0 || w.d === length) && crossing.busy) moving = false
  if (moving && dt > 0) {
    const next = w.d + w.speed * dt
    if (loop) w.d = next % length
    else if (next <= 0 || next >= length) {
      w.d = next <= 0 ? 0 : length
      w.speed *= -1
      w.wait = crossing ? 12 + w.model * 3 : 0.5 + w.model * 0.23
    } else w.d = next
    w.travel += Math.abs(w.speed) * dt
  }
  let lo = 0,
    hi = points.length - 1
  while (hi - lo > 1) {
    const mid = (hi + lo) >> 1
    if (points[mid].d > w.d) hi = mid
    else lo = mid
  }
  const a = points[lo],
    b = points[hi],
    f = (w.d - a.d) / (b.d - a.d)
  const edge = Math.min(w.d, length - w.d)
  if (crossing && edge > 0) crossing.occupied = true
  return {
    x: a.x + (b.x - a.x) * f,
    z: a.z + (b.z - a.z) * f,
    angle: Math.atan2(b.z - a.z, b.x - a.x),
    moving,
    height: crossing ? height + 0.069 * Math.max(0, Math.min(1, (1.3 - edge) * 2)) : height,
  }
}
