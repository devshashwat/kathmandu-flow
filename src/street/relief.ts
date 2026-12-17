import type { BufferGeometry } from 'three'
import { local, type Point } from './geometry'

export type Elevation = (longitude: number, latitude: number) => number
export type Ground = (x: number, z: number) => number

function smooth(t: number) {
  t = Math.min(1, Math.max(0, t))
  return t * t * (3 - 2 * t)
}

// The radar surface includes vegetation and roof returns. Filter those at block
// scale before draping the street mesh. Keep the pond and stupa plinths level.
export function relief(origin: Point, elevation: Elevation) {
  const reference = elevation(...origin)
  const pads: [Point, number, number, number][] = [
    [[85.30685, 27.70425], 130, 102, 0],
    [[85.3153, 27.7078], 115, 120, 0],
    [[85.3619719, 27.7214802], 39, 39, 0],
    [[85.290391, 27.7149311], 28, 28, 0],
    [[85.3486653, 27.7104646], 24, 24, 0],
  ]
  const nearby = pads.filter(([ll]) => Math.hypot(...local(ll, origin)) < 1200)
  function level(x: number, z: number) {
    return elevation(origin[0] + x / 98625, origin[1] - z / 110810) - reference
  }
  for (const pad of nearby) {
    pad[0] = local(pad[0], origin)
    pad[3] = level(...pad[0])
  }
  const size = 129,
    step = 12,
    mid = (size - 1) / 2
  const samples = new Float32Array(size * size)
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      const x = (i - mid) * step,
        z = (j - mid) * step
      let h = 0
      for (let u = -2; u <= 2; u++)
        for (let v = -2; v <= 2; v++)
          h += level(x + u * 30, z + v * 30) * (3 - Math.abs(u)) * (3 - Math.abs(v))
      h /= 81
      for (const [[a, b], w, d, y] of nearby) {
        const r = Math.hypot((x - a) / w, (z - b) / d)
        h = y + (h - y) * smooth(((r - 1) * Math.min(w, d)) / 95)
      }
      samples[i + j * size] = h
    }
  }
  const ground: Ground = (x, z) => {
    const u = x / step + mid,
      v = z / step + mid,
      i = Math.floor(u),
      j = Math.floor(v)
    if (i < 0 || j < 0 || i >= size - 1 || j >= size - 1) return level(x, z)
    const a = u - i,
      b = v - j,
      k = i + j * size
    const top = samples[k] * (1 - a) + samples[k + 1] * a
    const bottom = samples[k + size] * (1 - a) + samples[k + size + 1] * a
    const y = top * (1 - b) + bottom * b
    const r = Math.max(Math.abs(x), Math.abs(z))
    return r < 590 ? y : y + (level(x, z) - y) * smooth((r - 590) / 160)
  }
  return { ground, reference }
}

export function drape(geometry: BufferGeometry, ground: Ground) {
  const attr = geometry.getAttribute('position')
  const p = attr.array
  const foundations: number[] = geometry.userData.foundations ?? []
  let cursor = 0
  function conform(end: number) {
    for (; cursor < end; cursor += 3) p[cursor + 1] += ground(p[cursor], p[cursor + 2])
  }
  for (let i = 0; i < foundations.length; i += 4) {
    conform(foundations[i])
    const level = ground(foundations[i + 2], foundations[i + 3])
    for (; cursor < foundations[i + 1]; cursor += 3) {
      // Extend the foundation on the downhill side to meet the ground.
      const y = p[cursor + 1]
      p[cursor + 1] = y + (y < 0 ? Math.min(level, ground(p[cursor], p[cursor + 2])) : level)
    }
  }
  conform(p.length)
  attr.needsUpdate = true
  return geometry
}
