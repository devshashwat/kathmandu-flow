import type { TrafficEdge, TrafficNetwork } from '../types'

export const braessShortcutId = 'A-B'

export function createBraessNetwork(
  demandPcuPerHour = 4000,
  shortcutCostSeconds = 0,
): TrafficNetwork {
  const edge = (from: string, to: string, seconds: number, slope: number): TrafficEdge => ({
    id: `${from}-${to}`,
    from,
    to,
    capacityPcuPerHour: 4000,
    cost: { kind: 'linear', freeFlowSeconds: seconds, slopeSecondsPerPcuHour: slope },
  })

  return {
    version: `braess-v1-${demandPcuPerHour}-${shortcutCostSeconds}`,
    nodes: ['O', 'A', 'B', 'D'],
    edges: [
      edge('O', 'A', 0, 0.6),
      edge('A', 'D', 2700, 0),
      edge('O', 'B', 2700, 0),
      edge('B', 'D', 0, 0.6),
      edge('A', 'B', shortcutCostSeconds, 0),
    ],
    demand: [{ origin: 'O', destination: 'D', flowPcuPerHour: demandPcuPerHour }],
  }
}

export const braessNetwork = createBraessNetwork()
