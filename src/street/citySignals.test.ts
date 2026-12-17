import { readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { segmentDistance } from '../map/model'
import { Batch, type Point } from './geometry'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { crosswalks } from './roadFurniture'
import { planting } from './vegetation'
import { citySignals } from './citySignals'
import { phase, signalPlan } from './signalPlan'
import { cables, powerLines } from './powerLines'

const origin: Point = [85.32, 27.71]
const [road] = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
const ends: Point[] = [
  [80, 0],
  [0, 80],
  [-80, 0],
  [0, -80],
]
const paths = streets(
  ends.map(([x, z], i) => ({
    ...road,
    id: 'arm' + i,
    osmWayId: i,
    name: 'Sample road',
    osmTags: {},
    highway: 'primary',
    direction: 'two-way' as const,
    lanes: 2,
    coordinates: [[origin[0] + x / 98625, origin[1] - z / 110810], origin] as Point[],
  })),
  origin,
)
const paint = crosswalks([], paths)

describe('Junction signals', () => {
  it('keeps poles out of the road and the crossings and stops cars on the incoming approach only', () => {
    const heads = signalPlan([], paths, paint)
    expect(heads).toHaveLength(4)
    const lights = citySignals([], paths, () => 0, undefined, true)
    expect(lights.group.children).toHaveLength(2)
    for (const { path, x, z, along, offset, reverse } of heads) {
      expect(reverse).toBe(false)
      for (const p of paths)
        for (const { a, b } of p.segments)
          expect(segmentDistance([x, z], a, b)).toBeGreaterThan(p.width / 2)
      expect(paint.every((m) => m.path !== path || Math.abs(m.along - along) > 1.5)).toBe(true)
      const t = 24 - (offset % 24)
      lights.update(t)
      expect(lights.stopping(path, false, along - 3, 2, 8, t)).toBe(false)
      lights.update(t + 11)
      expect(lights.stopping(path, false, along - 3, 2, 8, t + 11)).toBe(true)
      expect(lights.stopping(path, true, along + 3, 2, 8, t + 11)).toBe(false)
    }
    lights.dispose()
    expect(signalPlan([], paths, paint, () => true)).toHaveLength(0)
  })
  it('pairs opposite arms and leaves an all-red interval before changing directions', () => {
    const heads = signalPlan([], paths, paint)
    const states = (t: number) => heads.map(({ offset }) => phase(t, offset))
    const t = 24 - heads[0].offset
    expect(states(t)).toEqual([2, 0, 2, 0])
    expect(states(t + 9)).toEqual([1, 0, 1, 0])
    expect(states(t + 11)).toEqual([0, 0, 0, 0])
    expect(states(t + 12)).toEqual([0, 2, 0, 2])
  })
  it('preserves mapped mid-block signals on both curbs', () => {
    const heads = signalPlan(
      [{ kind: 'signal', ring: [[40, 0]], h: 0, paint: 0 }],
      [paths[0]],
      paint,
    )
    expect(heads.map((h) => h.reverse)).toEqual([true, false])
    expect(heads[0].z * heads[1].z).toBeLessThan(0)
  })
})
describe('Overhead lines', () => {
  it('reserves curb space clear of the road, storefronts and other posts', () => {
    const b = new Batch()
    const plants = planting(b, [], paths, origin)
    plants.reserve(
      [
        [70, -7],
        [70, 7],
      ],
      4,
      false,
    )
    const poles = powerLines(b, paths, [], plants)
    expect(poles.length).toBeGreaterThan(4)
    expect(b.positions.every(Number.isFinite)).toBe(true)
    for (const { x, z } of poles) {
      expect(Math.abs(x - 70)).toBeGreaterThan(4)
      expect(plants.occupied(x, z)).toBe(true)
      for (const p of paths)
        for (const { a, b } of p.segments)
          expect(segmentDistance([x, z], a, b)).toBeGreaterThan(p.width / 2)
    }
  })
  it('sags between neighboring poles with clearance, without spanning gaps or sharp corners', () => {
    const b = new Batch()
    const p = { x: 0, z: 0, angle: 0, side: 1, near: true }
    cables(b, p, { ...p, x: 25, angle: Math.PI / 2 })
    cables(b, p, { ...p, x: 55 })
    expect(b.positions).toHaveLength(0)
    cables(b, p, { ...p, x: 25 })
    const heights = (x: number) => b.positions.filter((_, i, a) => i % 3 === 1 && a[i - 1] === x)
    const bottom = (x: number) => Math.min(...heights(x))
    expect(bottom(0)).toBeCloseTo(bottom(25))
    expect(bottom(12.5)).toBeLessThan(bottom(0) - 1)
    expect(bottom(12.5)).toBeGreaterThan(4.8)
  })
})
