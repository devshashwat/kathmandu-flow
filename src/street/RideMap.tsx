import { I } from './RideIcon'
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent as Pointer } from 'react'
import type { FeatureCollection } from 'geojson'
import { Icon } from '../components/Icon'
import { mapContextUrl, type Road } from '../data'
import { worldPoint, type RidePoint, type RideStop } from './navigation'
import type { Position } from './stories'
import {
  chartTiles,
  loadChartTiles,
  paintChartTiles,
  mapRelief,
  paintRelief,
} from './rideCartography'
import './ride-map.css'

type Props = {
  onFoot?: boolean
  overview?: boolean
  roads: readonly Road[]
  stops: RideStop[]
  pos: Position
  route: RidePoint[]
  goal?: RidePoint
  visited: string[]
  full: boolean
  onPick: (stop: RideStop) => void
  onPoint: (point: RidePoint) => void
  onOpen: () => void
  onClose: () => void
  onClear: () => void
  onResume: () => void
  delivering: boolean
}
type Camera = { x: number; z: number; scale: number }
type Size = { width: number; height: number }
type Selection = { point: RidePoint; stop?: RideStop }
type Label = { name: string; point: RidePoint }
type HitBox = { x: number; y: number; width: number; stop: RideStop }
type Drawing = CanvasRenderingContext2D
const ink = '#10232b'
const gold = '#ffce58'
const mint = '#70e5cf'
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
const [west, north] = worldPoint([85.2771, 27.7509])
const [east, south] = worldPoint([85.3739, 27.6671])
function distance([x, z]: RidePoint, pos: Position) {
  return Math.hypot(x - pos.x, z - pos.z)
}
function meters(d: number) {
  return d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km'
}
function fit({ width, height }: Size): Camera {
  return {
    x: (west + east) / 2,
    z: (north + south) / 2,
    scale: Math.min(width / (east - west), height / (south - north)) * 0.9,
  }
}
function bounded(view: Camera, size: Size) {
  return {
    x: clamp(view.x, west, east),
    z: clamp(view.z, north, south),
    scale: clamp(view.scale, fit(size).scale * 0.7, 3.8),
  }
}
function fitRoute({ pos, route, goal }: Props, size: Size) {
  if (!goal) return fit(size)
  let left = pos.x,
    right = pos.x,
    top = pos.z,
    bottom = pos.z
  for (const [x, z] of [...route, goal]) {
    left = Math.min(left, x)
    right = Math.max(right, x)
    top = Math.min(top, z)
    bottom = Math.max(bottom, z)
  }
  return bounded(
    {
      x: (left + right) / 2,
      z: (top + bottom) / 2,
      scale: Math.min(
        2,
        (size.width - 140) / Math.max(1, right - left),
        (size.height - 110) / Math.max(1, bottom - top),
      ),
    },
    size,
  )
}
function unproject([px, py]: RidePoint, c: Camera, size: Size): RidePoint {
  return [c.x + (px - size.width / 2) / c.scale, c.z + (py - size.height / 2) / c.scale]
}
function zoom(c: Camera, size: Size, by: number, at: RidePoint, move: RidePoint = at) {
  const [x, z] = unproject(at, c, size)
  const scale = bounded({ ...c, scale: c.scale * by }, size).scale
  return bounded(
    {
      x: x - (move[0] - size.width / 2) / scale,
      z: z - (move[1] - size.height / 2) / scale,
      scale,
    },
    size,
  )
}

// Static paths are batched by class and area. The radar only draws nearby batches.
const layers = [
  'boundary',
  'park',
  'water',
  'river',
  'alley',
  'local-road',
  'galli',
  'tertiary',
  'secondary',
  'primary',
  'trunk',
] as const
type Layer = (typeof layers)[number]
type Batch = { path: Path2D; left: number; right: number; top: number; bottom: number }
type Atlas = Map<Layer, Map<string, Batch>>
function addLine(atlas: Atlas, layer: Layer, points: number[][], ring = false) {
  if (!points.length) return
  const projected = points.map(([lng, lat]) => worldPoint([lng, lat]))
  const [x, z] = projected[0]
  const key = Math.floor(x / 420) + '/' + Math.floor(z / 420)
  let group = atlas.get(layer)
  if (!group) atlas.set(layer, (group = new Map()))
  let batch = group.get(key)
  if (!batch) group.set(key, (batch = { path: new Path2D(), left: x, right: x, top: z, bottom: z }))
  batch.path.moveTo(x, z)
  for (const [a, b] of projected) {
    batch.path.lineTo(a, b)
    batch.left = Math.min(batch.left, a)
    batch.right = Math.max(batch.right, a)
    batch.top = Math.min(batch.top, b)
    batch.bottom = Math.max(batch.bottom, b)
  }
  if (ring) batch.path.closePath()
}

let terrain: Promise<Atlas> | undefined
function contextLayers() {
  terrain ??= fetch(mapContextUrl)
    .then(async (r) => {
      if (!r.ok) throw Error('Map context unavailable')
      const data: FeatureCollection = await r.json()
      const atlas: Atlas = new Map()
      for (const { geometry: g, properties } of data.features) {
        const layer = properties?.kind
        if (!layers.includes(layer)) continue
        const line = (p: number[][]) => addLine(atlas, layer, p)
        const ring = (p: number[][]) => addLine(atlas, layer, p, true)
        if (g.type === 'LineString') line(g.coordinates)
        if (g.type === 'MultiLineString') g.coordinates.forEach(line)
        if (g.type === 'Polygon') g.coordinates.forEach(ring)
        if (g.type === 'MultiPolygon') g.coordinates.forEach((p) => p.forEach(ring))
      }
      return atlas
    })
    .catch(() => {
      terrain = undefined
      return new Map() as Atlas
    })
  return terrain
}
function makeAtlas(roads: readonly Road[]) {
  const atlas: Atlas = new Map(),
    labels: Label[] = []
  for (const road of roads) {
    const type = road.highway.split('_')[0]
    const layer =
      type === 'residential' || type === 'living'
        ? 'galli'
        : type === 'trunk' || type === 'primary' || type === 'secondary'
          ? type
          : 'tertiary'
    addLine(atlas, layer, road.coordinates)
    if (road.name && road.name !== 'Galli' && road.name !== 'Lalitpur' && road.lengthMeters > 75)
      labels.push({
        name: road.name,
        point: worldPoint(road.coordinates[Math.floor(road.coordinates.length / 2)]),
      })
  }
  return { atlas, labels }
}
const paints: Record<Layer, [string, number, number]> = {
  boundary: ['#203940', 0, 0],
  park: ['#386a52', 0, 0],
  water: ['#287b91', 0, 0],
  river: ['#348ba1', 12, 2.3],
  alley: ['#465e5f', 2, 0.8],
  'local-road': ['#566f70', 3.5, 1.1],
  galli: ['#7a9089', 3, 1],
  tertiary: ['#829895', 5.5, 1.45],
  secondary: ['#98aeaa', 7, 1.85],
  primary: ['#9bafac', 8.5, 2.25],
  trunk: ['#b3c1b8', 10, 2.6],
}
type Tiles = Awaited<ReturnType<typeof loadChartTiles>>
const noTiles: Tiles = []
type Background = { terrain?: Atlas; relief?: HTMLCanvasElement; details: Tiles }
function drawBase(
  ctx: Drawing,
  view: Camera,
  size: Size,
  atlas: Atlas,
  { terrain, relief, details }: Background,
) {
  const { width: w, height: h } = size,
    { x, z, scale: s } = view
  ctx.fillStyle = '#142c34'
  ctx.fillRect(0, 0, w, h)
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.scale(s, s)
  ctx.translate(-x, -z)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  const dx = w / (2 * s) + 12,
    dz = h / (2 * s) + 12
  for (const level of layers) {
    if (
      (s < 0.17 && level === 'alley') ||
      (s < 0.05 && (level === 'local-road' || level === 'galli'))
    )
      continue
    if (level === 'park' && relief) paintRelief(ctx, relief)
    if (level === 'water') paintChartTiles(ctx, details, s)
    const batches = atlas.get(level) ?? terrain?.get(level)
    if (!batches) continue
    const [color, stroke, min] = paints[level]
    const paint = (line: number, tint: string) => {
      ctx.fillStyle = ctx.strokeStyle = tint
      if (line) ctx.lineWidth = line
      for (const b of batches.values()) {
        if (b.right < x - dx || b.left > x + dx || b.top > z + dz || b.bottom < z - dz) continue
        if (line) ctx.stroke(b.path)
        else ctx.fill(b.path, 'evenodd')
      }
    }
    const line = Math.max(stroke, min / s)
    if (s > 0.36 && stroke >= 3)
      paint(line + Math.min(1.6, 2.4 / s), level === 'river' ? '#234854' : '#172e36')
    if (level === 'water') paint(1.6, '#5a9ca5')
    paint(line, color)
  }
  ctx.restore()
}
function dot(
  ctx: Drawing,
  x: number,
  y: number,
  r: number,
  color: string,
  stroke = ink,
  weight = 1.75,
) {
  ctx.beginPath()
  ctx.arc(x, y, r, 0, Math.PI * 2)
  ctx.fillStyle = color
  ctx.fill()
  ctx.strokeStyle = stroke
  ctx.lineWidth = weight
  ctx.stroke()
}
function label(ctx: Drawing, name: string, x: number, y: number, color: string) {
  ctx.strokeStyle = '#122a31'
  ctx.lineWidth = 3.5
  ctx.strokeText(name, x, y)
  ctx.fillStyle = color
  ctx.fillText(name, x, y)
}
function rider(ctx: Drawing, x: number, y: number, rotation: number, scale: number) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)
  ctx.scale(scale, scale)
  dot(ctx, 0, 0, 16, '#50f5db32', '#7ffae0aa', 1.5)
  ctx.beginPath()
  ctx.moveTo(0, -12)
  ctx.lineTo(9, 9)
  ctx.lineTo(0, 5)
  ctx.lineTo(-9, 9)
  ctx.closePath()
  ctx.strokeStyle = ink
  ctx.lineWidth = 4
  ctx.stroke()
  ctx.fillStyle = mint
  ctx.fill()
  ctx.strokeStyle = 'white'
  ctx.lineWidth = 1.4
  ctx.stroke()
  ctx.restore()
}
type Raster = {
  canvas: HTMLCanvasElement
  view: Camera
  size: Size
  context: Background
  main: Atlas
  ratio: number
}
function paintMap(
  canvas: HTMLCanvasElement,
  props: Props,
  selection: Selection | undefined,
  view: Camera,
  size: Size,
  base: ReturnType<typeof makeAtlas>,
  background: Background,
  hits: HitBox[],
  previous?: Raster,
) {
  const ctx = canvas.getContext('2d', { alpha: false })
  if (!ctx) return
  const { width: w, height: h } = size,
    { full, pos, route, goal, visited, stops } = props
  const ratio = Math.min(2, window.devicePixelRatio || 1)
  if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  const angle = full ? 0 : pos.yaw,
    sin = Math.sin(angle),
    cos = Math.cos(angle)
  const radius = Math.min(w, h) / 2
  const centerX = w / 2,
    centerY = full ? h / 2 : h * 0.55
  const project = ([x, z]: RidePoint): RidePoint => [
    centerX + ((x - view.x) * cos - (z - view.z) * sin) * view.scale,
    centerY + ((x - view.x) * sin + (z - view.z) * cos) * view.scale,
  ]
  // Allow the mini camera to move within the cached raster without repainting roads.
  const pad = full ? 0 : Math.ceil(radius * 0.9)
  const bounds = { width: w + pad * 2, height: h + pad * 2 }
  const margin = full ? 0 : pad * 0.65
  let raster = previous
  if (
    !raster ||
    raster.context !== background ||
    raster.main !== base.atlas ||
    raster.ratio !== ratio ||
    raster.size.width !== bounds.width ||
    raster.size.height !== bounds.height ||
    raster.view.scale !== view.scale ||
    Math.abs(raster.view.x - view.x) * view.scale > margin ||
    Math.abs(raster.view.z - view.z) * view.scale > margin
  ) {
    const bitmap = previous?.canvas ?? document.createElement('canvas')
    bitmap.width = Math.round(bounds.width * ratio)
    bitmap.height = Math.round(bounds.height * ratio)
    const off = bitmap.getContext('2d', { alpha: false })
    if (!off) return
    off.scale(ratio, ratio)
    drawBase(off, view, bounds, base.atlas, background)
    raster = { canvas: bitmap, view, size: bounds, context: background, main: base.atlas, ratio }
  }
  ctx.save()
  ctx.translate(centerX, centerY)
  ctx.rotate(angle)
  ctx.drawImage(
    raster.canvas,
    (raster.view.x - view.x) * view.scale - bounds.width / 2,
    (raster.view.z - view.z) * view.scale - bounds.height / 2,
    bounds.width,
    bounds.height,
  )
  ctx.restore()
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  if (route.length > 1) {
    ctx.beginPath()
    ctx.moveTo(...project(route[0]))
    for (let i = 1; i < route.length; i++) ctx.lineTo(...project(route[i]))
    ctx.lineWidth = full ? 7.5 : 6
    ctx.strokeStyle = ink
    ctx.stroke()
    ctx.lineWidth = full ? 4.5 : 3.5
    ctx.strokeStyle = gold
    ctx.stroke()
  }
  hits.length = 0
  if (full) {
    // Keep labels away from controls, the rider and nearby points, even at city scale.
    const occupied: number[][] = [[...project([pos.x, pos.z]), 19, 19]]
    if (goal) occupied.push([...project(goal), 12, 12])
    if (selection) occupied.push([...project(selection.point), 15, 15])
    const compact = window.innerHeight <= 570
    occupied.push([w, 0, compact ? 112 : 67, compact ? 110 : 213])
    const annotate = (x: number, y: number, name: string, color: string, stop?: RideStop) => {
      const r = ctx.measureText(name).width / 2 + 5
      if (
        x < r ||
        x > w - r ||
        y < 12 ||
        y > h - 36 ||
        occupied.some(([a, b, c, d]) => Math.abs(x - a) < c + r && Math.abs(y - b) < 10 + d)
      )
        return
      occupied.push([x, y, r, 12])
      label(ctx, name, x, y, color)
      if (stop) hits.push({ x, y, width: r, stop })
      return true
    }
    ctx.font = '650 13px "Instrument Sans Variable", sans-serif'
    const points = []
    for (const stop of stops) {
      const [x, y] = project(stop.point)
      if (x < 0 || x > w || y < 0 || y > h) continue
      const found = visited.includes(stop.id)
      const targeted = goal && Math.hypot(goal[0] - stop.point[0], goal[1] - stop.point[1]) < 1
      const primary = selection?.stop === stop || targeted
      const radius = view.scale < 0.1 ? 3.3 : 5
      const color = found
        ? mint
        : stop.kind === 'landmark'
          ? '#f8d691'
          : stop.kind === 'shop'
            ? '#f09474'
            : '#e0ece9'
      dot(ctx, x, y, radius, color)
      if (found && view.scale >= 0.1) dot(ctx, x, y, 1, ink, ink, 1)
      occupied.push([x, y, radius + 1, radius + 1])
      points.push({
        x,
        y,
        stop,
        priority: primary ? 0 : stop.kind === 'landmark' ? 1 : stop.kind === 'district' ? 2 : 3,
      })
    }
    for (const { x, y, stop, priority } of points.sort((a, b) => a.priority - b.priority)) {
      const offset = priority === 0 ? 26 : 17
      const textColor = priority === 0 ? gold : '#fcf9ef'
      if (!annotate(x, y - offset, stop.name, textColor, stop))
        annotate(x, y + offset, stop.name, textColor, stop)
    }
    if (view.scale > 0.4) {
      ctx.font = '500 12px "Instrument Sans Variable", sans-serif'
      const used = new Set<string>()
      for (const l of base.labels) {
        const [x, y] = project(l.point)
        if (x < 0 || x > w || y < 0 || y > h || used.has(l.name)) continue
        used.add(l.name)
        annotate(x, y, l.name, '#c2d5d6')
      }
    }
  }
  if (goal) {
    let [x, y] = project(goal)
    if (!full) {
      const d = Math.hypot(x - w / 2, y - h / 2),
        k = Math.min(1, (radius - 10) / Math.max(1, d))
      x = w / 2 + (x - w / 2) * k
      y = h / 2 + (y - h / 2) * k
    }
    dot(ctx, x, y, full ? 10 : 6.5, gold, ink, 2.5)
    dot(ctx, x, y, full ? 3 : 2, ink, ink, 1)
  }
  if (full && selection) {
    const [x, y] = project(selection.point)
    dot(ctx, x, y, 13, '#ffce5844', gold, 2)
    dot(ctx, x, y, 5, gold)
  }
  rider(ctx, ...project([pos.x, pos.z]), full ? -pos.yaw : 0, full ? 1 : clamp(radius / 80, 0.7, 1))
  if (!full) {
    const x = w / 2 + sin * (radius - 13),
      y = h / 2 - cos * (radius - 13)
    ctx.font = '700 11px "Instrument Sans Variable", sans-serif'
    label(ctx, 'N', x, y, '#fff')
  }
  return raster
}

function MapCanvas({
  data,
  view,
  size,
  selection,
  change,
  pick,
}: {
  data: Props
  view: Camera
  size: Size
  selection?: Selection
  change: (update: (current: Camera) => Camera) => void
  pick: (s: Selection) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const cache = useRef<Raster | undefined>(undefined)
  const touches = useRef(new Map<number, RidePoint>())
  const moved = useRef(0)
  const hits = useRef<HitBox[]>([])
  const [terrain, setTerrain] = useState<Atlas>()
  const [relief, setRelief] = useState<HTMLCanvasElement>()
  const [details, setDetails] = useState<Tiles>([])
  const keys = chartTiles(view, size, !data.full)
  const visible = keys ? details : noTiles
  const background = useMemo(
    () => ({ terrain, relief, details: visible }),
    [terrain, relief, visible],
  )
  useEffect(() => {
    if (!keys) return
    const request = new AbortController()
    const timer = setTimeout(async () => {
      const loaded = await loadChartTiles(keys, request.signal)
      if (!request.signal.aborted) setDetails(loaded)
    }, 85)
    return () => {
      clearTimeout(timer)
      request.abort()
    }
  }, [keys])
  useEffect(() => {
    if (!data.full) return
    let active = true
    mapRelief()
      .then((raster) => {
        if (active) setRelief(raster)
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [data.full])
  const base = useMemo(() => makeAtlas(data.roads), [data.roads])
  useEffect(() => {
    let active = true
    contextLayers().then((c) => {
      if (active) setTerrain(c)
    })
    return () => {
      active = false
    }
  }, [])
  useLayoutEffect(() => {
    if (!canvas.current || !size.width || !size.height) return
    cache.current = paintMap(
      canvas.current,
      data,
      selection,
      view,
      size,
      base,
      background,
      hits.current,
      cache.current,
    )
  }, [data, view, size, base, background, selection])
  useEffect(() => {
    const el = canvas.current
    if (!el || !data.full) return
    function wheel(e: WheelEvent) {
      e.preventDefault()
      const point: RidePoint = [e.offsetX, e.offsetY]
      const amount = Math.exp(-clamp(e.deltaY, -250, 250) * 0.0025)
      change((current) => zoom(current, size, amount, point))
    }
    el.addEventListener('wheel', wheel, { passive: false })
    return () => el.removeEventListener('wheel', wheel)
  }, [data.full, size, change])
  function local(e: Pointer<HTMLCanvasElement>): RidePoint {
    const box = e.currentTarget.getBoundingClientRect()
    return [e.clientX - box.left, e.clientY - box.top]
  }
  function gesture() {
    const [a, b] = touches.current.values()
    return b
      ? {
          point: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as RidePoint,
          span: Math.hypot(a[0] - b[0], a[1] - b[1]),
        }
      : { point: a, span: 0 }
  }
  function down(e: Pointer<HTMLCanvasElement>) {
    if (!data.full || e.button !== 0 || touches.current.size >= 2) return
    e.currentTarget.setPointerCapture(e.pointerId)
    touches.current.set(e.pointerId, local(e))
    moved.current = touches.current.size === 1 ? 0 : 10
  }
  function drag(e: Pointer<HTMLCanvasElement>) {
    if (!touches.current.has(e.pointerId)) return
    const before = gesture()
    touches.current.set(e.pointerId, local(e))
    const after = gesture()
    moved.current += Math.hypot(before.point[0] - after.point[0], before.point[1] - after.point[1])
    if (moved.current >= 5)
      change((current) =>
        zoom(
          current,
          size,
          before.span > 3 ? after.span / before.span : 1,
          before.point,
          after.point,
        ),
      )
  }
  function up(e: Pointer<HTMLCanvasElement>) {
    if (!touches.current.delete(e.pointerId) || moved.current >= 5 || e.type !== 'pointerup') return
    const screen = local(e)
    const hit = hits.current.find(
      (b) => Math.abs(b.x - screen[0]) <= b.width && Math.abs(b.y - screen[1]) <= 10,
    )
    if (hit) return pick({ point: hit.stop.point, stop: hit.stop })
    const point = unproject(screen, view, size)
    let best: RideStop | undefined,
      range = 21 / view.scale
    for (const stop of data.stops) {
      const d = Math.hypot(stop.point[0] - point[0], stop.point[1] - point[1])
      if (d < range) {
        best = stop
        range = d
      }
    }
    if (best) pick({ point: best.point, stop: best })
    else if (!data.delivering)
      pick({ point: [clamp(point[0], west, east), clamp(point[1], north, south)] })
  }
  return (
    <canvas
      ref={canvas}
      className="km-chart"
      aria-hidden="true"
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
    />
  )
}

function useMapSize() {
  const container = useRef<HTMLDivElement>(null)
  const [size, set] = useState<Size>({ width: 0, height: 0 })
  useLayoutEffect(() => {
    const el = container.current
    if (!el) return
    function resize() {
      if (el?.clientWidth && el.clientHeight)
        set({ width: el.clientWidth, height: el.clientHeight })
    }
    const observer = new ResizeObserver(resize)
    observer.observe(el)
    resize()
    return () => observer.disconnect()
  }, [])
  return { container, size }
}

function Mini({ data }: { data: Props }) {
  const { container, size } = useMapSize()
  const { x, z } = data.pos
  return (
    <div className="km-radar" ref={container}>
      <button
        type="button"
        aria-label="Open city map"
        title="Open city map (M)"
        onClick={data.onOpen}
      >
        <MapCanvas
          data={data}
          view={{ x, z, scale: Math.max(0.54, Math.min(size.width, size.height) / 235) }}
          size={size}
          change={() => {}}
          pick={() => {}}
        />
      </button>
    </div>
  )
}

function Full({ data }: { data: Props }) {
  const { pos, stops, visited, onClose, onResume, goal, delivering } = data
  const { container, size } = useMapSize()
  const [camera, change] = useState<Camera | 'city' | 'route'>(
    delivering && !data.overview ? 'route' : 'city',
  )
  const [selection, pick] = useState<Selection>()
  const [query, search] = useState('')
  const [expanded, expand] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const view =
    camera === 'city'
      ? fit(size)
      : camera === 'route'
        ? fitRoute(data, size)
        : bounded(camera, size)
  const center: RidePoint = [size.width / 2, size.height / 2]
  const focus = () => change({ x: pos.x, z: pos.z, scale: Math.max(0.74, view.scale) })
  const scale = (by: number) => change(zoom(view, size, by, center))
  const reset = () => {
    change('city')
    expand(false)
    pick(undefined)
  }
  const sorted = useMemo(
    () =>
      stops
        .filter((s) => s.name.toLowerCase().includes(query.toLowerCase().trim()))
        .sort((a, b) => distance(a.point, pos) - distance(b.point, pos)),
    [query, pos, stops],
  )
  const unit =
    [10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((n) => n * view.scale >= 40) ?? 5000
  const selected = selection?.stop
  const current = goal
    ? stops.find((s) => Math.hypot(s.point[0] - goal[0], s.point[1] - goal[1]) < 1)
    : undefined
  const choose = (item: Selection) => {
    pick(item)
    expand(false)
    const [x, z] = item.point
    change({ x, z, scale: Math.max(view.scale, item.stop?.kind === 'district' ? 0.46 : 0.74) })
  }
  useLayoutEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      className="km-atlas"
      aria-label="City map"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          onClose()
          return
        }
        if (e.target instanceof HTMLInputElement) {
          e.stopPropagation()
          return
        }
        const delta = 68 / view.scale
        switch (e.key) {
          case 'c':
          case 'C':
            onClose()
            break
          case 'Home':
            reset()
            break
          case 'ArrowUp':
            change(bounded({ ...view, z: view.z - delta }, size))
            break
          case 'ArrowDown':
            change(bounded({ ...view, z: view.z + delta }, size))
            break
          case 'ArrowLeft':
            change(bounded({ ...view, x: view.x - delta }, size))
            break
          case 'ArrowRight':
            change(bounded({ ...view, x: view.x + delta }, size))
            break
          case '+':
          case '=':
            scale(1.6)
            break
          case '-':
            scale(1 / 1.6)
            break
          default:
            return
        }
        e.preventDefault()
        e.stopPropagation()
      }}
    >
      <header className="km-toolbar">
        <div className="km-heading">
          <I name="map" size={25} />
          <h2>City map</h2>
          <span lang="ne">काठमाडौं</span>
        </div>
        <button className="km-back" onClick={onResume}>
          <I name={data.onFoot ? 'walk' : 'helmet'} size={21} />
          {data.onFoot || data.overview ? 'Return to me' : 'Back to ride'}
        </button>
      </header>
      <aside className={'km-directory' + (expanded ? ' km-expanded' : '')}>
        <div className="km-searchline">
          <div className="km-input">
            <Icon name="search" size={21} />
            <input
              ref={input}
              placeholder="Find a place"
              aria-label="Find a place"
              value={query}
              onChange={(e) => {
                search(e.target.value)
                expand(true)
                list.current?.scrollTo(0, 0)
              }}
              onFocus={() => expand(true)}
              onClick={() => expand(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && sorted.length) {
                  input.current?.blur()
                  choose({ point: sorted[0].point, stop: sorted[0] })
                }
              }}
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => {
                  search('')
                  input.current?.focus()
                }}
              >
                <I name="close" size={19} />
              </button>
            )}
          </div>
          <button
            className="km-toggle"
            aria-expanded={expanded}
            aria-label={expanded ? 'Hide places' : 'Browse places'}
            onClick={() => expand(!expanded)}
          >
            <Icon name="down" size={23} />
          </button>
        </div>
        <div className="km-browse">
          <div className="km-subtitle">
            <strong>{query ? 'Places found' : 'Nearby places'}</strong>
            <span>
              {query ? sorted.length : visited.length + ' / ' + stops.length + ' visited'}
            </span>
          </div>
          <div ref={list} className="km-results">
            {sorted.length === 0 && (
              <p className="km-none">No matching places. Try another name.</p>
            )}
            {sorted.map((s) => (
              <button
                key={s.id}
                className="km-location"
                aria-pressed={selected?.id === s.id}
                onClick={() => choose({ stop: s, point: s.point })}
              >
                <span className={'km-symbol km-' + (visited.includes(s.id) ? 'visited' : s.kind)}>
                  <I
                    name={
                      visited.includes(s.id)
                        ? 'check'
                        : s.kind === 'shop'
                          ? 'shop'
                          : s.kind === 'landmark'
                            ? 'flag'
                            : 'marker'
                    }
                    size={19}
                  />
                </span>
                <span className="km-name">
                  {s.name}
                  {visited.includes(s.id) && <span className="sr-only">, visited</span>}
                </span>
                <span className="km-distance">{meters(distance(s.point, pos))}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>
      <section className="km-geography" aria-label="Explore the streets">
        <div className="km-canvas" ref={container}>
          <MapCanvas
            data={data}
            view={view}
            size={size}
            change={(update) =>
              change((current) => update(typeof current === 'string' ? view : current))
            }
            selection={selection}
            pick={choose}
          />
          <div className="km-control-stack">
            <button
              aria-label="Zoom in"
              title="Zoom in (+)"
              onClick={() => scale(1.6)}
              disabled={view.scale >= 3.8}
            >
              +
            </button>
            <button
              aria-label="Zoom out"
              title="Zoom out (−)"
              onClick={() => scale(1 / 1.6)}
              disabled={view.scale <= fit(size).scale * 0.7}
            >
              −
            </button>
            <button aria-label="Fit city" title="Fit city (Home)" onClick={reset}>
              <I name="expand" />
            </button>
            <button
              aria-label={data.onFoot ? 'Center on me' : 'Center on rider'}
              title={data.onFoot ? 'Center on me' : 'Center on rider'}
              onClick={() => {
                expand(false)
                focus()
              }}
            >
              <Icon name="compass" size={25} />
            </button>
          </div>
          <div className="km-attribution">
            <span className="km-scale" style={{ width: Math.max(30, unit * view.scale) }}>
              {meters(unit)}
            </span>
            <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
              © OpenStreetMap contributors
            </a>
          </div>
        </div>
        <div className="km-target" aria-live="polite">
          <div className="km-copy">
            <strong>
              {selection
                ? (selected?.name ?? 'Custom waypoint')
                : goal
                  ? (current?.name ?? (delivering ? 'Current delivery' : 'Waypoint'))
                  : 'Explore Kathmandu'}
            </strong>
            <p>
              {selection
                ? (selected?.description ?? 'Route to the nearest mapped road.')
                : delivering
                  ? 'Finish the delivery before setting a new waypoint.'
                  : goal
                    ? 'The gold line shows your route.'
                    : 'Choose a place or tap the map to set a waypoint.'}
            </p>
            {delivering && selected && <p>Finish the delivery before setting a new waypoint.</p>}
          </div>
          {selection && !delivering && (
            <button
              className="km-set"
              onClick={() => (selected ? data.onPick(selected) : data.onPoint(selection.point))}
            >
              Set waypoint
            </button>
          )}
          {!selection && goal && !delivering && (
            <button className="km-clear" onClick={data.onClear}>
              Clear waypoint
            </button>
          )}
          {selection && (
            <button
              className="km-dismiss"
              aria-label="Dismiss selection"
              onClick={() => pick(undefined)}
            >
              <I name="close" size={19} />
            </button>
          )}
        </div>
      </section>
    </dialog>
  )
}
export function RideMap(props: Props) {
  return props.full ? <Full data={props} /> : <Mini data={props} />
}
