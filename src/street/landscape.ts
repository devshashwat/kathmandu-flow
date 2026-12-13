import { Batch, local, rng, type Point } from './geometry'
import { buildings } from './buildings'
import type { Footprint } from './district'
import type { Road } from '../data'
import { segmentDistance } from '../map/model'

export function streets(roads: readonly Road[], origin: Point) {
  return roads
    .map((road) => {
      const points = road.coordinates.map((p) => local(p, origin))
      let length = 0
      const segments = points.slice(1).map((b, i) => {
        const a = points[i],
          start = length
        const dx = b[0] - a[0],
          dz = b[1] - a[1]
        length += Math.hypot(dx, dz)
        const angle = Math.atan2(dz, dx)
        return { a, b, start, end: length, angle }
      })
      const laneCount = Math.max(road.direction === 'two-way' ? 2 : 1, road.lanes)
      const width = Math.max(5, laneCount * 3.8) + (road.name === 'Durbar Marg' ? 2 : 0)
      const at = (d: number, offset = 0) => {
        const { a, start, angle } =
          segments.find((s) => s.end >= d) ?? segments[segments.length - 1]
        const co = Math.cos(angle),
          si = Math.sin(angle)
        return {
          x: a[0] + co * (d - start) - si * offset,
          z: a[1] + si * (d - start) + co * offset,
          angle,
        }
      }
      return { road, segments, length, width, at, laneCount }
    })
    .filter((s) => s.segments.some(({ a, b }) => segmentDistance([0, 0], a, b) < 440))
}
export type Street = ReturnType<typeof streets>[number]

function tree(b: Batch, x: number, z: number, size: number, random: () => number, purple: boolean) {
  const palette = purple
    ? ['#8954a4', '#ba89d0', '#a472be', '#b07ccd', '#845699']
    : ['#547349', '#869452', '#6d894b', '#466a45', '#97a55f']
  b.drum(x, 0.04, z, 0.28, 0.14, size * 0.66, '#6b5340', 5)
  const count = Math.hypot(x, z) < 150 ? 16 : 5
  for (let i = 0; i < count; i++) {
    const a = i * 2.4,
      r = Math.sqrt(i / count) * size * 0.39
    const u = x + Math.cos(a) * r,
      v = z + Math.sin(a) * r,
      h = size * (0.83 + 0.16 * random()) - r * 0.68
    const radius = size * (0.125 + random() * 0.13)
    const color = palette[Math.floor(random() * palette.length)]
    b.drum(u, h - radius, v, radius * 0.35, radius, radius, color, 6, a)
    b.drum(u, h, v, radius, radius * 0.5, radius * 0.72, color, 6, a)
    b.drum(u, h + 0.72 * radius, v, radius * 0.5, 0, radius * 0.19, color, 6, a)
  }
}
export function districtModel(features: Footprint[], origin: Point, paths: Street[]) {
  const b = new Batch(),
    random = rng(984)
  b.box(0, -0.5, 0, 2000, 0.8, 2000, '#c9bca4')
  const pond = local([85.3153, 27.7078], origin)
  for (const { kind, ring } of features) {
    if (kind === 'building') continue
    const water = kind === 'water',
      park = kind === 'garden'
    if (water || park) {
      b.polygon(ring, water ? 0.016 : -0.065, water ? '#64a5a4' : '#9da86e')
      if (park) {
        for (let i = 0; i < ring.length - 1; i++) {
          const [x, z] = ring[i]
          if (
            Math.hypot(x, z) < 210 &&
            random() < 0.72 &&
            !paths.some((s) =>
              s.segments.some(({ a, b }) => segmentDistance([x, z], a, b) < s.width / 2 + 1),
            )
          )
            tree(b, x, z, 5 + 5 * random(), random, random() < 0.12)
        }
      }
    }
    for (let i = 0; i < ring.length - 1; i++) {
      if (water) {
        const [x, z] = ring[i],
          [a, c] = ring[i + 1],
          l = Math.hypot(a - x, c - z)
        b.strip(ring[i], ring[i + 1], 2.3, 0.05, '#e5d7bb')
        if (l > 28 && Math.hypot(x, z) < 300) {
          b.box((x + a) / 2, 0.34, (z + c) / 2, l, 0.58, 0.45, '#a3785d', Math.atan2(c - z, a - x))
          for (let d = 0; d < l; d += 4)
            b.box(x + ((a - x) * d) / l, 0.66, z + ((c - z) * d) / l, 0.6, 1.24, 0.6, '#e2ceac')
        }
      } else if (!park)
        b.strip(
          ring[i],
          ring[i + 1],
          kind === 'local' ? 4.5 : kind === 'river' ? 12 : 2,
          -0.01,
          kind === 'river' ? '#7c9997' : kind === 'lane' ? '#ebdfc6' : '#978e84',
        )
    }
  }
  if (Math.hypot(...pond) < 330)
    for (let i = 0; i < 550; i++) {
      const x = pond[0] + (random() - 0.5) * 150,
        z = pond[1] + (random() - 0.5) * 108
      if (Math.abs(z - pond[1]) < 10) continue
      b.strip(
        [x, z],
        [x + random() * 4, z - 0.3],
        0.17,
        0.052,
        random() > 0.5 ? '#a8ccc0' : '#538e94',
      )
    }
  if (Math.hypot(...pond) < 330) {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 16; i++) {
        const x = pond[0] + (random() - 0.5) * 150,
          z = pond[1] + side * (68 + random() * 4)
        tree(b, x, z, 4 + random() * 5, random, random() < 0.12)
      }
    }
    for (let i = 0; i < 12; i++)
      tree(
        b,
        pond[0] + 93 + random() * 6,
        pond[1] + (i - 6) * 10,
        5 + random() * 4,
        random,
        random() < 0.27,
      )
    for (let i = 0; i < 18; i++)
      tree(
        b,
        pond[0] + 115 + random() * 22,
        pond[1] + 142 + random() * 19,
        4 + random() * 6,
        random,
        random() < 0.13,
      )
    b.box(pond[0] + 115, -0.06, pond[1] + 144, 41, 0.1, 30, '#929e6d', -0.34)
  }
  buildings(b, features, origin)
  for (const path of paths) {
    const { segments, width: w, length, road, laneCount, at } = path
    const durbar = road.name === 'Durbar Marg'
    for (const { a, b: end } of segments) {
      b.strip(a, end, w + 4, 0.04, '#cfc5b6')
      b.strip(a, end, w + 0.6, 0.065, '#f0debc')
      b.strip(a, end, w, 0.09, '#616268')
      b.drum(a[0], 0.065, a[1], w / 2, w / 2, 0.02, '#616268', 12)
      for (const sign of [-1, 1]) b.strip(a, end, 0.11, 0.117, '#ede0ba', sign * (w / 2 - 0.25))
    }
    if (durbar) {
      for (let i = 0; i < length - 10; i += 7) {
        const pt = at(i + 5, -w / 2 - 2.5)
        b.box(pt.x, 0.41, pt.z, 6.91, 0.84, 1.03, '#718149', pt.angle)
      }
    }
    const step = (d: number, o: number): Point => {
      const { x, z } = at(d, o)
      return [x, z]
    }
    for (let i = 1; i < laneCount; i++) {
      const offset = (i * w) / laneCount - w / 2
      for (let d = 7; d < length - 8; d += 5)
        b.strip(
          step(d, offset),
          step(d + 2.8, offset),
          0.14,
          0.138,
          road.direction === 'two-way' ? '#f1ce77' : '#f8f4df',
        )
    }
    if (length > 35)
      for (const d of [6, length - 8])
        for (let j = -w / 2 + 0.55; j < w / 2 - 0.3; j += 0.82)
          b.strip(step(d, j), step(d + 2.5, j), 0.39, 0.15, '#f1eddd')
    for (let d = 10; d < length - 8; d += durbar ? 13 : 29) {
      for (const side of [-1, 1]) {
        const { x, z, angle } = at(d, side * (w / 2 + (durbar ? 3.65 : 1.75)))
        if (Math.hypot(x, z) > 285) continue
        if (
          (durbar ? side === -1 || random() < 0.26 : random() < 0.26) &&
          Math.hypot(
            x - local([85.3168186, 27.7075063], origin)[0],
            z - local([85.3168186, 27.7075063], origin)[1],
          ) > 10
        )
          tree(b, x, z, (durbar ? 6 : 4) + random() * 3.5, random, durbar && random() < 0.44)
        if (side === 1 && Math.floor(d / 10) % 3 === 1) {
          const pt = at(d + 4, w / 2 + 0.6)
          b.drum(pt.x, 0.1, pt.z, 0.13, 0.065, 7.7, '#4c5353', 6)
          const arm = at(d + 4, w / 2 - 0.45)
          b.box(arm.x, 7.75, arm.z, 0.13, 0.16, 2.2, '#4c5353', angle)
          const light = at(d + 4, w / 2 - 1.4)
          b.box(light.x, 7.72, light.z, 0.49, 0.28, 1, '#e3e1d4', angle)
        }
      }
    }
  }
  return b.geometry()
}
