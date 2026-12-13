import {
  Color,
  DepthTexture,
  DirectionalLight,
  DoubleSide,
  Fog,
  HemisphereLight,
  Mesh,
  MeshLambertMaterial,
  OrthographicCamera,
  PerspectiveCamera,
  PCFShadowMap,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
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

export type TrafficState = { edges: readonly EdgeAssignment[]; paused: boolean; closed?: string }
export function createView(
  canvas: HTMLCanvasElement,
  pin: HTMLElement,
  roads: readonly Road[],
  select: (r: Road) => void,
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
  const atlas = new OrthographicCamera(-100, 100, 100, -100, 1, 1200)
  const eye = new PerspectiveCamera(70, 1, 0.12, 700)
  let camera: OrthographicCamera | PerspectiveCamera = atlas
  let x = 0,
    z = 0,
    walking = false,
    side = 0,
    forward = 0,
    look = 0
  let origin: Point = [0, 0],
    anchor: Point = [0, 0],
    loading = false
  const sky = new HemisphereLight('#e5f0ff', '#e0d6ce', 1.46)
  const sun = new DirectionalLight('#fff2dd', 2.38)
  sun.position.set(115, 190, 125)
  sun.castShadow = true
  sun.shadow.autoUpdate = false
  sun.shadow.mapSize.setScalar(2048)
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
  moving.add(sky.clone(), new DirectionalLight('#fff7e1', 1.45))
  city.background = new Color('#f6eada')
  city.fog = new Fog('#e9e2d6', 525, 820)
  moving.fog = city.fog
  const material = new MeshLambertMaterial({ side: DoubleSide, vertexColors: true })
  // Reuse the opaque city and its depth while only vehicles and birds move.
  const target = new WebGLRenderTarget(1, 1, { samples: 4, depthTexture: new DepthTexture(1, 1) })
  const composite = new Scene()
  const screen = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms: { picture: { value: target.texture }, depthMap: { value: target.depthTexture } },
      vertexShader: 'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 coord; uniform sampler2D picture,depthMap;
  void main(){gl_FragDepth=texture2D(depthMap,coord).x;gl_FragColor=texture2D(picture,coord);
  #include <colorspace_fragment>
  }`,
    }),
  )
  screen.frustumCulled = false
  composite.add(screen)
  let terrain: Mesh | undefined,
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
    pitch = focused?.name === 'Durbar Marg' ? 0.765 : 1.04
    const a =
      paths.find((p) => p.road.id === focused?.id)?.at((focused?.lengthMeters ?? 0) / 2).angle ?? 0
    yaw = focused?.name === 'Durbar Marg' ? -0.765 : Math.PI / 2 - a - 0.34
    if (walking) yaw = -Math.PI / 2 - a
    dirty = true
    wake()
  }
  function walk(enabled: boolean) {
    walking = enabled
    camera = walking ? eye : atlas
    city.background = new Color(walking ? '#c6dcf0' : '#f6eada')
    city.fog = moving.fog = new Fog(
      walking ? '#c6dcf0' : '#e9e2d6',
      walking ? 48 : 525,
      walking ? 220 : 820,
    )
    reset()
  }
  function drive(horizontal: number, vertical: number) {
    side = horizontal
    forward = vertical
    wake()
  }
  function translate(right: number, back: number) {
    x += right * Math.cos(yaw) + back * Math.sin(yaw)
    z += back * Math.cos(yaw) - right * Math.sin(yaw)
    dirty = true
    wake()
  }
  function resize() {
    width = canvas.clientWidth
    height = canvas.clientHeight
    if (!width || !height) return
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(2200000 / (width * height)))
    renderer.setPixelRatio(ratio)
    renderer.setSize(width, height, false)
    target.setSize(Math.floor(width * ratio), Math.floor(height * ratio))
    dirty = true
    wake()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  function render(now: number) {
    request = 0
    if (disposed || !width || !height || !terrain || document.hidden) return
    if (!dirty && !state.paused && now - previous < 32) {
      wake()
      return
    }
    if (!state.paused && previous) elapsed += Math.min(0.15, (now - previous) / 1000)
    if (walking && (side || forward)) {
      const step = Math.min(0.15, (now - previous) / 1000) * 5
      translate(side * step, forward * step)
    }
    previous = now
    if (dirty) {
      const scale = Math.min(372 / width, 219 / height) / zoom
      const offset = Math.min(73, height * 0.09) * scale
      if (!loading && focused && Math.hypot(x, z) > 135) {
        const center: Point = [origin[0] + x / 98625, origin[1] - z / 110810]
        if (center[0] > 85.277 && center[0] < 85.374 && center[1] > 27.667 && center[1] < 27.751)
          void focus(focused, center)
      }
      if (camera === eye) {
        eye.aspect = width / height
        eye.position.set(x, 1.95, z)
        eye.lookAt(x - Math.sin(yaw), 1.95 + look, z - Math.cos(yaw))
      } else {
        Object.assign(camera, {
          left: (-width * scale) / 2,
          right: (width * scale) / 2,
          top: (height * scale) / 2 - offset,
          bottom: (-height * scale) / 2 - offset,
        })
        const radius = 500 * Math.cos(pitch)
        camera.position.set(
          x + radius * Math.sin(yaw),
          500 * Math.sin(pitch),
          z + radius * Math.cos(yaw),
        )
        camera.lookAt(x, 0, z)
      }
      camera.updateProjectionMatrix()
      renderer.setRenderTarget(target)
      renderer.clear()
      renderer.render(city, camera)
      renderer.setRenderTarget(null)
      const pos = new Vector3(anchor[0], 0, anchor[1]).project(camera)
      pin.style.left = (1 + pos.x) * 50 + '%'
      pin.style.top = (1 - pos.y) * 50 + '%'
      pin.hidden = walking || Math.abs(pos.x) > 0.9 || Math.abs(pos.y) > 0.85
      dirty = false
    }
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
      animation = movingScene(paths, next.edges, next.closed)
      moving.add(animation.group)
      const blocked = paths.find((p) => p.road.id === next.closed)
      if (blocked) {
        barrier = new Mesh(closure(blocked), material)
        moving.add(barrier)
      }
    }
    state = next
    wake()
  }
  async function focus(road: Road, center?: Point) {
    const token = ++serial
    loading = true
    const next = center ?? roadCenter(road)
    const data = await district(next)

    if (disposed || token !== serial) return
    loading = false
    const home = roadCenter(road)
    if (center) {
      x -= (next[0] - origin[0]) * 98625
      z -= (origin[1] - next[1]) * 110810
    }
    origin = next
    anchor = [(home[0] - origin[0]) * 98625, (origin[1] - home[1]) * 110810]
    if (terrain) {
      city.remove(terrain)
      terrain.geometry.dispose()
    }
    focused = road
    paths = streets(roads, origin)
    terrain = new Mesh(districtModel(data.features, origin, paths), material)
    terrain.castShadow = true
    terrain.receiveShadow = true
    city.add(terrain)
    sun.shadow.needsUpdate = true
    traffic(state, true)
    if (!center) reset()
    resize()
    cancelAnimationFrame(request)
    render(performance.now())
    return data.partial ? 'partial' : 'ready'
  }
  function hit(x: number, y: number) {
    const project = ([u, v]: Point): Point => {
      const p = new Vector3(u, 0.1, v).project(camera)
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
    const scale = Math.min(372 / width, 219 / height) / zoom
    translate(-dx * scale, (-dy * scale) / Math.sin(pitch))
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
    zoom = Math.min(2.55, Math.max(0.82, zoom * factor))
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
      pitch = Math.max(0.53, Math.min(1.32, pitch + dy * 0.003))
      adjust(span() / distance, angle() - twist)
    } else if (points.size === 1 && moved >= 5) {
      if (walking) {
        look = Math.min(0.9, Math.max(-0.9, look + dy * 0.004))
        adjust(1, -dx * 0.006)
      } else pan(dx, dy)
    }
  }
  function up(e: PointerEvent) {
    if (
      !points.delete(e.pointerId) ||
      points.size ||
      walking ||
      moved >= 7 ||
      e.type !== 'pointerup'
    )
      return
    const u = e.offsetX,
      v = e.offsetY
    if (tap && Math.hypot(u - last[0], v - last[1]) < 38) {
      clearTimeout(tap)
      tap = undefined
      const factor = Math.min(1.65, 2.55 / zoom)
      pan(
        (width / 2 - u) * (1 - 1 / factor),
        (height / 2 - Math.min(73, height * 0.09) - v) * (1 - 1 / factor),
      )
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
      terrain?.geometry.dispose()
      material.dispose()
      target.dispose()
      screen.geometry.dispose()
      screen.material.dispose()
      sun.shadow.dispose()
      renderer.dispose()
    },
  }
}
