import type { RidePoint, RideStop, createNavigation } from './navigation'
import { rideStart } from './navigation'
import { restaurants, sites, address, type Handoff } from './deliverySites'
import type { Position } from './stories'

type Navigation = ReturnType<typeof createNavigation>
export const shiftSize = 5
export const fare = (n: number) => 'रु ' + n.toLocaleString('en-IN')
export const meters = (n: number) =>
  n >= 1000 ? (n / 1000).toFixed(1) + ' km' : Math.round(n) + ' m'
export const elapsed = (n: number) =>
  Math.floor(n / 60) + ':' + String(Math.max(0, Math.floor(n % 60))).padStart(2, '0')
export const point = (p: Position): RidePoint => [p.x, p.z]
export const gap = (a: RidePoint, b: RidePoint) => Math.hypot(a[0] - b[0], a[1] - b[1])
export function routeLength(path: RidePoint[]) {
  return path.reduce((n, p, i) => (i ? n + gap(path[i - 1], p) : 0), 0)
}
export const titles = [
  'New rider',
  'City courier',
  'Street specialist',
  'Valley veteran',
  'Kathmandu legend',
]
export const rank = (xp: number) => Math.min(titles.length - 1, Math.floor(xp / 400))
export const items = Object.values(restaurants).map(([, item]) => item)
export const handoffRadius = 9
export const minDeliveryGap = 1250
export type Job = {
  item: string
  pickup: string
  drop: string
  house: number
  unit: number
  deliveryDistance: number
  pay: number
  limit: number
  distance: number
  picked: boolean
  seconds: number
}
export type Score = { name: string; money: number; seconds: number; onTime: number; at: number }
export type Waypoint = { name: string; point: RidePoint; id?: string; handoff?: Handoff }
export type Progress = {
  pos: Position
  name: string
  total: number
  lifetime: number
  xp: number
  visited: string[]
  deliveries: number
  money: number
  seconds: number
  onTime: number
  chain: number
  bestChain: number
  scores: Score[]
  distance: number
  active?: Job
  waypoint?: Waypoint
  intro: boolean
  repairs?: number
  sound: boolean
}
export const key = 'kathmandu-flow.rider.v1'
export const freshRide = (): Progress => ({
  pos: { ...rideStart },
  name: 'Sujan',
  total: 0,
  lifetime: 0,
  xp: 0,
  visited: [],
  deliveries: 0,
  money: 0,
  seconds: 0,
  onTime: 0,
  chain: 0,
  bestChain: 0,
  scores: [],
  distance: 0,
  intro: true,
  sound: true,
})
function validPoint(p: RidePoint) {
  return (
    Array.isArray(p) &&
    p.length === 2 &&
    p.every(Number.isFinite) &&
    p[0] > -4300 &&
    p[0] < 5400 &&
    p[1] > -4600 &&
    p[1] < 4800
  )
}
const cash = (n: number) => Number.isFinite(n) && n >= 0 && n < 1e10
export function restore(raw: string | null, stops: RideStop[]): Progress {
  try {
    if (!raw || raw.length > 65000) return freshRide()
    const p: Progress = JSON.parse(raw)
    if (
      !p.pos ||
      !validPoint(point(p.pos)) ||
      !Number.isFinite(p.pos.yaw) ||
      typeof p.name !== 'string' ||
      !p.name.trim() ||
      p.name.length > 20 ||
      ![
        p.total,
        p.lifetime,
        p.xp,
        p.deliveries,
        p.money,
        p.seconds,
        p.onTime,
        p.chain,
        p.bestChain,
        p.distance,
      ].every(cash) ||
      !Number.isInteger(p.deliveries) ||
      p.deliveries >= shiftSize ||
      !Array.isArray(p.visited) ||
      !Array.isArray(p.scores) ||
      !p.scores.every(
        (s) =>
          s && typeof s.name === 'string' && [s.money, s.seconds, s.onTime, s.at].every(cashDate),
      )
    )
      return freshRide()
    const ids = new Set(stops.map((s) => s.id))
    p.visited = [...new Set(p.visited.filter((id) => ids.has(id)))]
    const a = p.active
    if (
      a &&
      (!ids.has(a.pickup) ||
        !ids.has(a.drop) ||
        !restaurants[a.pickup] ||
        !sites[a.pickup]?.length ||
        !Number.isInteger(a.house) ||
        !sites[a.drop]?.[a.house] ||
        !Number.isInteger(a.unit) ||
        !cash(a.deliveryDistance) ||
        typeof a.picked !== 'boolean' ||
        !items.includes(a.item) ||
        ![a.pay, a.limit, a.distance, a.seconds].every(cash))
    )
      delete p.active
    if (
      p.waypoint &&
      (!validPoint(p.waypoint.point) || typeof p.waypoint.name !== 'string' || p.active)
    )
      delete p.waypoint
    return p
  } catch {
    return freshRide()
  }
}
function cashDate(n: number) {
  return Number.isFinite(n) && n >= 0 && n < 1e14
}
export function makeOffers(
  nav: Navigation,
  p: Progress,
  seed: number,
  random = Math.random,
): Job[] {
  const start = point(p.pos)
  const used = new Set<string>()
  const length = (a: RidePoint, b: RidePoint) => Math.max(gap(a, b), routeLength(nav.route(a, b)))
  // Pick from nearby counters by actual travel distance, including one-way streets.
  const shops = Object.keys(restaurants)
    .filter((id) => sites[id]?.length)
    .map((id) => ({ id, site: sites[id][0] }))
    .sort((a, b) => gap(start, a.site.road) - gap(start, b.site.road))
    .slice(0, 7)
    .map((shop) => ({ ...shop, toShop: length(start, shop.site.road) }))
    .sort((a, b) => a.toShop - b.toShop)
  const homes = nav.stops
    .filter((s) => s.kind === 'district')
    .flatMap((s) => (sites[s.id] ?? []).map((site, house) => ({ id: s.id, site, house })))
  return Array.from({ length: 3 }, (_, i) => {
    const { id: pickup, site, toShop } = shops[(i + (seed % 3)) % shops.length]
    // A detour around a one-way block can't make a nearby house qualify.
    const choices = homes
      .filter((h) => !used.has(h.id) && gap(site.curb, h.site.curb) >= minDeliveryGap)
      .sort((a, b) => gap(a.site.curb, site.curb) - gap(b.site.curb, site.curb))
    const count = Math.min(choices.length, 10 + i * 9)
    const dest = choices[Math.floor(random() * count)]
    used.add(dest.id)
    const deliveryDistance = length(site.road, dest.site.road) + gap(dest.site.road, dest.site.curb)
    const trip = toShop + gap(site.road, site.curb) + deliveryDistance
    return {
      item: restaurants[pickup][1],
      pickup,
      drop: dest.id,
      house: dest.house,
      unit: 10 + Math.floor(random() * 189),
      deliveryDistance,
      pay: Math.round((110 + trip * 0.12) / 5) * 5,
      limit: Math.ceil(55 + trip / 6.2),
      distance: trip,
      picked: false,
      seconds: 0,
    }
  })
}
export function visit(p: Progress, id: string) {
  if (p.visited.includes(id)) return false
  p.visited.push(id)
  p.xp += 20
  return true
}
export function accept(p: Progress, j: Job) {
  if (p.active) return
  p.active = { ...j, seconds: 0, picked: false }
  p.intro = false
  delete p.waypoint
}
export function targetOf(p: Progress, stops: RideStop[]): Waypoint | undefined {
  const j = p.active
  if (!j) return p.waypoint
  const id = j.picked ? j.drop : j.pickup
  const site = sites[id][j.picked ? j.house : 0]
  const label = j.picked ? 'No. ' + j.unit : restaurants[id][0]
  return {
    id,
    point: site.curb,
    name: j.picked ? address(stops, id, j.unit) : label,
    handoff: { site, label, variant: j.unit, kind: j.picked ? 'drop' : 'pickup' },
  }
}
export function handoff(p: Progress, stops: RideStop[], speed: number, now: number) {
  const job = p.active,
    goal = targetOf(p, stops)
  if (!goal || !job || gap(point(p.pos), goal.point) > handoffRadius || Math.abs(speed) > 8) return
  if (goal.id) visit(p, goal.id)
  if (!job.picked) {
    job.picked = true
    return { pickup: true as const }
  }
  const timely = job.seconds <= job.limit
  p.chain = timely ? p.chain + 1 : 0
  p.bestChain = Math.max(p.bestChain, p.chain)
  const tip = timely ? 25 + Math.min(5, p.chain) * 10 : 0
  const xp = timely ? 100 : 60
  const repair = Math.min(p.repairs ?? 0, job.pay + tip)
  if (repair) p.repairs = (p.repairs ?? 0) - repair
  const amount = job.pay + tip - repair
  p.xp += xp
  p.total++
  p.deliveries++
  p.lifetime += amount
  p.money += amount
  if (timely) p.onTime++
  p.seconds += job.seconds
  delete p.active
  let score: Score | undefined
  if (p.deliveries === shiftSize) {
    score = { name: p.name, money: p.money, seconds: p.seconds, onTime: p.onTime, at: now }
    p.scores = [score, ...p.scores]
      .sort((a, b) => b.money - a.money || a.seconds - b.seconds || b.at - a.at)
      .slice(0, 50)
    p.deliveries = p.money = p.seconds = p.onTime = 0
  }
  return { pickup: false as const, amount, tip, xp, score, repair }
}
