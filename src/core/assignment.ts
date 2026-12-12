import {
  checkedFinite,
  integratedTravelTime,
  marginalCostSeconds,
  travelTimeSeconds,
} from './congestion'
import { indexGraph, shortestPaths, type IndexedGraph } from './graph'
import type {
  AssignmentProgress,
  AssignmentResult,
  AssignmentSettings,
  TrafficEdge,
  TrafficNetwork,
  UnservedPair,
} from './types'

export const assignmentDefaults = {
  maxIterations: 2000,
  relativeGapTolerance: 1e-6,
  runtimeBudgetMs: 5000,
} as const

type CostFunction = (edge: TrafficEdge, flow: number) => number

function allOrNothing(graph: IndexedGraph, costs: Float64Array, demandCount: number) {
  const flows = new Float64Array(costs.length)
  const odCosts = new Float64Array(demandCount).fill(Infinity)
  let demandWeightedCost = 0
  for (const [origin, { pairs, destinations }] of graph.demandByOrigin) {
    const { distances, predecessors } = shortestPaths(graph, costs, origin, destinations)
    for (const { destination, pair, index } of pairs) {
      const distance = distances[destination]!
      odCosts[index] = distance
      if (!Number.isFinite(distance)) continue

      const demand = pair.flowPcuPerHour
      demandWeightedCost += demand * distance
      let node = destination
      while (node !== origin) {
        const edge = predecessors[node]!
        flows[edge] = checkedFinite(flows[edge]! + demand, 'Assigned edge flow')
        node = graph.edgeSources[edge]!
      }
    }
  }
  return { flows, odCosts, demandWeightedCost: checkedFinite(demandWeightedCost, 'Routing total') }
}

function weightedCost(flows: Float64Array, costs: Float64Array): number {
  let total = 0
  for (const [index, flow] of flows.entries()) total += flow * costs[index]!
  return checkedFinite(total, 'Assignment total')
}

function updateFlows(
  edges: readonly TrafficEdge[],
  flows: Float64Array,
  routeFlows: Float64Array,
  cost: CostFunction,
): void {
  const changes: { index: number; direction: number }[] = []
  for (const [index, flow] of flows.entries()) {
    const direction = routeFlows[index]! - flow
    if (direction !== 0) changes.push({ index, direction })
  }

  const derivativeAt = (step: number) => {
    let derivative = 0
    for (const { index, direction } of changes) {
      const flow = (1 - step) * flows[index]! + step * routeFlows[index]!
      derivative += direction * cost(edges[index]!, flow)
    }
    return checkedFinite(derivative, 'Line-search derivative')
  }

  // The directional derivative of both objectives is monotone on this segment.
  if (derivativeAt(0) >= 0) return
  let step = 1
  if (derivativeAt(1) > 0) {
    let lower = 0
    let upper = 1
    for (let i = 0; i < 48; i += 1) {
      const midpoint = (lower + upper) / 2
      if (derivativeAt(midpoint) < 0) lower = midpoint
      else upper = midpoint
    }
    step = (lower + upper) / 2
  }

  for (const { index } of changes) {
    flows[index] = (1 - step) * flows[index]! + step * routeFlows[index]!
  }
}

function summarize(
  network: TrafficNetwork,
  graph: IndexedGraph,
  flows: Float64Array,
  mode: AssignmentSettings['mode'],
  progress: AssignmentProgress,
  stopReason: AssignmentResult['stopReason'],
  started: number,
): AssignmentResult {
  let totalSystemTravelTimePcuSecondsPerHour = 0
  let totalDelayPcuSecondsPerHour = 0
  let maxVolumeCapacityRatio = 0
  let objective = 0
  const actualCosts = new Float64Array(flows.length)
  const volumeCapacityDistribution = {
    belowHalfCapacity: 0,
    fromHalfToCapacity: 0,
    atOrOverCapacity: 0,
  }

  const edges = network.edges.map((edge, index) => {
    const closed = graph.closed[index] === 1
    const flowPcuPerHour = flows[index]!
    if (closed) {
      return {
        id: edge.id,
        closed,
        flowPcuPerHour,
        travelTimeSeconds: null,
        volumeCapacityRatio: 0,
      }
    }

    const seconds = travelTimeSeconds(edge, flowPcuPerHour)
    actualCosts[index] = seconds
    const volumeCapacityRatio = checkedFinite(flowPcuPerHour / edge.capacityPcuPerHour, 'V/C ratio')
    maxVolumeCapacityRatio = Math.max(maxVolumeCapacityRatio, volumeCapacityRatio)
    if (volumeCapacityRatio < 0.5) volumeCapacityDistribution.belowHalfCapacity += 1
    else if (volumeCapacityRatio < 1) volumeCapacityDistribution.fromHalfToCapacity += 1
    else volumeCapacityDistribution.atOrOverCapacity += 1

    const travelTime = flowPcuPerHour * seconds
    totalSystemTravelTimePcuSecondsPerHour += travelTime
    totalDelayPcuSecondsPerHour += flowPcuPerHour * (seconds - edge.cost.freeFlowSeconds)
    objective += mode === 'ue' ? integratedTravelTime(edge, flowPcuPerHour) : travelTime
    return {
      id: edge.id,
      closed,
      flowPcuPerHour,
      travelTimeSeconds: seconds,
      volumeCapacityRatio,
    }
  })

  const { odCosts } = allOrNothing(graph, actualCosts, network.demand.length)
  const unservedPairs: UnservedPair[] = []
  let servedDemand = 0
  let unservedDemand = 0
  const odTravelTimes = network.demand.map((pair, index) => {
    const time = odCosts[index]!
    if (Number.isFinite(time)) servedDemand += pair.flowPcuPerHour
    else if (pair.flowPcuPerHour > 0) {
      unservedDemand += pair.flowPcuPerHour
      unservedPairs.push({ ...pair, reason: 'no-open-directed-path' })
    }
    return { ...pair, shortestTravelTimeSeconds: Number.isFinite(time) ? time : null }
  })
  checkedFinite(servedDemand, 'Served demand')
  checkedFinite(unservedDemand, 'Unserved demand')
  checkedFinite(objective, 'Assignment objective')
  checkedFinite(totalSystemTravelTimePcuSecondsPerHour, 'Total system travel time')
  checkedFinite(totalDelayPcuSecondsPerHour, 'Total delay')

  const warnings: string[] = []
  if (unservedDemand > 0) {
    warnings.push('Some requested trips have no open directed route.')
  }
  if (stopReason === 'iteration-limit') warnings.push('The assignment reached its iteration limit.')
  if (stopReason === 'runtime-budget') warnings.push('The assignment reached its time budget.')

  return {
    ...progress,
    mode,
    edges,
    odTravelTimes,
    servedDemand,
    unservedDemand,
    unservedPairs,
    totalSystemTravelTimePcuSecondsPerHour,
    totalDelayPcuSecondsPerHour,
    meanTravelTimeSeconds:
      servedDemand > 0 ? totalSystemTravelTimePcuSecondsPerHour / servedDemand : null,
    maxVolumeCapacityRatio,
    volumeCapacityDistribution,
    objective,
    converged: stopReason === 'tolerance',
    stopReason,
    runtimeMs: performance.now() - started,
    warnings,
  }
}

/** Advances a Frank–Wolfe assignment one iteration at a time. */
export function* assignmentSteps(
  network: TrafficNetwork,
  settings: AssignmentSettings,
): Generator<AssignmentProgress, AssignmentResult> {
  const started = performance.now()
  const {
    mode,
    closedEdgeIds,
    maxIterations = assignmentDefaults.maxIterations,
    relativeGapTolerance = assignmentDefaults.relativeGapTolerance,
    runtimeBudgetMs = assignmentDefaults.runtimeBudgetMs,
  } = settings
  if (mode !== 'ue' && mode !== 'so') throw new RangeError('Unknown assignment mode.')
  if (!Number.isInteger(maxIterations) || maxIterations < 0) {
    throw new RangeError('Maximum iterations must be a nonnegative integer.')
  }
  if (
    !Number.isFinite(relativeGapTolerance) ||
    relativeGapTolerance <= 0 ||
    relativeGapTolerance > 1
  ) {
    throw new RangeError('The relative gap tolerance must be greater than zero and at most one.')
  }
  if (!Number.isFinite(runtimeBudgetMs) || runtimeBudgetMs <= 0) {
    throw new RangeError('The runtime budget must be finite and greater than zero.')
  }

  const graph = indexGraph(network, closedEdgeIds)
  const routingCost = mode === 'so' ? marginalCostSeconds : travelTimeSeconds
  const costs = Float64Array.from(network.edges, (edge) => edge.cost.freeFlowSeconds)
  const { flows } = allOrNothing(graph, costs, network.demand.length)
  let iterations = 0
  while (true) {
    for (const [index, edge] of network.edges.entries()) {
      costs[index] = graph.closed[index] ? 0 : routingCost(edge, flows[index]!)
    }
    const route = allOrNothing(graph, costs, network.demand.length)
    const currentCost = weightedCost(flows, costs)
    const relativeGap =
      currentCost > 0 ? Math.max(0, currentCost - route.demandWeightedCost) / currentCost : 0
    const progress = { iterations, relativeGap }
    if (relativeGap <= relativeGapTolerance) {
      return summarize(network, graph, flows, mode, progress, 'tolerance', started)
    }
    if (iterations >= maxIterations) {
      return summarize(network, graph, flows, mode, progress, 'iteration-limit', started)
    }
    if (performance.now() - started >= runtimeBudgetMs) {
      return summarize(network, graph, flows, mode, progress, 'runtime-budget', started)
    }

    yield progress
    if (performance.now() - started >= runtimeBudgetMs) {
      return summarize(network, graph, flows, mode, progress, 'runtime-budget', started)
    }
    updateFlows(network.edges, flows, route.flows, routingCost)
    iterations += 1
  }
}

/** Synchronous entry point for numerical tests. Browser UI uses the dedicated worker. */
export function solveAssignment(
  network: TrafficNetwork,
  settings: AssignmentSettings,
): AssignmentResult {
  const steps = assignmentSteps(network, settings)
  let step = steps.next()
  while (!step.done) step = steps.next()
  return step.value
}
