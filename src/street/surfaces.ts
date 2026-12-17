import { segmentDistance } from '../map/model'
import { riverBed, riverCells, riverWorks } from './riverWorks'
import type { Street } from './landscape'
import { wornLane } from './roadWear'
import { facadeUV, paving } from './facades'
import { ShapeUtils, Vector2 } from 'three'
import { Batch, rng, type Point } from './geometry'
import type { Footprint } from './district'
import { inside } from './vegetation'

export function ground(b: Batch, cover: import('./cover').Cover, features: Footprint[] = []) {
  const cuts = riverCells(features)
  const start = b.positions.length / 3
  for (let i = 0; i <= 100; i++)
    for (let j = 0; j <= 100; j++) {
      const n = start + i * 101 + j
      const x = i * 10 - 500,
        z = j * 10 - 500
      b.vertex([x, -0.1, z], cover(x, z).color)
      if (i > 0 && j > 0 && Math.hypot(x, z) < 455 && !cuts.has(n - start))
        b.indices.push(n - 102, n - 101, n, n, n - 1, n - 102)
    }
  for (const [key, edges] of cuts) {
    const x = Math.floor(key / 101) * 10 - 500,
      z = (key % 101) * 10 - 500
    if (Math.hypot(x, z) < 455) riverBed(b, cover, x, z, edges)
  }
}

export function interpolate(a: Point, b: Point, f: number): Point {
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
}

// A large, flat polygon can cut right through the underlying relief after
// elevation sampling. Split its long edges until they match the terrain grid.
function patch(b: Batch, ring: Point[], water: boolean) {
  const tris = ShapeUtils.triangulateShape(
    ring.map((p) => new Vector2(...p)),
    [],
  )
  const tones = water
    ? ['#4a7972', '#547e72', '#517d79', '#457374']
    : ['#929b56', '#839455', '#9c9d63', '#929956']
  const random = rng(15)
  function vertex([x, z]: Point) {
    const n = b.positions.length / 3
    b.vertex([x, water ? 0.016 : -0.036, z], tones[Math.floor(random() * 4)])
    return n
  }
  function split(a: Point, c: Point, d: Point, i: number, j: number, k: number) {
    if (
      Math.min(a[0], c[0], d[0]) > 475 ||
      Math.max(a[0], c[0], d[0]) < -475 ||
      Math.min(a[1], c[1], d[1]) > 475 ||
      Math.max(a[1], c[1], d[1]) < -475
    )
      return
    const ac = (a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2,
      cd = (c[0] - d[0]) ** 2 + (c[1] - d[1]) ** 2,
      da = (d[0] - a[0]) ** 2 + (d[1] - a[1]) ** 2
    if (Math.max(ac, cd, da) < 225) {
      b.indices.push(k, j, i)
      return
    }
    if (cd > ac && cd >= da) {
      split(c, d, a, j, k, i)
      return
    }
    if (da > ac) {
      split(d, a, c, k, i, j)
      return
    }
    const m = interpolate(a, c, 0.5),
      l = vertex(m)
    split(a, m, d, i, l, k)
    split(m, c, d, l, j, k)
  }
  const indices = ring.map(vertex)
  for (const [a, c, d] of tris) split(ring[a], ring[c], ring[d], indices[a], indices[c], indices[d])
}

// Work in short sections to allow sloped causeways, road curves, and riverbanks.
export function sections(
  a: Point,
  c: Point,
  max: number,
  draw: (start: Point, end: Point, length: number, angle: number) => void,
) {
  const dx = c[0] - a[0],
    dz = c[1] - a[1],
    length = Math.hypot(dx, dz)
  if (length < 0.01) return
  const n = Math.ceil(length / max),
    angle = Math.atan2(dz, dx)
  let start = a
  for (let i = 1; i <= n; i++) {
    const end = interpolate(a, c, i / n)
    if (Math.abs(start[0]) < 500 && Math.abs(start[1]) < 500) draw(start, end, length / n, angle)
    start = end
  }
}

// The texture covers roughly 2.5 m. Split the longer strips into equal
// courses and leave the distant end flat to keep the phone mesh compact.
export function pavers(
  b: Batch,
  a: Point,
  c: Point,
  width: number,
  y: number,
  tile: number,
  offset = 0,
) {
  const length = Math.hypot(c[0] - a[0], c[1] - a[1])
  if (length < 0.02) return
  const rows = Math.max(1, Math.round(length / 2.55)),
    cols = Math.max(1, Math.round(width / 2.5))
  for (let i = 0; i < rows; i++) {
    const start = interpolate(a, c, i / rows),
      end = interpolate(a, c, (i + 1) / rows)
    for (let j = 0; j < cols; j++) {
      b.strip(start, end, width / cols, y, 'white', offset + ((j + 0.5) * width) / cols - width / 2)
      facadeUV(b, tile)
    }
  }
}
export function surfaces(
  b: Batch,
  features: Footprint[],
  pond: Point,
  paths: Street[],
  origin: Point,
) {
  riverWorks(b, features, paths, origin)
  const random = rng(99)
  for (const { kind, ring, width: trimmed } of features) {
    if (kind === 'building' || kind === 'river') continue
    const water = kind === 'water'
    if (water || kind === 'garden') {
      patch(b, ring, water)
      if (!water) continue
    }
    for (let i = 1; i < ring.length; i++) {
      const start = ring[i - 1],
        end = ring[i]
      sections(start, end, water ? 4 : 10, (a, c, length, angle) => {
        const [x, z] = interpolate(a, c, 0.5),
          near = Math.hypot(x, z) < 265
        if (water) {
          // Leave the island and west causeway clear of the outer retaining wall.
          const u = x - pond[0],
            v = z - pond[1]
          if (Math.abs(u) < 76 && Math.abs(v) < 12) return
          // A causeway crossing a water polygon must not run into a parapet.
          if (
            near &&
            paths.some(({ segments, width }) =>
              segments.some(({ a, b }) => segmentDistance([x, z], a, b) < width / 2 + 2.3),
            )
          )
            return
          b.strip(a, c, 2.5, 0.119, '#c6ac8c')
          if (near) {
            b.box(x, 0.23, z, length + 0.03, 0.48, 1.05, '#996248', angle)
            b.box(x, 0.51, z, length + 0.04, 0.15, 1.1, '#d5be9d', angle)
          }
        } else {
          const lane = kind === 'lane',
            width = trimmed ?? (lane ? 2 : 4.5)
          b.strip(a, c, width + 0.42, -0.014, '#b09e85')
          // Model the tightly built lanes between Asan, Indra Chowk and
          // New Road and the streets around Patan's palace as shared paving.
          // The OSM extract has incomplete surface tags, so these are estimates.
          const dx = x - pond[0],
            dz = z - pond[1]
          const thamel = Math.hypot((dx + 710) * 1.4, dz + 805) < 465
          const core =
            thamel ||
            Math.hypot((dx + 610) * 0.95, dz - 250) < 525 ||
            Math.hypot(dx - 1000, dz - 3840) < 520
          const brick = core && (lane || Math.sin((dx + dz) * 0.005) > 0.1)
          const tiled = lane || core
          if (tiled && near) {
            pavers(
              b,
              a,
              c,
              width,
              lane ? 0.026 : 0.018,
              brick ? paving.brick : core ? paving.stone : paving.block,
            )
          } else b.strip(a, c, width, 0.014, brick ? '#b37d65' : lane ? '#b09f87' : '#847e74')
          if (Math.hypot(x, z) < 85) {
            const seed = Math.imul(Math.round(dx * 10), 4517) + Math.round(dz * 10)
            wornLane(b, a, c, length, angle, width, tiled ? (lane ? 0.026 : 0.018) : 0.014, seed)
          }
          if (Math.hypot(x, z) < 165 && length > 1) {
            for (const s of [-1, 1]) {
              const edge = s * (width / 2 - 0.14)
              b.strip(a, c, 0.23, 0.032, core ? '#89786b' : '#726a60', edge)
              b.strip(a, c, 0.032, 0.039, '#494441', edge)
            }
          }
        }
      })
    }
    if (water && Math.hypot(...pond) < 400 && inside([pond[0] + 19, pond[1]], ring)) {
      for (let i = 0; i < 525; i++) {
        const x = pond[0] + (random() - 0.5) * 151,
          z = pond[1] + (random() - 0.5) * 116
        if (Math.abs(z - pond[1]) < 11 && x < pond[0] + 12) continue
        b.strip(
          [x, z],
          [x + 0.5 + random() * 3, z - 0.15],
          0.04 + random() * 0.12,
          0.049,
          random() < 0.4 ? '#8faea3' : '#3d6867',
        )
      }
    }
  }
}

// The mapped inlet runs west from Balgopaleshwor to the bank, at a slight angle.
export function causeway(b: Batch, [x, z]: Point) {
  if (Math.hypot(x, z) > 470) return
  const angle = 0.028
  const p = (u: number, y: number, v: number): [number, number, number] => [
    x + u - v * angle,
    y,
    z - 0.98 + u * angle + v,
  ]
  for (let i = 0; i < 16; i++) {
    const u = -79 + i * 4.5
    b.box(...p(u + 2.25, 1.21, 0), 4.51, 0.36, 3.74, '#ae7858', angle)
    b.box(...p(u + 2.25, 1.43, 0), 4.51, 0.13, 3.88, '#d8c3a4', angle)
    b.box(...p(u, 0.45, 0), 0.86, 1.32, 3.65, '#965436', angle)
    for (const side of [-1, 1]) {
      b.box(...p(u, 1.89, side * 1.74), 0.38, 0.93, 0.38, '#ece0c7', angle)
      b.box(...p(u + 2.25, 2.23, side * 1.74), 4.5, 0.14, 0.17, '#734031', angle)
      b.box(...p(u + 2.25, 1.75, side * 1.74), 4.5, 0.51, 0.22, '#a15d3f', angle)
      for (let j = 0; j < 6; j++) {
        const arc = (k: number) =>
          p(
            u + 2.25 - 1.85 * Math.cos((k * Math.PI) / 6),
            0.24 + 0.79 * Math.sin((k * Math.PI) / 6),
            side * 1.82,
          )
        const top = (k: number) =>
          p(u + 2.25 - 1.85 * Math.cos((k * Math.PI) / 6), 1.11, side * 1.82)
        b.quad(arc(j), arc(j + 1), top(j + 1), top(j), '#99583b')
      }
    }
  }
  b.box(x + 2, 0.6, z - 0.1, 17.8, 1.7, 18.55, '#b07654', angle)
  b.box(x + 2, 1.43, z - 0.1, 18.2, 0.15, 18.8, '#d8c3a4', angle)
  for (let j = 0; j < 5; j++)
    b.box(...p(-79.45 - j * 0.52, 0.59 - j * 0.14, 0), 0.57, 1.24 - j * 0.28, 3.7, '#c9b697', angle)
}
