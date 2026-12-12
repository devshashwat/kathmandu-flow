import { useMemo, useRef, useState } from 'react'
import { Icon } from '../../components/Icon'
import { integer } from '../../components/Labels'
import { mapContextUrl } from '../../data'
import { RoadMap } from '../../map/RoadMap'
import { defaultRoad, RoadSearch } from '../explore/RoadSearch'
import { RoadInspector, roadAssignments } from '../explore/RoadInspector'
import { Comparison } from './Comparison'
import { useExperiment } from './useExperiment'

type MapView = 'baseline' | 'experiment' | 'change'

export function Workspace({ mode }: { mode: 'explore' | 'playground' }) {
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
  const actionMenu = useRef<HTMLDetailsElement>(null)
  const resultsPanel = useRef<HTMLDivElement>(null)
  const isPlaying = mode === 'playground'
  const roads = useMemo(() => bundle?.roads ?? [], [bundle])
  const initial = useMemo(() => defaultRoad(roads), [roads])
  const selectedRoad =
    selectedId === undefined ? initial : roads.find((road) => road.id === selectedId)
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
  const running = experimentRun.status === 'running'
  const loading = !bundle && !loadError

  function runScenario() {
    setMapView('experiment')
    void experiment.run().then((finished) => {
      if (finished && tab === 'compare') setMapView('change')
    })
  }

  async function tryExample() {
    if (!initial || running || closedEdges.size) return
    setSelectedId(initial.id)
    setMapView('experiment')
    setTab('compare')
    if (await experiment.runExample(initial)) {
      setMapView('change')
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

  function showComparison() {
    changeTab('compare')
    resultsPanel.current?.scrollIntoView({ block: 'nearest' })
    resultsPanel.current
      ?.querySelector<HTMLButtonElement>('button:last-child')
      ?.focus({ preventScroll: true })
  }

  return (
    <div className="workspace page-frame">
      <div className="workspace-intro">
        <div>
          <div className="place-line">
            <Icon name="pin" size={15} /> Kathmandu, Nepal
          </div>
          <h1>{isPlaying ? 'Traffic playground' : 'Explore Kathmandu'}</h1>
          <p>
            {closedEdges.size === 0
              ? 'Select a road to close it, or try a sample closure to see where traffic moves.'
              : result
                ? 'Compare the two maps or see which roads gained the most traffic below.'
                : running
                  ? 'Calculating how traffic moves around your closure…'
                  : 'Run the simulation to see how traffic responds to your changes.'}
          </p>
        </div>
        <div className="workspace-actions">
          {initial && closedEdges.size === 0 && !running && (
            <button type="button" className="button example-button" onClick={tryExample}>
              <Icon name="play" size={15} /> Try a {initial.name} closure
            </button>
          )}
          {result && (
            <button type="button" className="button example-button" onClick={showComparison}>
              <Icon name="compare" size={15} /> See what changed
            </button>
          )}
          <div className="workspace-status">
            <span className="badge map-data-badge">
              <span />
              {bundle?.manifest.network.source === 'OpenStreetMap'
                ? 'OSM road network'
                : loading
                  ? 'Loading network'
                  : loadError
                    ? 'Network unavailable'
                    : 'Synthetic road network'}
            </span>
            <span className="badge demand-badge">
              <Icon name="flask" size={14} /> Synthetic demand
            </span>
          </div>
        </div>
      </div>

      <div className="mobile-tools" aria-label="Quick workspace controls" role="group">
        <button
          className="button"
          type="button"
          onClick={() => document.getElementById('road-search')?.focus()}
        >
          <Icon name="search" size={16} /> Find road
        </button>
        <button className="button" type="button" onClick={showComparison}>
          <Icon name="compare" size={16} /> Compare results
        </button>
        {running ? (
          <button className="button primary-button" type="button" onClick={experiment.cancel}>
            <Icon name="stop" size={15} /> Stop
          </button>
        ) : (
          <button
            className="button primary-button"
            type="button"
            disabled={!bundle}
            onClick={runScenario}
          >
            <Icon name="play" size={15} /> Run
          </button>
        )}
      </div>

      <div className="workbench">
        <aside className="scenario-panel panel" aria-labelledby="scenario-title">
          <div className="panel-heading">
            <h2 id="scenario-title">
              <Icon name="flask" size={17} /> Scenario
            </h2>
            <details className="scenario-actions" ref={actionMenu}>
              <summary className="icon-button" aria-label="Scenario actions">
                <Icon name="menu" size={18} />
              </summary>
              <div className="actions-menu">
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
            <div className="scenario-caption">
              <span className="scenario-icon">
                <Icon name="map" size={18} />
              </span>
              <div>
                <div className="scenario-name">{settings.name}</div>
                <p>
                  {closedRoads.length
                    ? `${integer.format(closedRoads.length)} ${closedRoads.length === 1 ? 'road' : 'roads'} closed`
                    : 'No roads closed'}
                </p>
              </div>
            </div>
            <RoadSearch
              roads={roads}
              selectedId={selectedRoad?.id ?? null}
              closedIds={closedRoadIds}
              onSelect={(id) => {
                setSelectedId(id)
                if (window.matchMedia('(max-width: 600px)').matches) {
                  document.getElementById('road-inspector-title')?.focus()
                }
              }}
            />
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
                onClick={() => {
                  experiment.undo()
                  setMapView('experiment')
                }}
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

        <section className="map-panel panel" aria-labelledby="network-title">
          <div className="panel-heading map-header">
            <h2 id="network-title">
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
          </div>
          <div className="map-surface">
            {bundle && (
              <>
                <RoadMap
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
        </section>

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
