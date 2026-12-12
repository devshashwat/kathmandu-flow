import { memo, useEffect, useRef } from 'react'
import type { MouseEvent, RefObject } from 'react'
import type { Position } from 'geojson'
import {
  getRoadInk,
  initialCenter,
  isPrimary,
  mapColors,
  mapZoom,
  roadState,
  segmentDistance,
} from './model'
import type { ContextData, RoadMapProps } from './model'

type Point = [number, number]
type Projection = (position: Position) => Point

function mercatorY(latitude: number) {
  const angle = (latitude * Math.PI) / 180
  return (Math.log(Math.tan(Math.PI / 4 + angle / 2)) * 180) / Math.PI
}

function projection(width: number, height: number): Projection {
  const scale = (512 * 2 ** mapZoom(width, height)) / 360
  const centerY = mercatorY(initialCenter[1])
  return ([longitude, latitude]) => [
    width / 2 + (longitude - initialCenter[0]) * scale,
    height / 2 - (mercatorY(latitude) - centerY) * scale,
  ]
}

function trace(context: CanvasRenderingContext2D, coordinates: Position[], project: Projection) {
  coordinates.forEach((position, index) => {
    const [x, y] = project(position)
    if (index === 0) context.moveTo(x, y)
    else context.lineTo(x, y)
  })
}

function drawContext(
  context: CanvasRenderingContext2D,
  data: ContextData,
  project: Projection,
  showBoundary: boolean,
) {
  const colors: Record<string, string> = {
    alley: '#ffffff',
    path: '#ffffff',
    'minor-road': '#ffffff',
    'local-road': mapColors.localRoad,
    street: mapColors.localRoad,
    road: mapColors.localRoad,
    'major-road': '#ffffff',
    'primary-road': '#ffffff',
    river: mapColors.water,
    water: mapColors.water,
    park: mapColors.park,
    green: mapColors.park,
    forest: mapColors.park,
    garden: mapColors.park,
    boundary: mapColors.district,
  }

  for (const feature of data.features) {
    const { geometry, properties } = feature
    const { kind } = properties
    const color = colors[kind]
    if (!color || (kind === 'boundary' && !showBoundary)) continue

    context.beginPath()
    if (geometry.type === 'LineString') trace(context, geometry.coordinates, project)
    if (geometry.type === 'MultiLineString')
      geometry.coordinates.forEach((line) => trace(context, line, project))
    if (geometry.type === 'Polygon')
      geometry.coordinates.forEach((ring) => trace(context, ring, project))
    if (geometry.type === 'MultiPolygon')
      geometry.coordinates.flat().forEach((ring) => trace(context, ring, project))

    if ((geometry.type === 'Polygon' || geometry.type === 'MultiPolygon') && kind !== 'boundary') {
      context.fillStyle = color
      context.fill('evenodd')
      continue
    }

    context.strokeStyle = color
    context.lineWidth =
      kind === 'river' || kind === 'water' ? 3.6 : kind === 'major-road' ? 1.65 : 1
    context.setLineDash(kind === 'boundary' ? [4, 4] : [])
    context.stroke()
  }
  context.setLineDash([])
}

function drawNames(context: CanvasRenderingContext2D, data: ContextData, project: Projection) {
  const drawn: Point[] = []
  context.font = '600 9px system-ui, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.strokeStyle = '#ffffff'
  context.fillStyle = '#263239'
  context.lineWidth = 2.5
  context.setLineDash([])

  for (const feature of data.features) {
    const { kind, name, rank } = feature.properties
    if (
      (kind !== 'neighborhood' && kind !== 'place') ||
      !name ||
      (rank ?? 1) > 1 ||
      feature.geometry.type !== 'Point'
    )
      continue
    const [x, y] = project(feature.geometry.coordinates)
    if (drawn.some(([labelX, labelY]) => Math.abs(labelX - x) < 71 && Math.abs(labelY - y) < 15))
      continue
    drawn.push([x, y])
    const label = name.toLocaleUpperCase('en-US')
    context.strokeText(label, x, y)
    context.fillText(label, x, y)
  }
}

type OverviewProps = RoadMapProps & { data: RefObject<ContextData>; contextLoaded: boolean }

export const MapOverview = memo(function MapOverview({ data, ...props }: OverviewProps) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    const closed = new Set(props.closedRoadIds)

    function draw() {
      if (!canvas || !context) return
      const { width, height } = canvas.getBoundingClientRect()
      if (!width || !height) return
      const resolution = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * resolution
      canvas.height = height * resolution
      const project = projection(width, height)
      context.scale(resolution, resolution)
      context.lineJoin = 'round'
      context.lineCap = 'round'
      context.fillStyle = mapColors.paper
      context.fillRect(0, 0, width, height)
      drawContext(context, data.current, project, props.showBoundary !== false)

      for (const road of props.roads) {
        context.beginPath()
        trace(context, road.coordinates, project)
        const primary = isPrimary(road.highway)
        context.setLineDash([])
        context.strokeStyle = primary ? mapColors.primaryCasing : mapColors.localCasing
        context.lineWidth = primary ? 3 : 1.9
        context.stroke()
        context.strokeStyle = primary ? mapColors.primaryRoad : mapColors.localRoad
        context.lineWidth = primary ? 2.25 : 1.4
        context.stroke()
      }

      for (const road of props.roads) {
        const state = roadState(road.id, props, closed)
        const ink = getRoadInk(state)
        if (!ink) continue
        context.beginPath()
        trace(context, road.coordinates, project)
        if (state.selected) {
          context.setLineDash([])
          context.strokeStyle = '#ffffff'
          context.lineWidth = 9
          context.stroke()
        }
        context.strokeStyle = ink.color
        context.lineWidth = ink.width
        context.setLineDash(ink.dash)
        context.stroke()
      }

      if (props.showLabels !== false) drawNames(context, data.current, project)
    }

    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    draw()
    return () => observer.disconnect()
  })

  function selectRoad(event: MouseEvent<HTMLCanvasElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const point: Point = [event.clientX - left, event.clientY - top]
    const project = projection(width, height)
    let nearest: string | undefined
    let nearestDistance = 9
    for (const road of props.roads) {
      const points = road.coordinates.map(project)
      for (let i = 1; i < points.length; i += 1) {
        const distance = segmentDistance(point, points[i - 1], points[i])
        if (distance < nearestDistance) {
          nearest = road.id
          nearestDistance = distance
        }
      }
    }
    if (nearest) props.onSelectRoad(nearest)
  }

  return (
    <canvas
      className="kf-map-overview"
      ref={ref}
      onClick={selectRoad}
      role="img"
      aria-label="Kathmandu road network overview. Use the road list to select roads with the keyboard."
    />
  )
})
