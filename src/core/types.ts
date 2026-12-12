export interface BprCost {
  kind: 'bpr'
  freeFlowSeconds: number
  alpha: number
  beta: number
}

export interface LinearCost {
  kind: 'linear'
  freeFlowSeconds: number
  slopeSecondsPerPcuHour: number
}

export type EdgeCost = BprCost | LinearCost

export interface TrafficEdge {
  id: string
  from: string
  to: string
  capacityPcuPerHour: number
  cost: EdgeCost
}

export interface OdDemand {
  origin: string
  destination: string
  flowPcuPerHour: number
}

export interface TrafficNetwork {
  version: string
  nodes: readonly string[]
  edges: readonly TrafficEdge[]
  demand: readonly OdDemand[]
}

export type AssignmentMode = 'ue' | 'so'

export interface AssignmentSettings {
  mode: AssignmentMode
  closedEdgeIds?: readonly string[]
  maxIterations?: number
  relativeGapTolerance?: number
  runtimeBudgetMs?: number
}

export interface AssignmentProgress {
  iterations: number
  relativeGap: number
}

export interface EdgeAssignment {
  id: string
  flowPcuPerHour: number
  travelTimeSeconds: number | null
  volumeCapacityRatio: number
  closed: boolean
}

export interface OdTravelTime extends OdDemand {
  shortestTravelTimeSeconds: number | null
}

export interface UnservedPair extends OdDemand {
  reason: 'no-open-directed-path'
}

export interface AssignmentResult extends AssignmentProgress {
  mode: AssignmentMode
  edges: EdgeAssignment[]
  odTravelTimes: OdTravelTime[]
  servedDemand: number
  unservedDemand: number
  unservedPairs: UnservedPair[]
  meanTravelTimeSeconds: number | null
  totalSystemTravelTimePcuSecondsPerHour: number
  totalDelayPcuSecondsPerHour: number
  maxVolumeCapacityRatio: number
  volumeCapacityDistribution: {
    belowHalfCapacity: number
    fromHalfToCapacity: number
    atOrOverCapacity: number
  }
  objective: number
  converged: boolean
  stopReason: 'tolerance' | 'iteration-limit' | 'runtime-budget'
  warnings: string[]
  runtimeMs: number
}
