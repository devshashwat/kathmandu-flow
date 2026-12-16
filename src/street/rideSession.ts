import type { Road } from '../data'
import type { Position } from './stories'
import { createNavigation, rideStart, type RidePoint } from './navigation'
import {
  accept,
  fare,
  freshRide,
  gap,
  handoff,
  key,
  makeOffers,
  point,
  rank,
  restore,
  targetOf,
  titles,
  visit,
  type Job,
  type Progress,
  type Score,
  type Waypoint,
} from './dispatch'
import type { createView } from './view'
import type { Ride } from './riding'
import { RideSound } from './rideSound'

export type Page = 'ride' | 'map' | 'menu' | 'orders' | 'scores' | 'complete' | 'cancel' | 'help'
export class Session {
  nav: ReturnType<typeof createNavigation>
  profile: Progress
  view?: ReturnType<typeof createView>
  ride: Ride
  screen: Page = 'ride'
  offers: Job[] = []
  offerSeed = 0
  speed = 0
  sound = new RideSound()
  announcement = ''
  noticeTimer?: ReturnType<typeof setTimeout>
  score?: Score
  saving = true
  partial = false
  ready = false
  road = ''
  private lastTick = 0
  private lastPaint = 0
  private lastRoad?: RidePoint
  private lastRoute?: RidePoint
  private lastAutoSave = 0
  private lastDiscovery?: RidePoint
  private lastAction = -Infinity
  private buttons = new Set<string>()
  private stick = [0, 0]
  private lastSound = false
  private reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  render: () => void = () => {}
  constructor(roads: Road[]) {
    this.nav = createNavigation(roads)
    try {
      this.profile = restore(localStorage.getItem(key), this.nav.stops)
    } catch {
      this.profile = freshRide()
      this.saving = false
    }
    this.ride = {
      position: this.profile.pos,
      paused: true,
      brake: false,
      report: (pos, speed) => this.report(pos, speed),
    }
    this.road = this.nav.nearestRoad(point(this.profile.pos)).name
    this.refreshRoute()
    this.offers = makeOffers(this.nav, this.profile, 0)
  }
  get goal() {
    return targetOf(this.profile, this.nav.stops)
  }
  get remaining() {
    return this.goal ? gap(point(this.profile.pos), this.goal.point) : Infinity
  }
  get near() {
    return this.remaining <= 13
  }
  get slow() {
    return Math.abs(this.speed) <= 8
  }
  get offer() {
    return this.profile.intro && !this.goal
  }
  get bearing() {
    const p = this.profile.pos,
      path = this.ride.route ?? [],
      q = path.find((a) => gap(a, point(p)) > 10) ?? this.goal?.point
    return q ? p.yaw - Math.atan2(p.x - q[0], p.z - q[1]) : 0
  }
  refreshRoute() {
    const g = this.goal?.point
    this.lastRoute = point(this.profile.pos)
    this.ride.goal = g
    this.ride.route = g ? this.nav.route(this.lastRoute, g) : []
  }
  clock() {
    const now = performance.now()
    if (this.profile.active && !this.ride.paused) {
      this.profile.active.seconds += Math.max(0, (now - this.lastTick) / 1000)
      this.render()
    }
    this.lastTick = now
  }
  private report(pos: Position, speed: number) {
    const now = performance.now(),
      p = this.profile
    const stopped = speed === 0 && this.speed !== 0
    this.speed = speed
    const xy = point(pos)
    const meters = gap(xy, point(p.pos))
    if (!this.ride.paused && meters < 30) p.distance += meters
    p.pos = pos
    if (this.offer && gap(xy, point(rideStart)) > 75) this.profile.intro = false
    if (!this.lastRoad || gap(xy, this.lastRoad) > 15) {
      this.lastRoad = xy
      const n = this.nav.nearestRoad(xy)
      this.road = gap(n.point, xy) > 50 ? 'Kathmandu' : n.name
    }
    if (!this.lastDiscovery || gap(xy, this.lastDiscovery) > 5) {
      this.lastDiscovery = xy
      const stop = this.nav.stops.find((s) => gap(s.point, xy) < 18 && !p.visited.includes(s.id))
      if (stop && visit(p, stop.id) && stop.id !== this.goal?.id)
        this.toast(stop.name + ' discovered · +20 XP')
    }
    if (p.waypoint && this.near) {
      const dest = p.waypoint
      if (dest.id) visit(p, dest.id)
      this.toast('Reached ' + dest.name)
      delete p.waypoint
      this.refreshRoute()
      this.save()
    }
    if (this.goal && (!this.lastRoute || gap(xy, this.lastRoute) > 7)) this.refreshRoute()
    if (now - this.lastAutoSave > 4500) {
      this.lastAutoSave = now
      this.save()
    }
    if (
      stopped ||
      now - this.lastPaint > 84 ||
      (this.near && Math.abs(speed) < 2 && now - this.lastPaint > 45)
    ) {
      this.lastPaint = now
      this.sound.update(speed, p.sound && !this.ride.paused)
      this.render()
    }
  }
  toast(text: string) {
    clearTimeout(this.noticeTimer)
    this.announcement = text
    this.noticeTimer = setTimeout(() => {
      this.announcement = ''
      this.render()
    }, 3200)
    this.render()
  }
  save() {
    try {
      localStorage.setItem(key, JSON.stringify(this.profile))
      this.saving = true
    } catch {
      this.saving = false
    }
  }
  sync() {
    const idle = this.screen !== 'ride' || !this.ready || document.hidden
    this.clock()
    this.ride.paused = idle
    this.lastTick = performance.now()
    if (idle) this.clear()
    this.view?.traffic({ edges: ambient, paused: idle || this.reduced })
    this.view?.refresh()
    this.sound.update(this.speed, this.profile.sound && !idle)
    this.save()
    this.render()
  }
  open(page: Page) {
    if (!this.ready) return
    this.screen = page
    if (page === 'orders' && !this.profile.active)
      this.offers = makeOffers(this.nav, this.profile, this.offerSeed)
    this.sync()
  }
  back() {
    if (this.screen === 'cancel') this.open('orders')
    else this.open('ride')
  }
  skip() {
    this.profile.intro = false
    this.save()
    this.render()
  }
  take(job: Job) {
    if (this.profile.active) return
    this.lastTick = performance.now()
    accept(this.profile, job)
    this.refreshRoute()
    this.open('ride')
    this.soundCue(false)
  }
  waypoint(dest?: Waypoint) {
    if (this.profile.active) return
    this.profile.intro = false
    this.profile.waypoint = dest
    this.refreshRoute()
    this.open('ride')
  }
  cancel() {
    const p = this.profile
    p.chain = 0
    delete p.active
    this.offerSeed++
    this.refreshRoute()
    this.open('ride')
    this.toast('Order cancelled')
  }
  action() {
    if (this.screen !== 'ride' || !this.ready) return
    if (this.offer) return this.take(this.offers[0])
    const p = this.profile
    if (!p.active) return this.open('orders')
    if (!this.near) {
      this.open('orders')
      return
    }
    if (!this.slow) {
      this.toast('Brake near the marker to hand over')
      return
    }
    const now = performance.now()
    if (now - this.lastAction < 450) return
    this.lastAction = now
    this.clock()
    const before = rank(p.xp)
    const result = handoff(p, this.nav.stops, this.speed, Date.now())
    if (!result) return
    this.clear()
    this.refreshRoute()
    this.soundCue(!result.pickup)
    if (result.pickup) {
      this.toast('Collected · ' + this.goal?.name)
    } else {
      this.offerSeed++
      this.offers = makeOffers(this.nav, p, this.offerSeed)
      const level = rank(p.xp)
      const extras =
        level > before
          ? titles[level]
          : result.tip
            ? 'incl. ' + fare(result.tip) + ' tip'
            : '+' + result.xp + ' XP'
      this.toast('Delivered! +' + fare(result.amount) + ' · ' + extras)
      if (result.score) {
        this.score = result.score
        this.open('complete')
      }
    }
    this.save()
    this.view?.refresh()
    this.render()
  }
  recover() {
    const n = this.nav.nearestRoad(point(this.profile.pos))
    const path = this.ride.route ?? []
    const q = path.find((a) => gap(a, n.point) > 12)
    const yaw = q ? Math.atan2(n.point[0] - q[0], n.point[1] - q[1]) : n.yaw
    const pos = { x: n.point[0], z: n.point[1], yaw }
    this.clear()
    this.view?.recover(pos)
    this.profile.pos = pos
    this.speed = 0
    this.refreshRoute()
    this.open('ride')
    this.toast('Back on ' + n.name)
  }
  private soundCue(reward: boolean) {
    if (this.profile.sound) {
      this.sound.start()
      this.sound.cue(reward)
    }
    if (!this.reduced) navigator.vibrate?.(reward ? [45, 50, 45] : 30)
  }
  toggleSound() {
    this.profile.sound = !this.profile.sound
    if (this.profile.sound) {
      this.sound.start()
      this.sound.cue(false)
    }
    this.sound.update(this.speed, this.profile.sound && !this.ride.paused)
    this.save()
    this.render()
  }
  control(key: string, on: boolean) {
    if (on && this.ride.paused) return
    if (on) {
      this.buttons.add(key)
      if (!this.lastSound && this.profile.sound) {
        this.sound.start()
        this.lastSound = true
      }
    } else this.buttons.delete(key)
    this.input()
  }
  steer(x: number, y: number) {
    this.stick = [x, y]
    this.input()
  }
  clear() {
    this.buttons.clear()
    this.stick = [0, 0]
    this.input()
  }
  private input() {
    const down = (k: string) => this.buttons.has(k)
    const throttle = down('gas') ? -1 : down('reverse') ? 1 : this.stick[1]
    const horizontal = down('left') ? -1 : down('right') ? 1 : this.stick[0]
    this.ride.brake = down('brake')
    this.ride.lookBack = down('rear')
    this.view?.drive(horizontal, throttle)
  }
  teardown() {
    clearTimeout(this.noticeTimer)
    this.sound.close()
    this.view?.dispose()
    this.view = undefined
  }
}
const ambient: never[] = []
