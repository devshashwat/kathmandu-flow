import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from '../../components/Icon'
import { CityStreet } from './CityStreet'
import { distance, integer } from '../../components/Labels'
import { mapContextUrl } from '../../data'
import type { CameraRequest, MapStatus } from '../../map/model'
import type { Road } from '../../data'
import { RoadMap } from '../../map/RoadMap'
import { defaultRoad, RoadSearch } from '../explore/RoadSearch'
import { RoadInspector, roadAssignments } from '../explore/RoadInspector'
import { Comparison } from './Comparison'
import { useExperiment } from './useExperiment'

const stops = [
  ['Kanti Path', 'osm-224839048-9684915039-313286659'],
  ['New Road', 'osm-4840388-31152736-1464034173'],
  ['Ratna Park', 'osm-171603746-943246313-268301932'],
  ['Swayambhu', 'osm-233087384-1805146156-5066917669'],
] as const

type MapView = 'baseline' | 'experiment' | 'change'

function StreetLink({ road }: { road: Road }) {
  const [copied, setCopied] = useState(false)
  const [manual, setManual] = useState(false)
  const url = new URL(window.location.href)
  url.hash = '/playground?road=' + encodeURIComponent(road.id)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => clearTimeout(timer)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(url.href)
      setCopied(true)
    } catch {
      setManual(true)
    }
  }
  return manual ? (
    <input
      className="street-url"
      aria-label="Street link"
      readOnly
      value={url.href}
      onFocus={(e) => e.target.select()}
    />
  ) : (
    <button type="button" className="street-link" onClick={copy} aria-live="polite">
      <Icon name="link" size={16} />
      {copied ? 'Link copied' : 'Copy street link'}
    </button>
  )
}

function ExpandMap() {
  const [expanded, setExpanded] = useState(false)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const update = () => setExpanded(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', update)
    return () => document.removeEventListener('fullscreenchange', update)
  }, [])
  if (!document.fullscreenEnabled || failed) return null
  const label = expanded ? 'Exit full screen' : 'Full screen map'
  return (
    <button
      type="button"
      className="expand-map"
      title={label}
      aria-label={label}
      onClick={(event) => {
        const surface = event.currentTarget.closest('.map-surface')
        if (document.fullscreenElement) void document.exitFullscreen()
        else void surface?.requestFullscreen().catch(() => setFailed(true))
      }}
    >
      <Icon name={expanded ? 'shrink' : 'expand'} size={17} />
    </button>
  )
}

export function Workspace({
  mode,
  roadId,
}: {
  mode: 'explore' | 'playground'
  roadId: string | null
}) {
  const experiment = useExperiment()
  const {
    bundle,
    loadError,
    settings,
    closedEdges,
    closedRoads,
    baselineRun,
    experimentRun,
    result,
  } = experiment
  const [selectedId, setSelectedId] = useState<string | null>()
  const [showTraffic, setShowTraffic] = useState(true)
  const [showBoundary, setShowBoundary] = useState(true)
  const [showLabels, setShowLabels] = useState(true)
  const [mapView, setMapView] = useState<MapView>('experiment')
  const [tab, setTab] = useState<'summary' | 'compare'>('summary')
  const [importError, setImportError] = useState('')
  const filePicker = useRef<HTMLInputElement>(null)
  const [frame, setFrame] = useState<CameraRequest>()
  const [mapStatus, setMapStatus] = useState<MapStatus>('loading')
  const [lastMode, setLastMode] = useState(mode)
  const mapSection = useRef<HTMLElement>(null)
  const actionMenu = useRef<HTMLDetailsElement>(null)
  const resultsPanel = useRef<HTMLDivElement>(null)
  const isPlaying = mode === 'playground'
  const roads = useMemo(() => bundle?.roads ?? [], [bundle])
  const [lastLink, setLastLink] = useState(roadId)
  const initial = useMemo(
    () => roads.find((road) => road.id === roadId) ?? defaultRoad(roads),
    [roads, roadId],
  )
  const selectedRoad =
    selectedId === undefined ? initial : roads.find((road) => road.id === selectedId)
  if (lastLink !== roadId) {
    setLastLink(roadId)
    if (roadId) {
      setSelectedId(undefined)
      setFrame(undefined)
    } else if (selectedId === undefined && lastLink && roads.some((r) => r.id === lastLink))
      setSelectedId(lastLink)
  }
  if (lastMode !== mode) {
    setLastMode(mode)
    setFrame({ street: isPlaying, target: roadId ? initial : (selectedRoad ?? initial) })
  }
  const camera = useMemo(
    () => frame ?? { street: isPlaying, target: initial },
    [frame, isPlaying, initial],
  )
  function visit(road: Road) {
    setSelectedId(road.id)
    setFrame({ street: true, target: road })
  }
  function showRoad(id: string) {
    const road = roads.find((road) => road.id === id)
    if (road) visit(road)
  }
  function cameraChange(street: boolean) {
    setFrame({ street, target: selectedRoad ?? initial })
  }

  const closedRoadIds = useMemo(() => new Set(closedRoads.map((road) => road.id)), [closedRoads])
  const closed = selectedRoad ? closedRoadIds.has(selectedRoad.id) : false
  const baselineReadings = useMemo(
    () => roadAssignments(roads, baselineRun.result),
    [roads, baselineRun.result],
  )
  const experimentReadings = useMemo(
    () =>
      roadAssignments(roads, result ?? (closedEdges.size === 0 ? baselineRun.result : undefined)),
    [roads, result, closedEdges.size, baselineRun.result],
  )
  const traffic =
    mapView === 'baseline'
      ? baselineRun.result
      : (result ?? (closedEdges.size === 0 ? baselineRun.result : undefined))
  const running = experimentRun.status === 'running'
  const loading = !bundle && !loadError

  function runScenario() {
    setMapView('experiment')
    void experiment.run().then((finished) => {
      if (finished) {
        setTab('compare')
        setMapView('change')
        cameraChange(false)
      }
    })
  }

  async function tryExample() {
    if (!selectedRoad || running || closedEdges.size) return
    setMapView('experiment')
    setTab('compare')
    if (await experiment.runExample(selectedRoad)) {
      setMapView('change')
      cameraChange(false)
    }
  }

  async function handleImport(file: File) {
    setImportError('')
    try {
      await experiment.importScenario(file)
      setMapView('experiment')
    } catch (error) {
      setImportError(error instanceof Error ? error.message : 'The scenario could not be imported.')
    }
  }

  function changeTab(next: typeof tab) {
    setTab(next)
    if (next === 'compare' && result) setMapView('change')
    if (next === 'summary' && mapView === 'change') setMapView('experiment')
  }

  function undo() {
    experiment.undo()
    cameraChange(isPlaying)
    setTab('summary')
    setMapView('experiment')
  }

  function showComparison() {
    changeTab('compare')
    resultsPanel.current?.scrollIntoView({ block: 'nearest' })
    resultsPanel.current
      ?.querySelector<HTMLButtonElement>('button:last-child')
      ?.focus({ preventScroll: true })
  }

  return (
    <div className="workspace page-frame">
      <div className="workbench">
        <section className="workspace-intro">
          <div className="question">
            <h1 className={selectedRoad && selectedRoad.name.length > 17 ? 'long-road' : undefined}>
              <span className="sr-only">
                {isPlaying ? 'Traffic playground' : 'Explore Kathmandu'}.{' '}
              </span>
              {running ? (
                'Finding new routes…'
              ) : result ? (
                'Where did traffic go?'
              ) : closedRoads.length ? (
                closedRoads.length === 1 ? (
                  <>{closedRoads[0].name} is closed.</>
                ) : (
                  <>{integer.format(closedRoads.length)} roads closed.</>
                )
              ) : selectedRoad ? (
                <>
                  What if <br className="question-break" />
                  we closed <span className="road-underline">{selectedRoad.name}?</span>
                </>
              ) : (
                'How does Kathmandu move?'
              )}
            </h1>
            <p>
              {running ? (
                'Calculating travel times across Kathmandu.'
              ) : result ? (
                'Compare travel times and see which streets gained or lost traffic.'
              ) : closedRoads.length ? (
                'Run the model to see how traffic moves around your closure.'
              ) : selectedRoad ? (
                <>
                  Trace the detours around this {distance(selectedRoad.lengthMeters)} stretch using
                  simulated trips across Kathmandu.
                </>
              ) : (
                'Choose a street on the map to try a road closure.'
              )}
            </p>
            <div className="workspace-actions">
              {selectedRoad && !closedEdges.size && !running && !result && (
                <button type="button" className="button example-button" onClick={tryExample}>
                  Simulate closure
                </button>
              )}
              {running && (
                <button className="button example-button" type="button" onClick={experiment.cancel}>
                  Stop
                </button>
              )}
              {!result && closedRoads.length > 0 && !running && (
                <button className="button example-button" type="button" onClick={runScenario}>
                  Run and compare
                </button>
              )}
              {result && (
                <button type="button" className="button example-button" onClick={showComparison}>
                  See what changed
                </button>
              )}
              {result && experiment.canUndo ? (
                <button className="choose-road" type="button" onClick={undo}>
                  Undo last edit
                </button>
              ) : (
                <button
                  className="choose-road"
                  type="button"
                  onClick={() => document.getElementById('road-search')?.focus()}
                >
                  {selectedRoad ? 'Pick another road' : 'Find a road'}
                </button>
              )}
            </div>
          </div>
          <CityStreet />
          <div className="stops">
            <header>
              <h2>Jump to a street</h2>
              {selectedRoad && <StreetLink key={selectedRoad.id} road={selectedRoad} />}
            </header>
            <div>
              {stops.map(([label, id]) => (
                <button
                  key={id}
                  disabled={!bundle}
                  type="button"
                  aria-pressed={selectedRoad?.id === id}
                  onClick={() => showRoad(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>
        <section ref={mapSection} className="map-panel panel" aria-labelledby="network-title">
          <div className="map-surface">
            <RoadSearch
              roads={roads}
              selectedId={selectedRoad?.id ?? null}
              closedIds={closedRoadIds}
              onSelect={showRoad}
            />

            {bundle && (
              <>
                <RoadMap
                  camera={camera}
                  onCameraChange={cameraChange}
                  trafficEdges={traffic?.edges}
                  onStatusChange={setMapStatus}
                  roads={roads}
                  contextUrl={mapContextUrl}
                  selectedRoadId={selectedRoad?.id ?? null}
                  closedRoadIds={closedRoadIds}
                  onSelectRoad={setSelectedId}
                  edgeResults={experimentReadings}
                  baselineEdgeResults={baselineReadings}
                  showBoundary={showBoundary}
                  showLabels={showLabels}
                  showTraffic={showTraffic}
                  view={mapView}
                />
                {showTraffic &&
                  ((closedEdges.size > 0 && mapView === 'experiment' && !result) ||
                    (mapView === 'baseline' && !baselineRun.result)) && (
                    <span className="map-preview-label">
                      {running
                        ? 'Assigning traffic…'
                        : mapView === 'baseline'
                          ? 'Baseline pending'
                          : 'Run to model traffic'}
                    </span>
                  )}
                {mapStatus !== 'fallback' && (
                  <div className="camera-switch" role="group" aria-label="Map perspective">
                    <button
                      type="button"
                      aria-pressed={!camera.street}
                      onClick={() => cameraChange(false)}
                    >
                      City map
                    </button>
                    <button
                      type="button"
                      aria-pressed={camera.street}
                      onClick={() => cameraChange(true)}
                    >
                      3D streets
                    </button>
                    <ExpandMap />
                  </div>
                )}
                <details className="map-layers">
                  <summary>
                    <Icon name="layers" size={17} /> Layers
                  </summary>
                  <div>
                    <label>
                      <input
                        type="checkbox"
                        checked={showTraffic}
                        onChange={(event) => setShowTraffic(event.currentTarget.checked)}
                      />{' '}
                      Modeled traffic
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        checked={showBoundary}
                        onChange={(event) => setShowBoundary(event.currentTarget.checked)}
                      />{' '}
                      Study boundary
                    </label>
                    <label>
                      <input
                        type="checkbox"
                        checked={showLabels}
                        onChange={(event) => setShowLabels(event.currentTarget.checked)}
                      />{' '}
                      Map labels
                    </label>
                  </div>
                </details>
              </>
            )}
            {loading && (
              <div className="map-message" role="status">
                <Icon name="map" size={28} />
                <p>Loading the local road network…</p>
              </div>
            )}
            {loadError && (
              <div className="map-message" role="alert">
                <Icon name="info" size={28} />
                <p>{loadError}</p>
                <button className="button" type="button" onClick={experiment.retryLoad}>
                  Retry loading
                </button>
              </div>
            )}
          </div>
          <div className="map-header">
            <h2 className="sr-only" id="network-title">
              <Icon name="map" size={17} /> Street network
            </h2>
            <div className="map-views" aria-label="Map result layer">
              <button
                type="button"
                aria-pressed={mapView === 'baseline'}
                onClick={() => setMapView('baseline')}
              >
                Baseline
              </button>
              <button
                type="button"
                aria-pressed={mapView === 'experiment'}
                onClick={() => setMapView('experiment')}
              >
                Experiment
              </button>
              <button
                type="button"
                aria-pressed={mapView === 'change'}
                disabled={!result || !baselineRun.result}
                onClick={() => setMapView('change')}
              >
                Change
              </button>
            </div>
            <div
              className="map-legend"
              aria-label={
                mapView === 'change' ? 'Volume to capacity change legend' : 'Map traffic legend'
              }
            >
              <span className="legend-heading">
                {mapView === 'change' ? 'Volume / capacity change' : 'Modeled traffic'}
              </span>
              {mapView === 'change' ? (
                <>
                  <span>
                    <i className="legend-line free lower" /> Lower V/C
                  </span>
                  <span>
                    <i className="legend-line heavy" /> Higher V/C
                  </span>
                </>
              ) : (
                <>
                  <span>
                    <i className="legend-line free" /> Free flow
                  </span>
                  <span>
                    <i className="legend-line moderate" /> Moderate
                  </span>
                  <span>
                    <i className="legend-line heavy" /> Heavy
                  </span>
                </>
              )}
              <span>
                <i className="legend-line blocked" /> Closed
              </span>
            </div>
          </div>
        </section>
      </div>
      <div className="edit-strip">
        <RoadInspector
          road={selectedRoad}
          closed={closed}
          reading={selectedRoad ? experimentReadings[selectedRoad.id] : undefined}
          snapshot={bundle?.manifest.network.sourceSnapshot}
          onToggle={(road) => {
            experiment.toggleRoad(road)
            setMapView('experiment')
          }}
          onClear={() => setSelectedId(null)}
        />
        <aside className="scenario-panel panel" aria-labelledby="scenario-title">
          <div className="panel-heading">
            <h2 id="scenario-title" className="sr-only">
              Scenario
            </h2>
            <details className="scenario-actions" ref={actionMenu}>
              <summary className="icon-button" aria-label="Scenario actions">
                <Icon name="menu" size={20} />
              </summary>
              <div className="actions-menu">
                <strong>{settings.name}</strong>
                <button
                  type="button"
                  disabled={!bundle}
                  onClick={() => {
                    experiment.downloadScenario()
                    if (actionMenu.current) actionMenu.current.open = false
                  }}
                >
                  <Icon name="download" size={16} /> Export scenario
                </button>
                <button
                  type="button"
                  disabled={!bundle}
                  onClick={() => {
                    filePicker.current?.click()
                    if (actionMenu.current) actionMenu.current.open = false
                  }}
                >
                  <Icon name="upload" size={16} /> Import scenario
                </button>
                <button
                  type="button"
                  disabled={!experiment.canUndo && !closedEdges.size && settings.mode === 'ue'}
                  onClick={() => {
                    experiment.reset()
                    setTab('summary')
                    setMapView('experiment')
                    if (actionMenu.current) actionMenu.current.open = false
                  }}
                >
                  <Icon name="reset" size={16} /> Reset scenario
                </button>
              </div>
            </details>
            <input
              ref={filePicker}
              className="sr-only"
              type="file"
              aria-label="Scenario file"
              tabIndex={-1}
              accept=".json,application/json"
              onChange={(event) => {
                const file = event.currentTarget.files?.[0]
                if (file) void handleImport(file)
                event.currentTarget.value = ''
              }}
            />
          </div>
          <div className="scenario-body">
            <div className="scenario-method">
              <label className="field-label" htmlFor="assignment-mode">
                Assignment model
              </label>
              <div className="select-wrap">
                <select
                  id="assignment-mode"
                  value={settings.mode}
                  onChange={(event) => {
                    experiment.setMode(event.currentTarget.value === 'so' ? 'so' : 'ue')
                    setMapView('experiment')
                  }}
                >
                  <option value="ue">User equilibrium</option>
                  <option value="so">System optimum</option>
                </select>
                <Icon name="down" size={14} />
              </div>
            </div>
            <div className="history-buttons">
              <button
                className="button quiet-button"
                disabled={!experiment.canUndo}
                type="button"
                onClick={undo}
              >
                <Icon name="undo" size={16} /> Undo
              </button>
              <button
                className="button quiet-button"
                disabled={!experiment.canRedo}
                type="button"
                onClick={() => {
                  experiment.redo()
                  setMapView('experiment')
                }}
              >
                <Icon name="redo" size={16} /> Redo
              </button>
            </div>
            <div className="scenario-run">
              {running ? (
                <button type="button" className="button primary-button" onClick={experiment.cancel}>
                  <Icon name="stop" size={15} /> Cancel simulation
                </button>
              ) : (
                <button
                  type="button"
                  className="button primary-button"
                  disabled={!bundle}
                  onClick={runScenario}
                >
                  <Icon name="play" size={16} /> Run simulation
                </button>
              )}
              <div className="run-state" role="status">
                {running
                  ? `Assigning traffic${experimentRun.iterations ? ` · iteration ${experimentRun.iterations}` : '…'}`
                  : experiment.announcement}
              </div>
              {experimentRun.error && (
                <p className="inline-error" role="alert">
                  {experimentRun.error}
                </p>
              )}
              {importError && (
                <p className="inline-error" role="alert">
                  {importError}
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>

      {baselineRun.error && (
        <p className="small inline-error" role="alert">
          Baseline could not run. {baselineRun.error}
        </p>
      )}
      <div className="results-wrap" ref={resultsPanel}>
        <Comparison
          tab={tab}
          onTab={changeTab}
          onVisit={(road) => {
            visit(road)
            setMapView('change')
            mapSection.current?.scrollIntoView({ block: 'center' })
            mapSection.current
              ?.querySelector<HTMLButtonElement>('.camera-switch button:nth-child(2)')
              ?.focus({ preventScroll: true })
          }}
          baseline={baselineRun.result}
          experiment={result}
          roads={roads}
          closureCount={closedRoads.length}
          isRunning={running}
          baselineRunning={baselineRun.status === 'running'}
        />
      </div>
      {result && tab !== 'compare' && (
        <button type="button" className="comparison-link" onClick={showComparison}>
          View baseline comparison <Icon name="chevron" size={14} />
        </button>
      )}
    </div>
  )
}
