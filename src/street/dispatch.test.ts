import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { sites, starts, startPosition, restaurants } from './deliverySites'
import { createNavigation, valleyRoads } from './navigation'
import {
  accept,
  gap,
  point,
  minDeliveryGap,
  freshRide,
  handoff,
  makeOffers,
  restore,
  shiftSize,
  targetOf,
  visit,
  type Progress,
} from './dispatch'

const nav = createNavigation(
  valleyRoads(JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads),
)
function arrive(p: Progress, speed = 0) {
  const [x, z] = targetOf(p, nav.stops)!.point
  p.pos = { x, z, yaw: p.pos.yaw }
  return handoff(p, nav.stops, speed, 1234567890000 + p.total)
}
describe('Delivery shifts', () => {
  it('starts every route facing a nearby restaurant with a distant residential drop', () => {
    for (const [id] of starts) {
      const p = freshRide()
      p.pos = startPosition(id)
      const jobs = makeOffers(nav, p, 0, () => 0.45)
      expect(jobs[0].pickup, id).toBe(id)
      const start = point(p.pos),
        road = sites[id][0].road
      expect(gap(nav.nearestRoad(start).point, start)).toBeLessThan(1)
      expect(gap(road, start)).toBeGreaterThan(18)
      expect(gap(road, start)).toBeLessThan(60)
      expect(
        (start[0] - road[0]) * Math.sin(p.pos.yaw) + (start[1] - road[1]) * Math.cos(p.pos.yaw),
      ).toBeGreaterThan(15)
      for (const job of jobs) {
        const pickup = sites[job.pickup][0],
          drop = sites[job.drop][job.house]
        expect(restaurants[job.pickup][1]).toBe(job.item)
        expect(nav.stops.find((s) => s.id === job.drop)?.kind).toBe('district')
        expect(gap(pickup.curb, drop.curb)).toBeGreaterThanOrEqual(minDeliveryGap)
        expect(job.deliveryDistance).toBeGreaterThanOrEqual(1200)
        expect(job.distance).toBeGreaterThan(job.deliveryDistance)
      }
    }
  })
  it('places all encounters off the road and picks different homes for new offers', () => {
    const p = freshRide()
    for (const list of Object.values(sites)) {
      for (const site of list) {
        expect(gap(site.curb, nav.nearestRoad(site.curb).point)).toBeGreaterThan(1.5)
        expect(gap(site.road, nav.nearestRoad(site.road).point)).toBeLessThan(0.02)
      }
    }
    const a = makeOffers(nav, p, 0, () => 0)[0],
      b = makeOffers(nav, p, 0, () => 0.99)[0]
    expect(sites[a.drop][a.house].curb).not.toEqual(sites[b.drop][b.house].curb)
  })
  it('requires the rider to slow down at the right place and persists a collected order', () => {
    const p = freshRide()
    const jobs = makeOffers(nav, p, 0)
    expect(jobs).toHaveLength(3)
    accept(p, jobs[0])
    accept(p, jobs[1])
    expect(targetOf(p, nav.stops)?.id).toBe('momo')
    expect(handoff(p, nav.stops, 0, 11)).toBeUndefined()
    expect(arrive(p, -12)).toBeUndefined()
    expect(arrive(p)?.pickup).toBe(true)
    const saved = restore(JSON.stringify(p), nav.stops)
    expect(targetOf(saved, nav.stops)?.id).toBe(jobs[0].drop)
    expect(arrive(saved, 9)).toBeUndefined()
    expect(arrive(saved)).toMatchObject({ pickup: false, tip: 35, amount: jobs[0].pay + 35 })
    expect(handoff(saved, nav.stops, 0, 12)).toBeUndefined()
    expect(saved.total).toBe(1)
    expect(saved.visited).toEqual(['momo', jobs[0].drop])
    expect(saved.xp).toBe(140)
  })
  it('collects unpaid repairs without making a payout negative', () => {
    const p = freshRide()
    const job = makeOffers(nav, p, 0)[0]
    p.repairs = job.pay + 60
    accept(p, job)
    arrive(p)
    expect(arrive(p)).toMatchObject({ amount: 0, repair: job.pay + 35 })
    expect(p.repairs).toBe(25)
    accept(p, job)
    arrive(p)
    expect(arrive(p)).toMatchObject({ amount: job.pay + 20, repair: 25 })
    expect(p.repairs).toBe(0)
    expect(p.money).toBe(job.pay + 20)
  })
  it('ranks completed shifts, keeps lifetime progress, and allows late deliveries', () => {
    const p = freshRide()
    const offer = makeOffers(nav, p, 0)[0]
    for (let i = 0; i < shiftSize * 3; i++) {
      accept(p, offer)
      arrive(p)
      p.active!.seconds = i < shiftSize ? offer.limit + 10 : i < 2 * shiftSize ? 50 : 40
      const result = arrive(p)
      expect(!!(result && !result.pickup && result.score)).toBe((i + 1) % shiftSize === 0)
      if (i < shiftSize) expect(result).toMatchObject({ tip: 0, amount: offer.pay })
    }
    expect(p.deliveries).toBe(0)
    expect(p.total).toBe(15)
    expect(p.bestChain).toBe(10)
    expect(p.money).toBe(0)
    expect(p.scores.map((s) => s.onTime)).toEqual([5, 5, 0])
    expect(p.lifetime).toBe(p.scores.reduce((n, s) => n + s.money, 0))
    expect(restore(JSON.stringify(p), nav.stops)).toEqual(p)
  })
  it('rewards each discovery once and guards bad or obsolete saves', () => {
    const p = freshRide()
    expect(visit(p, 'momo')).toBe(true)
    expect(visit(p, 'momo')).toBe(false)
    expect(p.xp).toBe(20)
    expect(restore('{', nav.stops)).toEqual(freshRide())
    expect(
      restore(JSON.stringify({ ...p, active: { pickup: 'gone' } }), nav.stops).active,
    ).toBeUndefined()
    expect(restore(JSON.stringify({ ...p, pos: { x: 1e8, z: 1e8, yaw: 0 } }), nav.stops)).toEqual(
      freshRide(),
    )
  })
})
