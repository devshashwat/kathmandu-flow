import { Contacts, collapse, consequence } from './impact'
import { describe, expect, it } from 'vitest'
import { atRest, advance, districtObstacles, walls, wrapAngle } from './riding'

describe('continuous riding', () => {
  it('accelerates, follows a free turn, coasts, brakes and backs up', () => {
    const bike = atRest()
    let x = 0,
      z = 0
    const move = (dx: number, dz: number) => {
      x += dx
      z += dz
      return true
    }
    advance(bike, 1, 0, 1, false, move)
    expect(bike.speed).toBeCloseTo(7.4)
    expect(x).toBe(0)
    expect(z).toBeLessThan(-3)
    advance(bike, 0.5, 1, 1, false, move)
    expect(bike.lean).toBeLessThan(0)
    expect(x).toBeGreaterThan(0)
    advance(bike, 0.5, 0, 0, false, move)
    expect(bike.speed).toBeGreaterThan(0)
    advance(bike, 1, 0, 1, true, move)
    expect(bike.speed).toBe(0)
    advance(bike, 0.5, 0, -1, false, move)
    expect(bike.speed).toBeLessThan(0)
  })
  it('keeps analog steering consistent across phone and desktop frame rates', () => {
    const trace = (fps: number) => {
      const bike = atRest(Math.PI - 0.1)
      let x = 0,
        z = 0
      for (let i = 0; i < 3 * fps; i++)
        advance(bike, 1 / fps, -0.34, 0.58, false, (dx, dz) => {
          x += dx
          z += dz
          return true
        })
      return { bike, x, z }
    }
    const slow = trace(15)
    const fast = trace(120)
    expect(fast.bike.speed).toBeCloseTo(11.6)
    expect(slow.bike.speed).toBeCloseTo(fast.bike.speed)
    expect(slow.bike.yaw).toBeCloseTo(fast.bike.yaw, 2)
    expect(Math.hypot(slow.x - fast.x, slow.z - fast.z)).toBeLessThan(0.15)
  })

  it('turns out of a dead end from a stop and can reverse away', () => {
    const bike = atRest()
    let x = 0
    const move = (dx: number) => {
      x += dx
      return true
    }
    advance(bike, 0.8, -1, 0, false, move)
    expect(bike.yaw).toBeGreaterThan(1)
    expect(bike.lean).toBe(0)
    expect(x).toBe(0)
    advance(bike, 1.5, 0, -1, false, move)
    expect(bike.speed).toBeCloseTo(-4.4)
    expect(x).toBeGreaterThan(3)
  })
  it('preserves mapped crossings and an open view over river banks', () => {
    const river = districtObstacles(
      [
        {
          kind: 'river',
          ring: [
            [-140, 0],
            [140, 0],
          ],
          h: 0,
          paint: 0,
        },
        {
          kind: 'local',
          ring: [
            [0, -100],
            [0, 100],
          ],
          h: 0,
          paint: 0,
        },
        {
          kind: 'water',
          ring: [
            [15, 20],
            [45, 20],
            [45, 35],
            [15, 35],
          ],
          h: 0,
          paint: 0,
        },
      ],
      [],
      [85.32, 27.71],
    )
    expect(river.blocked(0, 0)).toBe(false)
    expect(river.blocked(22, 0)).toBe(true)
    expect(river.blocked(22, 25)).toBe(true)
    expect(river.blocked(22, 10)).toBe(false)
    expect(river.cameraRange(22, -7, 0, 6)).toBe(6)
    const stupa = districtObstacles([], [], [85.3619719, 27.7214802])
    expect(stupa.blocked(0, 0)).toBe(true)
    expect(stupa.blocked(51, 0)).toBe(false)
  })
  it('stops against a wall and retracts the camera before it clips a wall', () => {
    const city = walls([
      [
        [-2, -3],
        [1, -3],
        [1, -2],
        [-2, -2],
      ],
    ])
    const bike = atRest()
    let z = 0
    advance(bike, 2, 0, 1, false, (_, dz) => {
      if (city.blocked(0, z + dz)) return false
      z += dz
      return true
    })
    expect(z).toBeGreaterThan(-1.61)
    expect(z).toBeLessThan(-1.5)
    expect(bike.speed).toBe(0)
    expect(city.cameraRange(0, 0, Math.PI, 6)).toBeLessThan(2)
    expect(city.cameraRange(0, 0, 0, 6)).toBe(6)
    expect(wrapAngle(-Math.PI * 2 + 0.12)).toBeCloseTo(0.12)
  })
})

describe('street impacts', () => {
  it('tests the leading axle in both directions and permits backing away', () => {
    const c = new Contacts()
    c.bodies.push({
      kind: 'pedestrian',
      x: 0,
      z: -1,
      c: 1,
      s: 0,
      half: 0.25,
      width: 0.25,
      hit: () => {},
    })
    expect(c.probe(0, 0, 0, 1)?.kind).toBe('pedestrian')
    expect(c.probe(0, 0, 0, -1)).toBeUndefined()
    expect(c.probe(0, 0, Math.PI, -1)?.kind).toBe('pedestrian')
    expect(c.probe(1, 0, 0, 1)).toBeUndefined()
    c.clear()
    expect(c.probe(0, 0, 0, 1)).toBeUndefined()
  })
  it('distinguishes a parking scrape, pedestrian collision and fall', () => {
    expect(consequence('vehicle', 0.8).hard).toBe(false)
    expect(consequence('pedestrian', 3).fee).toBeGreaterThan(consequence('vehicle', 6).fee)
    expect(consequence('obstacle', 10).delay).toBe(10)
    expect(collapse(0)).toBe(0)
    expect(collapse(0.3)).toBeGreaterThan(0)
    expect(collapse(1)).toBe(1)
    expect(collapse(3.3)).toBe(0)
  })
})
