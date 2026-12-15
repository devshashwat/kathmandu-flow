import { streetBlocks } from './blocks'
import { actors } from './actors'
import { inside } from './vegetation'
import type { Stop, Position } from './stories'
export type Adventure = {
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
import { district } from './district'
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
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'low-power',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  renderer.shadowMap.autoUpdate = true
  renderer.autoClear = false
  const city = new Scene(),
    moving = new Scene()
  const cast = game ? actors(game.id, game.stop) : undefined
  if (cast) moving.add(cast.group)
  let blocks: Point[][] = []
  let turn = 0,
    heading = 0
  function destination(): Point {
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
    loading = false
  const sky = new HemisphereLight('#dae6ff', '#dcc7bc', 1.33)
  const sun = new DirectionalLight('#ffeacc', 2.87)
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
  sun.shadow.normalBias = 0.22
  sun.shadow.bias = -0.00019
  sun.shadow.radius = 2
  city.add(sun, sky)
  const fill = new DirectionalLight(sun.color, sun.intensity * 0.88)
  fill.position.copy(sun.position)
  moving.add(sky.clone(), fill)
  const fog = (city.fog = moving.fog = new FogExp2('#c0d2e0', 0.00066))
  const grain = noiseMap()
  const material = districtMaterial(grain)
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
  screen.frustumCulled = false
  composite.add(screen)
  let terrain: Mesh[] | undefined,
    barrier: Mesh | undefined,
    animation: ReturnType<typeof movingScene> | undefined
  let paths: ReturnType<typeof streets> = []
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
    if (game) {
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
    const ratio = Math.min(
      2,
      devicePixelRatio,
      Math.sqrt(
        (game ? (compact ? 640000 : 1100000) : compact ? 1300000 : 2073600) / (width * height),
      ),
    )
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    target.setSize(Math.floor(width * ratio), Math.floor(height * ratio))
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
    if (!dirty && !state.paused && now - previous < 32) {
      wake()
      return
    }
    if (!state.paused && previous) elapsed += Math.min(0.15, (now - previous) / 1000)
    const dt = Math.min(0.2, (now - previous) / 1000)
    const bike = game?.id === 0
    const speed = bike ? 12 : game ? 3.8 : 5
    if (walking && (side || forward || turn)) {
      yaw -= (turn + (bike ? side : 0)) * dt * 1.85
      const strafe = bike ? 0 : side
      const step = (dt * speed) / Math.max(1, Math.hypot(strafe, forward))
      heading = yaw + (bike ? 0 : Math.atan2(-strafe, -forward))
      if (!strafe && !forward) heading = yaw
      translate(strafe * step, forward * step)
    }
    previous = now
    if (dirty) {
      if (
        !loading &&
        focused &&
        Math.hypot(x, z) > (game ? 195 : 135) &&
        (walking || points.size === 0 || Math.hypot(x, z) > 310)
      ) {
        const center: Point = [origin[0] + x / 98625, origin[1] - z / 110810]
        if (center[0] > 85.277 && center[0] < 85.374 && center[1] > 27.667 && center[1] < 27.751)
          void focus(focused, center, place)
      }
      const y = ground(x, z)
      camera.aspect = width / height
      if (game) {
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
      fog.density = camera === eye ? 0.0018 : 0.00058 / (1 + Math.max(0, camera.position.y) / 340)
      camera.updateProjectionMatrix()
      screen.material.uniforms.planes.value.set(camera.near, camera.far)
      renderer.setRenderTarget(target)
      renderer.clear()
      valley.render(renderer, camera)
      renderer.render(city, camera)
      renderer.setRenderTarget(null)
      const pos = subject()
      pin.style.left = (1 + pos.x) * 50 + '%'
      pin.style.top = (1 - pos.y) * 50 + '%'
      pin.hidden =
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
      Math.hypot(side, forward) * speed,
      elapsed,
      game?.picked ?? false,
    )
    animation?.update(elapsed)
    renderer.clear()
    renderer.render(composite, camera)
    renderer.render(moving, camera)
    if (!state.paused) wake()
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
      animation = movingScene(paths, next.edges, next.closed, ground, origin)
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
    const home = destination?.location ?? roadCenter(road)
    const next = center ?? home
    const [data, elevationAt, cover] = await Promise.all([district(next), elevation, land])

    if (disposed || token !== serial) return
    loading = false
    place = destination
    const field = relief(next, elevationAt)
    ground = field.ground
    valley.focus(next, ground, field.reference)
    if (center) {
      x -= (next[0] - origin[0]) * 98625
      z -= (origin[1] - next[1]) * 110810
    }
    origin = next
    anchor = [(home[0] - origin[0]) * 98625, (origin[1] - home[1]) * 110810]
    if (terrain) {
      city.remove(...terrain)
      for (const part of terrain) part.geometry.dispose()
    }
    focused = road
    paths = streets(roads, origin)
    if (game)
      blocks = data.features
        .filter((f) => f.kind === 'building' && f.ring.some((p) => Math.hypot(...p) < 210))
        .map((f) => f.ring)
    terrain = streetBlocks(
      drape(districtModel(data.features, origin, paths, cover(origin)), ground),
      material,
      !!game,
    )
    city.add(...terrain)
    sun.shadow.needsUpdate = true
    traffic(state, true)
    if (!center) {
      reset()
      if (game?.position) {
        x = game.position.x
        z = game.position.z
        yaw = heading = game.position.yaw
      }
    }
    if (!width || !height) resize()
    dirty = true
    cancelAnimationFrame(request)
    render(performance.now())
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
    if (distance > 0 && !walking) {
      pitch = Math.max(0.13, Math.min(1.48, pitch + dy * 0.003))
      adjust(span() / distance, angle() - twist)
    } else if (points.size === 1 && moved >= 5) {
      if (walking) {
        look = Math.min(0.9, Math.max(-0.9, look + dy * 0.004))
        adjust(1, -dx * 0.006)
      } else pan(dx, dy)
    }
  }
  function up(e: PointerEvent) {
    if (!points.delete(e.pointerId)) return
    if (!points.size && Math.hypot(x, z) > (game ? 195 : 135)) {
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
  document.addEventListener('visibilitychange', wake, options)
  return {
    focus,
    aim() {
      const [u, v] = destination()
      yaw = heading = Math.atan2(x - u, z - v)
      look = 0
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
      cancelAnimationFrame(request)
      events.abort()
      observer.disconnect()
      removeMotion()
      terrain?.forEach((part) => part.geometry.dispose())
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
