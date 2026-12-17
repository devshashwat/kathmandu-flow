import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Session } from './rideSession'
import { valleyRoads } from './navigation'

const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
describe('Traffic stops', () => {
  beforeEach(() => {
    const data = new Map<string, string>()
    vi.stubGlobal('document', { hidden: false })
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => data.get(k) ?? null,
      setItem: (k: string, v: string) => data.set(k, v),
    })
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
  })
  afterEach(() => vi.unstubAllGlobals())
  it.each([false, true])(
    'ends play on the fifth fall only, including free ride (%s)',
    (explore) => {
      const s = new Session(roads)
      s.ready = true
      s.profile.sound = false
      s.engineLevel(0)
      s.start('momo', explore)
      s.sync()
      if (!explore) s.take(s.offers[0])
      s.ride.impact('obstacle', 1)
      s.ride.impact('pedestrian', 0.8)
      expect(s.crashes).toBe(0)
      for (let i = 1; i <= 4; i++) {
        s.ride.impact(i % 2 ? 'vehicle' : 'obstacle', 7)
        expect(s.crashes).toBe(i)
        expect(s.ride.trafficStop).toBeFalsy()
        expect(s.gameOver).toBe(false)
      }
      s.ride.impact('pedestrian', 4)
      expect(s.ride.trafficStop).toBe(true)
      expect(s.ride.recovering).toBe(true)
      expect(s.ride.goal).toBeUndefined()
      const time = s.profile.active?.seconds
      s.clock()
      s.ride.impact('obstacle', 8)
      expect(s.crashes).toBe(5)
      expect(s.profile.active?.seconds).toBe(time)
      s.open('menu')
      s.open('map')
      s.action()
      s.recover()
      expect(s.screen).toBe('ride')
      s.ride.finishStop()
      expect(s.gameOver).toBe(true)
      expect(s.ride.paused).toBe(true)
      s.back()
      expect(s.ride.paused).toBe(true)
      s.onRestart = vi.fn()
      s.restart()
      expect(s.onRestart).toHaveBeenCalledOnce()
      s.teardown()
      const fresh = new Session(roads)
      expect(fresh.crashes).toBe(0)
      expect(fresh.gameOver).toBe(false)
      expect(fresh.profile.active).toBeUndefined()
      expect(fresh.sound.engineVolume).toBe(0)
      fresh.teardown()
    },
  )
})
