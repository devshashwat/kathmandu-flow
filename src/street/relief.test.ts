import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { loadElevation } from './elevation'
import { relief, drape } from './relief'
import { Batch } from './geometry'
import { places } from './places'

describe('Kathmandu terrain', () => {
  it('decodes bundled elevations and keeps the mountains north of the city', async () => {
    const bytes = readFileSync('public/terrain/valley-v1.bin')
    vi.stubGlobal('fetch', async () => new Response(bytes))
    try {
      const h = await loadElevation()
      expect(h(85.3165, 27.70707)).toBeGreaterThan(1280)
      expect(h(85.3165, 27.70707)).toBeLessThan(1350)
      expect(h(85.290391, 27.7149311)).toBeGreaterThan(h(85.3165, 27.70707) + 50)
      // Langtang Lirung is smoothed at the outer grid resolution.
      expect(h(85.5169, 28.2562)).toBeGreaterThan(6500)
      for (const p of places) {
        const { ground } = relief(p.location, h)
        expect(Number.isFinite(ground(0, 0))).toBe(true)
        expect(Math.abs(ground(0, 0))).toBeLessThan(10)
        expect(ground(0, -11000)).toBeGreaterThan(100)
      }
    } finally {
      vi.unstubAllGlobals()
    }
  })
  it('levels the pond and preserves the gap between road and paint on a slope', () => {
    const { ground } = relief([85.3153, 27.7078], (x, y) => 1300 + x * 5200 + y * 600)
    expect(ground(-50, 27)).toBeCloseTo(ground(55, -33))
    const b = new Batch()
    b.strip([250, 0], [255, 0], 10, 0.09, '#333333')
    b.strip([250, 0], [255, 0], 10, 0.12, '#efefef')
    const positions = drape(b.geometry(), ground).getAttribute('position')
    expect(positions.getY(4) - positions.getY(0)).toBeCloseTo(0.03)
    expect(positions.getY(3)).toBeGreaterThan(positions.getY(0))
  })
})
