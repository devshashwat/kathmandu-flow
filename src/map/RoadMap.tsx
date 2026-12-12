import { useEffect, useRef, useState } from 'react'
import type { GeoJSONSource, Map as MapLibreMap, MapMouseEvent } from 'maplibre-gl'
import mapWorkerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import 'maplibre-gl/dist/maplibre-gl.css'
import './road-map.css'
import { roadCenter } from './city'
import { Traffic } from './Traffic'
import { Icon } from '../components/Icon'
import { MapOverview } from './MapOverview'
import { initialCenter, mapZoom, roadData, roadState, segmentDistance } from './model'
import type { CameraRequest, ContextData, RoadMapProps, RoadState, MapStatus } from './model'
import {
  boundaryLayers,
  drawLabel,
  labelLayers,
  mapStyle,
  operationalRoadLayers,
  roadSource,
} from './style'

const emptyContext: ContextData = { type: 'FeatureCollection', features: [] }

function homeCamera(element: HTMLElement) {
  return {
    center: initialCenter,
    zoom: mapZoom(element.clientWidth, element.clientHeight),
    pitch: 0,
    bearing: 0,
  }
}

function cameraPosition(camera: CameraRequest, element: HTMLElement) {
  if (!camera.street || !camera.target) return homeCamera(element)
  return {
    center: roadCenter(camera.target),
    pitch: 51,
    bearing: -31,
    zoom: element.clientWidth < 550 ? 16.35 : 16.95,
  }
}

function duration(ms: number) {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms
}

function distanceToRoad(map: MapLibreMap, event: MapMouseEvent, coordinates: number[][]) {
  const points = coordinates.map(([longitude, latitude]) => {
    const point = map.project([longitude, latitude])
    return [point.x, point.y] as [number, number]
  })
  let closest = Infinity
  for (let i = 1; i < points.length; i += 1) {
    closest = Math.min(
      closest,
      segmentDistance([event.point.x, event.point.y], points[i - 1], points[i]),
    )
  }
  return closest
}

function selectClosestRoad(map: MapLibreMap, event: MapMouseEvent, props: RoadMapProps) {
  const { x, y } = event.point
  const candidates = map.queryRenderedFeatures(
    [
      [x - 10, y - 10],
      [x + 10, y + 10],
    ],
    { layers: operationalRoadLayers },
  )
  let nearest: string | undefined
  let nearestDistance = 11
  for (const candidate of candidates) {
    const road = props.roads.find((entry) => entry.id === candidate.properties.id)
    if (!road) continue
    const distance = distanceToRoad(map, event, road.coordinates)
    if (distance < nearestDistance) {
      nearest = road.id
      nearestDistance = distance
    }
  }
  if (nearest) props.onSelectRoad(nearest)
}

async function loadContext(url: string | undefined, signal: AbortSignal): Promise<ContextData> {
  if (!url) return emptyContext
  const response = await fetch(url, { signal })
  if (!response.ok) throw new Error(`Map context request failed (${response.status})`)
  const data: ContextData = await response.json()
  if (data.type !== 'FeatureCollection' || !Array.isArray(data.features))
    throw new Error('Invalid map context')
  return data
}

function statesEqual(previous: RoadState | undefined, next: RoadState) {
  if (!previous) return !next.selected && !next.closed && next.ratio < 0 && next.difference === 0
  return (
    previous.selected === next.selected &&
    previous.closed === next.closed &&
    previous.ratio === next.ratio &&
    previous.difference === next.difference &&
    previous.change === next.change
  )
}

export function RoadMap(props: RoadMapProps) {
  const host = useRef<HTMLDivElement>(null)
  const caption = useRef<HTMLDivElement>(null)
  const instance = useRef<MapLibreMap | null>(null)
  const latest = useRef(props)
  const context = useRef<ContextData>(emptyContext)
  const loadedRoads = useRef<RoadMapProps['roads'] | null>(null)
  const featureStates = useRef(new Map<string, RoadState>())
  const [status, setStatus] = useState<MapStatus>('loading')
  const [contextLoaded, setContextLoaded] = useState(false)
  const [contextUnavailable, setContextUnavailable] = useState(false)
  const { contextUrl, camera, onCameraChange, trafficEdges } = props
  const [activeMap, setActiveMap] = useState<MapLibreMap>()
  const [tilesFailed, setTilesFailed] = useState(false)
  const [paused, setPaused] = useState(() => duration(1) === 0)
  const applied = useRef<CameraRequest | undefined>(undefined)

  useEffect(() => {
    latest.current = props
  }, [props])

  useEffect(() => {
    const container = host.current
    if (!container) return
    const abort = new AbortController()
    let map: MapLibreMap | undefined
    let observer: ResizeObserver | undefined
    let loadingTimeout: ReturnType<typeof setTimeout> | undefined

    async function mount(element: HTMLDivElement) {
      setStatus('loading')
      setContextLoaded(false)
      setContextUnavailable(false)
      const [baseContext, maplibre] = await Promise.all([
        loadContext(contextUrl, abort.signal).catch(() => {
          if (!abort.signal.aborted) setContextUnavailable(true)
          return emptyContext
        }),
        import('maplibre-gl').catch(() => undefined),
      ])
      if (abort.signal.aborted) return
      context.current = baseContext
      setContextLoaded(true)
      if (!maplibre) {
        setStatus('fallback')
        return
      }

      try {
        const { Map, ScaleControl, setWorkerUrl } = maplibre
        setWorkerUrl(mapWorkerUrl)
        const roads = latest.current.roads

        const activeMap = new Map({
          container: element,
          style: mapStyle(baseContext, roadData(roads)),
          ...cameraPosition(latest.current.camera, element),
          canvasContextAttributes: { failIfMajorPerformanceCaveat: false },
          attributionControl: false,
          dragRotate: true,
          pitchWithRotate: true,
          maxZoom: 19,
          minZoom: 9,
          maxPitch: 62,
          fadeDuration: 0,
          trackResize: false,
          renderWorldCopies: false,
        })
        applied.current = latest.current.camera
        activeMap.on('error', (event) => {
          if ('sourceId' in event && event.sourceId === 'city') setTilesFailed(true)
        })
        loadingTimeout = setTimeout(() => setStatus('fallback'), 45_000)
        map = activeMap
        instance.current = activeMap
        loadedRoads.current = roads
        featureStates.current.clear()
        activeMap
          .getCanvas()
          .setAttribute(
            'aria-label',
            'Kathmandu road map. Arrow keys pan the map. Use the road list to select roads with the keyboard.',
          )

        activeMap.addControl(new ScaleControl({ maxWidth: 76, unit: 'metric' }), 'bottom-left')

        activeMap.setMissingStyleImageResolver((id) => {
          if (activeMap.hasImage(id)) return
          const label = drawLabel(id)
          if (label) activeMap.addImage(id, label.image, { pixelRatio: label.pixelRatio })
        })
        activeMap.on('click', (event) => selectClosestRoad(activeMap, event, latest.current))
        activeMap.on('mouseenter', 'road-surface', () => {
          activeMap.getCanvas().style.cursor = 'pointer'
        })
        activeMap.on('mouseleave', 'road-surface', () => {
          activeMap.getCanvas().style.cursor = ''
        })
        activeMap.on('webglcontextlost', () => setStatus('fallback'))
        activeMap.on('webglcontextrestored', () => {
          featureStates.current.clear()
          activeMap.once('idle', () => {
            setStatus('ready')
          })
        })
        activeMap.once('load', () => {
          clearTimeout(loadingTimeout)
          setActiveMap(activeMap)
          setStatus('ready')
        })

        observer = new ResizeObserver(() => activeMap.resize())
        observer.observe(element)
      } catch {
        if (!abort.signal.aborted) setStatus('fallback')
      }
    }

    void mount(container)
    return () => {
      abort.abort()
      clearTimeout(loadingTimeout)
      observer?.disconnect()
      instance.current = null
      map?.remove()
    }
  }, [contextUrl])

  const { roads, selectedRoadId, showBoundary, showLabels, onStatusChange } = props
  useEffect(() => {
    onStatusChange?.(status)
  }, [onStatusChange, status])

  useEffect(() => {
    const map = instance.current
    if (status !== 'ready' || !map || loadedRoads.current === roads) return
    const source = map.getSource<GeoJSONSource>(roadSource)
    if (!source) return
    map.removeFeatureState({ source: roadSource })
    source.setData(roadData(roads))
    loadedRoads.current = roads
    featureStates.current.clear()
  }, [roads, status])

  useEffect(() => {
    const map = instance.current
    if (status !== 'ready' || !map) return
    const closed = new Set(props.closedRoadIds)

    for (const road of props.roads) {
      const state = roadState(road.id, props, closed)
      if (statesEqual(featureStates.current.get(road.id), state)) continue
      map.setFeatureState({ source: roadSource, id: road.id }, state)
      featureStates.current.set(road.id, state)
    }
  }, [props, status])

  useEffect(() => {
    const map = instance.current
    if (status !== 'ready' || !map) return
    for (const [layers, show] of [
      [boundaryLayers, showBoundary],
      [labelLayers, showLabels],
    ] as const) {
      const visibility = show === false ? 'none' : 'visible'
      for (const layer of layers) {
        if ((map.getLayoutProperty(layer, 'visibility') ?? 'visible') !== visibility)
          map.setLayoutProperty(layer, 'visibility', visibility)
      }
    }
  }, [showBoundary, showLabels, status])

  useEffect(() => {
    const map = instance.current
    const container = host.current
    if (status !== 'ready' || !map || !container || !selectedRoadId) return
    const road = roads.find((entry) => entry.id === selectedRoadId)
    if (!road?.coordinates.length) return
    const center = roadCenter(road)
    const label = caption.current
    function positionLabel() {
      if (!label || !map || !container) return
      const { x, y } = map.project(center)
      label.hidden = x < 0 || y < 0 || x > container.clientWidth || y > container.clientHeight
      if (label.hidden) return
      const edge = label.offsetWidth / 2 + 5
      label.style.left =
        Math.round(Math.max(edge, Math.min(container.clientWidth - edge, x))) + 'px'
      label.style.top = Math.round(y) + 'px'
      label.style.setProperty('--pin-x', Math.round(x - parseFloat(label.style.left)) + 'px')
      label.classList.toggle('below', y < 114)
    }
    const point = map.project(center)
    if (
      point.x < 18 ||
      point.y < 18 ||
      point.x > container.clientWidth - 18 ||
      point.y > container.clientHeight - 18
    ) {
      if (applied.current === latest.current.camera) map.jumpTo({ center })
    }
    positionLabel()
    map.on('move', positionLabel)
    map.on('resize', positionLabel)
    return () => {
      map.off('move', positionLabel)
      map.off('resize', positionLabel)
    }
  }, [roads, selectedRoadId, status, showLabels])

  useEffect(() => {
    if (!activeMap || status !== 'ready') return
    if (camera.street) activeMap.setMaxZoom(19)
    activeMap.setMinZoom(camera.street ? 15 : 9)
    if (!camera.street) activeMap.setMaxZoom(14.95)
    activeMap.setMaxPitch(camera.street ? 62 : 0)
    if (camera.street) {
      activeMap.dragRotate.enable()
      activeMap.touchZoomRotate.enableRotation()
    } else {
      activeMap.dragRotate.disable()
      activeMap.touchZoomRotate.disableRotation()
    }
    if (camera !== applied.current) {
      applied.current = camera
      activeMap.easeTo({
        ...cameraPosition(camera, activeMap.getContainer()),
        duration: duration(650),
      })
    }
  }, [activeMap, camera, status])

  function zoom(delta: number) {
    const map = instance.current
    if (map) map.zoomTo(map.getZoom() + delta, { duration: 0 })
  }

  function resetView() {
    const map = instance.current
    if (map && host.current) onCameraChange(camera.street)
  }

  const openStreetMap =
    props.attribution === 'OpenStreetMap' || roads.some((road) => road.source === 'OpenStreetMap')
  const className = ['kf-road-map', props.className].filter(Boolean).join(' ')

  return (
    <section
      className={className}
      aria-label="Kathmandu map"
      data-camera={camera.street ? 'street' : 'city'}
      data-map-status={status}
      data-map-ready={status === 'ready' ? 'true' : 'false'}
    >
      <div
        className="kf-road-map-host"
        ref={host}
        aria-hidden={status !== 'ready' ? true : undefined}
        inert={status !== 'ready'}
      />
      {status !== 'ready' && (
        <MapOverview data={context} contextLoaded={contextLoaded} {...props} />
      )}
      {status === 'ready' &&
        camera.street &&
        activeMap &&
        trafficEdges &&
        props.showTraffic &&
        props.view !== 'change' && (
          <Traffic map={activeMap} edges={trafficEdges} roads={roads} paused={paused} />
        )}
      {status === 'ready' && selectedRoadId && showLabels !== false && (
        <div ref={caption} aria-hidden="true" className="kf-caption">
          {roads.find((road) => road.id === selectedRoadId)?.name}
        </div>
      )}
      {status === 'loading' && (
        <div className="kf-map-message" role="status">
          Loading interactive map…
        </div>
      )}
      {status === 'fallback' && (
        <div className="kf-map-message" role="status">
          Interactive map unavailable. Use the road list or select a road in this overview.
        </div>
      )}
      {status === 'ready' && (
        <div className="kf-map-controls" role="group" aria-label="Map controls">
          {camera.street && (
            <>
              <button
                type="button"
                aria-label="Rotate left"
                title="Rotate left"
                onClick={() =>
                  activeMap?.rotateTo(activeMap.getBearing() - 45, { duration: duration(350) })
                }
              >
                <Icon name="reset" size={19} />
              </button>
              <button
                type="button"
                aria-label="Rotate right"
                title="Rotate right"
                onClick={() =>
                  activeMap?.rotateTo(activeMap.getBearing() + 45, { duration: duration(350) })
                }
              >
                <Icon name="reset" size={19} />
              </button>
            </>
          )}
          <button type="button" onClick={() => zoom(1)} aria-label="Zoom in" title="Zoom in">
            +
          </button>
          <button type="button" onClick={() => zoom(-1)} aria-label="Zoom out" title="Zoom out">
            −
          </button>
          <button
            type="button"
            onClick={resetView}
            aria-label="Reset map view"
            title="Reset map view"
          >
            <span className="kf-map-target" aria-hidden="true" />
          </button>
        </div>
      )}
      {status === 'ready' && camera.street && (
        <div className="street-caption">
          {trafficEdges && props.showTraffic && props.view !== 'change' && (
            <button
              type="button"
              onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play traffic' : 'Pause traffic'}
            >
              <Icon name={paused ? 'play' : 'pause'} size={15} /> {paused ? 'Play' : 'Pause'}
            </button>
          )}
          <span>{tilesFailed ? 'Some buildings unavailable' : 'Illustrative heights'}</span>
        </div>
      )}
      {contextUnavailable && status !== 'loading' && (
        <div className="kf-map-partial" role="status">
          Context map unavailable
        </div>
      )}
      <div className="kf-map-credit">
        {openStreetMap ? (
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
        ) : (
          'Synthetic network fixture'
        )}
      </div>
    </section>
  )
}
