import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Session } from './rideSession'
import { valleyRoads } from './navigation'

const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)
describe('Ride sessions', () => {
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
  it('remembers street and flute volumes across rides independently of the engine and mute', () => {
    const first = new Session(roads)
    expect(first.sound.musicVolume).toBe(25)
    first.streetLevel(27)
    first.engineLevel(60)
    first.musicLevel(0)
    first.teardown()
    const next = new Session(roads)
    expect(next.sound.musicVolume).toBe(0)
    expect(next.sound.streetVolume).toBe(27)
    expect(next.sound.engineVolume).toBe(60)
    expect(next.profile.sound).toBe(true)
    next.toggleSound()
    next.streetLevel(0)
    next.musicLevel(35)
    next.teardown()
    const muted = new Session(roads)
    expect(muted.sound.musicVolume).toBe(35)
    expect(muted.sound.streetVolume).toBe(0)
    expect(muted.sound.engineVolume).toBe(60)
    expect(muted.profile.sound).toBe(false)
    muted.teardown()
  })
  it('keeps lighting across transport changes and leaves eye level on zoom out or mounting', () => {
    const s = new Session(roads)
    s.ready = true
    s.profile.sound = false
    s.start('pashupatinath', true)
    s.sync()
    expect(s.ride.goldenHour).toBe(true)
    s.togglePerspective()
    expect(s.ride.firstPerson).toBe(true)
    s.ride.cameraZoom?.(0.8)
    expect(s.ride.firstPerson).toBe(false)
    s.togglePerspective()
    s.open('menu')
    s.toggleLighting()
    s.back()
    s.switchMode()
    expect(s.ride.firstPerson).toBe(false)
    expect(s.ride.goldenHour).toBe(false)
    s.togglePerspective()
    expect(s.ride.firstPerson).toBe(false)
    s.teardown()
  })
  it('pauses at the city overview, returns to the same spot and keeps orders on the bike', () => {
    const s = new Session(roads)
    s.ready = true
    s.profile.sound = false
    s.start('pashupatinath', true)
    s.sync()
    const start = { ...s.profile.pos }
    expect(s.onFoot).toBe(true)
    expect(s.offer).toBe(false)
    s.control('run', true)
    expect(s.ride.running).toBe(true)
    s.control('run', false)
    expect(s.ride.running).toBe(false)
    s.toggleRun()
    expect(s.ride.running).toBe(true)
    s.ride.cameraZoom?.(0.25)
    expect(s.aerial).toBe(true)
    s.ride.overview?.()
    expect(s.screen).toBe('map')
    expect(s.wholeCity).toBe(true)
    expect(s.ride.paused).toBe(true)
    s.back()
    expect(s.ride.paused).toBe(false)
    expect(s.profile.pos).toEqual(start)
    s.switchMode()
    expect(s.onFoot).toBe(false)
    expect(s.ride.running).toBe(false)
    s.switchMode()
    s.take(s.offers[0])
    expect(s.profile.active).toBeDefined()
    s.switchMode()
    expect(s.onFoot).toBe(false)
    s.teardown()
  })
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
