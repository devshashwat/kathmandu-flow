import type { Road } from '../data'
import type { Footprint } from './district'
import { facadeSlice } from './facades'
import { Batch, local, rng, type Point, type XYZ } from './geometry'
import type { Street } from './landscape'
import { interpolate } from './surfaces'

// Photo-informed widths for Thamel's shop-lined shared lanes. Keep the
// routing and archived demand data intact, including the one-way directions.
const thamelLanes = new Set([133051047, 4825671, 81351128, 279771090, 279771091, 112655407])
export const isThamelLane = (road: Road) =>
  road.direction === 'one-way' && thamelLanes.has(road.osmWayId ?? -1)

type Wall = { a: Point; b: Point; h: number; center: Point }
type Anchor = { wall: Wall; at: Point; inset: number; depth: number }

// Photograph references for the hanging signs, strings of lights and fabrics
// include Wikimedia Commons' Thamel at Night – Kathmandu, Nepal (1), A walk
// through Thamel, and Display of Fabrics – Thamel District. Individual shop
// identities, colours and decoration locations are illustrations.
const cloth = ['#3e7095', '#f4e9cd', '#cf4733', '#45836b', '#e6b52c']
const dye = ['#a93633', '#e3a341', '#347b87', '#c56656', '#564284', '#cfbf9a']
const metal = '#403d39'

// Cast a short line across an actual street, stopping at the first wall on
// either side. Open lots produce no free-floating signs or unsupported wires.
function wallsAlong(features: Footprint[]) {
  const grid = new Map<number, Wall[]>()
  const cell = (x: number) => Math.floor(x / 24)
  for (const { kind, ring, h } of features) {
    if (kind !== 'building' || ring.length < 4) continue
    const center: Point = [0, 0]
    const n = ring.length - 1
    let area = 0
    for (let i = 0; i < n; i++) {
      center[0] += ring[i][0] / n
      center[1] += ring[i][1] / n
      area += ring[i][0] * ring[i + 1][1] - ring[i][1] * ring[i + 1][0]
    }
    if (Math.abs(area) < 19 || Math.hypot(...center) > 240) continue
    for (let i = 0; i < n; i++) {
      const a = ring[i],
        b = ring[i + 1]
      const wall = { a, b, h, center }
      const left = cell(Math.min(a[0], b[0]) - 13),
        right = cell(Math.max(a[0], b[0]) + 13)
      const top = cell(Math.min(a[1], b[1]) - 13),
        bottom = cell(Math.max(a[1], b[1]) + 13)
      for (let x = left; x <= right; x++)
        for (let z = top; z <= bottom; z++) {
          const key = x * 1024 + z
          let bin = grid.get(key)
          if (!bin) grid.set(key, (bin = []))
          bin.push(wall)
        }
    }
  }
  return (x: number, z: number, dx: number, dz: number) => {
    const bin = grid.get(cell(x) * 1024 + cell(z))
    const pair: (Anchor | undefined)[] = [undefined, undefined]
    if (!bin) return pair
    for (const wall of bin) {
      const { a, b } = wall
      const d = (a[0] - x) * dx + (a[1] - z) * dz,
        u = (b[0] - x) * dx + (b[1] - z) * dz
      if (d * u > 0 || Math.abs(u - d) < 0.001) continue
      const t = d / (d - u)
      const at = interpolate(a, b, t)
      const cross = dx * (at[1] - z) - dz * (at[0] - x)
      const i = cross < 0 ? 0 : 1,
        depth = Math.abs(cross)
      if (depth >= Math.min(13, pair[i]?.depth ?? Infinity)) continue
      const inset = Math.min(t, 1 - t) * Math.hypot(b[0] - a[0], b[1] - a[1])
      pair[i] = { wall, at, inset, depth }
    }
    return pair
  }
}

function garland(b: Batch, a: Anchor, c: Anchor, random: () => number, flags: boolean) {
  const length = a.depth + c.depth
  const top = Math.min((flags ? 5.92 : 6.45) + random() * 0.77, a.wall.h - 0.18, c.wall.h - 0.18)
  if (top < 5.65 || length < 4.6 || length > 19) return
  const dx = (c.at[0] - a.at[0]) / length,
    dz = (c.at[1] - a.at[1]) / length
  const sag = 0.37 + length * 0.024
  const along = (t: number, off: number, h: number): XYZ => [
    a.at[0] + dx * length * t - dz * off,
    top - 4 * t * (1 - t) * sag + h,
    a.at[1] + dz * length * t + dx * off,
  ]
  const n = Math.ceil(length / (flags ? 0.52 : 0.95))
  const shade = Math.floor(random() * 5)
  for (let i = 0; i < n; i++) {
    const t = i / n,
      u = (i + 1) / n
    b.quad(along(t, 0, 0), along(u, 0, 0), along(u, 0, 0.025), along(t, 0, 0.025), metal)
    if (flags) {
      const wind = 0.1 + random() * 0.19,
        height = 0.33 + random() * 0.16
      // A bias fold twists the lower edge away from the line of tension.
      const color = cloth[(i + shade) % 5]
      const crest = along((i + 0.47) / n, 0, 0)
      const hem = along((i + 0.48) / n, wind + 0.091, -height * 1.07)
      b.quad(along(t, 0, 0), crest, hem, along(t + 0.045 / n, wind + 0.05, -height * 1.08), color)
      b.quad(crest, along(u - 0.04 / n, 0, 0), along(u, wind, -height), hem, color)
    } else {
      const [x, y, z] = along((i + 0.5) / n, 0, 0)
      b.quad(
        along((i + 0.47) / n, 0, 0),
        along((i + 0.53) / n, 0, 0),
        along((i + 0.53) / n, 0, -0.09),
        along((i + 0.47) / n, 0, -0.09),
        metal,
      )
      b.box(x, y - 0.12, z, 0.105, 0.11, 0.105, '#ffe1a0')
    }
  }
}

// A narrow vertical guesthouse board, with a painted face readable from both
// ends of an alley. Each row uses contiguous bars to keep the batch small.
const hotel = [
  [5, 5, 7, 5, 5],
  [7, 5, 5, 5, 7],
  [7, 2, 2, 2, 2],
  [7, 4, 7, 4, 7],
  [4, 4, 4, 4, 7],
]
function shop(b: Batch, anchor: Anchor, random: () => number, near: boolean, corner: Point) {
  const {
    wall: { a, b: end, center, h },
    at: [x, z],
    depth,
    inset,
  } = anchor
  const length = Math.hypot(end[0] - a[0], end[1] - a[1])
  if (inset < 0.35 || h < 4.9 || depth < 2.2) return
  const angle = Math.atan2(end[1] - a[1], end[0] - a[0])
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const side = (center[0] - x) * si - (center[1] - z) * co > 0 ? 1 : -1
  const at = (u: number, y: number, v: number): XYZ => [
    x + u * co - side * v * si,
    y,
    z + u * si + side * v * co,
  ]
  const start = b.positions.length
  // A landmark-style blade board just off the bend at Narsingh Chowk.
  const tall =
    h > 7.1 && near && (random() < 0.29 || Math.hypot(x - corner[0], z - corner[1]) < 2.2)
  const height = tall ? 2.56 : 0.69,
    width = tall ? 0.64 : 1.68
  const bottom = Math.min(3.89 + random() * 1.36, h - height - 0.14)
  const out = tall ? 1.68 : 1.89
  const color = tall ? '#efa82f' : metal
  b.box(...at(0, bottom + height / 2, out - width / 2), 0.118, height, width, color, angle)
  for (const y of [bottom, bottom + height + 0.005]) {
    b.quad(
      at(-0.07, y, 0),
      at(0.07, y, 0),
      at(0.07, y, out + 0.05),
      at(-0.07, y, out + 0.05),
      metal,
    )
  }
  const tile = [48, 50, 51, 52, 53, 55][Math.floor(random() * 6)]
  for (const face of [-1, 1]) {
    const panel = (left: number, right: number, lo: number, hi: number, col: string) => {
      const p = (u: number, y: number) => at(face * 0.065, bottom + y, out - width + u)
      b.quad(p(left, lo), p(right, lo), p(right, hi), p(left, hi), col)
    }
    if (tall) {
      for (let j = 0; j < hotel.length; j++)
        for (let r = 0; r < 5; r++) {
          const bits = hotel[j][r],
            y = height - 0.195 - j * 0.476 - r * 0.073
          for (let k = 0; k < 3; k++) {
            if (!(bits & (4 >> k))) continue
            const start = k
            while (k < 2 && bits & (4 >> (k + 1))) k++
            const l = face === side ? 2 - k : start,
              r = face === side ? 2 - start : k
            panel(0.119 + l * 0.134, 0.253 + r * 0.134, y - 0.073, y, '#8d2b20')
          }
        }
    } else {
      panel(0.036, width - 0.036, 0.042, height - 0.042, 'white')
      facadeSlice(b, tile, 0, 0, 240, 61, face === side)
    }
  }
  // Striped shawls hang flat against the shop jambs, preserving passage.
  if (near && length > 3.8 && random() < 0.57) {
    const edge = Math.hypot(x - a[0], z - a[1]) < length / 2 ? 0.51 - inset : inset - 0.51
    for (const u of [edge - 0.46, edge + 0.46])
      b.box(...at(u, 2.16, 0.12), 0.048, 0.048, 0.28, metal, angle)
    b.box(...at(edge, 2.16, 0.25), 1.08, 0.045, 0.055, metal, angle)
    for (let i = 0; i < 5; i++) {
      const u = edge + (i - 2) * 0.201,
        lo = 0.51 + random() * 0.27,
        col = dye[Math.floor(random() * dye.length)]
      const fabric = (y: number, t: number, v: number, c: string) =>
        b.quad(at(u - 0.1, y, v), at(u + 0.1, y, v), at(u + 0.1, t, v), at(u - 0.1, t, v), c)
      fabric(lo, 2.15, 0.258, col)
      fabric(lo + 0.104, lo + 0.16, 0.265, '#ecca90')
      fabric(lo + 0.21, lo + 0.239, 0.265, '#ecca90')
    }
  }
  b.levelFrom(start, ...center)
}

export function thamel(b: Batch, features: Footprint[], paths: Street[], origin: Point) {
  const [cx, cz] = local([85.3112, 27.7149], origin)
  if (Math.abs(cx) > 478 || Math.abs(cz) > 558) return
  const corner = local([85.31138, 27.71425], origin)
  const across = wallsAlong(features)
  const seen = new Set<Wall>(),
    spans: Point[] = []
  function street(a: Point, c: Point, main: boolean, bazaar = false) {
    const length = Math.hypot(c[0] - a[0], c[1] - a[1])
    if (length < 3.5) return
    const dx = (c[0] - a[0]) / length,
      dz = (c[1] - a[1]) / length
    const n = Math.max(1, Math.round(length / 8))
    for (let i = 0; i < n; i++) {
      const [x, z] = interpolate(a, c, (i + 0.5) / n)
      const dist = Math.hypot(x, z)
      if (dist > 178 || Math.abs(x - cx) > 251 || z - cz < -372 || z - cz > 293) continue
      const random = rng(
        Math.imul(Math.round((x - cx) * 2), 735239) ^ Math.imul(Math.round((z - cz) * 2), 3212717),
      )
      const pair = across(x, z, dx, dz)
      for (const anchor of pair) {
        if (!anchor || seen.has(anchor.wall)) continue
        seen.add(anchor.wall)
        if (random() < 0.69) shop(b, anchor, random, dist < 94, corner)
      }
      const [left, right] = pair
      if (!left || !right || left.depth < 2 || right.depth < 2 || dist > 143) continue
      if (spans.some(([u, v]) => Math.hypot(u - x, v - z) < 12)) continue
      spans.push([x, z])
      const flags =
        !main && z - cz > -287 && left.depth + right.depth < 13 && (bazaar || random() < 0.65)
      garland(b, left, right, random, flags)
      if (flags) {
        for (const offset of [-2, 2]) {
          const [l, r] = across(x + dx * offset, z + dz * offset, dx, dz)
          if (l && r && l.depth > 2 && r.depth > 2) garland(b, l, r, random, true)
        }
      }
    }
  }
  for (const path of paths)
    for (const { a, b: end } of path.segments)
      street(
        a,
        end,
        path.road.highway === 'primary' || path.road.highway === 'secondary',
        path.road.osmWayId === 4825671,
      )
  for (const { kind, ring } of features)
    if (kind === 'local' || kind === 'lane')
      for (let i = 1; i < ring.length; i++) street(ring[i - 1], ring[i], false)
}

// In this part of the map the surveyed street centre sometimes falls within
// a metre of a building face. Trim only those faces that intrude on a shared
// lane, before generating shop geometry, sign anchors and collision shapes.
export function clearThamelLanes(features: Footprint[], paths: Street[]) {
  const bends = paths
    .filter((path) => isThamelLane(path.road))
    .flatMap((path) =>
      path.segments.map((s) => ({
        ...s,
        length: s.end - s.start,
        co: Math.cos(s.angle),
        si: Math.sin(s.angle),
        clearance: path.width / 2 + 0.48,
      })),
    )
  if (!bends.length) return
  for (const feature of features) {
    if (feature.kind !== 'building' || feature.ring.length < 4) continue
    const [x, z] = feature.ring[0]
    if (Math.abs(x) > 340 || Math.abs(z) > 340) continue
    for (const { a, b, length, co, si, clearance } of bends) {
      if (
        x < Math.min(a[0], b[0]) - 45 ||
        x > Math.max(a[0], b[0]) + 45 ||
        z < Math.min(a[1], b[1]) - 45 ||
        z > Math.max(a[1], b[1]) + 45
      )
        continue
      const ring = feature.ring
      const signed = ([u, v]: Point) => (v - a[1]) * co - (u - a[0]) * si
      const close = ring.some((pt) => {
        const d = (pt[0] - a[0]) * co + (pt[1] - a[1]) * si
        return d >= -0.35 && d <= length + 0.35 && Math.abs(signed(pt)) < clearance - 0.001
      })
      if (!close) continue
      const side = Math.sign(ring.slice(1).reduce((sum, p) => sum + signed(p), 0))
      const clipped: Point[] = []
      let d0 = side * signed(ring[0]) - clearance
      for (let i = 1; i < ring.length; i++) {
        const d1 = side * signed(ring[i]) - clearance
        if (d0 >= 0) clipped.push(ring[i - 1])
        if ((d0 > 0 && d1 < 0) || (d0 < 0 && d1 > 0))
          clipped.push(interpolate(ring[i - 1], ring[i], d0 / (d0 - d1)))
        d0 = d1
      }
      if (clipped.length >= 3) feature.ring = [...clipped, clipped[0]]
    }
  }
}
