import { entrances } from './deliverySites'
import { segmentDistance } from '../map/model'
import { facadeUV, cartLabel } from './facades'
import { Batch, rng, type Point, type XYZ } from './geometry'
import type { Footprint } from './district'
import type { Street } from './landscape'
import { planting } from './vegetation'
import { replacesBuilding } from './landmarks'

type Site = { x: number; z: number; angle: number; kind: number; ring: Point[]; base: number }

// Carts sit on the shop side of the footpath or in the setback of a galli.
// Share the seeded positions with the collision model and the district worker.
export function vendorSites(
  features: Footprint[],
  paths: Street[],
  origin: Point,
  occupied = planting(new Batch(), features, paths, origin).occupied,
) {
  const sites: Site[] = []
  const ox = (origin[0] - 85.32) * 98625,
    oz = (27.71 - origin[1]) * 110810
  const nearby = entrances.filter(({ curb }) => Math.hypot(curb[0] - ox, curb[1] - oz) < 185)
  function propose(x: number, z: number, angle: number, base: number) {
    if (x * x + z * z > 160 * 160 || sites.some((s) => (x - s.x) ** 2 + (z - s.z) ** 2 < 225))
      return
    if (occupied(x, z) || replacesBuilding(x, z, origin)) return
    // Keep the entire approach, including the waiting customer, clear.
    if (nearby.some(({ road, curb }) => segmentDistance([x + ox, z + oz], road, curb) < 2.25))
      return
    const co = Math.cos(angle),
      si = Math.sin(angle)
    const at = (u: number, v: number): Point => [x + u * co - v * si, z + u * si + v * co]
    const ring = [at(-0.85, -0.72), at(0.85, -0.72), at(0.85, 0.72), at(-0.85, 0.72)]
    if (ring.some(([u, v]) => occupied(u, v))) return
    ring.push(ring[0])
    const seed = Math.round(origin[0] * 98625 + x) * 311 + Math.round(origin[1] * 110810 - z)
    sites.push({ x, z, angle, base, kind: Math.floor(rng(seed)() * 3), ring })
  }
  for (const path of paths) {
    const seed = rng((path.road.osmWayId ?? 123) * 31)
    for (let d = 10 + seed() * 14; d < path.length - 6; d += 35) {
      const s = seed() < 0.5 ? -1 : 1
      for (const side of [s, -s]) {
        const { x, z, angle } = path.at(d, side * (path.width / 2 + 1.83))
        propose(x, z, angle + (side === 1 ? Math.PI : 0), 0.205)
      }
    }
  }
  for (const { kind, ring } of features) {
    if (kind !== 'local' && kind !== 'lane') continue
    for (let i = 1; i < ring.length; i++) {
      const [x, z] = ring[i - 1],
        [a, c] = ring[i],
        length = Math.hypot(a - x, c - z)
      if (length < 10) continue
      const angle = Math.atan2(c - z, a - x)
      for (let d = 6; d < length - 3; d += 32)
        for (const side of [1, -1]) {
          const offset = side * (kind === 'lane' ? 2.1 : 3.2)
          propose(
            x + ((a - x) * d - (c - z) * offset) / length,
            z + ((c - z) * d + (a - x) * offset) / length,
            angle + (side === 1 ? Math.PI : 0),
            0.04,
          )
        }
    }
  }
  return sites.sort((a, b) => a.x * a.x + a.z * a.z - b.x * b.x - b.z * b.z).slice(0, 24)
}

export function kiosk(b: Batch, { x, z, angle, base, kind }: Site) {
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const at = (u: number, h: number, v: number): XYZ => [
    x + u * co - v * si,
    base + h,
    z + u * si + v * co,
  ]
  const box = (u: number, y: number, v: number, w: number, h: number, d: number, c: string) =>
    b.box(...at(u, y, v), w, h, d, c, angle)
  const drum = (
    u: number,
    y: number,
    v: number,
    r: number,
    t: number,
    h: number,
    c: string,
    n = 7,
  ) => b.drum(...at(u, y, v), r, t, h, c, n)
  const trim = ['#a33128', '#186460', '#2b5480'][kind],
    iron = '#323131',
    steel = '#d5d2c8',
    cream = '#ffe5ab'
  const near = Math.hypot(x, z) < 95
  // Steel pushcart with a two-tone fabric canopy and an enamel sign.
  box(0, 0.63, 0.25, 1.62, 0.52, 0.75, trim)
  box(0, 0.92, 0.25, 1.77, 0.07, 0.81, steel)
  box(0, 0.41, 0.25, 1.67, 0.075, 0.78, iron)
  for (const s of [-1, 1]) {
    box(0.76 * s, 1.52, 0.01, 0.045, 1.46, 0.045, steel)
    for (const v of [-0.04, 0.55]) {
      const wheel = (i: number, r: number) =>
        at(0.62 * s + r * Math.cos((i * Math.PI) / 5), 0.228 + r * Math.sin((i * Math.PI) / 5), v)
      for (let i = 0; i < 5; i++)
        b.quad(
          wheel(i, 0.226),
          wheel(i + 1, 0.226),
          wheel(9 - i, 0.226),
          wheel(10 - i, 0.226),
          iron,
        )
      if (near) box(0.62 * s, 0.23, v, 0.134, 0.134, 0.07, steel)
    }
  }
  box(0, 2.22, 0.12, 2.03, 0.07, 1.72, trim)
  for (let i = -5; i <= 5; i++) box(i * 0.184, 2.1, 0.94, 0.181, 0.2, 0.03, i % 2 ? cream : trim)
  b.quad(
    at(-0.76, 0.435, 0.631),
    at(0.76, 0.435, 0.631),
    at(0.76, 0.844, 0.631),
    at(-0.76, 0.844, 0.631),
    'white',
  )
  facadeUV(b, cartLabel + kind)
  // Faces and aprons. The vendor reaches over the back edge of the counter.
  const cloth = ['#537278', '#c74b39', '#92733b'][kind],
    skin = ['#b77551', '#c48962', '#a86b46'][kind]
  for (const side of [-1, 1]) {
    box(side * 0.107, 0.43, -0.35, 0.17, 0.86, 0.2, '#34373e')
    box(side * 0.245, 1.2, -0.31, 0.12, 0.36, 0.16, cloth)
    box(side * 0.245, 1.08, -0.095, 0.1, 0.115, 0.4, skin)
  }
  drum(0, 0.78, -0.35, 0.23, 0.248, 0.63, cloth)
  box(0, 1.06, -0.149, 0.32, 0.58, 0.074, cream)
  drum(0, 1.36, -0.35, 0.08, 0.09, 0.12, skin)
  drum(0, 1.45, -0.33, 0.12, 0.174, 0.29, skin, 9)
  drum(0, 1.67, -0.35, 0.181, 0.138, 0.12, iron, 9)
  if (near) {
    if (kind === 0) {
      drum(0, 1.69, -0.35, 0.188, 0.174, 0.112, cream, 10)
      box(0, 1.704, -0.17, 0.27, 0.024, 0.178, cream)
    } else if (kind === 1) {
      drum(0.02, 1.72, -0.46, 0.098, 0.12, 0.17, iron, 8)
      drum(0, 1.365, -0.34, 0.166, 0.165, 0.064, '#d99c47')
      for (const side of [-1, 1])
        drum(0.166 * side, 1.501, -0.328, 0.026, 0.015, 0.081, '#f2c67a', 5)
    } else {
      drum(0, 1.73, -0.34, 0.186, 0.16, 0.138, '#a84641', 8)
      drum(0, 1.787, -0.34, 0.185, 0.184, 0.028, cream, 8)
      box(0, 1.548, -0.19, 0.123, 0.026, 0.021, iron)
    }
    for (const side of [-1, 1]) box(side * 0.06, 1.596, -0.192, 0.029, 0.02, 0.02, iron)
    box(0, 1.533, -0.196, 0.072, 0.013, 0.014, '#73362b')
  }
  // Momo steamer, stacks of fruit or masala tea and tumblers.
  if (kind === 0) {
    drum(-0.37, 0.956, 0.3, 0.235, 0.235, 0.37, steel, 12)
    for (const h of [1, 1.14, 1.29]) drum(-0.37, h, 0.3, 0.246, 0.246, 0.023, '#858985', 12)
    drum(-0.37, 1.326, 0.3, 0.24, 0.066, 0.098, '#f2f1df', 12)
    drum(-0.37, 1.424, 0.3, 0.05, 0.05, 0.034, iron)
    for (const u of [0.23, 0.46])
      drum(u, 0.96, 0.34, 0.081, 0.095, 0.19, u < 0.3 ? '#ae351e' : '#b98136')
  } else if (kind === 1) {
    for (let i = -1; i <= 1; i++) {
      box(i * 0.52, 1, 0.32, 0.48, 0.105, 0.5, '#bd8a52')
      if (near)
        for (let j = -1; j <= 1; j++)
          for (let k = -1; k <= 1; k++)
            drum(
              i * 0.52 + j * 0.145,
              1.05,
              0.32 + k * 0.14,
              0.076,
              0.05,
              0.119,
              ['#e7a427', '#b72c1c', '#88a245'][i + 1],
              5,
            )
      else box(i * 0.52, 1.07, 0.32, 0.43, 0.11, 0.4, ['#e7a427', '#b72c1c', '#88a245'][i + 1])
    }
  } else {
    drum(0.44, 0.96, 0.3, 0.17, 0.18, 0.41, steel)
    drum(0.44, 1.36, 0.3, 0.19, 0.09, 0.06, iron)
    for (let i = 0; i < 5; i++) drum(i * 0.155 - 0.62, 0.96, 0.43, 0.049, 0.063, 0.14, cream, 6)
  }
}
