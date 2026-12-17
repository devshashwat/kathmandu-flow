import { crownUV, facadeUV } from './facades'
import { Batch, local, rng, type Point, type XYZ } from './geometry'
import type { Footprint } from './district'
import type { Street } from './landscape'
import { segmentDistance } from '../map/model'

const foliage = [
  ['#263e31', '#415b36', '#657b39', '#93a555'],
  ['#253c36', '#33513f', '#496a49', '#819554'],
  ['#42462a', '#59602f', '#758444', '#a0a954'],
  ['#343c32', '#555444', '#9776a5', '#c299ce'],
]

// A shared-vertex crown with uneven, staggered rings. Dark undersides approximate
// the shade within each cluster even when shadows are disabled on a phone.
function cluster(
  b: Batch,
  x: number,
  y: number,
  z: number,
  r: number,
  h: number,
  colors: string[],
  random: () => number,
) {
  const n = b.positions.length / 3,
    angle = random() * 6.28
  if (x * x + z * z < 162 * 162) crownUV(b, n)
  b.vertex([x, y - h, z], colors[0])
  b.vertex([x, y + h, z], colors[3])
  for (let i = 0; i < 10; i++) {
    const a = angle + (i * Math.PI) / 5,
      radius = r * (0.62 + random() * 0.5)
    const level = i % 2 ? 1 : -1
    b.vertex(
      [
        x + Math.cos(a) * radius,
        y + h * (level * 0.4 + (random() - 0.5) * 0.45),
        z + Math.sin(a) * radius,
      ],
      colors[random() < 0.3 ? 2 + level : level > 0 ? 2 : 1],
    )
    const next = n + 2 + ((i + 1) % 10),
      second = n + 2 + ((i + 2) % 10),
      here = n + 2 + i
    if (i % 2) b.indices.push(n + 1, second, here, here, second, next)
    else b.indices.push(n, here, second, here, next, second)
  }
}
export function shrub(b: Batch, x: number, z: number, size: number, random: () => number) {
  const colors = foliage[random() > 0.5 ? 0 : 2]
  cluster(b, x, size * 0.35, z, size * 0.7, size * 0.56, colors, random)
  if (x * x + z * z > 88 * 88) return
  for (let i = 0; i < 3; i++) {
    const a = i * 2.095 + x + z
    const u = x + size * 0.36 * Math.cos(a),
      v = z + size * 0.36 * Math.sin(a)
    cluster(b, u, size * 0.49, v, size * 0.44, size * 0.44, colors, random)
  }
}

function branch(
  b: Batch,
  x: number,
  y: number,
  z: number,
  u: number,
  v: number,
  w: number,
  r: number,
) {
  const p = (i: number, t: number): XYZ => [
    x + (u - x) * t + Math.cos((i * 2 * Math.PI) / 3) * r * (1 - 0.58 * t),
    y + (v - y) * t,
    z + (w - z) * t + Math.sin((i * 2 * Math.PI) / 3) * r * (1 - 0.58 * t),
  ]
  for (let i = 0; i < 3; i++) b.quad(p(i, 0), p(i, 1), p(i + 1, 1), p(i + 1, 0), '#5c4c3f')
}

export function inside([x, z]: Point, ring: Point[]) {
  let hit = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [u, v] = ring[i],
      [a, c] = ring[j]
    if (v > z !== c > z && x < ((a - u) * (z - v)) / (c - v) + u) hit = !hit
  }
  return hit
}

// Index walls, waterways and carriageways in metre cells before scattering trees.
// The same test also keeps posts off the carriageway at junctions.
export function planting(b: Batch, features: Footprint[], paths: Street[], origin: Point) {
  const grid = new Map<number, Array<(point: Point) => boolean>>()
  const cell = (x: number) => Math.floor(x / 20)
  function reserve(ring: Point[], radius: number, solid: boolean) {
    let left = 330,
      right = -330,
      top = 330,
      bottom = -330
    for (const [x, z] of ring) {
      left = Math.min(x, left)
      right = Math.max(x, right)
      top = Math.min(z, top)
      bottom = Math.max(z, bottom)
    }
    const blocked = (pt: Point) => {
      if (
        pt[0] < left - radius ||
        pt[0] > right + radius ||
        pt[1] < top - radius ||
        pt[1] > bottom + radius
      )
        return false
      if (solid && inside(pt, ring)) return true
      for (let i = 1; i < ring.length; i++)
        if (segmentDistance(pt, ring[i - 1], ring[i]) < radius) return true
      return false
    }
    for (let i = cell(Math.max(-330, left - radius)); i <= cell(Math.min(330, right + radius)); i++)
      for (
        let j = cell(Math.max(-330, top - radius));
        j <= cell(Math.min(330, bottom + radius));
        j++
      ) {
        const key = i * 100 + j
        const list = grid.get(key)
        if (list) list.push(blocked)
        else grid.set(key, [blocked])
      }
  }
  for (const { kind, ring } of features) {
    if (kind === 'garden') continue
    const radius = kind === 'river' ? 6 : kind === 'local' ? 2.1 : kind === 'lane' ? 0.85 : 1.65
    reserve(ring, radius, kind === 'building' || kind === 'water')
  }
  for (const path of paths)
    for (const { a, b } of path.segments) reserve([a, b], path.width / 2 + 0.14, false)
  const [tx, tz] = local([85.3168186, 27.7075063], origin)
  const occupied = (x: number, z: number) =>
    Math.hypot(x - tx, z - tz) < 9 ||
    grid.get(cell(x) * 100 + cell(z))?.some((test) => test([x, z]))
  const trunks: Point[] = []
  function tree(x: number, z: number, h: number, purple = false) {
    const dist = Math.hypot(x, z)
    if (
      dist > 320 ||
      trunks.length >= 465 ||
      occupied(x, z) ||
      trunks.some(([u, v]) => (x - u) ** 2 + (z - v) ** 2 < 14)
    )
      return
    trunks.push([x, z])
    const seed = Math.round(origin[0] * 98625 + x) * 673 + Math.round(origin[1] * 110810 - z)
    const random = rng(seed)
    const colors = foliage[purple ? 3 : Math.floor(random() * 3)]
    const spread = (purple ? 0.345 : 0.22 + random() * 0.16) * h,
      angle = random() * Math.PI * 2
    const count = dist < 85 ? 19 : dist < 160 ? 10 : 5
    const bark = random() < 0.5 ? '#685748' : '#53483e'
    b.drum(x, -0.32, z, h * 0.034, h * 0.013, h * 0.66 + 0.32, bark, dist < 95 ? 7 : 4)
    const near = dist < 145
    cluster(b, x, h * 0.71, z, spread * (near ? 0.57 : 0.83), h * 0.26, colors, random)
    for (let i = 0; i < count; i++) {
      const a = angle + i * 2.4,
        reach = spread * (0.46 + random() * 0.5)
      const u = x + Math.cos(a) * reach,
        w = z + Math.sin(a) * reach
      const v = h * (0.81 + random() * 0.17 - (0.31 * reach) / spread)
      if (i < (dist < 85 ? 7 : 4) && dist < 160)
        branch(b, x, h * (0.27 + random() * 0.15), z, u, v, w, h * 0.017)
      const radius = spread * (0.34 + random() * 0.31) * (i >= 10 ? 0.65 : 1)
      const clusterSize = radius * (near ? 0.8 : 1)
      cluster(b, u, v, w, clusterSize, clusterSize * (0.74 + random() * 0.43), colors, random)
      // Smaller sprays of blossom and leaves break up the crown's silhouette.
      if (near) {
        for (let k = 0; k < (dist < 62 ? 4 : 2); k++) {
          const t = a + k * 1.57,
            dx = Math.cos(t) * radius,
            dz = Math.sin(t) * radius
          const px = u + dx * 0.71,
            pz = w + dz * 0.71,
            py = v + (random() - 0.5) * radius
          b.quad(
            [px - dz * 0.91, py, pz + dx * 0.91],
            [px, py + radius * 0.97, pz],
            [px + dz * 0.91, py, pz - dx * 0.91],
            [px + dx * 0.18, py - radius * 0.84, pz + dz * 0.18],
            colors[random() < 0.46 ? 2 : 3],
          )
          facadeUV(b, 56)
        }
      }
    }
    return true
  }
  function garden(ring: Point[]) {
    // Sample a fixed world grid so neighbouring district loads agree on placement.
    const offsetX = (origin[0] * 98625) % 12,
      offsetZ = (-origin[1] * 110810) % 12
    const xs = ring.map((p) => p[0]),
      zs = ring.map((p) => p[1])
    const minX = Math.max(-320, Math.min(...xs)),
      maxX = Math.min(320, Math.max(...xs))
    const minZ = Math.max(-320, Math.min(...zs)),
      maxZ = Math.min(320, Math.max(...zs))
    for (let i = Math.floor((minX + offsetX) / 12); i <= (maxX + offsetX) / 12; i++) {
      for (let j = Math.floor((minZ + offsetZ) / 12); j <= (maxZ + offsetZ) / 12; j++) {
        const u = i * 12 - offsetX,
          v = j * 12 - offsetZ
        const random = rng(
          Math.round(origin[0] * 98625 + u) * 2947 + Math.round(origin[1] * 110810 - v) * 37,
        )
        const x = u + random() * 12,
          z = v + random() * 12
        if (!inside([x, z], ring)) continue
        if (random() < 0.59) tree(x, z, 5 + random() * 8, random() < 0.08)
        else if (Math.hypot(x, z) < 145 && !occupied(x, z))
          for (let k = 0; k < 4; k++)
            shrub(b, x + random() * 2, z + random(), 0.55 + random() * 0.8, random)
      }
    }
  }
  return { tree, garden, occupied, reserve }
}
