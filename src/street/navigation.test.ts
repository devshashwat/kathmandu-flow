import { readFileSync } from 'node:fs'
import { describe, expect, it, vi } from 'vitest'
import { district } from './district'
import { inside } from './vegetation'
import type { Road } from '../data'
import { valleyRoads, createNavigation, rideStart, worldPoint, type RidePoint } from './navigation'

const roads: Road[] = JSON.parse(
  readFileSync('public/data/network/kathmandu-network.json', 'utf8'),
).roads
const nav = createNavigation(valleyRoads(roads))
const start: RidePoint = [rideStart.x, rideStart.z]
const separation = (a: RidePoint, b: RidePoint) => Math.hypot(a[0] - b[0], a[1] - b[1])
const length = (line: RidePoint[]) =>
  line.slice(1).reduce((n, p, i) => n + separation(p, line[i]), 0)

describe('Delivery navigation', () => {
  it('reaches the Patan palace district across the Bagmati', () => {
    const patan = nav.stops.find((s) => s.id === 'patan-square')!
    expect(nav.route(start, patan.point).length).toBeGreaterThan(10)
    for (const [id, lng, lat] of [
      ['patan-square', 85.3247948, 27.673148],
      ['krishna-mandir', 85.3249641, 27.6736225],
      ['kumbeshwar', 85.3260464, 27.6765808],
      ['golden-temple', 85.324622, 27.6752375],
      ['annapurna', 85.312224, 27.7073663],
      ['kathesimbhu', 85.3097563, 27.7095419],
    ] as const) {
      const stop = nav.stops.find((s) => s.id === id)!
      expect(separation(stop.point, worldPoint([lng, lat])), id).toBeLessThan(60)
    }
  })
  it('opens with a forward ride to two consecutive stops on Durbar Marg', () => {
    const [shop, campus] = nav.stops
    expect([shop.id, campus.id]).toEqual(['momo', 'campus'])
    expect(nav.nearestRoad(start).name).toBe('Durbar Marg')
    expect(nav.nearestRoad(start).yaw).toBeCloseTo(rideStart.yaw, 1)
    const route = nav.route(start, campus.point)
    expect(length(nav.route(start, shop.point))).toBeLessThan(40)
    expect(length(route)).toBeLessThan(180)
    for (const [x, z] of route) {
      const lateral =
        (x - start[0]) * Math.cos(rideStart.yaw) - (z - start[1]) * Math.sin(rideStart.yaw)
      expect(Math.abs(lateral)).toBeLessThan(3)
    }
  })
  it('keeps each stop on a connected street inside the playable city', () => {
    expect(nav.stops.length).toBeGreaterThanOrEqual(40)
    expect(new Set(nav.stops.map((s) => s.id)).size).toBe(nav.stops.length)
    for (const { point } of nav.stops) {
      expect(separation(nav.nearestRoad(point).point, point)).toBeLessThan(0.01)
      for (const [a, b] of [
        [start, point],
        [point, start],
      ]) {
        const path = nav.route(a, b)
        expect(separation(path[0], a)).toBeLessThan(0.01)
        expect(separation(path.at(-1)!, b)).toBeLessThan(0.01)
        expect(length(path)).toBeGreaterThanOrEqual(separation(a, b) - 0.01)
        expect(length(path)).toBeLessThan(12000)
      }
    }
  })
  it('places the bike and every handoff outside mapped buildings', async () => {
    vi.stubGlobal('fetch', async (url: string) => new Response(readFileSync('public/' + url)))
    try {
      for (const [x, z] of [start, ...nav.stops.map((s) => s.point)]) {
        const map = await district([85.32 + x / 98625, 27.71 - z / 110810])
        expect(map.partial).toBe(false)
        if (z > 3900 && x > 300 && x < 650) {
          expect(map.features.filter((f) => f.kind === 'building').length).toBeGreaterThan(100)
        }
        const footprint: RidePoint[] = [
          [0, 0],
          [0.4, 0],
          [-0.4, 0],
          [0, 0.4],
          [0, -0.4],
        ]
        expect(
          map.features.some(
            (f) => f.kind === 'building' && footprint.some((p) => inside(p, f.ring)),
          ),
        ).toBe(false)
      }
    } finally {
      vi.unstubAllGlobals()
    }
  }, 15000)
  it('routes around a one-way block in the reverse direction, preserving bends', () => {
    const [a, b, c, d]: RidePoint[] = [
      [85.32, 27.71],
      [85.321, 27.71],
      [85.321, 27.711],
      [85.32, 27.711],
    ]
    const loop = createNavigation(
      [
        [a, b],
        [b, c, d],
        [d, a],
      ].map((coordinates) => ({ ...roads[0], coordinates, direction: 'one-way' })),
    )
    const p = worldPoint([85.3202, 27.71]),
      q = worldPoint([85.3208, 27.71])
    expect(loop.route(p, q)).toEqual([p, q])
    expect(loop.route(q, p)).toEqual([
      q,
      worldPoint(b),
      worldPoint(c),
      worldPoint(d),
      worldPoint(a),
      p,
    ])
    expect(loop.route(p, p)).toEqual([p])
    const past = worldPoint([85.32088, 27.71])
    expect(loop.route(past, q)).toEqual([past, q])
  })
  it('fails explicitly when the graph is empty', () => {
    expect(() => createNavigation([])).toThrow(/No usable streets/)
  })
})
