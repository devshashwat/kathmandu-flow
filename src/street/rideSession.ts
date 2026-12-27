import { fallLimit, consequence, type Hit } from './impact'
import type { Road } from '../data'
import type { Position } from './stories'
import { exploreStarts, startPosition, type StartId } from './deliverySites'
import { createNavigation, type RidePoint } from './navigation'
import {
  accept,
  fare,
  freshRide,
  gap,
  handoff,
  handoffRadius,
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
import { RideSound, type Dialogue } from './rideSound'

export type Page =
  | 'ride'
  | 'map'
  | 'menu'
  | 'settings'
  | 'orders'
  | 'scores'
  | 'complete'
  | 'cancel'
  | 'help'
  | 'ended'
  | 'restart'
  | 'end'
export class Session {
  nav: ReturnType<typeof createNavigation>
  profile: Progress
  view?: ReturnType<typeof createView>
  ride: Ride
  screen: Page = 'ride'
  started = false
  private origin?: RidePoint
  private startName?: string
  onRestart = () => {}
  start(id: StartId, explore: boolean) {
    this.started = true
    this.ride.onFoot = explore
    this.ride.goldenHour = explore
    this.startName = explore ? exploreStarts.find(([key]) => key === id)?.[1] : undefined
    this.ride.initialLook = id === 'pashupatinath' ? 0.26 : 0
    this.profile.intro = !explore
    this.unlock()
    this.profile.pos = startPosition(id)
    if (explore && id === 'durbar-square') this.profile.pos.yaw = -2.02
    this.origin = point(this.profile.pos)
    this.ride.position = this.profile.pos
    this.road = this.nav.nearestRoad(this.origin).name
    this.offers = makeOffers(this.nav, this.profile, 0)
    this.refreshRoute()
    if (explore && this.profile.sound) this.sound.cue(false)
    this.render()
  }
  testSound() {
    this.profile.sound = true
    this.sound.mute(false)
    this.sound.test()
    this.mix()
    this.save()
    this.render()
  }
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
  private nextOffer = 0
  crashes = 0
  gameOver = false
  private throttle = false
  private crash(kind: Hit, velocity: number) {
    if (this.ride.trafficStop) return
    const { hard, fee, delay } = consequence(kind, velocity)
    if (this.profile.sound) this.sound.crash(hard)
    if (!hard) return
    this.clear()
    this.crashes++
    const p = this.profile
    p.chain = 0
    const paid = Math.min(p.money, fee)
    p.money -= paid
    p.repairs = (p.repairs ?? 0) + fee - paid
    if (p.active) p.active.seconds += delay
    if (this.crashes >= fallLimit) {
      this.ride.trafficStop = true
      this.ride.recovering = true
      this.nextOffer = 0
      this.speed = 0
      clearTimeout(this.noticeTimer)
      this.announcement = ''
      this.ride.route = undefined
      this.ride.goal = undefined
      this.mix()
      this.render()
    } else
      this.toast(
        (kind === 'pedestrian'
          ? 'Pedestrian hit'
          : kind === 'vehicle'
            ? 'Collision'
            : 'Bike down') +
          ' · ' +
          fare(fee) +
          ' repair' +
          (p.active ? ' · +' + delay + 's' : ''),
      )
    if (!this.reduced) navigator.vibrate?.([90, 50, 150])
  }
  unlock() {
    if (!this.profile.sound) return
    this.sound.start()
    if (!this.lastSound) {
      this.lastSound = true
      if (this.offer) this.sound.phone()
    }
  }
  private mix() {
    this.sound.update(
      this.speed,
      this.profile.sound && !this.ride.paused && !this.ride.recovering,
      this.ride.brake,
      this.throttle,
      this.onFoot,
    )
  }

  private reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  render: () => void = () => {}
  constructor(roads: Road[]) {
    this.nav = createNavigation(roads)
    try {
      const volume = localStorage.getItem(key + '.engine')
      if (volume !== null) this.sound.setEngineVolume(Number(volume))
      const street = localStorage.getItem(key + '.street')
      if (street !== null) this.sound.setStreetVolume(Number(street))
      const music = localStorage.getItem(key + '.music')
      if (music !== null) this.sound.setMusicVolume(Number(music))
      const prior = restore(
        localStorage.getItem(key + '.scores') ?? localStorage.getItem(key),
        this.nav.stops,
      )
      this.profile = {
        ...freshRide(),
        scores: prior.scores,
        sound: localStorage.getItem(key + '.mute') !== '1',
      }
    } catch {
      this.profile = freshRide()
      this.saving = false
    }
    this.ride = {
      position: this.profile.pos,
      paused: true,
      onResize: (width, height) => {
        this.resolution = width + ' × ' + height
        if (this.screen === 'settings') this.render()
      },
      cameraZoom: (zoom) => {
        const aerial = zoom < 0.56
        const leaveFirstPerson = this.ride.firstPerson && zoom < 1
        if (this.aerial === aerial && !leaveFirstPerson) return
        if (leaveFirstPerson) this.ride.firstPerson = false
        this.aerial = aerial
        this.render()
      },
      overview: () => this.open('map', true),
      brake: false,
      officerArrived: () => {
        if (this.ride.trafficStop && this.profile.sound) this.sound.police()
      },
      finishStop: () => {
        if (!this.ride.trafficStop || this.gameOver) return
        this.gameOver = true
        this.sync()
      },
      impact: (kind, speed) => this.crash(kind, speed),
      footfall: (running) => this.sound.step(running),
      ambience: (cars, people, footArea) => this.sound.ambient(cars, people, footArea),
      report: (pos, speed) => this.report(pos, speed),
    }
    this.sound.onChange = () => this.render()
  }
  aerial = false
  runLocked = false
  get onFoot() {
    return !!this.ride.onFoot
  }
  togglePerspective() {
    if (!this.onFoot || this.ride.paused) return
    this.ride.firstPerson = !this.ride.firstPerson
    this.view?.centerWalk()
    this.render()
  }
  resolution = ''
  toggleDetail() {
    this.ride.highDetail = !this.ride.highDetail
    this.view?.resize()
  }
  toggleLighting() {
    this.ride.goldenHour = !this.ride.goldenHour
    this.view?.refresh()
    this.render()
  }
  toggleRun() {
    if (!this.onFoot || this.ride.paused) return
    this.runLocked = !this.runLocked
    this.input()
    this.render()
  }
  switchMode() {
    if (!this.ready || this.profile.active || this.ride.recovering || this.ride.trafficStop) return
    this.profile.intro = false
    this.nextOffer = 0
    this.speed = 0
    this.runLocked = false
    this.ride.firstPerson = false
    this.ride.onFoot = !this.onFoot
    this.clear()
    this.view?.recover(this.profile.pos)
    this.view?.aim()
    this.render()
  }
  get goal() {
    return targetOf(this.profile, this.nav.stops)
  }
  get remaining() {
    return this.goal ? gap(point(this.profile.pos), this.goal.point) : Infinity
  }
  get near() {
    return this.remaining <= (this.profile.active ? handoffRadius : 13)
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
    const goal = this.goal,
      g = goal?.point
    this.lastRoute = point(this.profile.pos)
    this.ride.goal = g
    this.ride.handoff = goal?.handoff
    const road = goal?.handoff?.site.road
    const route = g ? this.nav.route(this.lastRoute, road ?? g) : []
    if (g && road) route.push(g)
    this.ride.route = route
  }
  clock() {
    if (this.ride.trafficStop) return
    const now = performance.now()
    if (this.nextOffer && now > this.nextOffer && !this.ride.paused && !this.goal) {
      this.nextOffer = 0
      this.offers = makeOffers(this.nav, this.profile, this.offerSeed)
      this.profile.intro = true
      if (this.profile.sound) this.sound.phone()
      this.render()
    }
    if (this.profile.active && !this.ride.paused) {
      this.profile.active.seconds += Math.max(0, (now - this.lastTick) / 1000)
      this.render()
    }
    this.lastTick = now
  }
  private report(pos: Position, speed: number) {
    if (this.ride.trafficStop) return
    const now = performance.now(),
      p = this.profile
    const stopped = speed === 0 && this.speed !== 0
    this.speed = speed
    const xy = point(pos)
    const meters = gap(xy, point(p.pos))
    if (!this.ride.paused && meters < 30) p.distance += meters
    if (this.origin && gap(xy, this.origin) > 10) this.ride.initialLook = 0
    this.ride.position = p.pos = pos
    if (this.offer && !this.offerSeed && this.origin && gap(xy, this.origin) > 75)
      this.profile.intro = false
    if (!this.lastRoad || gap(xy, this.lastRoad) > 15) {
      this.lastRoad = xy
      const n = this.nav.nearestRoad(xy)
      this.road =
        this.startName && this.origin && gap(xy, this.origin) < 75
          ? this.startName
          : gap(n.point, xy) > 50
            ? 'Kathmandu'
            : n.name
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
      this.mix()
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
      const stored = restore(localStorage.getItem(key + '.scores'), this.nav.stops)
      const scores = [
        ...new Map([...stored.scores, ...this.profile.scores].map((s) => [s.at, s])).values(),
      ]
        .sort((a, b) => b.money - a.money || a.seconds - b.seconds || b.at - a.at)
        .slice(0, 50)
      this.profile.scores = scores
      localStorage.setItem(key + '.scores', JSON.stringify({ ...freshRide(), scores }))
      localStorage.setItem(key + '.engine', String(this.sound.engineVolume))
      localStorage.setItem(key + '.street', String(this.sound.streetVolume))
      localStorage.setItem(key + '.music', String(this.sound.musicVolume))
      localStorage.setItem(key + '.mute', this.profile.sound ? '0' : '1')
      this.saving = true
    } catch {
      this.saving = false
    }
  }
  sync() {
    const idle = this.gameOver || this.screen !== 'ride' || !this.ready || document.hidden
    this.clock()
    this.ride.paused = idle
    this.lastTick = performance.now()
    if (idle) this.clear()
    this.view?.traffic({ edges: ambient, paused: idle || this.reduced })
    this.view?.refresh()
    this.mix()
    this.save()
    this.render()
  }
  restart() {
    this.save()
    this.onRestart()
  }
  wholeCity = false
  open(page: Page, wholeCity = false) {
    if (this.ride.trafficStop || this.screen === 'ended') return
    if (page === 'orders' && this.profile.sound) this.sound.phone()
    if (!this.ready) return
    if (this.screen === 'map' && page === 'ride') this.view?.aim()
    this.wholeCity = wholeCity
    this.screen = page
    if (page === 'orders' && !this.profile.active)
      this.offers = makeOffers(this.nav, this.profile, this.offerSeed)
    this.sync()
  }
  back() {
    if (this.screen === 'end' || this.screen === 'restart' || this.screen === 'settings')
      return this.open('menu')
    if (this.screen === 'cancel') this.open('orders')
    else this.open('ride')
  }
  skip() {
    this.nextOffer = 0
    this.profile.intro = false
    this.save()
    this.render()
  }
  take(job: Job) {
    this.nextOffer = 0
    if (this.profile.active) return
    if (this.onFoot) this.switchMode()
    this.lastTick = performance.now()
    accept(this.profile, job)
    this.refreshRoute()
    this.open('ride')
    this.soundCue('accept')
  }
  waypoint(dest?: Waypoint) {
    this.nextOffer = 0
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
    if (this.screen !== 'ride' || !this.ready || this.ride.recovering) return
    if (this.offer) return this.take(this.offers[0])
    const p = this.profile
    if (!p.active) return this.open(this.onFoot ? 'map' : 'orders')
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
    if (result.pickup) {
      this.toast('Collected · ' + this.goal?.name)
    } else {
      this.nextOffer = performance.now() + 6500
      this.offerSeed++
      this.offers = makeOffers(this.nav, p, this.offerSeed)
      const level = rank(p.xp)
      const extras =
        level > before
          ? titles[level]
          : result.tip
            ? 'incl. ' + fare(result.tip) + ' tip'
            : '+' + result.xp + ' XP'
      this.toast(
        'Delivered! +' +
          fare(result.amount) +
          ' · ' +
          (result.repair ? fare(result.repair) + ' repairs deducted' : extras),
      )
      if (result.score) {
        this.score = result.score
        this.open('complete')
      }
    }
    this.soundCue(result.pickup ? 'pickup' : 'delivery')
    this.save()
    this.view?.refresh()
    this.render()
  }
  recover() {
    if (this.ride.recovering) {
      this.back()
      return
    }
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
  private soundCue(event: Dialogue) {
    if (this.profile.sound) {
      this.sound.start()
      this.sound.dialogue(event)
    }
    if (!this.reduced) navigator.vibrate?.(event === 'delivery' ? [45, 50, 45] : 30)
  }
  engineLevel(value: number) {
    this.sound.setEngineVolume(value)
    this.save()
    this.render()
  }
  streetLevel(value: number) {
    this.sound.setStreetVolume(value)
    this.save()
    this.render()
  }
  musicLevel(value: number) {
    this.sound.setMusicVolume(value)
    this.save()
    this.render()
  }
  toggleSound() {
    this.profile.sound = !this.profile.sound
    this.sound.mute(!this.profile.sound)
    if (this.profile.sound) {
      this.sound.start()
      this.sound.cue(false)
    }
    this.mix()
    this.save()
    this.render()
  }
  control(key: string, on: boolean) {
    if (on && (this.ride.paused || this.ride.recovering)) return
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
    if (this.ride.recovering || this.ride.paused) return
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
    this.ride.running = this.onFoot && (this.runLocked || down('run'))
    this.ride.brake = !this.onFoot && down('brake')
    this.ride.lookBack = down('rear')
    this.throttle = throttle < 0
    this.mix()
    this.view?.drive(
      horizontal,
      throttle,
      this.onFoot ? Number(down('turnRight')) - Number(down('turnLeft')) : 0,
    )
  }
  teardown() {
    clearTimeout(this.noticeTimer)
    this.sound.close()
    this.view?.dispose()
    this.view = undefined
  }
}
const ambient: never[] = []
