import type { RidePoint, RideStop, createNavigation } from './navigation'
import { rideStart } from './navigation'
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
export const items = [
  'Steamed momo',
  'Masala tea',
  'Fresh sel roti',
  'Book parcel',
  'Flower bouquet',
  'Newari lunch',
  'Bakery box',
  'Photo prints',
  'Coffee beans',
  'Gift parcel',
]
export type Job = {
  item: string
  pickup: string
  drop: string
  pay: number
  limit: number
  distance: number
  picked: boolean
  seconds: number
}
export type Score = { name: string; money: number; seconds: number; onTime: number; at: number }
export type Waypoint = { name: string; point: RidePoint; id?: string }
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
export function makeOffers(nav: Navigation, p: Progress, seed: number): Job[] {
  const start = point(p.pos),
    stops = nav.stops
  const pool = [...stops].sort((a, b) => gap(start, a.point) - gap(start, b.point))
  const shops = pool.filter((s) => s.kind === 'shop')
  const used = new Set<string>()
  const jobs: Job[] = []
  for (let i = 0; i < 3; i++) {
    const introductory = !seed && !p.total && !i && gap(start, point(rideStart)) < 100
    const pickup = introductory
      ? stops.find((s) => s.id === 'momo')!
      : i === 0
        ? pool[0]
        : (shops.filter((s) => !used.has(s.id))[Math.min(3, i - 1 + (seed % 2))] ?? pool[i])
    const choices = stops
      .filter((s) => gap(pickup.point, s.point) > 95 && !used.has(s.id))
      .sort((a, b) => gap(a.point, pickup.point) - gap(b.point, pickup.point))
    if (i === 0 && !introductory) {
      const local = choices
        .slice(0, 9)
        .map((stop) => ({ stop, d: routeLength(nav.route(pickup.point, stop.point)) }))
        .sort((a, b) => a.d - b.d)
      // Prefer a new stop within a short detour so nearby orders take the rider
      // beyond the same pair of shops without forcing a long journey.
      const next = local.findIndex(
        ({ stop, d }) => d <= local[0].d + 400 && !p.visited.includes(stop.id),
      )
      if (next > 0) local.unshift(...local.splice(next, 1))
      choices.splice(0, local.length, ...local.map((item) => item.stop))
    }
    const drop = introductory
      ? stops.find((s) => s.id === 'campus')!
      : (choices[Math.min(choices.length - 1, i === 0 ? 0 : (i === 1 ? 3 : 8) + (seed % 3))] ??
        pool.at(-1)!)
    used.add(drop.id)
    used.add(pickup.id)
    const length = (a: RidePoint, b: RidePoint) => Math.max(gap(a, b), routeLength(nav.route(a, b)))
    const trip = length(start, pickup.point) + length(pickup.point, drop.point)
    jobs.push({
      item: items[(seed + 3 * i + p.total) % items.length],
      pickup: pickup.id,
      drop: drop.id,
      pay: introductory ? 140 : Math.round((110 + Math.min(440, trip * 0.12)) / 5) * 5,
      limit: Math.ceil(50 + trip / 6.2),
      distance: trip,
      picked: false,
      seconds: 0,
    })
  }
  return jobs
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
  return j ? stops.find((s) => s.id === (j.picked ? j.drop : j.pickup)) : p.waypoint
}
export function handoff(p: Progress, stops: RideStop[], speed: number, now: number) {
  const job = p.active,
    goal = targetOf(p, stops)
  if (!goal || !job || gap(point(p.pos), goal.point) > 13 || Math.abs(speed) > 8) return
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
