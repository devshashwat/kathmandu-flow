import { segmentDistance } from '../map/model'
import type { Cover } from './cover'
import type { Footprint } from './district'
import { wetUV } from './facades'
import { Batch, local, rng, type Point, type XYZ } from './geometry'
import type { Street } from './landscape'

// Water spans twelve metres between the banks. Depth and bank profiles are illustrations, not surveyed heights.
const water = -1.65
type Span = { a: Point; c: Point }
function streams(features: Footprint[]) {
  const out: Span[] = []
  for (const f of features)
    if (f.kind === 'river')
      for (let i = 1; i < f.ring.length; i++) {
        const a = f.ring[i - 1],
          c = f.ring[i]
        if (segmentDistance([0, 0], a, c) < 480) out.push({ a, c })
      }
  return out
}

// Subdivide the ground only in 10 m cells which touch the channel. A strip
// of painted water on top of a road-height ground plane hides bridge arches.
export function riverCells(features: Footprint[]) {
  const cells = new Map<number, Span[]>()
  for (const edge of streams(features)) {
    const { a, c } = edge
    const start = (u: number, v: number) => Math.max(1, Math.floor((Math.min(u, v) + 489) / 10))
    const end = (u: number, v: number) => Math.min(100, Math.ceil((Math.max(u, v) + 521) / 10))
    for (let i = start(a[0], c[0]); i <= end(a[0], c[0]); i++)
      for (let j = start(a[1], c[1]); j <= end(a[1], c[1]); j++) {
        if (segmentDistance([i * 10 - 505, j * 10 - 505], a, c) > 18) continue
        const key = 101 * i + j
        const list = cells.get(key)
        if (list) list.push(edge)
        else cells.set(key, [edge])
      }
  }
  return cells
}

export function riverBed(b: Batch, cover: Cover, x: number, z: number, edges: Span[]) {
  const n = b.positions.length / 3
  for (let i = 0; i <= 4; i++)
    for (let j = 0; j <= 4; j++) {
      const p: Point = [x - 10 + i * 2.5, z - 10 + j * 2.5]
      let dist = 10.5
      for (const edge of edges) dist = Math.min(dist, segmentDistance(p, edge.a, edge.c))
      const cut = Math.min(1, (10.5 - dist) / 3)
      b.vertex([p[0], -0.1 - 2.1 * cut, p[1]], dist < 8.5 ? '#756955' : cover(...p).color)
      const k = n + i * 5 + j
      if (i && j) b.indices.push(k - 6, k - 5, k, k, k - 1, k - 6)
    }
}

type Bridge = { x: number; z: number; angle: number; half: number; edge: number; foot: boolean }
export function riverCrossings(features: Footprint[], paths: Street[]) {
  const lines = streams(features)
  const result: Bridge[] = []
  if (!lines.length) return result
  function test(a: Point, c: Point, width: number, foot: boolean) {
    const dx = c[0] - a[0],
      dz = c[1] - a[1],
      length = Math.hypot(dx, dz)
    if (length < 0.1 || segmentDistance([0, 0], a, c) > 268) return
    for (const { a: u, c: v } of lines) {
      if (
        Math.max(a[0], c[0]) < Math.min(u[0], v[0]) ||
        Math.min(a[0], c[0]) > Math.max(u[0], v[0]) ||
        Math.max(a[1], c[1]) < Math.min(u[1], v[1]) ||
        Math.min(a[1], c[1]) > Math.max(u[1], v[1])
      )
        continue
      const ex = v[0] - u[0],
        ez = v[1] - u[1],
        cross = dx * ez - dz * ex
      const sine = Math.abs(cross) / (length * Math.hypot(ex, ez))
      if (!Number.isFinite(sine) || sine < 0.43) continue
      const t = ((u[0] - a[0]) * ez - (u[1] - a[1]) * ex) / cross
      const s = ((u[0] - a[0]) * dz - (u[1] - a[1]) * dx) / cross
      if (t < 0 || t > 1 || s < 0 || s > 1) continue
      const x = a[0] + dx * t,
        z = a[1] + dz * t
      if (
        Math.hypot(x, z) > 268 ||
        result.some((r) => Math.hypot(r.x - x, r.z - z) < r.edge + width / 2 + 1.1)
      )
        continue
      const edge = width / 2 + (foot ? 0.15 : width >= 5 ? 1.83 : 0.29)
      result.push({ x, z, angle: Math.atan2(dz, dx), half: Math.min(21, 9.7 / sine), edge, foot })
    }
  }
  for (const path of paths) for (const { a, b } of path.segments) test(a, b, path.width, false)
  for (const f of features)
    if (f.kind === 'lane' || f.kind === 'local')
      for (let i = 1; i < f.ring.length; i++)
        test(f.ring[i - 1], f.ring[i], f.width ?? (f.kind === 'lane' ? 2 : 4.5), true)
  return result
}

function span(b: Batch, { x, z, angle, half, edge, foot }: Bridge, temple: boolean) {
  const co = Math.cos(angle),
    si = Math.sin(angle)
  const p = (u: number, h: number, v: number): XYZ => [x + u * co - v * si, h, z + u * si + v * co]
  const box = (
    u: number,
    h: number,
    v: number,
    length: number,
    height: number,
    width: number,
    c: string,
  ) => b.box(...p(u, h, v), length, height, width, c, angle)
  const length = half * 2
  const n = Math.ceil(length / (temple ? 2.6 : 3.1)),
    pitch = length / n
  const cap = temple ? '#993627' : '#c5c2ad'
  const stone = temple ? '#91806b' : '#8a8981'
  const deck = foot ? 0.007 : 0.061
  const end = temple ? 6.5 : 7.6
  for (const side of [-1, 1]) {
    box(side * end, -0.96, 0, 1.35, 1.95, edge * 2 + 0.33, stone)
    box(side * end, -0.31, 0, 1.69, 0.31, edge * 2 + 0.51, '#635d56')
    for (let i = 0; i < n; i++) {
      const u = -half + (i + 0.5) * pitch
      if (side === 1) box(u, deck - 0.144, 0, pitch + 0.015, 0.28, edge * 2 + 0.25, stone)
      box(u, deck - 0.19, side * edge, pitch + 0.01, 0.12, 0.39, '#524e48')
      if (temple) {
        box(u, 0.49, side * edge, pitch + 0.01, 0.96, 0.31, '#eee0c2')
        box(u, 1, side * edge, pitch + 0.02, 0.13, 0.41, cap)
        box(u, 0.23, side * edge, pitch + 0.01, 0.08, 0.34, '#ba5d40')
      } else {
        box(u, 0.185, side * edge, pitch, 0.33, 0.29, stone)
        for (const h of [0.53, 0.81, 1.1])
          box(u, h, side * edge, pitch + 0.02, 0.086, 0.09, h === 1.1 ? '#c8b995' : '#585e5a')
      }
    }
    for (let i = 0; i <= n; i++) {
      const u = -half + i * pitch
      box(
        u,
        0.52,
        side * edge,
        0.23,
        1.22,
        0.27,
        temple ? '#d6c2a6' : i % 2 ? '#eee2cc' : '#393b3c',
      )
      box(u, 1.17, side * edge, 0.29, 0.1, 0.34, cap)
    }
    // The two Bagmati footbridges at Pashupati have masonry arch soffits.
    if (temple) {
      for (let k = 0; k < 16; k++) {
        const arc = (j: number, dh: number) => {
          const t = (j * Math.PI) / 16
          return p(-5.96 * Math.cos(t), -1.64 + 1.13 * Math.sin(t) + dh, side * edge)
        }
        b.quad(
          arc(k, 0),
          arc(k + 1, 0),
          p(-5.96 * Math.cos(((k + 1) * Math.PI) / 16), -0.22, side * edge),
          p(-5.96 * Math.cos((k * Math.PI) / 16), -0.22, side * edge),
          stone,
        )
        b.quad(
          arc(k, -0.03),
          arc(k + 1, -0.03),
          arc(k + 1, -0.2),
          arc(k, -0.2),
          k % 2 ? '#615449' : '#796856',
        )
      }
    } else {
      box(0, -0.82, side * (edge - 0.28), 0.85, 1.54, 1.19, '#736e64')
      box(0, -0.42, side * (edge - 0.28), 1.4, 0.28, 1.38, '#655e56')
    }
  }
}

// Join adjacent channel sections on the angle bisector. Limit the projection
// at tight turns so the banks never spike out into the middle of a block.
function join(ring: Point[], i: number): Point {
  const [x, z] = ring[i]
  function normal(j: number, sign: number): Point {
    const v = ring[j]
    if (!v) return [0, 0]
    const dx = v[0] - x,
      dz = v[1] - z
    const scale = sign / Math.max(0.001, Math.hypot(dx, dz))
    return [-dz * scale, dx * scale]
  }
  const [u, v] = normal(i - 1, -1),
    [s, t] = normal(i + 1, 1)
  const d = Math.max(0.92, 1 + u * s + v * t)
  return [(u + s) / d, (v + t) / d]
}

function channel(b: Batch, ring: Point[], sanctuary: Point) {
  for (let i = 1; i < ring.length; i++) {
    const a = ring[i - 1],
      c = ring[i]
    if (segmentDistance([0, 0], a, c) > 472) continue
    const dx = c[0] - a[0],
      dz = c[1] - a[1],
      len = Math.hypot(dx, dz)
    if (len < 0.1) continue
    const n = Math.ceil(len / 4.6)
    const u = join(ring, i - 1),
      v = join(ring, i)
    const pos = (t: number, d: number, h: number): XYZ => [
      a[0] + dx * t + (u[0] + (v[0] - u[0]) * t) * d,
      h,
      a[1] + dz * t + (u[1] + (v[1] - u[1]) * t) * d,
    ]
    for (let j = 0; j < n; j++) {
      const start = j / n,
        end = (j + 1) / n
      const [x, , z] = pos((j + 0.5) / n, 0, 0)
      const distance = Math.hypot(x, z)
      if (distance > 450) continue
      const random = rng(
        Math.imul(Math.round((x - sanctuary[0]) * 10), 45927) ^ Math.round((z - sanctuary[1]) * 10),
      )
      const temple = Math.hypot(x - sanctuary[0], z - sanctuary[1]) < 122
      const near = distance < 158
      const stripe = (left: number, y: number, right: number, h: number, tint: string) =>
        b.quad(
          pos(start, left, y),
          pos(start, right, h),
          pos(end, right, h),
          pos(end, left, y),
          tint,
        )
      // Deeper silty flow through the middle, ochre shallows on the sides.
      for (const side of [-1, 1]) {
        stripe(side * 4.6, water, side * 6.1, water, temple ? '#737257' : '#6e7764')
        if (near) wetUV(b, 4)
        if (temple && distance < 255) {
          const steps = 8
          for (let k = 0; k < steps; k++) {
            const d = 5.86 + k * 0.41,
              top = -1.52 + k * 0.205
            stripe(side * d, top - 0.235, side * d, top, '#5d5447')
            stripe(side * d, top, side * (d + 0.41), top, k % 2 ? '#afa38e' : '#908977')
            if (near) stripe(side * d, top + 0.005, side * (d + 0.056), top + 0.005, '#c4b59c')
          }
          stripe(side * 9.14, -0.1, side * 9.14, 0.092, '#8f7161')
          stripe(side * 9.14, 0.092, side * 10.68, 0.092, '#b39881')
        } else {
          stripe(side * 5.86, water - 0.11, side * 6.84, -1.26, '#837863')
          stripe(side * 6.84, -1.26, side * 8.51, -0.26, random() > 0.5 ? '#978b74' : '#8f836e')
          stripe(side * 8.51, -0.26, side * 10.9, -0.054, '#9e9278')
          if (distance < 235) {
            stripe(side * 6.84, -1.23, side * 6.97, -1.19, '#655948')
            stripe(side * 8.51, -0.27, side * 8.67, -0.02, '#897867')
            stripe(side * 8.67, -0.02, side * 9.3, -0.02, '#bfaf95')
          }
          if (near) {
            const [rx, , rz] = pos(start + random() / n, side * (6.36 + random() * 0.4), 0)
            b.drum(rx, -1.52, rz, 0.34, 0.22, 0.18 + random() * 0.17, '#8e8977', 5)
          }
        }
      }
      stripe(-4.6, water, 4.6, water, temple ? '#556049' : '#446563')
      if (near) wetUV(b, 4)
      if (distance < 216) {
        for (let k = 0; k < (near ? 7 : 2); k++) {
          const q = start + (random() * 0.72) / n
          const d = (random() - 0.5) * 11,
            w = 0.012 + random() * 0.039,
            h = water + 0.026
          const l = q + (0.045 + random() * 0.21) / n
          b.quad(
            pos(q, d, h),
            pos(q, d + w, h),
            pos(l, d + w + 0.03, h),
            pos(l, d + 0.03, h),
            random() > 0.34 ? '#94a68a' : '#344941',
          )
        }
      }
    }
  }
}

export function riverWorks(b: Batch, features: Footprint[], paths: Street[], origin: Point) {
  const sanctuary = local([85.3486653, 27.7104646], origin)
  for (const f of features) if (f.kind === 'river') channel(b, f.ring, sanctuary)
  for (const bridge of riverCrossings(features, paths)) {
    const temple = bridge.foot && Math.hypot(bridge.x - sanctuary[0], bridge.z - sanctuary[1]) < 100
    span(b, bridge, temple)
  }
}
