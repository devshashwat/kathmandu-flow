import type { Footprint } from './district'
import type { Batch, Point, XYZ } from './geometry'
import type { Street } from './landscape'
import type { planting } from './vegetation'

type Anchor = { path: Street; along: number; offset: number }

// The detailed layer has point locations, which may be on the centre line
// or on the footpath. Keep the side of the road when the point is offset.
function nearest([x, z]: Point, paths: Street[], reach: number) {
  let anchor: Anchor | undefined
  let best = Infinity
  for (const path of paths) {
    if (path.width < 5) continue
    for (const { a, b, start, end } of path.segments) {
      const length = end - start
      if (length < 0.01) continue
      const u = (b[0] - a[0]) / length,
        v = (b[1] - a[1]) / length
      const dx = x - a[0],
        dz = z - a[1]
      const d = Math.max(0, Math.min(length, dx * u + dz * v))
      const distance = Math.hypot(dx - d * u, dz - d * v)
      if (distance > path.width / 2 + reach || distance >= best) continue
      best = distance
      anchor = { path, along: start + d, offset: dz * u - dx * v }
    }
  }
  return anchor
}

// Both paint and pedestrian paths use the same deduplicated centre line.
// Reject unsafe walking routes separately, without erasing mapped paint.
export function crosswalks(features: Footprint[], paths: Street[]) {
  const painted: { path: Street; along: number; x: number; z: number; angle: number }[] = []
  function add(path: Street, along: number, spacing: number) {
    const { x, z, angle } = path.at(along)
    if (
      Math.hypot(x, z) > 345 ||
      painted.some(({ x: u, z: v }) => (x - u) ** 2 + (z - v) ** 2 < spacing * spacing)
    )
      return
    painted.push({ path, along, x, z, angle })
  }
  for (const { kind, ring } of features) {
    if (kind !== 'crossing' || !ring[0] || Math.hypot(...ring[0]) > 275) continue
    const mark = nearest(ring[0], paths, 1.2)
    if (mark) add(mark.path, mark.along, 5.4)
  }
  // Keep the estimated paint only where no mapped crossing is nearby.
  for (const path of paths) {
    if (path.width < 5 || path.length <= 35) continue
    for (const along of [7.17, path.length - 6.83]) add(path, along, 12)
  }
  return painted
}

function zebra(b: Batch, { path, x, z, angle }: ReturnType<typeof crosswalks>[number]) {
  const dx = Math.cos(angle) * 1.19,
    dz = Math.sin(angle) * 1.19
  const count = Math.max(4, Math.floor((path.width - 0.7) / 0.86))
  for (let i = 0; i < count; i++) {
    b.strip(
      [x - dx, z - dz],
      [x + dx, z + dz],
      0.42,
      0.136,
      i % 3 ? '#e4ddc9' : '#d4cfc3',
      (i - (count - 1) / 2) * 0.86,
    )
  }
}

// Local +Z points from the footpath toward the street. In left-hand traffic
// oncoming riders see the face on -X.
function roadside(b: Batch, x: number, z: number, angle: number) {
  const c = Math.cos(angle),
    s = Math.sin(angle)
  const at = (u: number, y: number, v: number): XYZ => [x + c * u - s * v, y, z + s * u + c * v]
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, color: string) =>
    b.box(...at(u, y, v), w, h, d, color, angle)
  return { box, at }
}
type Frame = ReturnType<typeof roadside>
const steel = '#485359',
  dark = '#232c32',
  ivory = '#f1eddb',
  blue = '#20538c'

function signal(b: Batch, { box, at }: Frame) {
  const [x, , z] = at(0, 0, 0)
  b.drum(x, -0.1, z, 0.109, 0.066, 4.68, steel, 7)
  box(0, 0.35, 0, 0.35, 0.45, 0.35, '#8e887a')
  for (let i = 0; i < 4; i++)
    b.drum(x, 0.66 + 0.4 * i, z, 0.109 - 0.0035 * i, 0.107 - 0.0035 * i, 0.18, '#ebaf36', 7)
  box(0, 4.43, 0.49, 0.12, 0.12, 1.13, steel)
  box(0, 3.72, 0.94, 0.23, 1.31, 0.51, dark)
  box(-0.118, 3.72, 0.94, 0.022, 1.26, 0.47, '#d4c199')
  box(-0.138, 3.72, 0.94, 0.029, 1.22, 0.43, dark)
  // The fixed green lens is decorative. Traffic uses its own simulation.
  for (const [i, color] of ['#762e2a', '#96571f', '#4aecac'].entries()) {
    const y = 4.103 - i * 0.383
    box(-0.231, y + 0.153, 0.94, 0.19, 0.038, 0.35, steel)
    const rim = (i: number) =>
      at(-0.16, y + Math.cos((i * Math.PI) / 5) * 0.135, 0.94 + Math.sin((i * Math.PI) / 5) * 0.135)
    for (let j = 0; j < 5; j++)
      b.quad(rim(2 * j), rim(2 * j + 1), rim(2 * j + 2), at(-0.17, y, 0.94), color)
  }
}

function sign({ box }: Frame, bus: boolean) {
  box(0, 1.48, 0, 0.084, 3.12, 0.084, steel)
  box(0, 0.345, 0, 0.22, 0.39, 0.22, '#a09c8b')
  box(0, 2.64, 0, 0.77, 0.93, 0.097, ivory)
  box(0, 2.64, 0.015, 0.71, 0.86, 0.086, blue)
  if (bus) {
    box(0, 2.68, 0.06, 0.46, 0.49, 0.018, ivory)
    box(0, 2.735, 0.072, 0.389, 0.19, 0.014, dark)
    box(0, 2.87, 0.072, 0.217, 0.04, 0.014, blue)
    for (const side of [-1, 1]) {
      box(side * 0.155, 2.507, 0.073, 0.077, 0.055, 0.015, dark)
      box(side * 0.152, 2.402, 0.062, 0.074, 0.085, 0.022, ivory)
    }
  } else {
    box(-0.13, 2.64, 0.067, 0.092, 0.553, 0.024, ivory)
    box(0.03, 2.72, 0.067, 0.31, 0.38, 0.024, ivory)
    box(0.013, 2.717, 0.084, 0.178, 0.202, 0.02, blue)
  }
}

function shelter({ box }: Frame) {
  // Open-sided steel canopy, vented back and wood bench.
  for (const u of [-1.18, 1.18]) {
    box(u, 1.38, -0.3, 0.086, 2.82, 0.1, steel)
    box(u, 2.64, 0.19, 0.09, 0.09, 1.38, steel)
    box(u, 0.287, 0.05, 0.072, 0.86, 0.49, steel)
  }
  box(0, 2.763, 0.17, 2.95, 0.147, 1.47, '#4f7f89')
  box(0, 2.704, 0.91, 3, 0.18, 0.066, blue)
  box(0, 2.623, 0.91, 3, 0.036, 0.075, ivory)
  for (let j = 0; j < 5; j++) box(0, 0.76 + j * 0.134, -0.273, 2.34, 0.094, 0.054, '#8aa2a1')
  for (const v of [-0.12, 0.033, 0.186]) box(0, 0.716, v, 2.59, 0.073, 0.134, '#965f3b')
}

function rack({ box }: Frame) {
  for (let i = -1; i <= 1; i++) {
    const u = i * 0.8
    for (const v of [-0.36, 0.36]) {
      box(u, 0.48, v, 0.068, 1.23, 0.068, steel)
      box(u, 0.92, v, 0.072, 0.11, 0.072, '#e6ad34')
    }
    box(u, 1.09, 0, 0.071, 0.061, 0.78, steel)
  }
}

export function roadFurniture(
  b: Batch,
  features: Footprint[],
  paths: Street[],
  plants: ReturnType<typeof planting>,
) {
  const claimed = new Set<string>()
  const posts: Point[] = []
  for (const { kind, ring } of features) {
    if (kind !== 'signal' && kind !== 'busStop' && kind !== 'bikeParking') continue
    if (!ring[0] || Math.hypot(...ring[0]) > 275) continue
    // A second identical node must not get nudged to another free position.
    const key = kind + ':' + ring[0].join(',')
    if (claimed.has(key)) continue
    claimed.add(key)
    const parking = kind === 'bikeParking'
    const nearestRoad = nearest(ring[0], paths, parking ? 15 : 7)
    if (!nearestRoad) continue
    const { path, along, offset } = nearestRoad
    const light = kind === 'signal'
    const side = (light && path.road.direction === 'one-way') || offset <= 0.1 ? -1 : 1
    const setback = light
      ? 0.58
      : parking
        ? Math.max(1.65, Math.abs(offset) - path.width / 2)
        : 1.68
    // Step along the same curb to keep a junction, handoff or doorway open.
    for (const shift of light ? [0, 3, -3, 6, -6, 9, -9, 12, -12] : [0, 2.6, -2.6, 5, -5]) {
      const d = along + side * shift
      if (d < 0 || d > path.length) continue
      const { x, z, angle } = path.at(d, side * (path.width / 2 + setback))
      if (plants.occupied(x, z) || posts.some(([u, v]) => (x - u) ** 2 + (z - v) ** 2 < 12))
        continue
      const frame = roadside(b, x, z, angle + (side > 0 ? Math.PI : 0))
      const clear = (u: number, v: number) => {
        const [a, , c] = frame.at(u, 0, v)
        return !plants.occupied(a, c)
      }
      if (!light && (!clear(-0.4, 0) || !clear(0.4, 0))) continue
      posts.push([x, z])
      const start = b.positions.length
      if (light) signal(b, frame)
      else {
        sign(frame, !parking)
        const [u, , v] = frame.at(-1.95, 0, 0)
        const room = parking ? 0.92 : 1.46
        if ([-room, 0, room].every((t) => clear(t - 1.95, -0.46) && clear(t - 1.95, 0.52))) {
          const beside = roadside(b, u, v, angle + (side > 0 ? Math.PI : 0))
          if (parking) rack(beside)
          else shelter(beside)
          plants.reserve(
            [
              [x, z],
              [u, v],
            ],
            1.32,
            false,
          )
        }
      }
      b.levelFrom(start, x, z)
      plants.reserve(
        [
          [x, z],
          [x, z],
        ],
        0.6,
        false,
      )
      break
    }
  }
  for (const mark of crosswalks(features, paths)) zebra(b, mark)
}
