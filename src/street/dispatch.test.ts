import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { createNavigation } from './navigation'
import {
  accept,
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
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
function arrive(p: Progress, speed = 0) {
  const [x, z] = targetOf(p, nav.stops)!.point
  p.pos = { x, z, yaw: p.pos.yaw }
  return handoff(p, nav.stops, speed, 1234567890000 + p.total)
}
describe('Delivery shifts', () => {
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
    expect(targetOf(saved, nav.stops)?.id).toBe('campus')
    expect(arrive(saved, 9)).toBeUndefined()
    expect(arrive(saved)).toMatchObject({ pickup: false, tip: 35, amount: 175 })
    expect(handoff(saved, nav.stops, 0, 12)).toBeUndefined()
    expect(saved.total).toBe(1)
    expect(saved.visited).toEqual(['momo', 'campus'])
    expect(saved.xp).toBe(140)
  })
  it('collects unpaid repairs without making a payout negative', () => {
    const p = freshRide()
    p.repairs = 200
    const job = makeOffers(nav, p, 0)[0]
    accept(p, job)
    arrive(p)
    expect(arrive(p)).toMatchObject({ amount: 0, repair: 175 })
    expect(p.repairs).toBe(25)
    accept(p, job)
    arrive(p)
    expect(arrive(p)).toMatchObject({ amount: 160, repair: 25 })
    expect(p.repairs).toBe(0)
    expect(p.money).toBe(160)
  })
  it('ranks completed shifts, keeps lifetime progress, and allows late deliveries', () => {
    const p = freshRide()
    const offer = makeOffers(nav, p, 0)[0]
    for (let i = 0; i < shiftSize * 3; i++) {
      accept(p, offer)
      arrive(p)
      p.active!.seconds = i < shiftSize ? 120 : i < 2 * shiftSize ? 50 : 40
      const result = arrive(p)
      expect(!!(result && !result.pickup && result.score)).toBe((i + 1) % shiftSize === 0)
      if (i < shiftSize) expect(result).toMatchObject({ tip: 0, amount: 140 })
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
