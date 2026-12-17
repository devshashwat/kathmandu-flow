import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { dry } from './cover'
import { district, type Footprint } from './district'
import { Batch, type Point } from './geometry'
import { streets } from './landscape'
import { valleyRoads } from './navigation'
import { riverCrossings, riverWorks } from './riverWorks'
import { districtObstacles } from './riding'
import { fitStreets } from './streetFit'
import { ground } from './surfaces'

const river: Footprint = {
  kind: 'river',
  ring: [
    [-70, 0],
    [70, 0],
  ],
  paint: 0,
  h: 0,
}
function mapFiles() {
  vi.stubGlobal(
    'fetch',
    async (url: string) => new Response(readFileSync('public/' + url.replace(/^\//, ''))),
  )
}
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('river channel and bridges', () => {
  it('keeps the width of the crossing lane open and skips duplicate or parallel paths', () => {
    const crossing: Footprint = {
      ...river,
      kind: 'lane',
      width: 3.2,
      ring: [
        [0, -16],
        [0, 0],
        [0, 16],
      ],
    }
    const along: Footprint = {
      ...river,
      kind: 'local',
      ring: [
        [-60, -3],
        [-20, 3],
      ],
    }
    const spans = riverCrossings([river, crossing, along, crossing], [])
    expect(spans).toHaveLength(1)
    expect(spans[0]).toMatchObject({ x: 0, z: 0, foot: true })
    expect(spans[0].edge).toBeGreaterThan(1.6)
  })
  it('cuts the terrain below the surface while leaving distant ground level', () => {
    const b = new Batch()
    ground(b, dry, [river])
    const at = (z: number) =>
      b.indices
        .filter((i) => b.positions[3 * i] === 0 && b.positions[3 * i + 2] === z)
        .map((i) => b.positions[3 * i + 1])
    expect(Math.max(...at(0))).toBeCloseTo(-2.2)
    expect(Math.min(...at(30))).toBeCloseTo(-0.1)
  })
  it('keeps both directions of the mapped Thapathali bridge pair', async () => {
    mapFiles()
    const origin: Point = [85.31775, 27.68875]
    const { features } = await district(origin)
    const { roads } = JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8'))
    const paths = streets(valleyRoads(roads), origin)
    const bridges = riverCrossings(features, paths).filter(
      (s) => !s.foot && Math.hypot(s.x + 100, s.z + 64) < 20,
    )
    expect(bridges).toHaveLength(2)
    for (const b of bridges) expect(b.edge).toBeGreaterThan(5)
  })
  it('places both pedestrian bridges on the mapped Bagmati at Pashupatinath', async () => {
    mapFiles()
    const origin: Point = [85.3486653, 27.7104646]
    const { features } = await district(origin)
    const fitted = fitStreets(features, [], origin)
    const crossings = riverCrossings(fitted, []).filter((s) => s.foot && Math.hypot(s.x, s.z) < 100)
    expect(crossings).toHaveLength(2)
    for (const [x, z] of [
      [8.6, 67.9],
      [19.9, 47.7],
    ])
      expect(crossings.some((s) => Math.hypot(s.x - x, s.z - z) < 1)).toBe(true)
    const { blocked } = districtObstacles(fitted, [], origin)
    for (const crossing of crossings) {
      for (let along = -6; along <= 6; along++) {
        expect(
          blocked(
            crossing.x + Math.cos(crossing.angle) * along,
            crossing.z + Math.sin(crossing.angle) * along,
          ),
        ).toBe(false)
      }
    }
    const b = new Batch()
    riverWorks(b, fitted, [], origin)
    expect(b.positions.every(Number.isFinite)).toBe(true)
    expect(b.indices.every((i) => i >= 0 && 3 * i < b.positions.length)).toBe(true)
  })
})
