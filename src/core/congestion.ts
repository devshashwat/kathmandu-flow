import type { EdgeCost, TrafficEdge } from './types'

export function requireNonnegativeFinite(value: number, field: string): void {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${field} must be a finite nonnegative number.`)
  }
}

export function validateEdgeCost(cost: EdgeCost, capacityPcuPerHour: number): void {
  if (!Number.isFinite(capacityPcuPerHour) || capacityPcuPerHour <= 0) {
    throw new RangeError('Edge capacity must be finite and greater than zero.')
  }
  requireNonnegativeFinite(cost.freeFlowSeconds, 'Free-flow time')
  if (cost.kind === 'linear') {
    requireNonnegativeFinite(cost.slopeSecondsPerPcuHour, 'Linear slope')
  } else {
    requireNonnegativeFinite(cost.alpha, 'BPR alpha')
    if (!Number.isFinite(cost.beta) || cost.beta < 1) {
      throw new RangeError('BPR beta must be finite and at least one.')
    }
  }
}

export function checkedFinite(value: number, field: string): number {
  if (!Number.isFinite(value)) throw new RangeError(`${field} exceeded the numerical range.`)
  return value
}

function congestionSeconds(edge: TrafficEdge, flow: number): number {
  const { cost, capacityPcuPerHour } = edge
  if (cost.kind === 'linear') return cost.slopeSecondsPerPcuHour * flow
  if (cost.alpha === 0 || cost.freeFlowSeconds === 0 || flow === 0) return 0
  return cost.freeFlowSeconds * cost.alpha * (flow / capacityPcuPerHour) ** cost.beta
}

/** Travel time for a validated edge and nonnegative flow, in seconds. */
export function travelTimeSeconds(edge: TrafficEdge, flow: number): number {
  return checkedFinite(edge.cost.freeFlowSeconds + congestionSeconds(edge, flow), 'Travel time')
}

/** Marginal cost for the system optimum, in seconds. */
export function marginalCostSeconds(edge: TrafficEdge, flow: number): number {
  const exponent = edge.cost.kind === 'bpr' ? edge.cost.beta : 1
  const congestion = congestionSeconds(edge, flow)
  return checkedFinite(edge.cost.freeFlowSeconds + (1 + exponent) * congestion, 'Marginal cost')
}

/** Derivative with respect to flow in PCU per hour. */
export function travelTimeDerivative(edge: TrafficEdge, flow: number): number {
  if (edge.cost.kind === 'linear') return edge.cost.slopeSecondsPerPcuHour
  if (flow > 0) {
    return checkedFinite((congestionSeconds(edge, flow) / flow) * edge.cost.beta, 'Cost derivative')
  }
  const { freeFlowSeconds, alpha, beta } = edge.cost
  if (beta === 1) {
    return checkedFinite((freeFlowSeconds * alpha) / edge.capacityPcuPerHour, 'Cost derivative')
  }
  return 0
}

/** Integral from zero flow to x, in PCU-seconds per hour. */
export function integratedTravelTime(edge: TrafficEdge, flow: number): number {
  const exponent = edge.cost.kind === 'bpr' ? edge.cost.beta : 1
  const congestion = congestionSeconds(edge, flow)
  return checkedFinite(
    flow * (edge.cost.freeFlowSeconds + congestion / (1 + exponent)),
    'Integrated travel time',
  )
}

export function evaluateEdgeCost(edge: TrafficEdge, flow: number) {
  validateEdgeCost(edge.cost, edge.capacityPcuPerHour)
  requireNonnegativeFinite(flow, 'Flow')
  return {
    timeSeconds: travelTimeSeconds(edge, flow),
    derivative: travelTimeDerivative(edge, flow),
    integral: integratedTravelTime(edge, flow),
    marginalSeconds: marginalCostSeconds(edge, flow),
  }
}
