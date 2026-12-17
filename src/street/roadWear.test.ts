import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { clearThamelLanes } from './thamel'
import { Batch, type Point } from './geometry'
import { applyFacadeUV } from './facades'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { roadWear, curvedEdges } from './roadWear'

const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
describe('Street surfaces', () => {
  it('gives the narrow one-way lanes in Thamel a single shared surface', () => {
    const paths = streets(roads, [85.3113, 27.7143])
    for (const way of [133051047, 4825671, 112655407]) {
      const path = paths.find((s) => s.road.osmWayId === way)!
      expect(path.road.direction).toBe('one-way')
      expect(path.width).toBe(4.25)
      expect(path.laneCount).toBe(1)
    }
  })
  it('leaves room on Thabahi Sadak when a footprint reaches the lane', () => {
    const origin: Point = [85.32, 27.71]
    const road = {
      ...roads.find((r) => r.osmWayId === 4825671)!,
      coordinates: [origin, [85.3206, 27.71]] as Point[],
    }
    const house = {
      kind: 'building',
      paint: 0,
      h: 9,
      ring: [
        [1, 0.25],
        [14, 0.95],
        [14, 7],
        [1, 7],
        [1, 0.25],
      ] as Point[],
    }
    const paths = streets([road], origin)
    clearThamelLanes([house], paths)
    expect(Math.min(...house.ring.map((p) => p[1]))).toBeGreaterThan(paths[0].width / 2)
    expect(house.ring.at(-1)).toEqual(house.ring[0])
    expect(house.ring).toContainEqual([14, 7])
  })
  it('keeps repairs and reflective water anchored when the scene origin moves', () => {
    const a: Point = [85.32, 27.71]
    const road = {
      ...roads[0],
      id: 'steady',
      highway: 'primary',
      coordinates: [a, [a[0] + 0.0006, a[1]], [a[0] + 0.0007, a[1] + 0.00048]] as Point[],
    }
    function features(origin: Point) {
      const [path] = streets([road], origin)
      const b = new Batch()
      roadWear(b, path)
      curvedEdges(b, path, false, () => false)
      const g = applyFacadeUV(b, b.geometry())
      expect(Array.from(g.getAttribute('normal').array).every(Number.isFinite)).toBe(true)
      return { coords: b.positions, uv: g.getAttribute('uv').array }
    }
    const here = features(a)
    const next = features([a[0] + 5 / 98625, a[1]])
    expect(here.coords.length).toBeGreaterThan(0)
    expect(here.uv).toContain(32)
    expect(next.uv).toEqual(here.uv)
    const mismatch = here.coords.some(
      (v, i) => Math.abs(v - next.coords[i] - (i % 3 === 0 ? 5 : 0)) > 1e-4,
    )
    expect(mismatch).toBe(false)
  })
})
