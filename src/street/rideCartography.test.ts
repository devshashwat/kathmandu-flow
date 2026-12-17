import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { chartTiles, loadChartTiles } from './rideCartography'
import { rideStart, worldPoint } from './navigation'

describe('Ride map geography', () => {
  it('skips tile downloads at city scale and limits the rotating radar to nearby blocks', () => {
    expect(chartTiles({ ...rideStart, scale: 0.06 }, { width: 960, height: 680 }, false)).toBe('')
    const keys = chartTiles({ ...rideStart, scale: 0.54 }, { width: 128, height: 128 }, true).split(
      ',',
    )
    expect(keys.length).toBeLessThanOrEqual(4)
    expect(keys).toContain('24149/13757')
  })

  it('draws real roofs on both sides of the Bagmati using the same metre coordinates as the rider', async () => {
    class Path {
      points = 0
      moveTo() {
        this.points++
      }
      lineTo() {}
      closePath() {}
      arc() {}
    }
    vi.stubGlobal('Path2D', Path)
    vi.stubGlobal(
      'fetch',
      async (url: string) => new Response(readFileSync('public/' + url.replace(/^\//, ''))),
    )
    try {
      for (const [x, z] of [[rideStart.x, rideStart.z], worldPoint([85.325, 27.6735])]) {
        const keys = chartTiles({ x, z, scale: 2 }, { width: 390, height: 640 }, false)
        const sheets = await loadChartTiles(keys, new AbortController().signal)
        const sheet = sheets.find((t) => t.left <= x && t.right >= x && t.top <= z && t.bottom >= z)
        expect(sheet).toBeDefined()
        const roofs = sheet!.roofs.map((path) => (path as unknown as Path).points)
        expect(roofs.reduce((sum, n) => sum + n, 0)).toBeGreaterThan(100)
      }
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
