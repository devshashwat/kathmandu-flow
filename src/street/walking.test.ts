import { describe, expect, it } from 'vitest'
import { Contacts } from './impact'
import { atRest, advance } from './riding'
import { advanceWalk, Gait } from './walking'

function trace(fps: number, x: number, z: number, yaw: number, run = false) {
  const m = atRest()
  let east = 0,
    south = 0
  for (let i = 0; i < fps; i++)
    advanceWalk(m, 1 / fps, x, z, yaw, run, (dx, dz) => {
      east += dx
      south += dz
      return true
    })
  return { east, south, m, distance: Math.hypot(east, south) }
}

describe('explore on foot', () => {
  it('moves relative to the camera, including after walking backwards or sideways', () => {
    const forward = trace(30, 0, -1, Math.PI / 2)
    expect(forward.east).toBeLessThan(-1.9)
    expect(forward.south).toBeCloseTo(0)
    const right = trace(30, 1, 0, Math.PI / 2)
    expect(right.south).toBeLessThan(-1.9)
    expect(right.east).toBeCloseTo(0)
    expect(Math.abs(trace(30, 0, 1, 0).m.yaw)).toBeCloseTo(Math.PI)
  })
  it('normalizes diagonal steps, limits analog speed, and runs consistently across frame rates', () => {
    const walk = trace(30, 1, -1, 0),
      slow = trace(15, 0, -1, 0, true),
      fast = trace(120, 1, -1, 0, true)
    expect(walk.distance).toBeCloseTo(trace(30, 0, -1, 0).distance)
    expect(slow.distance).toBeGreaterThan(2 * walk.distance)
    expect(Math.abs(slow.distance - fast.distance)).toBeLessThan(0.02)
    expect(trace(60, 0, 0.5, 0).m.speed).toBeCloseTo(walk.m.speed * 0.5)
  })
  it('stops on release or impact with no momentum through walls', () => {
    const m = atRest()
    let z = 0
    advanceWalk(m, 1, 0, -1, 0, true, (_, dz) => {
      if (z + dz < -1) return false
      z += dz
      return true
    })
    expect(z).toBeGreaterThanOrEqual(-1)
    expect(z).toBeLessThan(-0.94)
    expect(m.speed).toBe(0)
    advanceWalk(m, 0.1, 0, 1, 0, false, () => true)
    expect(m.speed).toBeGreaterThan(0)
    advanceWalk(m, 0.1, 0, 0, 0, false, () => false)
    expect(m.speed).toBe(0)
  })
  it('walks around stopped traffic and can back away from a crowded curb', () => {
    const contacts = new Contacts()
    contacts.bodies.push({
      x: 0,
      z: 0,
      c: 1,
      s: 0,
      half: 2,
      width: 0.8,
      kind: 'vehicle',
      hit: () => {},
    })
    expect(contacts.walkBlocked(0, 0.95, 0, -0.03)).toBe(true)
    expect(contacts.walkBlocked(0, 0.95, 0, 0.03)).toBe(false)
    expect(contacts.walkBlocked(0, 0.95, 0.03, 0)).toBe(false)
    expect(contacts.walkBlocked(0, 1.25, 0, -0.03)).toBe(false)
  })
  it('limits motorbike speed on tight turns and quickly straightens on release', () => {
    const m = atRest()
    advance(m, 3, 0, 1, false, () => true)
    expect(m.speed).toBe(20)
    advance(m, 2, 1, 1, false, () => true)
    expect(m.speed).toBe(12)
    advance(m, 0.08, 0, 0, false, () => true)
    expect(m.steering).toBe(0)
  })
})

it('ties each footfall to travelled distance even after stopping against a wall', () => {
  const gait = new Gait()
  expect(gait.advance(0.7, false)).toBe(false)
  const phase = gait.phase
  for (let i = 0; i < 100; i++) expect(gait.advance(0, false)).toBe(false)
  expect(gait.phase).toBe(phase)
  expect(gait.advance(0.2, false)).toBe(true)
  expect(gait.advance(0.6, true)).toBe(false)
  expect(gait.advance(0.6, true)).toBe(false)
  expect(gait.advance(0.2, true)).toBe(true)
})
