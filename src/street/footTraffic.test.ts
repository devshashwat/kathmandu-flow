import { readFileSync } from 'node:fs'
import { describe, it, expect, vi } from 'vitest'
import { segmentDistance } from '../map/model'
import { district, type Footprint } from './district'
import { footTraffic, walkStep } from './footTraffic'
import type { Point } from './geometry'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { districtObstacles } from './riding'
import { clearThamelLanes } from './thamel'
import { fitBoundaries } from './streetFurniture'
import { entrances } from './deliverySites'
import { crosswalks } from './roadFurniture'

const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
const origin: Point = [85.32, 27.71]
function road(points: Point[]) {
  return {
    ...roads[0],
    highway: 'primary',
    lanes: 2,
    coordinates: points.map(([x, z]): Point => [origin[0] + x / 98625, origin[1] - z / 110810]),
  }
}
const mark: Footprint = { kind: 'crossing', ring: [[0, 0]], h: 0, paint: 0 }
describe('Pedestrian routes', () => {
  it('waits at painted crossings, completes a committed crossing, and never wraps past the other curb', () => {
    const paths = streets(
      [
        road([
          [-90, 0],
          [90, 0],
        ]),
      ],
      origin,
    )
    const { walkers, crossings } = footTraffic(paths, [mark])
    const crossing = crossings[0]
    const w = walkers.find((w) => w.track.crossing === crossing)!
    expect(crossing.x).toBeCloseTo(0)
    const curb = walkStep(w, 0, 0)
    w.wait = 0
    crossing.busy = true
    expect(walkStep(w, 0.1, 1)).toMatchObject({ x: curb.x, z: curb.z, moving: false })
    crossing.busy = false
    walkStep(w, 0.1, 2)
    expect(crossing.occupied).toBe(true)
    crossing.busy = true
    let p = curb
    for (let i = 1; i < 120; i++) {
      const next = walkStep(w, 0.1, i * 0.1 + 2)
      expect(next.x).toBeCloseTo(curb.x)
      expect(Math.abs(next.z - p.z)).toBeLessThan(0.36)
      p = next
    }
    expect(p.z).toBeCloseTo(-curb.z)
    expect(p.moving).toBe(false)
  })
  it('rejects a crosswalk through a second carriageway and clips a galli at both curbs', () => {
    const paths = streets(
      [
        road([
          [-80, 0],
          [80, 0],
        ]),
        road([
          [0, -80],
          [0, 80],
        ]),
      ],
      origin,
    )
    const lane: Footprint = {
      ...mark,
      kind: 'lane',
      ring: [
        [25, -60],
        [25, 60],
      ],
    }
    const { walkers, crossings } = footTraffic(paths, [mark, lane])
    expect(crossings.every((c) => Math.hypot(c.x, c.z) > 5)).toBe(true)
    expect(walkers.some((w) => w.track.points[0].x === 25)).toBe(true)
    for (const { track } of walkers) {
      if (!track.crossing)
        expect(track.points.every((p) => Math.abs(p.x) > 3.8 && Math.abs(p.z) > 3.8)).toBe(true)
    }
  })
  it('keeps pedestrians off main roads outside zebra paint on mapped streets and landmark circuits', async () => {
    vi.stubGlobal('fetch', async (url: string) => new Response(readFileSync('public/' + url)))
    try {
      for (const home of [
        [85.31694, 27.7086],
        [85.3619719, 27.7214802],
        [85.30639, 27.70423],
        [85.31247, 27.7152],
        [85.32533, 27.67344],
        [85.312, 27.7078],
        [85.3093, 27.7043],
      ] as Point[]) {
        const { features, details } = await district(home)
        const paths = streets(roads, home)
        clearThamelLanes(features, paths)
        features.push(...fitBoundaries(details, features, paths, home, entrances))
        const { footBlocked } = districtObstacles(features, paths, home)
        const { walkers } = footTraffic(paths, features, home, footBlocked)
        const paint = crosswalks(details, paths)
        expect(walkers.length).toBeGreaterThan(10)
        for (const track of new Set(walkers.map((w) => w.track))) {
          const mark = track.crossing
          if (mark)
            expect(paint.some((m) => m.path === mark.path && m.along === mark.along)).toBe(true)
          const conflict = track.points.some((p) =>
            paths.some(
              (s) =>
                s.width >= 5 &&
                s !== mark?.path &&
                s.segments.some(({ a, b }) => segmentDistance([p.x, p.z], a, b) < s.width / 2),
            ),
          )
          expect(conflict).toBe(false)
        }
      }
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
