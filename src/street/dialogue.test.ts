import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { shiftSize } from './dispatch'
import { fallLimit } from './impact'
import { valleyRoads } from './navigation'
import { Session } from './rideSession'
import { RideSound } from './rideSound'

const roads = valleyRoads(
  JSON.parse(readFileSync('public/data/network/kathmandu-network.json', 'utf8')).roads,
)

function atGoal(s: Session, speed = 0) {
  const [x, z] = s.goal!.point
  s.ride.report({ x, z, yaw: 0 }, speed)
}

describe('Ride dialogue', () => {
  let s: Session
  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal('document', { hidden: false })
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: vi.fn() })
    vi.stubGlobal('matchMedia', () => ({ matches: true }))
    vi.spyOn(RideSound.prototype, 'start').mockImplementation(() => {})
    vi.spyOn(RideSound.prototype, 'dialogue')
    vi.spyOn(RideSound.prototype, 'police')
    s = new Session(roads)
    s.ready = true
    s.start('momo', false)
    s.sync()
  })

  afterEach(() => {
    s?.teardown()
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('plays no speech on startup, while driving past people or when browsing offers', () => {
    s.ride.report({ ...s.profile.pos, x: s.profile.pos.x + 10 }, 20)
    s.ride.ambience(2, 5)
    s.open('map')
    s.open('orders')
    s.back()
    s.skip()
    expect(s.sound.dialogue).not.toHaveBeenCalled()
    expect(s.sound.police).not.toHaveBeenCalled()
  })

  it('ignores repeated acceptance, invalid handoffs and cancellation', () => {
    s.open('orders')
    s.take(s.offers[0])
    s.take(s.offers[1])
    atGoal(s, 25)
    s.action()
    s.ride.report({ ...s.profile.pos, x: s.profile.pos.x + 50 }, 0)
    s.action()
    expect(s.profile.active?.picked).toBe(false)
    s.cancel()
    expect(s.sound.dialogue).toHaveBeenCalledExactlyOnceWith('accept')
    expect(s.sound.police).not.toHaveBeenCalled()
  })

  it.each([false, true])('speaks once per completed order step (muted: %s)', (muted) => {
    if (muted) s.toggleSound()
    s.action()
    atGoal(s)
    expect(s.sound.dialogue).toHaveBeenCalledTimes(muted ? 0 : 1)
    s.action()
    expect(s.profile.active?.picked).toBe(true)
    atGoal(s)
    s.action() // A second press before the handoff cooldown expires.
    expect(s.sound.dialogue).toHaveBeenCalledTimes(muted ? 0 : 2)
    vi.advanceTimersByTime(500)
    s.action()
    expect(s.profile.deliveries).toBe(1)
    expect(vi.mocked(s.sound.dialogue).mock.calls).toEqual(
      muted ? [] : [['accept'], ['pickup'], ['delivery']],
    )
    expect(s.sound.police).not.toHaveBeenCalled()
  })

  it('plays the last delivery reply after the score screen pauses the ride', () => {
    s.profile.deliveries = shiftSize - 1
    s.action()
    atGoal(s)
    s.action()
    atGoal(s)
    vi.advanceTimersByTime(500)
    const reply = vi.mocked(s.sound.dialogue).mockClear()
    reply.mockImplementation(() => {
      expect(s.screen).toBe('complete')
      expect(s.ride.paused).toBe(true)
    })
    s.action()
    expect(reply).toHaveBeenCalledExactlyOnceWith('delivery')
  })

  it.each([false, true])(
    'waits for the officer to arrive at a traffic stop (muted: %s)',
    (muted) => {
      if (muted) s.toggleSound()
      s.ride.officerArrived()
      for (let i = 0; i < fallLimit; i++) s.ride.impact('obstacle', 7)
      expect(s.ride.trafficStop).toBe(true)
      expect(s.sound.police).not.toHaveBeenCalled()
      s.ride.officerArrived()
      s.ride.finishStop()
      expect(s.sound.police).toHaveBeenCalledTimes(muted ? 0 : 1)
      expect(s.sound.dialogue).not.toHaveBeenCalled()
    },
  )
})
