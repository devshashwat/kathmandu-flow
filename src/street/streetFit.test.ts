import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { entrances } from './deliverySites'
import { vendorSites } from './market'
import type { Footprint } from './district'
import type { Point } from './geometry'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { districtObstacles } from './riding'
import { fitStreets, sharedPaving } from './streetFit'

const origin: Point = [85.32, 27.71]
const example = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)[0]
function route(highway: string) {
  return streets(
    [
      {
        ...example,
        highway,
        lanes: 2,
        osmWayId: 42,
        direction: 'two-way',
        coordinates: [
          [origin[0] - 20 / 98625, origin[1]],
          [origin[0] + 20 / 98625, origin[1]],
        ],
      },
    ],
    origin,
  )
}
const lane: Footprint = {
  kind: 'lane',
  ring: [
    [-20, 0],
    [20, 0],
  ],
  h: 0,
  paint: 0,
}
function house(z: number): Footprint {
  return {
    kind: 'building',
    ring: [
      [-4, z],
      [4, z],
      [4, 10],
      [-4, 10],
      [-4, z],
    ],
    h: 7,
    paint: 0,
  }
}

describe('street and building conflicts', () => {
  it('ends a galli at a solid facade on both sides, for the rider and walker', () => {
    const features = fitStreets([house(-3), lane], [], origin)
    expect(features.slice(1).map((f) => f.ring)).toEqual([
      [
        [-20, 0],
        [-4, 0],
      ],
      [
        [4, 0],
        [20, 0],
      ],
    ])
    const { blocked, footBlocked } = districtObstacles(features, [], origin)
    for (const check of [blocked, footBlocked]) {
      expect(check(0, 0)).toBe(true)
      expect(check(5, 0)).toBe(false)
    }
    // A second stale context line cannot accidentally reopen a hidden tunnel.
    expect(districtObstacles([...features, lane], [], origin).blocked(0, 0)).toBe(true)
  })
  it('narrows the paving on just the occupied side and restores it afterwards', () => {
    const fitted = fitStreets([house(0.35), lane], [], origin).slice(1)
    expect(fitted).toHaveLength(3)
    expect(fitted[0].width).toBe(2)
    expect(fitted[1].width).toBeCloseTo(1.25)
    expect(fitted[1].ring[0][1]).toBeCloseTo(-0.375)
    expect(fitted[2].width).toBe(2)
  })
  it('sets back the wall on a through road and preserves the approach to the front door', () => {
    const paths = route('primary')
    const features = fitStreets([house(-1)], paths, origin, [
      { road: [0, 0], curb: [0, 5], depth: 2 },
    ])
    const { blocked } = districtObstacles(features, paths, origin)
    expect(blocked(0, 0)).toBe(false)
    expect(blocked(0, 5)).toBe(false)
    expect(blocked(0, 7)).toBe(true)
  })
  it('keeps the centre of a connected residential path open with narrower paving', () => {
    const paths = route('residential')
    const features = fitStreets([house(-1)], paths, origin)
    const widths: number[] = []
    sharedPaving(features, origin)(paths[0], (_a, _b, width) => widths.push(width))
    expect(widths).toHaveLength(3)
    expect(widths[1]).toBeLessThan(widths[0])
    expect(districtObstacles(features, paths, origin).footBlocked(0, 0)).toBe(false)
  })
  it('keeps vendor carts out of the delivery handoff area', () => {
    const [x, z] = entrances[0].curb
    const local: Footprint = {
      ...lane,
      kind: 'local',
      ring: [
        [-6, -3.2],
        [6, -3.2],
      ],
    }
    const carts = vendorSites(
      [local],
      [],
      [origin[0] + x / 98625, origin[1] - z / 110810],
      () => false,
    )
    expect(carts.every((c) => Math.hypot(c.x, c.z) > 2.2)).toBe(true)
  })
})
