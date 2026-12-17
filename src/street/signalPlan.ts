import type { Footprint } from './district'
import type { Point } from './geometry'
import type { Street } from './landscape'
import { segmentDistance } from '../map/model'

type Arm = { path: Street; reverse: boolean; angle: number }
type Junction = { arms: Arm[]; center: Point }
export type Signal = Arm & { x: number; z: number; along: number; offset: number }
export const signalShifts = [0, 1.7, 3.4, 5.1, 6.8] as const
type Mark = { path: Street; along: number }
const mainRoad = (p: Street) => ['trunk', 'primary', 'secondary'].includes(p.road.highway)

// Group exact graph endpoints. Crossed roads at different levels don't
// create an intersection unless the street graph connects them.
export function signalPlan(
  features: Footprint[],
  paths: Street[],
  paint: Mark[],
  blocked?: (x: number, z: number) => boolean,
) {
  const junctions = new Map<string, Junction>()
  const heads: Signal[] = []
  for (const path of paths) {
    if (path.width < 5 || path.length < 1) continue
    for (const reverse of [true, false]) {
      const center = reverse ? path.segments[0].a : path.segments[path.segments.length - 1].b
      if (Math.hypot(...center) > 270) continue
      const key = center.join(',')
      const junction = junctions.get(key) ?? { arms: [], center }
      const angle = path.at(reverse ? 0 : path.length).angle + (reverse ? Math.PI : 0)
      junction.arms.push({ path, reverse, angle })
      junctions.set(key, junction)
    }
  }
  function add(path: Street, reverse: boolean, along: number, offset: number) {
    if (reverse && path.road.direction === 'one-way') return
    // Leave the pedestrian path centred on the zebra paint unobstructed.
    for (const shift of signalShifts) {
      const d = along + (reverse ? shift : -shift)
      if (d < 2 || d > path.length - 2) continue
      const { x, z, angle } = path.at(d, (reverse ? 1 : -1) * (path.width / 2 + 0.47))
      if (
        Math.hypot(x, z) > 270 ||
        blocked?.(x, z) ||
        heads.some((s) => (x - s.x) ** 2 + (z - s.z) ** 2 < 30)
      )
        continue
      if (paint.some((m) => m.path === path && Math.abs(m.along - d) < 1.5)) continue
      if (
        paths.some(
          (p) =>
            p !== path &&
            p.segments.some((s) => segmentDistance([x, z], s.a, s.b) < p.width / 2 + 0.36),
        )
      )
        continue
      heads.push({ x, z, angle: angle + (reverse ? Math.PI : 0), path, reverse, along: d, offset })
      return
    }
  }
  const mapped = features.filter((f) => f.kind === 'signal' && f.ring[0])
  for (const { arms, center } of junctions.values()) {
    if (
      arms.length < 2 ||
      arms.some(({ path }) =>
        ['roundabout', 'circular'].includes(path.road.osmTags?.junction ?? ''),
      )
    )
      continue
    const known = mapped.some(
      (f) => Math.hypot(center[0] - f.ring[0][0], center[1] - f.ring[0][1]) < 18,
    )
    // Supplement mapped signals at sizeable 3- and 4-way intersections.
    // Ignore straight splits, ramps and access lanes in this estimate.
    if (
      !known &&
      (arms.length < 3 ||
        !arms.some((a) => mainRoad(a.path)) ||
        arms.some((a) => a.path.road.highway.endsWith('_link')))
    )
      continue
    const axis = arms.reduce((best, a) => (a.path.width > best.path.width ? a : best))
    if (!known && !arms.some((a) => Math.abs(Math.sin(a.angle - axis.angle)) > 0.55)) continue
    const seed = [...axis.path.road.id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 24, 0)
    for (const { path, reverse, angle } of arms) {
      if (path.length < 22) continue
      const phase = Math.abs(Math.cos(angle - axis.angle)) > 0.7 ? 0 : 12
      const distance = Math.max(9, axis.path.width / 2 + 1.6)
      const mark = paint
        .filter((m) => m.path === path)
        .map((m) => (reverse ? m.along : path.length - m.along))
        .find((d) => d < 15)
      const stop = Math.max(distance, mark === undefined ? 0 : mark + 1.95)
      add(path, reverse, reverse ? stop : path.length - stop, phase + seed)
    }
  }

  // A freestanding OSM traffic light may guard a mid-block crossing.
  for (const {
    ring: [p],
  } of mapped) {
    if (Math.hypot(...p) > 260 || heads.some((h) => Math.hypot(h.x - p[0], h.z - p[1]) < 24))
      continue
    let anchor: { path: Street; along: number } | undefined
    let best = 13
    for (const path of paths) {
      if (path.width < 5 || path.road.osmTags?.junction) continue
      for (const { a, b, angle, start, end } of path.segments) {
        const d = segmentDistance(p, a, b)
        if (d >= best) continue
        const along = start + (p[0] - a[0]) * Math.cos(angle) + (p[1] - a[1]) * Math.sin(angle)
        anchor = { path, along: Math.max(start, Math.min(end, along)) }
        best = d
      }
    }
    if (!anchor) continue
    for (const reverse of [true, false])
      add(anchor.path, reverse, anchor.along + (reverse ? 3 : -3), 0)
  }
  return heads
}

// Two opposing approaches share a phase. One second of all-red separates
// the two directions. These are simulated timings, not live local data.
export function phase(time: number, offset: number) {
  const seconds = (time + offset) % 24
  return seconds < 9 ? 2 : seconds < 11 ? 1 : 0
}
