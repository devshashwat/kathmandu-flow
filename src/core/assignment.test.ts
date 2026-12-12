import { describe, expect, test } from 'vitest'
import { solveAssignment } from './assignment'
import { evaluateEdgeCost } from './congestion'
import { braessNetwork, braessShortcutId } from './fixtures/braess'
import { indexGraph, shortestPaths } from './graph'
import type { AssignmentMode, AssignmentResult, TrafficEdge, TrafficNetwork } from './types'

const variableEdge: TrafficEdge = {
  id: 'first',
  from: 'O',
  to: 'D',
  capacityPcuPerHour: 1000,
  cost: { kind: 'bpr', freeFlowSeconds: 100, alpha: 0.15, beta: 4 },
}

const parallelNetwork: TrafficNetwork = {
  version: 'parallel-v1',
  nodes: ['O', 'D', 'isolated'],
  edges: [
    variableEdge,
    {
      id: 'second',
      from: 'O',
      to: 'D',
      capacityPcuPerHour: 1000,
      cost: { kind: 'linear', freeFlowSeconds: 115, slopeSecondsPerPcuHour: 0 },
    },
  ],
  demand: [{ origin: 'O', destination: 'D', flowPcuPerHour: 1200 }],
}

function checkConservation(network: TrafficNetwork, result: AssignmentResult): void {
  const balance = new Map(network.nodes.map((node) => [node, 0]))
  for (const [index, edge] of network.edges.entries()) {
    const flow = result.edges[index]!.flowPcuPerHour
    expect(flow).toBeGreaterThanOrEqual(0)
    balance.set(edge.from, balance.get(edge.from)! + flow)
    balance.set(edge.to, balance.get(edge.to)! - flow)
  }
  for (const pair of result.odTravelTimes) {
    if (pair.shortestTravelTimeSeconds === null) continue
    balance.set(pair.origin, balance.get(pair.origin)! - pair.flowPcuPerHour)
    balance.set(pair.destination, balance.get(pair.destination)! + pair.flowPcuPerHour)
  }
  for (const flow of balance.values()) expect(Math.abs(flow)).toBeLessThan(1e-8)
}

describe('BPR edge cost', () => {
  test('time, derivative, integral and marginal cost match analytical values', () => {
    const result = evaluateEdgeCost(variableEdge, 1000)
    expect(result.timeSeconds).toBeCloseTo(115, 12)
    expect(result.derivative).toBeCloseTo(0.06, 12)
    expect(result.integral).toBeCloseTo(103_000, 10)
    expect(result.marginalSeconds).toBeCloseTo(175, 12)
    expect(evaluateEdgeCost(variableEdge, 0)).toEqual({
      timeSeconds: 100,
      derivative: 0,
      integral: 0,
      marginalSeconds: 100,
    })
  })

  test('rejects invalid capacity, flow, and overflow', () => {
    expect(() => evaluateEdgeCost({ ...variableEdge, capacityPcuPerHour: 0 }, 0)).toThrow(
      'capacity',
    )
    for (const flow of [-1, NaN, Infinity]) {
      expect(() => evaluateEdgeCost(variableEdge, flow)).toThrow('Flow')
    }
    expect(() => evaluateEdgeCost(variableEdge, Number.MAX_VALUE)).toThrow('numerical range')
  })

  test('travel time never falls below free-flow time on nonnegative inputs', () => {
    for (let flow = 0; flow <= 3000; flow += 15) {
      const result = evaluateEdgeCost(variableEdge, flow)
      expect(result.timeSeconds).toBeGreaterThanOrEqual(variableEdge.cost.freeFlowSeconds)
    }
  })
})

describe('directed shortest paths', () => {
  test('finds the cheapest parallel edge and uses input order on ties', () => {
    const graph = indexGraph(parallelNetwork)
    const lessExpensiveSecond = shortestPaths(graph, [115, 100], 0)
    expect([...lessExpensiveSecond.distances]).toEqual([0, 100, Infinity])
    expect([...lessExpensiveSecond.predecessors]).toEqual([-1, 1, -1])
    const tie = shortestPaths(graph, [100, 100], 0)
    expect(tie.predecessors[1]).toBe(0)
  })

  test('respects one-way edges and closures', () => {
    const closed = indexGraph(parallelNetwork, ['first'])
    expect(shortestPaths(closed, [100, 115], 0).distances[1]).toBe(115)
    expect(shortestPaths(closed, [100, 115], 1).distances[0]).toBe(Infinity)
    const disconnected = indexGraph(parallelNetwork, ['first', 'second'])
    expect(shortestPaths(disconnected, [100, 115], 0).distances[1]).toBe(Infinity)
  })

  test('settles requested destinations after replacing a worse tentative path', () => {
    const graph = indexGraph(braessNetwork)
    const costs = [2, 7, 4, 2, 0]
    const search = shortestPaths(graph, costs, 0, new Set([2, 3]))
    expect(search.distances[2]).toBe(2)
    expect(search.distances[3]).toBe(4)
    expect(search.predecessors[2]).toBe(4)
    expect(search.predecessors[3]).toBe(3)
  })

  test('rejects negative costs and malformed demand', () => {
    expect(() => shortestPaths(indexGraph(parallelNetwork), [-1, 115], 0)).toThrow('Routing cost')
    expect(() =>
      indexGraph({
        ...parallelNetwork,
        demand: [{ origin: 'missing', destination: 'D', flowPcuPerHour: 2 }],
      }),
    ).toThrow('unknown node')
  })
})

describe('Frank–Wolfe traffic assignment', () => {
  test.each<{
    mode: AssignmentMode
    shortcutOpen: boolean
    expectedMinutes: number
    shortcutFlow: number
  }>([
    { mode: 'ue', shortcutOpen: false, expectedMinutes: 65, shortcutFlow: 0 },
    { mode: 'ue', shortcutOpen: true, expectedMinutes: 80, shortcutFlow: 4000 },
    { mode: 'so', shortcutOpen: false, expectedMinutes: 65, shortcutFlow: 0 },
    { mode: 'so', shortcutOpen: true, expectedMinutes: 64.6875, shortcutFlow: 500 },
  ])('Braess $mode with shortcut open=$shortcutOpen', (example) => {
    const result = solveAssignment(braessNetwork, {
      mode: example.mode,
      closedEdgeIds: example.shortcutOpen ? [] : [braessShortcutId],
    })
    expect(result.converged).toBe(true)
    const minutes = result.meanTravelTimeSeconds! / 60
    expect(Math.abs(minutes - example.expectedMinutes)).toBeLessThanOrEqual(0.001)
    const shortcut = result.edges.find((edge) => edge.id === braessShortcutId)!
    expect(Math.abs(shortcut.flowPcuPerHour - example.shortcutFlow)).toBeLessThan(0.05)
    expect(shortcut.closed).toBe(!example.shortcutOpen)
    expect(result.servedDemand).toBe(4000)
    expect(result.unservedDemand).toBe(0)
    checkConservation(braessNetwork, result)
  })

  test('parallel BPR links equate UE times and reduce SO system time', () => {
    const ue = solveAssignment(parallelNetwork, { mode: 'ue' })
    const so = solveAssignment(parallelNetwork, { mode: 'so' })
    expect(ue.converged && so.converged).toBe(true)
    expect(ue.edges[0]!.flowPcuPerHour).toBeCloseTo(1000, 6)
    expect(ue.edges[0]!.travelTimeSeconds).toBeCloseTo(ue.edges[1]!.travelTimeSeconds!, 8)
    expect(so.totalSystemTravelTimePcuSecondsPerHour).toBeLessThan(
      ue.totalSystemTravelTimePcuSecondsPerHour,
    )
    checkConservation(parallelNetwork, ue)
    checkConservation(parallelNetwork, so)
  })

  test('conserves flows and keeps SO at or below UE across synthetic demand levels', () => {
    for (let flowPcuPerHour = 100; flowPcuPerHour <= 2400; flowPcuPerHour += 100) {
      const network = {
        ...parallelNetwork,
        demand: [{ origin: 'O', destination: 'D', flowPcuPerHour }],
      }
      const ue = solveAssignment(network, { mode: 'ue' })
      const so = solveAssignment(network, { mode: 'so' })
      expect(ue.converged && so.converged).toBe(true)
      expect(so.totalSystemTravelTimePcuSecondsPerHour).toBeLessThanOrEqual(
        ue.totalSystemTravelTimePcuSecondsPerHour + 1e-8,
      )
      checkConservation(network, ue)
      checkConservation(network, so)
    }
  })

  test('closing an unused link preserves deterministic assignment', () => {
    const network = {
      ...parallelNetwork,
      demand: [{ origin: 'O', destination: 'D', flowPcuPerHour: 300 }],
    }
    const original = solveAssignment(network, { mode: 'ue' })
    const closed = solveAssignment(network, { mode: 'ue', closedEdgeIds: ['second'] })
    expect(closed.meanTravelTimeSeconds).toBe(original.meanTravelTimeSeconds)
    expect(closed.edges.map((edge) => edge.flowPcuPerHour)).toEqual(
      original.edges.map((edge) => edge.flowPcuPerHour),
    )
  })

  test('reports each unserved pair alongside the solved feasible demand', () => {
    const impossible = { origin: 'D', destination: 'O', flowPcuPerHour: 300 }
    const network = { ...parallelNetwork, demand: [...parallelNetwork.demand, impossible] }
    const result = solveAssignment(network, { mode: 'ue' })
    expect(result.servedDemand).toBe(1200)
    expect(result.unservedDemand).toBe(300)
    expect(result.unservedPairs).toEqual([{ ...impossible, reason: 'no-open-directed-path' }])
    expect(result.warnings).toHaveLength(1)
    checkConservation(network, result)
    const fullyDisconnected = solveAssignment(network, {
      mode: 'so',
      closedEdgeIds: ['first', 'second'],
    })
    expect(fullyDisconnected.servedDemand).toBe(0)
    expect(fullyDisconnected.unservedDemand).toBe(1500)
    expect(fullyDisconnected.meanTravelTimeSeconds).toBeNull()
  })

  test('zero demand yields zero flow and a zero relative gap', () => {
    const result = solveAssignment({ ...parallelNetwork, demand: [] }, { mode: 'ue' })
    expect(result.edges.every((edge) => edge.flowPcuPerHour === 0)).toBe(true)
    expect(result.relativeGap).toBe(0)
    expect(result.meanTravelTimeSeconds).toBeNull()
    expect(result.objective).toBe(0)
  })

  test('an exhausted assignment does not report convergence', () => {
    const byIteration = solveAssignment(parallelNetwork, { mode: 'ue', maxIterations: 0 })
    const byTime = solveAssignment(parallelNetwork, {
      mode: 'ue',
      runtimeBudgetMs: Number.MIN_VALUE,
    })
    expect(byIteration).toMatchObject({ converged: false, stopReason: 'iteration-limit' })
    expect(byTime).toMatchObject({ converged: false, stopReason: 'runtime-budget' })
    expect(byIteration.relativeGap).toBeGreaterThan(0)
    expect(byTime.relativeGap).toBeGreaterThan(0)
  })
})
