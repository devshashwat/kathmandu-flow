import { wetUV } from './facades'
import { rng, type Batch, type Point, type XYZ } from './geometry'
import type { Street } from './landscape'

// Radius variations share a profile between the damp halo and the shallow
// water. Keep both in the street batch so no transparent sorting is needed.
function pool(
  b: Batch,
  at: (u: number, v: number) => Point,
  r: () => number,
  y: number,
  width: number,
  length: number,
) {
  const offset = r() * 6.28
  const profile: Point[] = []
  for (let i = 0; i < 23; i++) {
    const a = (i * Math.PI * 2) / 23
    const f = 0.81 + 0.15 * Math.sin(a * 3 + offset) + 0.09 * Math.sin(a * 5 - offset) + r() * 0.18
    profile.push([Math.cos(a) * f * length, Math.sin(a) * f * width])
  }
  b.polygon(
    profile.map(([u, v]) => at(u * 1.12, v * 1.17)),
    y + 0.009,
    '#444242',
  )
  b.polygon(
    profile.map(([u, v]) => at(u, v)),
    y + 0.016,
    '#475050',
  )
  wetUV(b, profile.length)
  // Separated droplets at a crumbling edge of the depression.
  for (const side of [-1, 1]) {
    const x = length * (1.11 + r() * 0.15) * side
    const w = width * (0.12 + r() * 0.15)
    b.strip(at(x - w, 0), at(x + w, 0), w, y + 0.014, '#62696b')
  }
}

// A sealed utility trench alongside the wheel track. Slightly scarred sides,
// aggregate and transverse seams keep it distinct from the lane markings.
function repair(b: Batch, at: (u: number, v: number) => Point, r: () => number, y: number) {
  const h = 0.42 + r() * 0.74
  const w = 0.19 + r() * 0.31
  const points: Point[] = []
  for (const side of [-1, 1])
    for (let j = 0; j <= 5; j++) points.push([side * h * (1 - j * 0.4), side * (w + r() * 0.045)])
  b.polygon(
    points.map(([u, v]) => at(u * 1.04, v * 1.12)),
    y + 0.007,
    '#403d3b',
  )
  b.polygon(
    points.map(([u, v]) => at(u, v)),
    y + 0.012,
    r() > 0.34 ? '#4a4847' : '#696561',
  )
  for (let i = 0; i < 7; i++) {
    const x = (r() - 0.5) * h * 2,
      z = (r() - 0.5) * w * 2
    b.strip(
      at(x, z),
      at(x + 0.03 + r() * 0.065, z),
      0.018 + r() * 0.03,
      y + 0.014,
      i % 2 ? '#575454' : '#716a62',
    )
  }
}

function crack(b: Batch, at: (u: number, v: number) => Point, r: () => number, y: number) {
  const length = 0.65 + r() * 0.8
  let z = 0,
    prev = at(-length, 0)
  for (let i = 1; i <= 11; i++) {
    const x = length * ((2 * i) / 11 - 1)
    z += (r() - 0.48) * 0.27
    const p = at(x, z)
    b.strip(prev, p, 0.012 + r() * 0.025, y + 0.011, '#383637')
    if (i === 4 || i === 7) {
      const q = at(x + 0.08, z - 0.14)
      b.strip(p, q, 0.018, y + 0.011, '#434040')
      b.strip(q, at(x + 0.27, z - 0.21 - r() * 0.16), 0.012, y + 0.011, '#484444')
    }
    prev = p
  }
}

function cover(b: Batch, at: (u: number, v: number) => Point, y: number) {
  const [x, z] = at(0, 0)
  b.drum(x, y, z, 0.37, 0.37, 0.011, '#716860', 12)
  b.drum(x, y + 0.011, z, 0.32, 0.32, 0.005, '#363737', 12)
  b.drum(x, y + 0.016, z, 0.29, 0.29, 0.005, '#575553', 12)
  for (let j = -3; j <= 3; j++) {
    const d = Math.sqrt(0.067 - j * j * 0.0049)
    b.strip(at(-d, j * 0.07), at(d, j * 0.07), 0.023, y + 0.024, '#343432')
  }
}

export function roadWear(b: Batch, path: Street) {
  const { road, width, length } = path
  // Stable chainage keeps repairs in place when a district streams in.
  const seed = [...road.id].reduce((s, c) => Math.imul(s, 31) + c.charCodeAt(0), 91)
  const galli = width < 5
  const half = width / 2
  for (let d = 5; d < length - 3; d += galli ? 10 : 7.5) {
    const r = rng(seed ^ Math.imul(Math.round(d * 10), 36691))
    const p = path.at(d + r() * 1.6)
    if (Math.hypot(p.x, p.z) > 102) continue
    const side = r() > 0.5 ? 1 : -1,
      co = Math.cos(p.angle),
      si = Math.sin(p.angle)
    const uv =
      (o: number) =>
      (u: number, v: number): Point => [p.x + u * co - si * (o + v), p.z + u * si + co * (o + v)]
    const which = r()
    const y = galli ? 0.091 : 0.09
    const track = side * (half * (0.34 + r() * 0.32))
    if (which < 0.27) {
      pool(
        b,
        uv(side * (half - (galli ? 0.73 : 1.08))),
        r,
        y,
        galli ? 0.36 : 0.45 + r() * 0.32,
        0.82 + r() * 1.33,
      )
    } else if (which < 0.36) cover(b, uv(track), y)
    else if (road.highway !== 'residential' && road.highway !== 'living_street') {
      if (which < 0.64) repair(b, uv(track), r, y)
      else crack(b, uv(track), r, y)
    }
    if (galli) continue
    // Crumbling dusty margin, short fan-shaped deposits near the gutter.
    const edge = uv(side * (half - 0.26))
    for (let i = 0; i < 9; i++) {
      const x = (r() - 0.5) * 3.7,
        v = -side * r() * 0.36
      b.strip(
        edge(x, v),
        edge(x + r() * 0.16 + 0.045, v),
        0.014 + r() * 0.042,
        y + 0.017,
        i % 3 ? '#7e7465' : '#514a43',
      )
    }
  }
}

// Round the outside of a surveyed bend. Two tangent road strips meet on
// the inside, but leave a wedge on the outside of the curb and footpath.
export function curvedEdges(
  b: Batch,
  path: Street,
  shared: boolean,
  junction: (pt: Point) => boolean,
) {
  const h = path.width / 2
  for (let j = 1; j < path.segments.length; j++) {
    const {
      a: [x, z],
      angle,
    } = path.segments[j]
    const start = path.segments[j - 1].angle
    const delta = Math.atan2(Math.sin(angle - start), Math.cos(angle - start))
    if (Math.abs(delta) < 0.008 || Math.hypot(x, z) > 210) continue
    const side = delta < 0 ? 1 : -1
    const point = (t: number, r: number, y: number): XYZ => [
      x - Math.sin(start + delta * t) * r * side,
      y,
      z + Math.cos(start + delta * t) * r * side,
    ]
    const [u, , v] = point(0.5, h + 1, 0)
    if (!shared && junction([u, v])) continue
    const n = Math.ceil((Math.abs(delta) * h) / 0.56)
    for (let i = 0; i < n; i++) {
      const p = i / n,
        q = (i + 1) / n
      const band = (inner: number, outer: number, y: number, color: string) =>
        b.quad(
          point(p, inner, y),
          point(q, inner, y),
          point(q, outer, y),
          point(p, outer, y),
          color,
        )
      band(0, h, 0.091, shared ? '#908479' : '#585758')
      if (shared) {
        band(h - 0.12, h, 0.099, '#706963')
        continue
      }
      band(h - 0.42, h - 0.32, 0.12, '#c8a958')
      band(h - 0.31, h, 0.104, '#787368')
      band(h + 0.21, h + 1.98, 0.205, '#a79887')
      band(h - 0.015, h + 0.23, 0.23, '#d3c8b3')
      b.quad(
        point(p, h - 0.015, 0.075),
        point(p, h - 0.015, 0.23),
        point(q, h - 0.015, 0.23),
        point(q, h - 0.015, 0.075),
        '#aaa08d',
      )
    }
  }
}

// Small damp hollows and inset drains on mapped side lanes, also outside
// the routable graph. Use surveyed coordinates as seeds across new origins.
export function wornLane(
  b: Batch,
  a: Point,
  c: Point,
  length: number,
  angle: number,
  width: number,
  y: number,
  seed: number,
) {
  if (length < 2.3) return
  const r = rng(Math.imul(seed, 103123))
  const side = r() > 0.5 ? 1 : -1,
    co = Math.cos(angle),
    si = Math.sin(angle)
  const dist = length * (0.35 + r() * 0.3)
  const offset = side * (width * 0.5 - 0.52)
  const at = (u: number, v: number): Point => [
    a[0] + (dist + u) * co - (offset + v) * si,
    a[1] + (dist + u) * si + (offset + v) * co,
  ]
  const kind = r()
  if (kind < 0.16) pool(b, at, r, y, 0.16 + 0.11 * r(), Math.min(length * 0.28, 0.4 + r() * 0.76))
  else if (kind < 0.23) cover(b, at, y)
  else if (kind < 0.46) {
    const v = 0.36 * side
    b.strip(at(-0.32, v), at(0.32, v), 0.235, 0.043, '#383431')
    for (let i = -3; i <= 3; i++)
      b.strip(at(i * 0.084 - 0.02, v), at(i * 0.084 + 0.02, v), 0.23, 0.048, '#756f68')
  } else if (kind < 0.6) b.strip(a, c, 0.031, y + 0.006, '#635446', offset)
}
