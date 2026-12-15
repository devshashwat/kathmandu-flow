import { test, expect, vi } from 'vitest'
import { readFileSync } from 'node:fs'
import { district } from './district'
import { inside } from './vegetation'
import { routes, points } from './stories'

test('each stop has an open approach through mapped buildings', async () => {
  vi.stubGlobal(
    'fetch',
    async (url: string) => new Response(readFileSync('public/' + url.slice(url.indexOf('data/')))),
  )
  try {
    const blocked: string[] = []
    for (const route of routes)
      for (const stop of route) {
        const { features, partial } = await district(stop.location)
        expect(partial).toBe(false)
        const walls = features.filter(
          (f) => f.kind === 'building' && f.ring.some((p) => Math.hypot(...p) < 210),
        )
        for (let i = 0; i <= stop.distance + 4; i++) {
          const x = stop.target[0] + i * Math.sin(stop.yaw),
            z = stop.target[1] + i * Math.cos(stop.yaw)
          if (walls.some((w) => inside([x, z], w.ring))) blocked.push(stop.name + ' ' + i)
        }
      }
    expect(blocked).toEqual([])
  } finally {
    vi.unstubAllGlobals()
  }
})
test('later stops earn more and each route has unique stops', () => {
  expect(points(0)).toBe(0)
  expect(points(2) - points(1)).toBeGreaterThan(points(1))
  for (const route of routes) expect(new Set(route.map((r) => r.slug)).size).toBe(route.length)
})
