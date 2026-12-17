import { describe, expect, it } from 'vitest'
import type { Footprint } from './district'
import { Batch, type Point } from './geometry'
import { drape } from './relief'
import { districtObstacles } from './riding'
import { fitBoundaries } from './streetFurniture'

const origin: Point = [85.32, 27.71]
const item = (kind: string, ...ring: Point[]): Footprint => ({ kind, ring, h: 0, paint: 0 })

describe('Mapped street details', () => {
  it('opens walls beside gates, delivery entrances and across through lanes', () => {
    const lane = item('lane', [-20, -15], [-20, 15])
    const edge = item('wall', [-35, 0], [35, 0])
    const gate = item('gate', [0, 0])
    const parts = fitBoundaries([edge, gate], [lane], [], origin, [
      { road: [20, -4], curb: [20, -1], depth: 6 },
    ])
    const collisions = districtObstacles([lane, ...parts], [], origin)
    for (const x of [-20, 0, 20]) {
      expect(collisions.blocked(x, 0)).toBe(false)
      expect(collisions.cameraRange(x, -2, 0, 4)).toBe(4)
    }
    for (const x of [-28, -10, 10, 28]) {
      expect(collisions.blocked(x, 0)).toBe(true)
      expect(collisions.cameraRange(x, -2, 0, 4)).toBeLessThan(2)
    }
  })
  it('leaves a narrow alley clear between a wall endpoint and its midpoint', () => {
    const lane = item('lane', [0.9, -4], [0.9, 4])
    const parts = fitBoundaries([item('wall', [0, 0], [3.6, 0])], [lane], [], origin, [])
    const collisions = districtObstacles([lane, ...parts], [], origin)
    expect(collisions.blocked(0.9, 0)).toBe(false)
    expect(collisions.blocked(3.2, 0)).toBe(true)
  })
  it('keeps roofs level and extends foundations to meet sloping streets', () => {
    const b = new Batch()
    b.strip([-10, 0], [10, 0], 2, 0.1, 'white')
    const start = b.positions.length
    b.box(0, 4.5, 0, 10, 10, 6, 'white')
    b.levelFrom(start, 0, 0)
    b.strip([-10, 10], [10, 10], 2, 0.1, 'white')
    const p = drape(b.geometry(), (x) => x * 0.2).getAttribute('position')
    for (let i = 4; i < 8; i++) expect(p.getY(i)).toBeCloseTo(9.5)
    expect(p.getY(8)).toBeLessThan(-1)
    expect(p.getY(0)).toBeCloseTo(-1.9)
    expect(p.getY(p.count - 1)).toBeCloseTo(2.1)
  })
})
