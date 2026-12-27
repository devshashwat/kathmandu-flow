import { boundaryRing, isBoundary, reservesSpace } from './streetFurniture'
import { vendorSites } from './market'
import { segmentDistance } from '../map/model'
import type { Footprint } from './district'
import { replacesBuilding } from './landmarks'
import type { Street } from './landscape'
import { inside } from './vegetation'
import type { Point } from './geometry'
import type { Position } from './stories'

export type Ride = {
  impact: (kind: import('./impact').Hit, speed: number) => void
  ambience: (cars: number, walkers: number, footArea?: number) => void
  recovering?: boolean
  trafficStop?: boolean
  officerArrived: () => void
  finishStop: () => void
  goal?: Point
  handoff?: import('./deliverySites').Handoff
  position?: Position
  route?: Point[]
  report: (pos: Position, speedKph: number) => void
  paused: boolean
  brake: boolean
  lookBack?: boolean
  initialLook?: number
  highDetail?: boolean
  onResize?: (width: number, height: number) => void
  goldenHour?: boolean
  firstPerson?: boolean
  footfall?: (running: boolean) => void
  onFoot?: boolean
  running?: boolean
  cameraZoom?: (zoom: number) => void
  overview?: () => void
}

export function wrapAngle(angle: number) {
  return Math.atan2(Math.sin(angle), Math.cos(angle))
}

function approach(current: number, target: number, amount: number) {
  return current + Math.sign(target - current) * Math.min(amount, Math.abs(target - current))
}

export type Motion = {
  speed: number
  yaw: number
  steering: number
  lean: number
  braking: boolean
}

export function atRest(yaw = 0): Motion {
  return { speed: 0, yaw, steering: 0, lean: 0, braking: false }
}

// Speeds in m/s. Small integration steps keep collision probes close together
// even while uploading a new district to the GPU on a slower phone.
export function advance(
  m: Motion,
  seconds: number,
  steer: number,
  gas: number,
  brake: boolean,
  move: (dx: number, dz: number) => boolean,
) {
  if (seconds <= 0) return
  const steps = Math.ceil(seconds * 90)
  const dt = seconds / steps
  gas = Math.max(-1, Math.min(1, gas))
  steer = Math.max(-1, Math.min(1, steer))
  // Damp small thumb movements and straighten promptly when the stick is released.
  steer *= 0.6 + 0.4 * Math.abs(steer)
  for (let i = 0; i < steps; i++) {
    m.steering = approach(m.steering, steer, dt * (steer === 0 ? 13 : 5.8))
    const opposing = m.speed * gas < 0
    m.braking = brake || opposing
    const target = brake ? 0 : gas > 0 ? Math.min(20 * gas, 20 - 8 * m.steering ** 2) : gas * 4.4
    const acceleration = brake ? 17.5 : opposing ? 11 : gas === 0 ? 4.7 : gas < 0 ? 4.5 : 7.4
    m.speed = approach(m.speed, target, dt * acceleration)
    // At walking speed, let the rider plant a foot and pivot out of a tight alley.
    const absSpeed = Math.abs(m.speed)
    const rate = (1.96 - Math.min(1, absSpeed / 20) * 1.02) * (m.speed < 0 ? -1 : 1)
    const turn = -m.steering * rate
    m.yaw = wrapAngle(m.yaw + turn * dt)
    const lean = Math.atan(turn * m.speed * 0.065) * 0.54
    m.lean += (lean - m.lean) * (1 - Math.exp(-dt * 9))
    if (m.speed !== 0 && !move(-Math.sin(m.yaw) * m.speed * dt, -Math.cos(m.yaw) * m.speed * dt)) {
      m.speed = 0
      m.braking = true
      break
    }
  }
}

// A small local spatial index serves both building collisions and camera probes.
// Occupancy uses actual footprint rings, leaving through-streets and courtyards open.
export function walls(rings: Point[][], landmark?: (x: number, z: number) => boolean) {
  const cells = new Map<
    number,
    { ring: Point[]; west: number; east: number; north: number; south: number }[]
  >()
  const key = (x: number, z: number) => Math.floor(x / 12) * 10000 + Math.floor(z / 12)
  for (const ring of rings) {
    if (ring.length < 3) continue
    let west = Infinity,
      east = -Infinity,
      north = Infinity,
      south = -Infinity
    for (const [x, z] of ring) {
      west = Math.min(west, x)
      east = Math.max(east, x)
      north = Math.min(north, z)
      south = Math.max(south, z)
    }
    // A single river polygon may span kilometres. Index only the active district.
    const entry = { ring, west, east, north, south }
    const limit = 26
    for (
      let i = Math.max(-limit, Math.floor(west / 12));
      i <= Math.min(limit, Math.floor(east / 12));
      i++
    )
      for (
        let j = Math.max(-limit, Math.floor(north / 12));
        j <= Math.min(limit, Math.floor(south / 12));
        j++
      ) {
        const k = i * 10000 + j
        const list = cells.get(k)
        if (list) list.push(entry)
        else cells.set(k, [entry])
      }
  }
  function solid(x: number, z: number) {
    return !!cells
      .get(key(x, z))
      ?.some(
        (r) => x >= r.west && x <= r.east && z >= r.north && z <= r.south && inside([x, z], r.ring),
      )
  }
  function blocked(x: number, z: number) {
    return (
      !!landmark?.(x, z) ||
      solid(x, z) ||
      solid(x + 0.4, z) ||
      solid(x - 0.4, z) ||
      solid(x, z + 0.4) ||
      solid(x, z - 0.4)
    )
  }
  function cameraRange(x: number, z: number, a: number, range: number) {
    const dx = Math.sin(a),
      dz = Math.cos(a)
    for (let d = 0.35; d < range + 0.5; d += 0.35)
      if (blocked(x + d * dx, z + d * dz)) return Math.max(0.12, d - 0.56)
    return range
  }
  return { blocked, footBlocked: blocked, cameraRange }
}

// Retain the city’s mapped crossings while stopping the rider at the water’s
// edge. Only tall obstacles should shorten the camera boom.
export function districtObstacles(features: Footprint[], paths: Street[], origin: Point) {
  const buildings: Point[][] = [],
    water: Point[][] = []
  const streams: [Point, Point][] = []
  const lanes: [Point, Point, number][] = []
  for (const { kind, ring, width } of features) {
    if (kind === 'water') water.push(ring)
    if (isBoundary(kind) && ring.length === 2) buildings.push(boundaryRing(ring))
    if (kind === 'river' || kind === 'local' || kind === 'lane') {
      for (let i = 1; i < ring.length; i++) {
        const a = ring[i - 1],
          b = ring[i]
        if (segmentDistance([0, 0], a, b) > 285) continue
        if (kind === 'river') streams.push([a, b])
        else lanes.push([a, b, (width ?? (kind === 'local' ? 4.5 : 2)) / 2])
      }
    }
    if (kind !== 'building' || ring.length < 4) continue
    const n = ring.length - 1
    let cx = 0,
      cz = 0,
      area = 0
    for (let i = 0; i < n; i++) {
      cx += ring[i][0] / n
      cz += ring[i][1] / n
      area += ring[i][0] * ring[i + 1][1] - ring[i + 1][0] * ring[i][1]
    }
    if (Math.abs(area) >= 19 && Math.hypot(cx, cz) < 280 && !replacesBuilding(cx, cz, origin))
      buildings.push(ring)
  }
  const city = walls(buildings)
  const landmarks = walls([], (x, z) => replacesBuilding(x, z, origin, true))
  const ponds = walls(water)
  const stalls = walls(
    vendorSites(features.filter(reservesSpace), paths, origin).map((s) => s.ring),
  )
  const natural = (x: number, z: number) =>
    ponds.blocked(x, z) || streams.some(([a, b]) => segmentDistance([x, z], a, b) < 8.5)
  // Pedestrians do not use the rider's underpass exemptions. Clipping
  // paths here avoids scanning every mapped alley at every sample.
  const solid = (x: number, z: number) => city.blocked(x, z) || stalls.blocked(x, z)
  const footBlocked = (x: number, z: number) =>
    solid(x, z) || landmarks.blocked(x, z) || natural(x, z)
  function blocked(x: number, z: number) {
    // A context line never grants passage through a house or a wall.
    if (solid(x, z)) return true
    const water = natural(x, z)
    if (!water && !landmarks.blocked(x, z)) return false
    const p: Point = [x, z]
    // Keep mapped bridges and routes along the edges of landmark plazas open.
    if (paths.some((s) => s.segments.some(({ a, b }) => segmentDistance(p, a, b) < s.width * 0.5)))
      return false
    return !water || !lanes.some(([a, b, radius]) => segmentDistance(p, a, b) < radius)
  }
  function cameraRange(x: number, z: number, a: number, range: number) {
    return landmarks.cameraRange(x, z, a, city.cameraRange(x, z, a, range))
  }
  return { blocked, footBlocked, cameraRange }
}
