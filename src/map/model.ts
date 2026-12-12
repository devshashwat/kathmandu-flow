import type { FeatureCollection, Geometry, LineString } from 'geojson'
import type { Road } from '../data'

export type MapView = 'baseline' | 'experiment' | 'change'
export type MapStatus = 'loading' | 'ready' | 'fallback'
export type MapEdgeResults = Readonly<Record<string, { volumeCapacityRatio: number }>>

export interface CameraRequest {
  street: boolean
  target: Road | undefined
}

export interface RoadMapProps {
  camera: CameraRequest
  onCameraChange: (street: boolean) => void
  trafficEdges?: readonly import('../core/types').EdgeAssignment[]

  roads: readonly Road[]
  contextUrl?: string
  selectedRoadId: string | null
  closedRoadIds: readonly string[] | ReadonlySet<string>
  onSelectRoad: (roadId: string) => void
  onStatusChange?: (status: MapStatus) => void
  edgeResults?: MapEdgeResults
  baselineEdgeResults?: MapEdgeResults
  showBoundary?: boolean
  showTraffic?: boolean
  showLabels?: boolean
  view?: MapView
  className?: string
  attribution?: 'OpenStreetMap' | 'Fixture'
}

export interface ContextProperties {
  kind: string
  name?: string
  nameNe?: string
  rank?: number
  highway?: string
}

export type ContextData = FeatureCollection<Geometry, ContextProperties>
export type RoadState = ReturnType<typeof roadState>

export const initialCenter: [number, number] = [85.3243, 27.7085]

export const mapColors = {
  paper: '#edf1f1',
  park: '#d2e5d7',
  water: '#8ac9e1',
  district: '#798890',
  localCasing: '#d5dede',
  localRoad: '#ffffff',
  primaryCasing: '#aebdc2',
  primaryRoad: '#ffffff',
  free: '#097c70',
  moderate: '#df8b10',
  heavy: '#ea4324',
  closed: '#151617',
  selected: '#141414',
  decrease: '#097c70',
  increase: '#ea4324',
}

export function mapZoom(width: number, height: number) {
  const scale = Math.min(width / 840, height / 570)
  return Math.max(10.95, Math.min(12.3, 11.96 + Math.log2(Math.max(scale, 0.45))))
}

export function isPrimary(highway: string) {
  return /^(motorway|trunk|primary|secondary)/.test(highway)
}

export function roadData(roads: readonly Road[]): FeatureCollection<LineString> {
  return {
    type: 'FeatureCollection',
    features: roads.map((road) => ({
      type: 'Feature',
      id: road.id,
      geometry: { type: 'LineString', coordinates: road.coordinates },
      properties: { id: road.id, primary: isPrimary(road.highway) },
    })),
  }
}

export function roadState(roadId: string, props: RoadMapProps, closed: ReadonlySet<string>) {
  const view = props.view ?? 'experiment'
  const ratio = props.edgeResults?.[roadId]?.volumeCapacityRatio
  const baseline = props.baselineEdgeResults?.[roadId]?.volumeCapacityRatio
  const selectedRatio = view === 'baseline' ? baseline : ratio
  return {
    selected: roadId === props.selectedRoadId,
    closed: view !== 'baseline' && closed.has(roadId),
    ratio:
      props.showTraffic !== false &&
      selectedRatio !== undefined &&
      Number.isFinite(selectedRatio) &&
      selectedRatio > 0
        ? selectedRatio
        : -1,
    difference:
      props.showTraffic !== false &&
      view === 'change' &&
      ratio !== undefined &&
      baseline !== undefined
        ? ratio - baseline
        : 0,
    change: view === 'change',
  }
}

export function getRoadInk(state: RoadState) {
  if (state.closed) return { color: mapColors.closed, width: 3.7, dash: [7, 5] }
  if (state.selected) return { color: mapColors.selected, width: 4, dash: [] }
  if (state.change) {
    if (Math.abs(state.difference) < 0.04) return null
    return {
      color: state.difference > 0 ? mapColors.increase : mapColors.decrease,
      width: Math.abs(state.difference) >= 0.2 ? 4 : 2.3,
      dash: state.difference < 0 ? [5, 3] : [],
    }
  }
  if (state.ratio < 0) return null
  if (state.ratio >= 0.85) return { color: mapColors.heavy, width: 4.05, dash: [] }
  if (state.ratio >= 0.55) return { color: mapColors.moderate, width: 3.1, dash: [] }
  return { color: mapColors.free, width: 1.85, dash: [] }
}

export function segmentDistance(
  point: [number, number],
  start: [number, number],
  end: [number, number],
) {
  const dx = end[0] - start[0]
  const dy = end[1] - start[1]
  const squaredLength = dx * dx + dy * dy
  const fraction =
    squaredLength === 0
      ? 0
      : Math.max(
          0,
          Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / squaredLength),
        )
  return Math.hypot(point[0] - start[0] - fraction * dx, point[1] - start[1] - fraction * dy)
}
