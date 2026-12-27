import { advanceWalk, Gait } from './walking'
import { fitStreets } from './streetFit'
import { clearThamelLanes } from './thamel'
import { fitBoundaries } from './streetFurniture'
import { trafficStop } from './trafficStop'
import { entrances } from './deliverySites'
import { streetFronts } from './curbs'
import { consequence, collapse, type Spill, type Hit } from './impact'
import { streetBlocks } from './blocks'
import { actors } from './actors'
import { inside } from './vegetation'
import { atRest, advance, districtObstacles, walls, wrapAngle, type Ride } from './riding'
import { roadGuide } from './roadGuide'
import { streamDistrict } from './rideDistrict'
import type { Stop, Position } from './stories'
export type Adventure = {
  ride?: Ride
  id: number
  stop: Stop
  position?: Position
  picked: boolean
  report: (pos: Position, distance: number, bearing: number) => void
}
import {
  DepthTexture,
  DirectionalLight,
  DoubleSide,
  FogExp2,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  PerspectiveCamera,
  PCFShadowMap,
  PlaneGeometry,
  Scene,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import type { Road } from '../data'
import type { EdgeAssignment } from '../core/types'
import { roadCenter } from '../map/city'
import { segmentDistance } from '../map/model'
import { district, type Footprint } from './district'
import { districtModel, streets } from './landscape'
import { closure, movingScene } from './motion'
import type { Point } from './geometry'
import type { Place } from './places'
import { relief, drape, type Ground } from './relief'
import { groundCover, dry } from './cover'
import { loadElevation } from './elevation'
import { horizon, noiseMap } from './horizon'
import { streetComposite, districtMaterial } from './finish'

export type TrafficState = { edges: readonly EdgeAssignment[]; paused: boolean; closed?: string }
export function createView(
  canvas: HTMLCanvasElement,
  pin: HTMLElement,
  roads: readonly Road[],
  select: (r: Road) => void,
  game?: Adventure,
) {
  const ride = game?.ride
  const bikeMotion = atRest()
  let officer: ReturnType<typeof trafficStop> | undefined
  let stopSeconds = 0
  let spill: Spill | undefined,
    immunity = 0,
    struckGoal = false
  function impact(kind: Hit, side: number, hit?: () => void) {
    const velocity = Math.abs(bikeMotion.speed)
    if (!ride || spill || immunity > 0 || velocity < 0.45) return
    const hard = consequence(kind, velocity).hard
    immunity = hard ? 4.25 : 0.5
    if (hard) {
      hit?.()
      spill = { age: 0, speed: velocity, kind, side: side < 0 ? -1 : 1 }
      ride.recovering = true
      forward = turn = 0
      orbit = look = 0
    }
    ride.impact(kind, velocity)
    if (ride.trafficStop && spill) {
      officer = trafficStop(
        (u, v) => colliders.blocked(u, v) || !!fronts?.blocked(u, v),
        spill.side,
      )
      moving.add(officer.group)
      zoom = 1
      ride.cameraZoom?.(zoom)
      curbLook = orbit = look = 0
    }
  }
  let colliders = walls([])
  const guide = ride ? roadGuide() : undefined
  let worldOrigin: Point = [0, 0]
  let curbLook = 0,
    orbit = 0,
    boom = 4.8,
    viewYaw = 0,
    heldLook = 0,
    lookDelay = 0
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: ride ? 'high-performance' : 'low-power',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.shadowMap.autoUpdate = true
  renderer.autoClear = false
  const city = new Scene(),
    moving = new Scene()
  const fronts = ride ? streetFronts(city) : undefined
  const gait = new Gait()
  const cast = game ? actors(game.id, game.stop) : undefined
  if (cast) moving.add(cast.group)
  if (guide) moving.add(guide.mesh)
  let blocks: Point[][] = []
  let turn = 0,
    heading = 0
  function destination(): Point {
    if (ride) {
      // Keep an impacted customer in the scene after navigation has stopped.
      const point = ride.goal ?? (struckGoal ? ride.handoff?.site.curb : undefined)
      return point ? [point[0] - worldOrigin[0], point[1] - worldOrigin[1]] : [x, z]
    }
    if (!game) return anchor
    const { target, yaw, distance } = game.stop
    const back = game.id === 0 && !game.picked ? distance - 15 : 0
    return [
      anchor[0] + target[0] + back * Math.sin(yaw),
      anchor[1] + target[1] + back * Math.cos(yaw),
    ]
  }
  const atlas = new PerspectiveCamera(58, 1, 1, 1400)
  const eye = new PerspectiveCamera(70, 1, 0.12, 900)
  let camera = atlas
  let place: Place | undefined
  let ground: Ground = () => 0
  const elevation = loadElevation().catch(() => () => 1310)
  const land = groundCover().catch(() => () => dry)
  const compact = matchMedia('(pointer: coarse)').matches
  let x = 0,
    z = 0,
    walking = false,
    side = 0,
    forward = 0,
    look = 0
  let origin: Point = [0, 0],
    anchor: Point = [0, 0],
    loading = false,
    retryAfter = 0
  let retryTimer: ReturnType<typeof setTimeout> | undefined
  const sky = new HemisphereLight('#e1ebff', '#e4c5a3', 1.45)
  const sun = new DirectionalLight('#ffedcf', 3.03)
  sun.position.set(200, 186, 128)
  sun.castShadow = true
  sun.shadow.autoUpdate = false
  sun.shadow.mapSize.setScalar(compact ? 1536 : 2048)
  Object.assign(sun.shadow.camera, {
    left: -195,
    right: 195,
    top: 195,
    bottom: -195,
    near: 2,
    far: 600,
  })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.normalBias = 0.125
  sun.shadow.bias = -0.00019
  sun.shadow.radius = 2
  city.add(sun, sky)
  const fill = new DirectionalLight(sun.color, sun.intensity * 0.88)
  fill.position.copy(sun.position)
  const movingSky = sky.clone()
  moving.add(movingSky, fill)
  const fog = (city.fog = moving.fog = new FogExp2('#c0d2e0', 0.00066))
  const grain = noiseMap()
  const material = districtMaterial(grain)
  const stream = ride ? streamDistrict(material) : undefined
  const barricade = new MeshLambertMaterial({ vertexColors: true, side: DoubleSide })
  const valley = horizon(
    () => {
      dirty = true
      wake()
    },
    grain,
    sun,
    sky,
  )
  // Reuse the opaque city and its depth while only vehicles and birds move.
  const target = new WebGLRenderTarget(1, 1, {
    samples: compact || game ? 0 : 2,
    depthTexture: new DepthTexture(1, 1),
  })
  const composite = new Scene()
  const screen = new Mesh(new PlaneGeometry(2, 2), streetComposite(target))
  let goldenHour: boolean | undefined
  function lightCity(golden: boolean) {
    if (goldenHour === golden) return
    goldenHour = golden
    // Lower the western sun and rebuild the static shadow map only on a switch.
    if (golden) sun.position.set(-245, 95, 100)
    else sun.position.set(200, 186, 128)
    sun.color.set(golden ? '#ffbe80' : '#ffedcf')
    sun.intensity = golden ? 3.55 : 3.03
    sun.shadow.needsUpdate = true
    sky.color.set(golden ? '#c5d7ff' : '#e1ebff')
    sky.groundColor.set(golden ? '#f3ad80' : '#e4c5a3')
    sky.intensity = golden ? 1.28 : 1.45
    movingSky.copy(sky)
    fill.position.copy(sun.position)
    fill.color.copy(sun.color)
    fill.intensity = sun.intensity * 0.88
    fog.color.set(golden ? '#e8c2a6' : '#c0d2e0')
    valley.lighting(golden)
    screen.material.uniforms.golden.value = Number(golden)
  }
  screen.frustumCulled = false
  composite.add(screen)
  let terrain: Mesh[] | undefined,
    barrier: Mesh | undefined,
    animation: ReturnType<typeof movingScene> | undefined
  let paths: ReturnType<typeof streets> = []
  let districtFeatures: Footprint[] = []
  let audioX = Infinity,
    audioZ = Infinity,
    footArea = 0
  let state: TrafficState = { edges: [], paused: true }
  let focused: Road | undefined,
    serial = 0,
    disposed = false,
    request = 0,
    elapsed = 0,
    previous = 0
  let dirty = true,
    zoom = 1,
    yaw = -0.63,
    pitch = 0.83
  let width = 0,
    height = 0
  function reset() {
    x = anchor[0]
    z = anchor[1]
    look = 0
    side = forward = 0
    zoom = 1
    const main = focused?.name === 'Durbar Marg'
    pitch = place?.pitch ?? (main ? 0.215 : 0.6)
    const a =
      paths.find((p) => p.road.id === focused?.id)?.at((focused?.lengthMeters ?? 0) / 2).angle ?? 0
    yaw = place?.yaw ?? (main ? -0.105 : Math.PI / 2 - a - 0.34)
    if (ride) {
      walking = true
      camera = eye
      recover(ride.position ?? { x: worldOrigin[0], z: worldOrigin[1], yaw })
      look = ride.initialLook ?? 0
    } else if (game) {
      walking = true
      camera = eye
      const { target, yaw: a, distance } = game.stop
      x += target[0] + distance * Math.sin(a)
      z += target[1] + distance * Math.cos(a)
      yaw = a
      heading = yaw
      if (game.id === 2) look = 0.28
    } else if (walking) {
      if (place && place.slug !== 'valley') {
        const range = place.slug === 'boudhanath' ? 46 : place.slug === 'swayambhunath' ? 22 : 34
        x += range * Math.sin(yaw)
        z += range * Math.cos(yaw)
        look = Math.min(0.7, place.height / range)
      } else yaw = -Math.PI / 2 - a
    }
    dirty = true
    wake()
  }
  function recover(position: Position) {
    if (!ride) return
    gait.phase = 0
    spill = undefined
    ride.recovering = false
    struckGoal = false
    immunity = 0.35
    curbLook = side = forward = turn = orbit = look = heldLook = 0
    viewYaw = heading = yaw = position.yaw
    Object.assign(bikeMotion, atRest(yaw))
    x = position.x - worldOrigin[0]
    z = position.z - worldOrigin[1]
    boom = (ride.onFoot ? 3.65 : 4.8) / zoom
    previous = 0
    dirty = true
    wake()
  }
  function moveBike(dx: number, dz: number) {
    if (!immunity && ride && !ride.onFoot) {
      const nextX = x + dx,
        nextZ = z + dz
      const body = animation?.contacts.probe(
        nextX,
        nextZ,
        bikeMotion.yaw,
        Math.sign(bikeMotion.speed),
      )
      if (body) {
        impact(body.kind, (x - body.x) * Math.cos(yaw) - (z - body.z) * Math.sin(yaw), body.hit)
        return false
      }
      if (ride.handoff) {
        const [u, v] = destination()
        if (Math.hypot(nextX - u, nextZ - v) < 1.04 && (u - x) * dx + (v - z) * dz > 0) {
          impact('pedestrian', 1, () => {
            struckGoal = true
          })
          return false
        }
      }
    }
    const free = (u: number, v: number) => {
      const east = u + worldOrigin[0],
        south = v + worldOrigin[1]
      if (
        east < (85.2771 - 85.32) * 98625 ||
        east > (85.3739 - 85.32) * 98625 ||
        south < (27.71 - 27.7509) * 110810 ||
        south > (27.71 - 27.6671) * 110810
      )
        return false
      if (ride?.onFoot && animation?.contacts.walkBlocked(u, v, u - x, v - z)) return false
      if (fronts?.blocked(u, v) && !fronts.blocked(x, z)) return false
      return !colliders.blocked(u, v) || colliders.blocked(x, z)
    }
    // Try rolling along a wall before stopping a glancing impact.
    if (free(x + dx, z + dz)) {
      x += dx
      z += dz
    } else if (Math.abs(dx) > Math.abs(dz) * 0.45 && free(x + dx, z)) x += dx
    else if (Math.abs(dz) > Math.abs(dx) * 0.45 && free(x, z + dz)) z += dz
    else {
      if (!ride?.onFoot) impact('obstacle', bikeMotion.steering)
      return false
    }
    return true
  }
  function rideCamera(y: number, dt: number) {
    if (!ride) return
    const velocity = Math.abs(bikeMotion.speed)
    const portrait = width < height
    if (ride.onFoot && ride.firstPerson) {
      const stride = reduced ? 0 : Math.min(1, velocity / 2)
      const sway = Math.sin(gait.phase) * 0.022 * stride
      const bob = -Math.cos(2 * gait.phase) * (0.018 + velocity * 0.003) * stride
      eye.near = 0.08
      eye.fov = portrait ? 82 : 72
      eye.position.set(x + sway * Math.cos(viewYaw), y + 1.68 + bob, z - sway * Math.sin(viewYaw))
      eye.rotation.set(look * 2 - 0.08, viewYaw, 0, 'YXZ')
    } else {
      followCamera(y, dt, velocity, portrait)
    }
    ride.report(
      { x: x + worldOrigin[0], z: z + worldOrigin[1], yaw: ride.onFoot ? viewYaw : heading },
      bikeMotion.speed * 3.6,
    )
  }
  function followCamera(y: number, dt: number, velocity: number, portrait: boolean) {
    if (!ride) return
    const down = spill ? collapse(spill.age) : 0
    const desired = officer
      ? 6.8
      : ((ride.onFoot ? 3.65 : 4.7) + down * 1.2 + (reduced ? 0 : velocity * 0.027)) / zoom
    let a = viewYaw + orbit + curbLook + (ride.lookBack ? Math.PI : 0)
    if (officer) {
      const approach = officer.group.position
      const delta = wrapAngle(Math.atan2(x - approach.x, z - approach.z) - viewYaw)
      a = viewYaw + delta * Math.min(1, stopSeconds * 1.7) * 0.88
    }
    // Lift above the roofs before letting the camera travel over a nearby wall.
    const rise = officer ? 0 : 6.5 * Math.max(0, 1 / zoom - 1 / 0.39)
    const over = Math.min(1, Math.max(0, (rise - 9) / 33))
    const safe = colliders.cameraRange(x, z, a, Math.min(desired, 15))
    const limit = safe + (desired - safe) * over * over * (3 - 2 * over)
    boom = Math.min(limit, boom + (limit - boom) * (1 - Math.exp(-dt * 6.5)))
    const cx = x + boom * Math.sin(a),
      cz = z + boom * Math.cos(a)
    const high = Math.max(0, boom - 5)
    const lift =
      down * 0.75 +
      Math.max(2.27, (ride.onFoot ? 2.44 : 2.91) + high * 0.53 + (ground(cx, cz) - y) * 0.72)
    // When backed against a wall, raise the boom and look down from above.
    const heightM = y + rise + lift + Math.max(0, 2.6 - boom) * 0.59
    eye.near = 0.12 + Math.min(2, rise * 0.03)
    eye.fov = (portrait ? 71 : 61) - 10 * over + (reduced ? 0 : velocity * 0.22)
    eye.position.set(cx, heightM, cz)
    eye.lookAt(
      x,
      y + (ride.onFoot ? 1.63 : 1.99) - down * 1.36 + look * (1.25 + boom * 0.24) + high * 0.052,
      z,
    )
  }
  function walk(enabled: boolean) {
    walking = enabled
    camera = walking ? eye : atlas
    reset()
  }
  function drive(horizontal: number, vertical: number, rotation = 0) {
    turn = rotation
    side = horizontal
    forward = vertical
    wake()
  }
  function translate(right: number, back: number) {
    // Keep long drags from escaping the nine-by-nine district tile grid.
    const nx = x + right * Math.cos(yaw) + back * Math.sin(yaw)
    const nz = z + back * Math.cos(yaw) - right * Math.sin(yaw)
    const constrain = (value: number, low: number, high: number, current: number) =>
      Math.min(Math.max(high, current), Math.max(Math.min(low, current), value))
    if (game) {
      const [u, v] = destination()
      const d = Math.hypot(nx - u, nz - v)
      if (d < (game.id === 0 ? 3.5 : 2.4) && d < Math.hypot(x - u, z - v)) {
        side = forward = 0
        return
      }
    }
    if (game && blocks.some((r) => inside([nx, nz], r) && !inside([x, z], r))) {
      wake()
      return
    }
    x = constrain(nx, (85.2771 - origin[0]) * 98625, (85.3739 - origin[0]) * 98625, x)
    z = constrain(nz, (origin[1] - 27.7509) * 110810, (origin[1] - 27.6671) * 110810, z)
    dirty = true
    wake()
  }
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    // The off-screen color and depth targets grow with the drawing buffer.
    // Bound both pixel count and the longest edge even on ultra-wide screens.
    const standard = compact ? 640000 : 1100000
    const high = compact ? 2560000 : 3840 * 2160
    const atlasBudget = compact ? 1300000 : 2073600
    const budget = game ? (ride?.highDetail ? high : standard) : atlasBudget
    const ratio = Math.min(
      ride?.highDetail ? 3 : 2,
      devicePixelRatio,
      Math.sqrt(budget / (width * height)),
      renderer.capabilities.maxTextureSize / Math.max(width, height),
    )
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    target.setSize(canvas.width, canvas.height)
    ride?.onResize?.(canvas.width, canvas.height)
    dirty = true
    wake()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  function range() {
    return (place?.distance ?? 112) / zoom
  }
  function render(now: number) {
    request = 0
    if (disposed || !width || !height || !terrain || document.hidden) return
    const paused = ride ? ride.paused : state.paused
    if (
      !dirty &&
      !paused &&
      now - previous < (ride && (side || forward || bikeMotion.speed) ? 15 : 32)
    ) {
      wake()
      return
    }
    const dt = ride
      ? previous && !paused
        ? Math.min(0.14, (now - previous) / 1000)
        : 0
      : Math.min(0.2, (now - previous) / 1000)
    if (!paused && !state.paused && previous) elapsed += Math.min(0.15, dt)
    const bike = game?.id === 0
    const speed = bike ? 12 : game ? 3.8 : 5
    if (ride) {
      if (!paused) {
        const wasMoving =
          bikeMotion.speed || bikeMotion.steering || Math.abs(bikeMotion.lean) > 0.001
        immunity = Math.max(0, immunity - dt)
        if (ride.onFoot) {
          // A walker can strafe or step back without spinning the camera.
          yaw = viewYaw = wrapAngle(yaw - turn * dt * 2.3)
          const fromX = x,
            fromZ = z
          advanceWalk(bikeMotion, dt, side, forward, yaw, !!ride.running, moveBike)
          const running = bikeMotion.speed > 3
          if (gait.advance(Math.hypot(x - fromX, z - fromZ), running)) ride.footfall?.(running)
          heading = bikeMotion.yaw
          if (wasMoving || side || forward || turn) dirty = true
        } else {
          if (spill) {
            dirty = true
            if (officer) {
              // Keep the bike down until a new game. Use a separate clock for
              // the officer so a slow renderer won't delay the restart screen.
              const before = stopSeconds
              stopSeconds += previous ? Math.min(0.6, (now - previous) / 1000) : 0
              spill.age = Math.min(1.8, stopSeconds)
              if (before < 1.3 && stopSeconds >= 1.3) ride.officerArrived()
            } else spill.age += dt
            if (!officer && spill.age >= 3.3) {
              spill = undefined
              ride.recovering = false
              struckGoal = false
            }
          } else advance(bikeMotion, dt, side, -forward, ride.brake, moveBike)
          yaw = heading = bikeMotion.yaw
          if (turn) {
            orbit = wrapAngle(orbit - turn * dt * 2.3)
            lookDelay = 0.35
          }
          lookDelay = Math.max(0, lookDelay - dt)
          if (!points.size && lookDelay <= 0 && (Math.abs(bikeMotion.speed) > 1 || side) && !turn) {
            const damp = reduced ? 0 : Math.exp(-dt * 4.8)
            orbit *= damp
            look *= damp
          }
          const delta = wrapAngle(yaw - viewYaw)
          viewYaw = wrapAngle(viewYaw + delta * (reduced ? 1 : 1 - Math.exp(-dt * 12)))
          if (Math.abs(delta) < 0.001) viewYaw = yaw
          // A narrow portrait camera can lose sight of the counter as we brake.
          // Ease around the stopped bike, leaving the steering heading unchanged.
          let framing = 0
          if (
            ride.handoff &&
            !spill &&
            !ride.lookBack &&
            !forward &&
            !side &&
            !points.size &&
            Math.abs(orbit) < 0.02 &&
            !lookDelay
          ) {
            const [u, v] = destination()
            const { curb, road, depth } = ride.handoff.site
            const dx = curb[0] - road[0],
              dz = curb[1] - road[1]
            const offset = width < height ? (depth * 0.4) / Math.hypot(dx, dz) : 0
            const angle = wrapAngle(Math.atan2(x - u - dx * offset, z - v - dz * offset) - viewYaw)
            const proximity = Math.min(1, Math.max(0, (17 - Math.hypot(x - u, z - v)) / 8))
            const slowing = Math.min(1, Math.max(0, (8 - Math.abs(bikeMotion.speed)) / 6))
            if (Math.abs(angle) < 2.65)
              framing = angle * proximity * slowing * (width < height ? 1 : 0.69)
          }
          if (Math.abs(framing - curbLook) > 0.001) {
            curbLook += (framing - curbLook) * (reduced ? 1 : 1 - Math.exp(-dt * 6))
            dirty = true
          }
          if (heldLook !== Number(!!ride.lookBack)) {
            dirty = true
            heldLook = Number(!!ride.lookBack)
          }
          if (wasMoving || side || forward || turn || Math.abs(delta) > 0.0001 || ride.brake)
            dirty = true
        }
      }
    } else if (walking && (side || forward || turn)) {
      yaw -= (turn + (bike ? side : 0)) * dt * 1.85
      const strafe = bike ? 0 : side
      const step = (dt * speed) / Math.max(1, Math.hypot(strafe, forward))
      heading = yaw + (bike ? 0 : Math.atan2(-strafe, -forward))
      if (!strafe && !forward) heading = yaw
      translate(strafe * step, forward * step)
    }
    previous = ride?.paused ? 0 : now
    if (dirty) {
      if (
        !loading &&
        now >= retryAfter &&
        focused &&
        Math.hypot(x, z) > (ride ? 145 : game ? 195 : 135) &&
        (walking || points.size === 0 || Math.hypot(x, z) > 310)
      ) {
        const center: Point = [origin[0] + x / 98625, origin[1] - z / 110810]
        if (center[0] > 85.277 && center[0] < 85.374 && center[1] > 27.667 && center[1] < 27.751)
          void focus(focused, center, place).catch(() => {
            // Keep the existing scene while a later frame retries the stream.
            loading = false
            retryAfter = performance.now() + 3000
            if (!disposed) {
              clearTimeout(retryTimer)
              retryTimer = setTimeout(() => {
                retryAfter = 0
                dirty = true
                wake()
              }, 3100)
            }
          })
      }
      const y = ground(x, z)
      camera.aspect = width / height
      if (ride) {
        officer?.update(x, z, heading, ground, stopSeconds)
        rideCamera(y, dt)
        fronts?.update(x, z, worldOrigin, ground, ride.handoff)
        guide?.update(ride.route, ride.goal, worldOrigin, ground)
      } else if (game) {
        const r = bike ? 5 : 3.65
        eye.fov = width < height ? 76 : 65
        eye.position.set(x + r * Math.sin(yaw), y + 2.65, z + r * Math.cos(yaw))
        eye.lookAt(x, y + 1.72 + look * 2, z)
        const [u, v] = destination()
        game.report(
          { x: x - anchor[0], z: z - anchor[1], yaw },
          Math.hypot(x - u, z - v),
          Math.atan2(x - u, z - v) - yaw,
        )
      } else if (camera === eye) {
        eye.position.set(x, y + 1.85, z)
        eye.lookAt(x - Math.sin(yaw), y + 1.85 + look, z - Math.cos(yaw))
      } else {
        const radius = range() * Math.cos(pitch)
        atlas.fov = width < height ? 64 : Math.max(46, Math.min(58, 105 / atlas.aspect))
        atlas.near = Math.max(0.45, range() * 0.006)
        atlas.far = range() > 360 ? 165000 : range() + 1080
        const heightM = y + (place?.height ?? 4)
        atlas.position.set(
          x + radius * Math.sin(yaw),
          heightM + range() * Math.sin(pitch),
          z + radius * Math.cos(yaw),
        )
        atlas.lookAt(x, heightM, z)
      }
      fog.density = camera === eye ? 0.00112 : 0.00058 / (1 + Math.max(0, camera.position.y) / 340)
      camera.updateProjectionMatrix()
      screen.material.uniforms.planes.value.set(camera.near, camera.far)
      renderer.setRenderTarget(target)
      renderer.clear()
      lightCity(!!ride?.goldenHour)
      valley.render(renderer, camera)
      renderer.render(city, camera)
      screen.material.uniforms.sunDir.value
        .copy(sun.position)
        .transformDirection(camera.matrixWorldInverse)
      screen.material.uniforms.up.value.set(0, 1, 0).transformDirection(camera.matrixWorldInverse)
      const projection = camera.projectionMatrix.elements
      screen.material.uniforms.project.value.set(projection[0], projection[5])
      renderer.setRenderTarget(null)
      const pos = subject()
      pin.style.left = (1 + pos.x) * 50 + '%'
      pin.style.top = (1 - pos.y) * 50 + '%'
      pin.hidden =
        (!!ride && !ride.goal) ||
        (!game && (walking || !!place)) ||
        Math.abs(pos.z) > 1 ||
        Math.abs(pos.x) > 0.9 ||
        Math.abs(pos.y) > 0.85
      dirty = false
    }
    cast?.update(
      x,
      z,
      heading,
      ...destination(),
      ground,
      dt,
      ride ? bikeMotion.speed : Math.hypot(side, forward) * speed,
      elapsed,
      game?.picked ?? false,
      ride
        ? {
            spill,
            struckGoal,
            lean: bikeMotion.lean,
            steering: bikeMotion.steering,
            variant: ride.handoff?.variant,
            brake: bikeMotion.braking,
            hasGoal: !!ride.handoff && (!officer || struckGoal),
          }
        : undefined,
      !!ride?.onFoot,
      gait.phase,
    )
    if (cast) cast.group.visible = !ride?.firstPerson
    const ambient = animation?.update(
      elapsed,
      ride ? [x, z] : undefined,
      ride ? [eye.position.x, eye.position.z] : undefined,
      dt,
    )
    if (ride && ambient && !paused) {
      // Fade between field recordings across the first block off a main road.
      if (Math.hypot(x - audioX, z - audioZ) > 3) {
        audioX = x
        audioZ = z
        let curb = 25
        for (const street of paths) {
          if (street.width < 5) continue
          for (const { a, b } of street.segments)
            curb = Math.min(curb, segmentDistance([x, z], a, b) - street.width / 2)
        }
        footArea = Math.max(0, (curb - 3) / 22)
      }
      ride.ambience(ambient.nearbyCars, ambient.nearbyPeople, footArea)
    }
    renderer.clear()
    renderer.render(composite, camera)
    renderer.render(moving, camera)
    if (officer && stopSeconds >= 4 && !paused) ride?.finishStop()
    // A reduced-motion scene is static between gestures. Let the browser
    // sleep until the next input, stream completion or resize.
    else if (
      !paused &&
      (!ride ||
        !state.paused ||
        side ||
        forward ||
        turn ||
        bikeMotion.speed ||
        bikeMotion.steering ||
        spill ||
        ride.brake ||
        ride.lookBack ||
        Math.abs(bikeMotion.lean) > 0.001)
    )
      wake()
    else previous = 0
  }
  function wake() {
    if (!request && !disposed) request = requestAnimationFrame(render)
  }
  function removeMotion() {
    if (animation) {
      moving.remove(animation.group)
      animation.dispose()
      animation = undefined
    }
    if (barrier) {
      moving.remove(barrier)
      barrier.geometry.dispose()
      barrier = undefined
    }
  }
  function traffic(next: TrafficState, force = false) {
    if (force || state.edges !== next.edges || state.closed !== next.closed) {
      removeMotion()
      animation = movingScene(
        paths,
        next.edges,
        next.closed,
        ground,
        origin,
        !!ride,
        districtFeatures,
        ride ? colliders.footBlocked : undefined,
      )
      moving.add(animation.group)
      const blocked = paths.find((p) => p.road.id === next.closed)
      if (blocked) {
        barrier = new Mesh(drape(closure(blocked), ground), barricade)
        moving.add(barrier)
      }
    }
    state = next
    wake()
  }
  async function focus(road: Road, center?: Point, destination?: Place) {
    clearTimeout(tap)
    tap = undefined
    const token = ++serial
    loading = true
    const home: Point = ride?.position
      ? [85.32 + ride.position.x / 98625, 27.71 - ride.position.z / 110810]
      : (destination?.location ?? roadCenter(road))
    const next = center ?? home
    const [data, elevationAt, cover] = await Promise.all([district(next), elevation, land])

    if (disposed || token !== serial) return
    if (data.partial && !data.features.some((f) => f.kind === 'building'))
      throw new Error('District geometry unavailable')
    const field = relief(next, elevationAt)
    const nextPaths = streets(roads, next)
    clearThamelLanes(data.features, nextPaths)
    data.features = fitStreets(data.features, nextPaths, next, ride ? entrances : [])
    const landAt = cover(next)
    data.features.push(
      ...fitBoundaries(data.details, data.features, nextPaths, next, ride ? entrances : []),
    )
    // Let the rider keep moving in the current district while the next one builds.
    const streamed = await stream?.build(data.features, next, nextPaths, field.ground, landAt)
    if (disposed || token !== serial) {
      streamed?.forEach((part) => part.geometry.dispose())
      return
    }
    const incoming =
      streamed ??
      streetBlocks(
        drape(
          districtModel(data.features, next, nextPaths, landAt, ride ? entrances : []),
          field.ground,
        ),
        material,
        !!game,
      )
    loading = false
    place = destination
    ground = field.ground
    valley.focus(next, ground, field.reference)
    if (center) {
      x -= (next[0] - origin[0]) * 98625
      z -= (origin[1] - next[1]) * 110810
    }
    origin = next
    worldOrigin = [(origin[0] - 85.32) * 98625, (27.71 - origin[1]) * 110810]
    material.userData.origin.set(worldOrigin[0], field.reference, worldOrigin[1])
    anchor = [(home[0] - origin[0]) * 98625, (origin[1] - home[1]) * 110810]
    if (terrain) {
      city.remove(...terrain)
      for (const part of terrain) part.geometry.dispose()
    }
    focused = road
    paths = nextPaths
    districtFeatures = data.features
    audioX = Infinity
    if (ride) colliders = districtObstacles(data.features, paths, origin)
    else if (game)
      blocks = data.features
        .filter((f) => f.kind === 'building' && f.ring.some((p) => Math.hypot(...p) < 210))
        .map((f) => f.ring)
    terrain = incoming
    city.add(...terrain)
    sun.shadow.needsUpdate = true
    traffic(state, true)
    if (!center) {
      reset()
      if (!ride && game?.position) {
        x = game.position.x
        z = game.position.z
        yaw = heading = game.position.yaw
      }
    }
    if (!width || !height) resize()
    dirty = true
    cancelAnimationFrame(request)
    previous = 0
    render(performance.now())
    previous = 0
    return data.partial ? 'partial' : 'ready'
  }
  function subject() {
    const [u, v] = destination()
    return new Vector3(u, ground(u, v) + (game ? 2.36 : 0), v).project(camera)
  }
  function hit(x: number, y: number) {
    const project = ([u, v]: Point): Point => {
      const p = new Vector3(u, ground(u, v) + 0.1, v).project(camera)
      if (Math.abs(p.z) > 1) return [NaN, NaN]
      return [((p.x + 1) * width) / 2, ((1 - p.y) * height) / 2]
    }
    let nearest = 24,
      selected: Road | undefined
    for (const p of paths)
      for (const s of p.segments) {
        const d = segmentDistance([x, y], project(s.a), project(s.b))
        if (d < nearest) {
          nearest = d
          selected = p.road
        }
      }
    if (selected) select(selected)
  }
  const points = new Map<number, Point>()
  let moved = 0
  let tap: ReturnType<typeof setTimeout> | undefined
  let last: Point = [0, 0]
  function angle() {
    const [a, b] = [...points.values()]
    return Math.atan2(b[1] - a[1], b[0] - a[0])
  }
  function pan(dx: number, dy: number) {
    const scale = (2 * Math.min(1100, range()) * Math.tan((atlas.fov * Math.PI) / 360)) / height
    translate(-dx * scale, (-dy * scale) / Math.max(0.35, Math.sin(pitch)))
  }
  function span() {
    const [a, b] = [...points.values()]
    return Math.hypot(a[0] - b[0], a[1] - b[1])
  }
  function down(e: PointerEvent) {
    canvas.setPointerCapture(e.pointerId)
    points.set(e.pointerId, [e.clientX, e.clientY])
    moved = points.size > 1 ? 10 : 0
  }
  function adjust(factor: number, rotation = 0) {
    if (officer || ride?.paused || !Number.isFinite(factor)) return
    if (ride) {
      if (ride.firstPerson && factor !== 1) {
        if (factor > 1) return
        look = 0
      }
      if (zoom * factor < 0.05 && ride.overview && !spill) {
        points.clear()
        ride.overview()
        return
      }
      zoom = Math.max(0.05, Math.min(1.52, zoom * factor))
      ride.cameraZoom?.(zoom)
      if (ride.onFoot) yaw = viewYaw = wrapAngle(yaw + rotation)
      else orbit = wrapAngle(orbit + rotation)
      lookDelay = 0.5
      boom = (ride.onFoot ? 3.65 : 4.7) / zoom
      dirty = true
      wake()
      return
    }
    zoom = Math.min(
      (place?.distance ?? 112) / 32,
      Math.max((place?.distance ?? 112) / 4700, zoom * factor),
    )
    yaw += rotation
    dirty = true
    wake()
  }
  function move(e: PointerEvent) {
    const old = points.get(e.pointerId)
    if (!old) return
    const twist = points.size === 2 ? angle() : 0
    const distance = points.size === 2 ? span() : 0
    const dx = e.clientX - old[0],
      dy = e.clientY - old[1]
    points.set(e.pointerId, [e.clientX, e.clientY])
    moved += Math.abs(dx) + Math.abs(dy)
    if (distance > 0 && ride) {
      adjust(span() / distance)
    } else if (distance > 0 && !walking) {
      pitch = Math.max(0.13, Math.min(1.48, pitch + dy * 0.003))
      adjust(span() / distance, angle() - twist)
    } else if (points.size === 1 && moved >= 5) {
      if (walking) {
        look = ride
          ? Math.min(0.48, Math.max(-0.5, look + dy * 0.003))
          : Math.min(0.9, Math.max(-0.9, look + dy * 0.004))
        adjust(1, -dx * 0.006)
      } else pan(dx, dy)
    }
  }
  function up(e: PointerEvent) {
    if (!points.delete(e.pointerId)) return
    if (!points.size && Math.hypot(x, z) > (ride ? 145 : game ? 195 : 135)) {
      dirty = true
      wake()
    }
    if (points.size || walking || moved >= 7 || e.type !== 'pointerup') return
    const u = e.offsetX,
      v = e.offsetY
    if (tap && Math.hypot(u - last[0], v - last[1]) < 38) {
      clearTimeout(tap)
      tap = undefined
      const factor = Math.min(1.65, range() / 32)
      pan((width / 2 - u) * (1 - 1 / factor), (height / 2 - v) * (1 - 1 / factor))
      adjust(factor)
    } else {
      clearTimeout(tap)
      last = [u, v]
      tap = setTimeout(() => {
        tap = undefined
        hit(u, v)
      }, 310)
    }
  }
  function wheel(e: WheelEvent) {
    e.preventDefault()
    adjust(Math.exp(-e.deltaY * 0.001))
  }
  const events = new AbortController()
  const options = { signal: events.signal }
  canvas.addEventListener('pointerdown', down, options)
  canvas.addEventListener('pointermove', move, options)
  canvas.addEventListener('pointerup', up, options)
  canvas.addEventListener('pointercancel', up, options)
  canvas.addEventListener('wheel', wheel, { ...options, passive: false })
  document.addEventListener(
    'visibilitychange',
    () => {
      previous = 0
      if (ride && document.hidden) {
        side = forward = turn = 0
        Object.assign(bikeMotion, atRest(yaw))
        dirty = true
      }
      wake()
    },
    options,
  )
  return {
    focus,
    recover,
    resize,
    centerWalk() {
      zoom = 1
      boom = 3.65
      look = 0
      ride?.cameraZoom?.(zoom)
      dirty = true
      wake()
    },
    aim() {
      const [u, v] = destination()
      if (ride) {
        orbit = 0
        zoom = 1
        boom = ride.onFoot ? 3.65 : 4.7
        if (ride.onFoot) yaw = heading
        viewYaw = yaw
        ride.cameraZoom?.(zoom)
      } else yaw = heading = Math.atan2(x - u, z - v)
      look = ride?.onFoot ? (ride.initialLook ?? 0) : 0
      dirty = true
      wake()
    },
    refresh() {
      dirty = true
      wake()
    },
    walk,
    drive,
    traffic,
    adjust,
    reset,
    dispose() {
      clearTimeout(tap)
      disposed = true
      clearTimeout(retryTimer)
      cancelAnimationFrame(request)
      events.abort()
      observer.disconnect()
      removeMotion()
      terrain?.forEach((part) => part.geometry.dispose())
      stream?.stop()
      officer?.dispose()
      fronts?.dispose()
      guide?.dispose()
      cast?.dispose()
      valley.dispose()
      grain.dispose()
      material.map?.dispose()
      material.dispose()
      barricade.dispose()
      target.dispose()
      screen.geometry.dispose()
      screen.material.dispose()
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
