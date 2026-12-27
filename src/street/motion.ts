import { streetDogs, maxDogs } from './dogs'
import { citySignals } from './citySignals'
import { trafficFit } from './trafficFit'
import { Contacts, collapse } from './impact'
import {
  DataTexture,
  DoubleSide,
  DynamicDrawUsage,
  Group,
  InstancedMesh,
  LinearFilter,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PlaneGeometry,
} from 'three'
import { Batch, rng, type Point } from './geometry'
import type { Footprint } from './district'
import { footTraffic, walkStep } from './footTraffic'
import { chooseVehicle, fleet, fleetMaterial } from './fleet'
import type { Street } from './landscape'
import type { EdgeAssignment } from '../core/types'

// Soft contact shadows use a single draw call, including on phones. They can move
// independently of the cached scene without recomputing the city's shadow map.
function contactShadows(capacity: number) {
  const size = 32
  const pixels = new Uint8Array(size * size * 4)
  for (let i = 0; i < size * size; ++i) {
    const x = (((i % size) + 0.5) / size) * 2 - 1
    const z = ((Math.floor(i / size) + 0.5) / size) * 2 - 1
    const falloff = Math.max(0, 1 - x ** 4 - z ** 4)
    pixels[4 * i + 3] = 148 * falloff ** 2
  }
  const map = new DataTexture(pixels, size, size)
  map.magFilter = LinearFilter
  map.needsUpdate = true
  const material = new MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  return new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material, capacity)
}

function pedestrian(color: string, style: number) {
  const b = new Batch()
  const hair = '#2d2423'
  const skin = ['#ab7250', '#955837', '#c98d61', '#af6c48'][style]
  b.drum(0, style % 2 ? 0.81 : 0.61, 0, 0.208, 0.182, style % 2 ? 0.6 : 0.8, color, 7)
  b.drum(0, 1.39, 0, 0.078, 0.08, 0.14, skin, 6)
  b.drum(0.025, 1.47, 0, 0.098, 0.132, 0.186, skin, 7)
  b.drum(0.01, 1.63, 0, 0.144, 0.096, 0.09, hair, 7)
  for (const side of [-1, 1]) b.box(0.134, 1.578, side * 0.049, 0.021, 0.014, 0.03, hair)
  b.box(-0.078, 1.586, 0, 0.099, 0.16, 0.196, hair)
  if (style % 2) {
    b.box(-0.18, 1.162, 0, 0.172, 0.392, 0.28, '#4a3831')
    b.box(-0.265, 1.093, 0, 0.058, 0.161, 0.241, '#705546')
  } else {
    b.drum(0, 1.338, 0, 0.201, 0.151, 0.096, '#b2393c', 7)
    b.box(-0.18, 1.13, 0.045, 0.074, 0.416, 0.128, '#b2393c')
  }
  return b.geometry()
}

const maxPeoplePerStyle = 180
const maxVehiclesPerStyle = 240

export function movingScene(
  paths: Street[],
  edges: readonly EdgeAssignment[],
  closed?: string,
  ground: (x: number, z: number) => number = () => 0,
  origin?: Point,
  ride = false,
  features: Footprint[] = [],
  blocked?: (x: number, z: number) => boolean,
) {
  const group = new Group()
  const signals = citySignals(features, paths, ground, origin, ride, blocked)
  group.add(signals.group)
  const byId = new Map(edges.map((e) => [e.id, e]))

  const body = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  const dummy = new Object3D()
  const vehicleBody = fleetMaterial()
  const vehicles = (ride || (import.meta.env.DEV && edges.length) ? fleet() : []).map(
    (geometry) => {
      geometry.computeBoundingBox()
      return new InstancedMesh(geometry, vehicleBody, maxVehiclesPerStyle)
    },
  )
  const birds = [-1, 1].map((sign) => {
    const b = new Batch()
    b.quad(
      [-0.27, 0, 0],
      [0.25, 0, 0],
      [0.29, 0.17, 0.59 * sign],
      [-0.12, 0.14, 0.59 * sign],
      '#32303a',
    )
    b.quad(
      [-0.12, 0.14, 0.59 * sign],
      [0.29, 0.17, 0.59 * sign],
      [-0.29, 0, 1.08 * sign],
      [-0.29, 0, 1.08 * sign],
      '#262732',
    )
    if (sign < 0) {
      b.box(0, 0, 0, 0.61, 0.117, 0.143, '#333338')
      b.box(0.284, 0.046, 0, 0.143, 0.135, 0.133, '#423e3b')
      b.quad([-0.22, 0, -0.055], [-0.5, 0, -0.161], [-0.5, 0, 0.161], [-0.22, 0, 0.055], '#262732')
    }
    return new InstancedMesh(b.geometry(), body, 9)
  })
  group.add(...vehicles, ...birds)
  const { walkers, crossings } = footTraffic(paths, features, origin, blocked, ride)
  const people = ['#b9364e', '#354361', '#efaf45', '#487f74'].map(
    (color, i) => new InstancedMesh(pedestrian(color, i), body, maxPeoplePerStyle),
  )
  // Each pair of limbs shares the same pivot geometry across all outfits.
  const capacity = maxPeoplePerStyle * people.length
  const leg = new Batch()
  // Thighs and shins share one draw call. Each segment pivots at its top.
  const bone = 0.403
  leg.drum(0, -bone - 0.026, 0, 0.072, 0.087, bone + 0.05, '#373746', 6)
  const legs = new InstancedMesh(leg.geometry(), body, capacity * 4)
  const shoe = new Batch()
  shoe.box(0.046, -0.003, 0, 0.237, 0.105, 0.136, '#27252a')
  shoe.box(0.046, -0.054, 0, 0.24, 0.022, 0.142, '#c5bbac')
  const feet = new InstancedMesh(shoe.geometry(), body, capacity * 2)
  const arm = new Batch()
  arm.box(0, -0.15, 0, 0.12, 0.376, 0.126, '#3c3e48')
  arm.box(0.029, -0.41, 0, 0.101, 0.191, 0.102, '#b67a52')
  arm.box(0.087, -0.555, 0, 0.112, 0.133, 0.101, '#b67a52')
  const arms = new InstancedMesh(arm.geometry(), body, capacity * 2)
  const dogs = streetDogs(ride ? walkers : [], body, paths, blocked)
  const shadow = contactShadows(capacity + vehicles.length * maxVehiclesPerStyle + maxDogs)
  const actors = [...vehicles, ...people, legs, feet, arms, shadow, ...dogs.meshes]
  group.add(...people, legs, feet, arms, shadow, ...dogs.meshes)
  for (const actor of [...actors, ...birds]) {
    actor.frustumCulled = false
    actor.instanceMatrix.setUsage(DynamicDrawUsage)
  }
  function shade(length: number, width: number) {
    dummy.scale.set(length, 1, width)
    dummy.updateMatrix()
    shadow.setMatrixAt(shadow.count++, dummy.matrix)
    dummy.scale.setScalar(1)
  }
  const clearance = trafficFit(features)
  const lanes = []
  for (const s of paths) {
    if (!vehicles.length || s.road.id === closed) continue
    const marks = crossings.filter((m) => m.path === s)
    for (const [index, id] of s.road.flowEdgeIds.entries()) {
      const e = byId.get(id)
      // Ambient game vehicles use an illustrative cadence, independent of
      // the optional traffic-model assignments in the archived playground.
      if (!ride && (!e?.travelTimeSeconds || e.closed || e.flowPcuPerHour < 1)) continue
      const random = rng((s.road.osmWayId ?? 332) * 17 + index * 8849)
      const reverse = index === 1
      const count =
        s.road.direction === 'one-way' ? s.laneCount : Math.max(1, Math.floor(s.laneCount / 2))
      for (let lane = 0; lane < count; lane++) {
        const offset = (reverse ? -1 : 1) * (((lane + 0.5) * s.width) / s.laneCount - s.width / 2)
        const amount = ride
          ? Math.round(s.length / (62 + 22 * random()))
          : Math.min(
              Math.floor(s.length / 7),
              Math.max(1, Math.round((e!.flowPcuPerHour * e!.travelTimeSeconds!) / 3600 / count)),
            )
        if (!amount) continue
        const gap = s.length / amount
        const room = clearance(s, offset)
        const cars = []
        for (let j = 0; j < amount; j++) {
          let model = chooseVehicle(random, s.width < 6 ? 10 : gap, lane)
          let travel = room(vehicles[model].geometry.boundingBox!)
          // Replace oversized traffic with a motorbike only when the smaller
          // model also fits the full path. Keep the random phase independent.
          const side = random() - 0.5
          const shift = (j + random() * 0.22) * gap
          if (travel < 0) {
            model = side < 0 ? 8 : 9
            travel = room(vehicles[model].geometry.boundingBox!)
          }
          if (travel < 0) continue
          const bias = side * travel * (travel > 1.3 ? 0.74 : 0.34)
          cars.push({ model, bias, travel, wait: 0, hold: 0, shift })
        }
        if (!cars.length) continue
        lanes.push({
          marks,
          s,
          cars,
          offset,
          reverse,
          speed: ride
            ? Math.min(s.width < 5 ? 3.5 : 12, s.road.speedKph / 3.6) * (0.68 + random() * 0.26)
            : (s.length / e!.travelTimeSeconds!) * (0.92 + lane * 0.08),
          start: random() * s.length,
        })
      }
    }
  }
  const traffic = lanes
  const contacts = new Contacts()
  let previousRider: Point | undefined
  let previous = 0,
    age = 0
  function update(time: number, rider?: Point, lens?: Point, seconds = 0) {
    const dt = Math.max(0, Math.min(0.16, time - previous))
    previous = time
    age += seconds
    signals.update(time)
    contacts.clear()
    let nearbyCars = 0,
      nearbyPeople = 0
    const [rx, rz] = rider ?? [0, 0]
    for (const actor of actors) actor.count = 0
    // Check both directions before anyone steps off the kerb. Once a
    // person commits, approaching vehicles yield until they reach safety.
    for (const mark of crossings) {
      mark.occupied = false
      const d = Math.hypot(mark.x - rx, mark.z - rz)
      const closing =
        previousRider && dt > 0
          ? (Math.hypot(mark.x - previousRider[0], mark.z - previousRider[1]) - d) / dt
          : 0
      mark.busy = !!rider && d < Math.max(14, 4 + closing * 3)
    }
    // A freshly populated district can put a stationary car directly over
    // the player. Omit those cars before building queues and collision bodies.
    if (rider && !previousRider) {
      for (const lane of traffic) {
        const { s, reverse, start, speed, offset } = lane
        lane.cars = lane.cars.filter((car) => {
          const d = (time * speed + start + car.shift) % s.length
          const p = s.at(reverse ? s.length - d : d)
          const lateral = offset + car.bias
          const dx = p.x - Math.sin(p.angle) * lateral - rx
          const dz = p.z + Math.cos(p.angle) * lateral - rz
          return Math.hypot(dx, dz) > vehicles[car.model].geometry.boundingBox!.max.x + 2
        })
      }
    }
    previousRider = rider
    for (const { marks, s, cars, reverse, speed, start } of traffic) {
      for (let i = 0; i < cars.length; i++) {
        const car = cars[i]
        const d = ((time - car.wait) * speed + start + car.shift) % s.length
        // Preserve order through a queue at a light, crossing or stopped rider.
        if (cars.length > 1) {
          const next = cars[(i + 1) % cars.length]
          const lead = ((time - next.wait) * speed + start + next.shift) % s.length
          const gap = (lead - d + s.length) % s.length
          const space =
            vehicles[car.model].geometry.boundingBox!.max.x -
            vehicles[next.model].geometry.boundingBox!.min.x
          if (gap < space + 1.5 + speed * dt) car.hold = Math.max(age + 0.2, car.hold)
        }
        const front = vehicles[car.model].geometry.boundingBox!.max.x + 1.5
        for (const mark of marks) {
          const gap = (reverse ? s.length - mark.along : mark.along) - d
          if (gap >= -front && gap < front + speed * 2.4) mark.busy = true
        }
      }
    }
    for (const state of walkers) {
      const since = age - state.fall
      const p = walkStep(state, dt, age)
      const { model, speed } = state
      const mesh = people[model]
      if (mesh.count >= maxPeoplePerStyle || (p.x - rx) ** 2 + (p.z - rz) ** 2 > 148 ** 2) continue
      const distance = Math.hypot(p.x - rx, p.z - rz)
      const down = collapse(since)
      const cross = (p.z - rz) * Math.cos(p.angle) - (p.x - rx) * Math.sin(p.angle)
      const glanceAt =
        !p.moving && state.track.crossing
          ? Math.sin(time * 2.1) * 0.59
          : rider && distance < 5 && since > 3.5
            ? Math.sign(cross || 1) * Math.min(0.57, (5 - distance) * 0.2)
            : 0
      state.glance += (glanceAt - state.glance) * Math.min(1, dt * 3.5)
      if (rider && distance < 12) {
        nearbyPeople++
        if (since > 3.5)
          contacts.bodies.push({
            x: p.x,
            z: p.z,
            c: 1,
            s: 0,
            half: 0.29,
            width: 0.29,
            kind: 'pedestrian',
            hit: () => {
              state.fall = age
              state.fallYaw = Math.atan2(rz - p.z, p.x - rx)
            },
          })
      }
      // The planted shoe travels backwards at pavement speed relative to the
      // hips. During swing the ankle clears the pavement and the knee flexes.
      const step = 0.46 + 0.107 * Math.abs(speed)
      const phase = p.moving ? (state.travel / (2 * step)) % 1 : 0.25
      const stride = Math.cos(phase * Math.PI * 2) * (1 - down)
      const y = ground(p.x, p.z) + p.height
      const target = -p.angle + (speed < 0 ? Math.PI : 0)
      const delta = target - state.heading
      state.heading = Number.isFinite(delta)
        ? state.heading + Math.atan2(Math.sin(delta), Math.cos(delta)) * Math.min(1, dt * 6)
        : target
      const heading = state.heading
      const turn = state.fallYaw - heading
      const yaw = heading + Math.atan2(Math.sin(turn), Math.cos(turn)) * down
      const sn = Math.sin(yaw),
        cs = Math.cos(yaw)
      dummy.position.set(p.x + cs * down * 0.91, y + 0.015, p.z - sn * down * 0.91)
      dummy.rotation.set(0, yaw, 0, 'YXZ')
      shade(1.48 + down * 1.5, 1.04)
      const tilt = -down * 1.48
      const sinTilt = Math.sin(tilt),
        cosTilt = Math.cos(tilt)
      const hip = 0.858 - 0.063 * stride ** 2
      const sway = 0.023 * Math.sin(phase * Math.PI * 2) * (1 - down)
      function joint(lateral: number, height: number, swing: number, forward = 0) {
        const push = -sinTilt * height + down * 0.2 + cosTilt * forward
        dummy.position.set(
          p.x + sn * (lateral + sway) + cs * push,
          y + height * cosTilt + 0.177 * down + sinTilt * forward,
          p.z + cs * (lateral + sway) - sn * push,
        )
        dummy.rotation.set(0, yaw, tilt + swing, 'YXZ')
      }
      joint(0, hip - 0.844, -0.031 * (1 - down))
      // Twist the shoulders toward a nearby rider without leaving the pavement.
      const glance = state.glance * Math.sign(speed) * (1 - down)
      dummy.rotation.y += glance * 0.63 - stride * 0.08
      dummy.updateMatrix()
      mesh.setMatrixAt(mesh.count++, dummy.matrix)
      for (const side of [-1, 1]) {
        const cycle = (phase + (side < 0 ? 0.5 : 0)) % 1
        const swing = p.moving ? Math.max(0, 2 * cycle - 1) : 0
        const reach = step * (cycle < 0.5 ? 0.5 - 2 * cycle : swing * swing * (3 - 2 * swing) - 0.5)
        const lift = 0.065 + 0.129 * Math.sin(swing * Math.PI) ** 2
        const toe = p.moving ? (1 - down) * reach : 0
        const bend = Math.acos(Math.min(1, Math.hypot(toe, hip - lift) / (2 * bone)))
        const axis = Math.atan2(toe, hip - lift) + down * side * 0.09
        const thigh = axis + bend
        const shin = axis - bend
        const width = (0.09 + 0.045 * down) * side
        joint(width, hip, thigh)
        dummy.updateMatrix()
        legs.setMatrixAt(legs.count++, dummy.matrix)
        const knee = hip - bone * Math.cos(thigh)
        const travel = bone * Math.sin(thigh)
        joint(width, knee, shin, travel)
        dummy.updateMatrix()
        legs.setMatrixAt(legs.count++, dummy.matrix)
        joint(
          width,
          knee - bone * Math.cos(shin),
          -0.26 * Math.sin(swing * Math.PI * 2),
          travel + bone * Math.sin(shin),
        )
        dummy.updateMatrix()
        feet.setMatrixAt(feet.count++, dummy.matrix)
        joint(
          (0.213 + 0.12 * down) * side,
          hip + 0.48,
          -stride * side * 0.324 + down * 0.42 + Math.abs(glance) * side * 0.45,
          0.04,
        )
        dummy.updateMatrix()
        arms.setMatrixAt(arms.count++, dummy.matrix)
      }
    }
    for (const { marks, s, cars, offset, reverse, speed, start } of traffic)
      for (const car of cars) {
        if (car.hold > age) car.wait += dt
        const d = ((time - car.wait) * speed + start + car.shift) % s.length
        const distance = reverse ? s.length - d : d
        const model = vehicles[car.model]
        if (model.count >= maxVehiclesPerStyle) continue
        if (signals.stopping(s, reverse, distance, model.geometry.boundingBox!.max.x, speed, time))
          car.hold = Math.max(age + 0.2, car.hold)
        for (const mark of marks) {
          const gap = (mark.along - distance) * (reverse ? -1 : 1)
          if (
            mark.occupied &&
            gap > 0 &&
            gap < model.geometry.boundingBox!.max.x + 2.6 + speed * 0.15
          )
            car.hold = Math.max(age + 0.28, car.hold)
        }
        // Follow a short chord so that the lane offset and steering interpolate
        // across polyline corners rather than jumping to the next segment.
        const head = s.at(distance + 1.6)
        const tail = s.at(distance - 1.6)
        const a = Math.atan2(head.z - tail.z, head.x - tail.x)
        let lateral = offset + car.bias
        const mx = (head.x + tail.x) * 0.5,
          mz = (head.z + tail.z) * 0.5
        if ((mx - rx) ** 2 + (mz - rz) ** 2 > (ride ? 185 : 370) ** 2) continue
        if (rider) {
          // Ease sideways to pass the scooter on either side of the carriageway.
          const delta = -(rx - mx) * Math.sin(a) + (rz - mz) * Math.cos(a)
          const gap = (rx - mx) * Math.cos(a) + (rz - mz) * Math.sin(a)
          const width = model.geometry.boundingBox!.max.z
          const t = Math.min(1, Math.max(0, (18 - Math.abs(gap)) / 12))
          const shift = Math.max(0, width + 0.68 - Math.abs(lateral - delta))
          if (
            Math.abs(lateral - delta) < width + 0.8 &&
            gap * (reverse ? -1 : 1) > 0 &&
            Math.abs(gap) < model.geometry.boundingBox!.max.x + 4
          )
            car.hold = Math.max(car.hold, age + 0.25)
          const sgn = lateral > delta ? 1 : -1
          lateral = Math.max(
            offset - car.travel,
            Math.min(offset + car.travel, lateral + shift * sgn * t * t * (3 - 2 * t)),
          )
        }
        const x = mx - Math.sin(a) * lateral
        const z = mz + Math.cos(a) * lateral
        if (rider && Math.hypot(x - rx, z - rz) < 14) {
          nearbyCars++
          const box = model.geometry.boundingBox!
          contacts.bodies.push({
            x,
            z,
            c: Math.cos(a),
            s: Math.sin(a),
            half: box.max.x,
            width: box.max.z,
            kind: 'vehicle',
            hit: () => {
              car.hold = age + 3.5
            },
          })
        }
        // Keep the camera clear of tall vehicles.
        if (rider && lens) {
          const box = model.geometry.boundingBox!
          const clip = (cx: number, cz: number) =>
            Math.abs((x - cx) * Math.cos(a) + (z - cz) * Math.sin(a)) < box.max.x + 0.71 &&
            Math.abs(-(x - cx) * Math.sin(a) + (z - cz) * Math.cos(a)) < box.max.z + 0.47
          if (box.max.y > 1.8 && (clip(...lens) || clip((lens[0] + rx) / 2, (lens[1] + rz) / 2)))
            continue
        }
        const yaw = -a + (reverse ? Math.PI : 0)
        const dx = Math.cos(yaw)
        const dz = -Math.sin(yaw)
        const pitch = Math.atan2(ground(x + dx, z + dz) - ground(x - dx, z - dz), 2)
        const roll = Math.atan2(ground(x + dz, z - dx) - ground(x - dz, z + dx), 2)
        dummy.position.set(x, ground(x, z) + 0.115, z)
        dummy.rotation.set(roll, yaw, pitch, 'YXZ')
        dummy.updateMatrix()
        model.setMatrixAt(model.count++, dummy.matrix)
        const box = model.geometry.boundingBox!
        shade((box.max.x - box.min.x) * 1.4, (box.max.z - box.min.z) * 1.55)
      }
    dogs.update(time, rx, rz, ground, (x, y, z, yaw) => {
      dummy.position.set(x, y, z)
      dummy.rotation.set(0, yaw, 0, 'YXZ')
      shade(1.36, 0.69)
    })
    for (const m of actors) {
      if (!m.count) continue
      // Upload only the active portion of the reusable buffer.
      m.instanceMatrix.clearUpdateRanges()
      m.instanceMatrix.addUpdateRange(0, m.count * 16)
      m.instanceMatrix.needsUpdate = true
    }
    birds.forEach((wing, k) => {
      for (let i = 0; i < wing.count; i++) {
        const a = time * (0.112 + i * 0.001) + i * 0.096 + 1.05
        const r = 55 + 10 * Math.sin(i * 9.2)
        dummy.position.set(
          Math.cos(a) * r,
          ground(0, 0) + 31 + Math.sin(a * 3 + i) * 3 + i * 0.57,
          Math.sin(a) * r - 28,
        )
        dummy.rotation.set(
          (k === 0 ? -1 : 1) * (0.17 + Math.sin(time * 12 + i * 4) * 0.51),
          -a - Math.PI / 2,
          0.12,
          'YXZ',
        )
        dummy.updateMatrix()
        wing.setMatrixAt(i, dummy.matrix)
      }
      wing.instanceMatrix.needsUpdate = true
    })
    return { nearbyCars, nearbyPeople }
  }
  return {
    group,
    contacts,
    update,
    dispose() {
      for (const mesh of [...actors, ...birds]) {
        mesh.geometry.dispose()
        mesh.dispose()
      }
      shadow.material.map?.dispose()
      shadow.material.dispose()
      vehicleBody.map?.dispose()
      vehicleBody.dispose()
      signals.dispose()
      body.dispose()
    },
  }
}

export function closure(path: Street) {
  const b = new Batch()
  for (const d of [6, path.length - 6]) {
    const { x, z, angle } = path.at(d)
    const count = Math.round(path.width / 0.55)
    for (let i = 0; i < count; i++) {
      const p = path.at(d, (i - (count - 1) / 2) * 0.55)
      b.box(p.x, 0.91, p.z, 0.51, 1.27, 0.56, i % 2 ? '#ff4c21' : '#fff8e3', angle)
    }
    b.box(x, 0.27, z, 0.91, 0.33, path.width, '#c4361c', angle)
  }
  for (let d = 0; d < path.length; d += 6) {
    const a = path.at(d),
      end = path.at(Math.min(d + 6, path.length))
    b.strip([a.x, a.z], [end.x, end.z], path.width - 0.4, 0.18, '#a5442e')
  }
  return b.geometry()
}
