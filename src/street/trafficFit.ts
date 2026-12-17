import type { Box3 } from 'three'
import type { Footprint } from './district'
import { type Point } from './geometry'
import type { Street } from './landscape'
import { inside } from './vegetation'

// Find the narrowest opening along each lane, including shop corners between
// survey points. Index whole rings once, then clip each wall against the
// longitudinal extent of the lane in local forward/lateral coordinates.
export function trafficFit(features: Footprint[]) {
  const blocks = new Map<number, Point[][]>()
  const cell = (v: number) => Math.max(-24, Math.min(24, Math.floor(v / 18)))
  const polygons = new Set<Point[]>()
  for (const { kind, ring: points } of features) {
    if (!['building', 'wall', 'fence', 'hedge'].includes(kind) || points.length < 2) continue
    const last = points[points.length - 1]
    const ring =
      kind === 'building' && (points[0][0] !== last[0] || points[0][1] !== last[1])
        ? [...points, points[0]]
        : points
    if (kind === 'building') polygons.add(ring)
    let x0 = Infinity,
      x1 = -Infinity,
      z0 = Infinity,
      z1 = -Infinity
    for (const [x, z] of ring) {
      x0 = Math.min(x0, x)
      x1 = Math.max(x1, x)
      z0 = Math.min(z0, z)
      z1 = Math.max(z1, z)
    }
    for (let x = cell(x0); x <= cell(x1); x++)
      for (let z = cell(z0); z <= cell(z1); z++) {
        const key = x * 64 + z
        const bucket = blocks.get(key)
        if (bucket) bucket.push(ring)
        else blocks.set(key, [ring])
      }
  }

  return (path: Street, offset: number) => {
    const nearest = new Map<number, number>()
    // A vehicle's nose reaches past both ends of the centre line and swings
    // wider than its wheels through the turn. Cache by half-metre length class.
    function aperture(nose: number) {
      const lane = path.width / path.laneCount
      let reach = path.width < 5 ? path.width * 0.28 - 0.39 : lane / 2
      const visited = new Set<Point[]>()
      const segments = path.segments
      for (let j = 0; j < segments.length; j++) {
        const { a, b, start, end, angle } = segments[j]
        const span = end - start
        if (span < 0.001) continue
        const co = Math.cos(angle),
          si = Math.sin(angle)
        const u = a[0] - si * offset,
          v = a[1] + co * offset
        const padding = path.width / 2 + nose + 1
        const left = cell(Math.min(a[0], b[0]) - padding),
          right = cell(Math.max(a[0], b[0]) + padding)
        const top = cell(Math.min(a[1], b[1]) - padding),
          bottom = cell(Math.max(a[1], b[1]) + padding)
        const bend = (theta: number) => Math.abs(Math.sin((angle - theta) / 2))
        const swing =
          nose *
          Math.max(bend(segments[j - 1]?.angle ?? angle), bend(segments[j + 1]?.angle ?? angle))
        // The tight curve may be too sharp for a long bus even on an open road.
        reach = Math.min(reach, lane / 2 - swing)
        if (reach <= 0) return 0
        visited.clear()
        for (let x = left; x <= right; x++)
          for (let z = top; z <= bottom; z++) {
            const bucket = blocks.get(x * 64 + z)
            if (!bucket) continue
            for (const ring of bucket) {
              if (visited.has(ring)) continue
              visited.add(ring)
              if (polygons.has(ring) && inside([u, v], ring)) return 0
              let dx = ring[0][0] - u,
                dz = ring[0][1] - v
              let f = dx * co + dz * si,
                l = dz * co - dx * si
              for (let i = 1; i < ring.length; i++) {
                dx = ring[i][0] - u
                dz = ring[i][1] - v
                const g = dx * co + dz * si,
                  m = dz * co - dx * si
                if (Math.max(f, g) >= -nose && Math.min(f, g) <= span + nose) {
                  const t0 = g === f ? 0 : Math.max(0, Math.min(1, (-nose - f) / (g - f)))
                  const t1 = g === f ? 1 : Math.max(0, Math.min(1, (span + nose - f) / (g - f)))
                  const lo = l + (m - l) * t0,
                    hi = l + (m - l) * t1
                  if (lo * hi <= 0) return 0
                  reach = Math.min(reach, Math.min(Math.abs(lo), Math.abs(hi)) - swing - 0.15)
                  if (reach <= 0) return 0
                }
                f = g
                l = m
              }
            }
          }
      }
      return reach
    }
    return (box: Box3) => {
      const nose = Math.ceil(Math.max(-box.min.x, box.max.x) * 2) / 2
      const half = Math.max(-box.min.z, box.max.z)
      // Gallis have no separate footpath. Reserve the pedestrian strips,
      // and keep opposing vehicles off single-width residential alleys.
      if (path.width < 5 && (half > 0.52 || path.road.direction !== 'one-way')) return -1
      if (path.length < nose * 2 + 1) return -1
      if (!nearest.has(nose)) nearest.set(nose, aperture(nose))
      return nearest.get(nose)! - half - 0.18
    }
  }
}
