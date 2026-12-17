import { isDetail } from './detailData'
import type { Site } from './deliverySites'
import type { Footprint } from './district'
import type { Street } from './landscape'
import { Batch, local, rng, type Point } from './geometry'
import { interpolate, sections } from './surfaces'
import { planting, shrub } from './vegetation'
import { segmentDistance } from '../map/model'
import { replacesBuilding } from './landmarks'

export const isBoundary = (kind: string) => kind === 'wall' || kind === 'fence' || kind === 'hedge'

// Shared between street decoration and the vendor collision pass.
export const reservesSpace = ({ kind }: Footprint) => !isDetail(kind) || isBoundary(kind)

// Split the survey lines once, before sending them to the mesh worker. The
// rider and renderer must agree about every opening, even across tile seams.
export function fitBoundaries(
  details: Footprint[],
  features: Footprint[],
  paths: Street[],
  origin: Point,
  entries: Site[],
) {
  const kept: Footprint[] = []
  const gates = details.filter((f) => f.kind === 'gate')
  const clear = planting(
    new Batch(),
    features.filter((f) => f.kind === 'local' || f.kind === 'lane'),
    paths,
    origin,
  )
  const [ox, oz] = local(origin, [85.32, 27.71])
  for (const {
    curb: [x, z],
    road: [u, v],
    depth,
  } of entries) {
    const scale = depth / Math.max(0.01, Math.hypot(x - u, z - v))
    const start: Point = [u - ox, v - oz]
    const end: Point = [x - ox + (x - u) * scale, z - oz + (z - v) * scale]
    if (segmentDistance([0, 0], start, end) < 315) clear.reserve([start, end], 3, false)
  }
  for (const f of details) {
    if (!isBoundary(f.kind)) {
      kept.push(f)
      continue
    }
    for (let j = 1; j < f.ring.length; j++) {
      // End and midpoint probes are at most 0.6 m from an alley crossing.
      sections(f.ring[j - 1], f.ring[j], 2.4, (a, b, length) => {
        const [x, z] = interpolate(a, b, 0.5)
        if (length < 0.15 || Math.hypot(x, z) > 285 || replacesBuilding(x, z, origin)) return
        if (clear.occupied(x, z) || clear.occupied(...a) || clear.occupied(...b)) return
        if (gates.some((g) => segmentDistance(g.ring[0], a, b) < 1.5)) return
        kept.push({ ...f, ring: [a, b] })
      })
    }
  }
  return kept
}

export function boundaryRing([a, b]: Point[]) {
  const yaw = Math.atan2(b[1] - a[1], b[0] - a[0])
  const dx = 0.15 * Math.sin(yaw),
    dz = 0.15 * Math.cos(yaw)
  return [
    [a[0] + dx, a[1] - dz],
    [b[0] + dx, b[1] - dz],
    [b[0] - dx, b[1] + dz],
    [a[0] - dx, a[1] + dz],
  ] as Point[]
}

function enclosure(b: Batch, { kind, ring: [a, c], h, paint }: Footprint) {
  const [x, z] = interpolate(a, c, 0.5)
  const near = Math.hypot(x, z) < 125
  const span = Math.hypot(c[0] - a[0], c[1] - a[1])
  const angle = Math.atan2(c[1] - a[1], c[0] - a[0])
  const height = Math.min(h || (kind === 'wall' ? 1.74 : 1.34), 3.5)
  const iron = '#384542'
  const brick = ['#996049', '#b78366', '#94533e', '#c6ae8e', '#d7c6a8', '#b06c50'][paint % 6]
  const beam = (y: number, thick: number, depth: number, color: string) =>
    b.box(x, y, z, span + 0.02, thick, depth, color, angle)
  if (kind === 'hedge') {
    beam(height * 0.4, height, 0.54, '#42502f')
    if (near) {
      const random = rng(paint)
      for (let i = 0; i < span; i += 0.72) {
        const [u, v] = interpolate(a, c, i / span)
        shrub(b, u, v, height * (0.97 + 0.22 * random()), random)
      }
    }
    return
  }
  const fence = kind === 'fence'
  const base = fence ? Math.min(0.45, height * 0.33) : height
  beam((base - 0.18) / 2, base + 0.18, 0.24, brick)
  beam(base + 0.03, 0.09, 0.34, '#ccbc9f')
  if (near) {
    beam(0.115, 0.25, 0.32, '#746052')
    beam(base - 0.075, 0.06, 0.278, '#7c5745')
    b.box(a[0], height * 0.5, a[1], 0.37, height + 0.18, 0.37, brick, angle)
    b.box(a[0], height + 0.115, a[1], 0.47, 0.108, 0.47, '#ad9d84', angle)
  }
  if (!fence) return
  for (const y of [base + 0.2, height]) beam(y, 0.07, 0.075, iron)
  for (let t = 0; t < span; t += near ? 0.165 : 0.48) {
    const [u, v] = interpolate(a, c, t / span)
    const dx = 0.021 * Math.cos(angle),
      dz = 0.021 * Math.sin(angle)
    b.quad(
      [u - dx, base, v - dz],
      [u + dx, base, v + dz],
      [u + dx, height + 0.095, v + dz],
      [u - dx, height + 0.095, v - dz],
      iron,
    )
  }
}

function steps(b: Batch, ring: Point[]) {
  for (let j = 1; j < ring.length; j++) {
    sections(ring[j - 1], ring[j], 2.5, (a, c, length, angle) => {
      const [x, z] = interpolate(a, c, 0.5)
      if (Math.hypot(x, z) > 196) return
      const n = Math.max(1, Math.round(length / 0.37))
      for (let i = 0; i < n; i++) {
        const p = interpolate(a, c, i / n)
        const q = interpolate(a, c, (i + 1) / n)
        // Anchor each stone separately so a hill creates horizontal treads
        // and exposed risers without imposing a fictional incline on flat lanes.
        const [u, v] = interpolate(p, q, 0.5)
        const start = b.positions.length
        b.box(u, -0.023, v, length / n, 0.23, 1.85, i % 2 ? '#9d9488' : '#aea294', angle)
        b.strip(p, interpolate(p, q, 0.12), 1.85, 0.097, '#655e52')
        b.levelFrom(start, u, v)
      }
      for (const s of [-1, 1]) b.strip(a, c, 0.12, 0.117, '#847461', s * 0.94)
    })
  }
}

export function streetFurniture(
  b: Batch,
  items: Footprint[],
  paths: Street[],
  plants: ReturnType<typeof planting>,
  origin: Point,
) {
  const iron = '#445353'
  for (const f of items) {
    const { kind, ring, h, paint } = f
    if (isBoundary(kind)) {
      enclosure(b, f)
      continue
    }
    if (kind === 'steps') {
      steps(b, ring)
      continue
    }
    const [x, z] = ring[0]
    if (Math.hypot(x, z) > 245 || replacesBuilding(x, z, origin)) continue
    if (kind === 'tree') {
      plants.tree(x, z, Math.min(19, h || 6 + (paint % 7)))
      continue
    }
    if (!['gate', 'bench', 'lamp', 'tap', 'bollard'].includes(kind)) continue
    let angle = 0,
      clearance = Infinity
    for (const path of paths)
      for (const s of path.segments) {
        const edge = segmentDistance([x, z], s.a, s.b) - path.width / 2
        if (edge < clearance) {
          clearance = edge
          angle = s.angle
          if ((x - s.a[0]) * Math.sin(angle) - (z - s.a[1]) * Math.cos(angle) < 0) angle += Math.PI
        }
      }
    if (clearance < 0.48) continue
    const co = Math.cos(angle),
      si = Math.sin(angle)
    const box = (
      u: number,
      y: number,
      v: number,
      width: number,
      height: number,
      depth: number,
      color: string,
    ) => b.box(x + co * u - si * v, y, z + si * u + co * v, width, height, depth, color, angle)
    if (kind === 'gate') {
      // Two piers frame an opening. Never stretch a barrier across the entrance.
      for (const sign of [-1, 1]) {
        const d = sign * 1.7
        if (plants.occupied(x + d * co, z + d * si)) continue
        box(d, 1, 0, 0.46, 2.22, 0.46, '#a16347')
        box(d, 0.19, 0, 0.58, 0.45, 0.58, '#746656')
        box(d, 2.14, 0, 0.6, 0.14, 0.6, '#dbb994')
        box(d, 2.27, 0, 0.4, 0.145, 0.4, '#8c4a36')
      }
    } else if (!plants.occupied(x, z)) {
      if (kind === 'bench') {
        for (const s of [-1, 1]) {
          box(s * 0.7, 0.36, 0, 0.085, 0.62, 0.42, iron)
          box(s * 0.7, 0.84, -0.22, 0.065, 0.65, 0.065, iron)
        }
        for (let i = 0; i < 4; i++) box(0, 0.68, 0.143 * i - 0.21, 1.84, 0.065, 0.12, '#ae724b')
        for (let i = 0; i < 3; i++) box(0, 0.83 + 0.14 * i, -0.22, 1.84, 0.116, 0.054, '#915336')
      } else if (kind === 'lamp') {
        const top = Math.max(3, Math.min(h || 5.3, 9))
        b.drum(x, -0.18, z, 0.094, 0.055, top + 0.18, iron, 6)
        b.drum(x, 0.02, z, 0.18, 0.12, 0.7, '#697268', 7)
        box(0, top, 0.42, 0.086, 0.095, 0.92, iron)
        box(0, top - 0.024, 0.93, 0.32, 0.14, 0.62, '#61665e')
        box(0, top - 0.113, 0.93, 0.25, 0.048, 0.49, '#fff0cd')
      } else if (kind === 'tap') {
        box(0, 0.19, 0, 1.15, 0.38, 0.93, '#888077')
        box(0, 0.83, -0.28, 0.54, 1.04, 0.29, '#998a78')
        box(0, 1.37, -0.28, 0.64, 0.1, 0.37, '#c4b395')
        box(0, 1.1, -0.09, 0.095, 0.1, 0.38, '#ac8344')
        box(0, 1.04, 0.102, 0.084, 0.13, 0.082, '#b99852')
        box(0, 0.39, 0.095, 0.76, 0.024, 0.5, '#555c55')
      } else {
        b.drum(x, 0, z, 0.1, 0.075, 1, '#484749', 6)
        b.drum(x, 0.75, z, 0.086, 0.086, 0.15, '#ecc565', 6)
      }
    }
  }
}
