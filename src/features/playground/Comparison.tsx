import { Icon } from '../../components/Icon'
import { integer, minutes, number, signed } from '../../components/Labels'
import type { Road } from '../../data'
import type { AssignmentResult } from '../../core/types'
import { cityGapTolerance } from './useExperiment'

function mostAffectedRoads(
  roads: readonly Road[],
  baseline: AssignmentResult,
  experiment: AssignmentResult,
) {
  const before = new Map(baseline.edges.map((edge) => [edge.id, edge.flowPcuPerHour]))
  const changes = new Map(
    experiment.edges
      .filter((edge) => !edge.closed)
      .map((edge) => [edge.id, edge.flowPcuPerHour - (before.get(edge.id) ?? 0)]),
  )
  const byName = new Map<string, { road: Road; delta: number }>()
  for (const road of roads) {
    if (!road.osmTags?.name) continue
    const key = road.name.trim().toLowerCase()
    for (const id of road.flowEdgeIds) {
      const change = changes.get(id) ?? 0
      if (Math.abs(change) > Math.abs(byName.get(key)?.delta ?? 1)) {
        byName.set(key, { road, delta: change })
      }
    }
  }
  return [...byName.values()].sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)).slice(0, 3)
}

const gapNumber = new Intl.NumberFormat('en', { maximumFractionDigits: 3 })
function percent(gap: number) {
  return `${gapNumber.format(gap * 100)}%`
}

function assignmentPairChanges(baseline: AssignmentResult, experiment: AssignmentResult) {
  const base = new Map(
    baseline.odTravelTimes.map((pair) => [
      `${pair.origin}|${pair.destination}`,
      pair.shortestTravelTimeSeconds,
    ]),
  )
  let improved = 0
  let harmed = 0
  let unreachable = 0
  for (const pair of experiment.odTravelTimes) {
    const baselineTime = base.get(`${pair.origin}|${pair.destination}`)
    const time = pair.shortestTravelTimeSeconds
    if (baselineTime == null) continue
    if (time == null) unreachable++
    else if (time - baselineTime > 1) harmed++
    else if (baselineTime - time > 1) improved++
  }
  return { improved, harmed, unreachable }
}

export function Comparison({
  tab,
  onTab,
  onVisit,
  baseline,
  experiment,
  roads,
  closureCount,
  isRunning,
  baselineRunning,
}: {
  tab: 'summary' | 'compare'
  onVisit: (road: Road) => void
  onTab: (tab: 'summary' | 'compare') => void
  baseline?: AssignmentResult
  experiment?: AssignmentResult
  roads: readonly Road[]
  closureCount: number
  isRunning: boolean
  baselineRunning: boolean
}) {
  const result = experiment ?? (closureCount === 0 ? baseline : undefined)
  const changes = baseline && experiment ? mostAffectedRoads(roads, baseline, experiment) : []
  const meanDelta =
    baseline?.meanTravelTimeSeconds != null && experiment?.meanTravelTimeSeconds != null
      ? (experiment.meanTravelTimeSeconds - baseline.meanTravelTimeSeconds) / 60
      : null
  const pairs = baseline && experiment ? assignmentPairChanges(baseline, experiment) : undefined
  const movedEdges =
    baseline && experiment
      ? (() => {
          const flows = new Map(baseline.edges.map((edge) => [edge.id, edge.flowPcuPerHour]))
          return experiment.edges.reduce(
            (changed, edge) =>
              !edge.closed && Math.abs(edge.flowPcuPerHour - (flows.get(edge.id) ?? 0)) > 1
                ? changed + 1
                : changed,
            0,
          )
        })()
      : null

  return (
    <section className="results-panel panel" aria-labelledby="results-heading">
      <div className="results-header">
        <div className="results-tabs" aria-label="Results view">
          <button
            type="button"
            className={tab === 'summary' ? 'current' : ''}
            aria-pressed={tab === 'summary'}
            onClick={() => onTab('summary')}
          >
            <Icon name="grid" size={15} /> Overview
          </button>
          <button
            type="button"
            className={tab === 'compare' ? 'current' : ''}
            aria-pressed={tab === 'compare'}
            onClick={() => onTab('compare')}
          >
            <Icon name="compare" size={16} /> Compare
          </button>
        </div>
        <span className="results-tag">
          <span
            className={isRunning || baselineRunning ? 'status-dot active' : 'status-dot neutral'}
          />
          {isRunning
            ? 'Simulation running'
            : baselineRunning
              ? 'Computing baseline'
              : experiment
                ? 'Experiment results'
                : 'Baseline reference'}
        </span>
      </div>
      {tab === 'summary' ? (
        <div className="results-content">
          <h2 id="results-heading" className="sr-only">
            Simulation overview
          </h2>
          <div className="summary-metrics">
            <div>
              <span className="result-label">Mean travel time</span>
              <strong>{minutes(result?.meanTravelTimeSeconds)}</strong>
              <small>Across served demand</small>
            </div>
            <div>
              <span className="result-label">Served demand</span>
              <strong>
                {result ? integer.format(result.servedDemand) : '—'} {result && <span>PCU/h</span>}
              </strong>
              <small>Modeled passenger-car units</small>
            </div>
            <div>
              <span className="result-label">Unserved demand</span>
              <strong>
                {result ? integer.format(result.unservedDemand) : '—'}{' '}
                {result && <span>PCU/h</span>}
              </strong>
              <small>Trips with no open path</small>
            </div>
            <div>
              <span className="result-label">Road closures</span>
              <strong>{closureCount}</strong>
              <small>Hypothetical edits</small>
            </div>
          </div>
          {result && !result.converged && (
            <p className="result-note">
              <Icon name="info" size={15} /> Approximate assignment · relative gap{' '}
              {percent(result.relativeGap)} after {integer.format(result.iterations)} iterations.
            </p>
          )}
        </div>
      ) : (
        <div className="results-content comparison-content">
          <h2 id="results-heading">Baseline comparison</h2>
          {baseline && experiment && pairs ? (
            <>
              <p className="comparison-explanation">
                {closureCount === 0
                  ? 'This experiment uses the same open roads and demand as the baseline.'
                  : movedEdges
                    ? `${integer.format(movedEdges)} open directed segments changed flow by more than 1 PCU/h. The assignment rerouted demand along available paths as congestion changed.`
                    : 'No open directed segments changed flow by more than 1 PCU/h.'}
                {pairs.unreachable > 0 &&
                  ` ${pairs.unreachable} previously reachable origin–destination pairs lost all paths.`}
                {experiment.unservedDemand !== baseline.unservedDemand &&
                  ' Mean times cover different sets of served trips.'}
              </p>
              {changes.length > 0 && (
                <div className="road-changes">
                  <h3>Where traffic shifted</h3>
                  <p>
                    Each figure shows the largest change on an open segment of a named road, in one
                    direction. Select a road to see that segment on the map.
                  </p>
                  <ul>
                    {changes.map(({ road, delta }) => (
                      <li key={road.id}>
                        <button
                          className="visit-change"
                          type="button"
                          onClick={() => onVisit(road)}
                        >
                          {road.name}
                        </button>
                        <strong>{signed(delta)} PCU/h</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div
                className="table-scroll"
                tabIndex={0}
                role="region"
                aria-label="Comparison metrics"
              >
                <table className="comparison-table">
                  <thead>
                    <tr>
                      <th scope="col">Modeled metric</th>
                      <th scope="col">Baseline</th>
                      <th scope="col">Experiment</th>
                      <th scope="col">Change</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">Mean travel time</th>
                      <td>{minutes(baseline.meanTravelTimeSeconds)}</td>
                      <td>{minutes(experiment.meanTravelTimeSeconds)}</td>
                      <td>{meanDelta == null ? '—' : `${signed(meanDelta)} min`}</td>
                    </tr>
                    <tr>
                      <th scope="row">Total travel time</th>
                      <td>
                        {number.format(baseline.totalSystemTravelTimePcuSecondsPerHour / 3600)}{' '}
                        PCU·h/h
                      </td>
                      <td>
                        {number.format(experiment.totalSystemTravelTimePcuSecondsPerHour / 3600)}{' '}
                        PCU·h/h
                      </td>
                      <td>
                        {signed(
                          (experiment.totalSystemTravelTimePcuSecondsPerHour -
                            baseline.totalSystemTravelTimePcuSecondsPerHour) /
                            3600,
                        )}{' '}
                        PCU·h/h
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Total congestion delay</th>
                      <td>{number.format(baseline.totalDelayPcuSecondsPerHour / 3600)} PCU·h/h</td>
                      <td>
                        {number.format(experiment.totalDelayPcuSecondsPerHour / 3600)} PCU·h/h
                      </td>
                      <td>
                        {signed(
                          (experiment.totalDelayPcuSecondsPerHour -
                            baseline.totalDelayPcuSecondsPerHour) /
                            3600,
                        )}{' '}
                        PCU·h/h
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Peak volume / capacity</th>
                      <td>{number.format(baseline.maxVolumeCapacityRatio)}</td>
                      <td>{number.format(experiment.maxVolumeCapacityRatio)}</td>
                      <td>
                        {signed(
                          experiment.maxVolumeCapacityRatio - baseline.maxVolumeCapacityRatio,
                        )}
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">Unserved demand</th>
                      <td>{number.format(baseline.unservedDemand)} PCU/h</td>
                      <td>{number.format(experiment.unservedDemand)} PCU/h</td>
                      <td>{signed(experiment.unservedDemand - baseline.unservedDemand)} PCU/h</td>
                    </tr>
                    <tr>
                      <th scope="row">Relative gap</th>
                      <td>
                        {percent(baseline.relativeGap)} ·{' '}
                        {baseline.converged ? 'Converged' : 'Approximate'}
                      </td>
                      <td>
                        {percent(experiment.relativeGap)} ·{' '}
                        {experiment.converged ? 'Converged' : 'Approximate'}
                      </td>
                      <td>—</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="result-note">
                <Icon name="info" size={15} /> {pairs.improved} origin–destination pairs faster and{' '}
                {pairs.harmed} slower based on modeled shortest times. Assignments target a relative
                gap of {percent(cityGapTolerance)}. Synthetic demand and capacity assumptions limit
                real-world interpretation.
              </p>
            </>
          ) : (
            <p className="quiet">
              {isRunning || baselineRunning
                ? 'The assignment is running. Metrics will appear here as soon as both results are ready.'
                : 'Run a simulation to compare the current scenario with the unchanged street network.'}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
