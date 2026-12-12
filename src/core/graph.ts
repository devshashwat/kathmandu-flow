import { checkedFinite, requireNonnegativeFinite, validateEdgeCost } from './congestion'
import type { OdDemand, TrafficNetwork } from './types'

export interface IndexedDemand {
  pair: OdDemand
  destination: number
  index: number
}

interface OriginDemand {
  pairs: IndexedDemand[]
  destinations: Set<number>
}

export interface IndexedGraph {
  offsets: Uint32Array
  outgoingEdges: Uint32Array
  edgeSources: Uint32Array
  edgeTargets: Uint32Array
  closed: Uint8Array
  demandByOrigin: Map<number, OriginDemand>
}

export function indexGraph(
  network: TrafficNetwork,
  closedEdgeIds: readonly string[] = [],
): IndexedGraph {
  const nodeIndexes = new Map<string, number>()
  for (const [index, id] of network.nodes.entries()) {
    if (!id || nodeIndexes.has(id)) throw new Error(`Invalid or duplicate node ID: ${id}`)
    nodeIndexes.set(id, index)
  }

  const edgeIndexes = new Map<string, number>()
  const offsets = new Uint32Array(network.nodes.length + 1)
  const edgeSources = new Uint32Array(network.edges.length)
  const edgeTargets = new Uint32Array(network.edges.length)
  for (const [index, edge] of network.edges.entries()) {
    if (!edge.id || edgeIndexes.has(edge.id)) {
      throw new Error(`Invalid or duplicate edge ID: ${edge.id}`)
    }

    const source = nodeIndexes.get(edge.from)
    const target = nodeIndexes.get(edge.to)
    if (source === undefined || target === undefined) {
      throw new Error(`Edge ${edge.id} references an unknown node.`)
    }
    validateEdgeCost(edge.cost, edge.capacityPcuPerHour)
    edgeIndexes.set(edge.id, index)
    edgeSources[index] = source
    edgeTargets[index] = target
    offsets[source + 1] = offsets[source + 1]! + 1
  }

  for (let node = 1; node < offsets.length; node += 1) {
    offsets[node] = offsets[node - 1]! + offsets[node]!
  }
  const outgoingEdges = new Uint32Array(network.edges.length)
  const next = offsets.slice(0, -1)
  for (const [edge, source] of edgeSources.entries()) {
    const position = next[source]!
    outgoingEdges[position] = edge
    next[source] = position + 1
  }

  const closed = new Uint8Array(network.edges.length)
  for (const id of closedEdgeIds) {
    const edge = edgeIndexes.get(id)
    if (edge === undefined) throw new Error(`Unknown closed edge: ${id}`)
    closed[edge] = 1
  }

  const demandByOrigin = new Map<number, OriginDemand>()
  for (const [index, pair] of network.demand.entries()) {
    const origin = nodeIndexes.get(pair.origin)
    const destination = nodeIndexes.get(pair.destination)
    if (origin === undefined || destination === undefined) {
      throw new Error('Origin or destination references an unknown node.')
    }
    requireNonnegativeFinite(pair.flowPcuPerHour, 'Origin–destination demand')
    if (pair.flowPcuPerHour === 0) continue
    let demands = demandByOrigin.get(origin)
    if (!demands) {
      demands = { pairs: [], destinations: new Set() }
      demandByOrigin.set(origin, demands)
    }
    demands.pairs.push({ pair, destination, index })
    demands.destinations.add(destination)
  }

  return { offsets, outgoingEdges, edgeSources, edgeTargets, closed, demandByOrigin }
}

class Frontier {
  private readonly nodes: Uint32Array
  private readonly positions: Int32Array
  private size = 0

  constructor(private readonly distances: Float64Array) {
    this.nodes = new Uint32Array(distances.length)
    this.positions = new Int32Array(distances.length).fill(-1)
  }

  private before(a: number, b: number): boolean {
    const aDistance = this.distances[a]!
    const bDistance = this.distances[b]!
    return aDistance < bDistance || (aDistance === bDistance && a < b)
  }

  private place(node: number, position: number): void {
    this.nodes[position] = node
    this.positions[node] = position
  }

  addOrDecrease(node: number): void {
    let index = this.positions[node]!
    if (index === -1) {
      index = this.size
      this.size += 1
    }
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2)
      const parentNode = this.nodes[parent]!
      if (!this.before(node, parentNode)) break
      this.place(parentNode, index)
      index = parent
    }
    this.place(node, index)
  }

  pop(): number | undefined {
    if (this.size === 0) return undefined
    const first = this.nodes[0]!
    this.positions[first] = -1
    this.size -= 1
    if (this.size === 0) return first
    const last = this.nodes[this.size]!
    let index = 0
    while (2 * index + 1 < this.size) {
      const left = 2 * index + 1
      const right = left + 1
      const childIndex =
        right < this.size && this.before(this.nodes[right]!, this.nodes[left]!) ? right : left
      const child = this.nodes[childIndex]!
      if (!this.before(child, last)) break
      this.place(child, index)
      index = childIndex
    }
    this.place(last, index)
    return first
  }
}

/**
 * Dijkstra over directed edges. Equal-cost paths keep the first discovered predecessor.
 * With targets supplied, only those targets are guaranteed to have final distances.
 */
export function shortestPaths(
  graph: IndexedGraph,
  costs: ArrayLike<number>,
  source: number,
  targets?: ReadonlySet<number>,
) {
  const nodeCount = graph.offsets.length - 1
  if (!Number.isInteger(source) || source < 0 || source >= nodeCount) {
    throw new RangeError('Unknown origin node.')
  }
  if (costs.length !== graph.edgeTargets.length) {
    throw new RangeError('The cost array must contain one value per edge.')
  }
  const distances = new Float64Array(nodeCount).fill(Infinity)
  const predecessors = new Int32Array(nodeCount).fill(-1)
  const frontier = new Frontier(distances)
  let remaining = targets?.size ?? 0
  distances[source] = 0
  frontier.addOrDecrease(source)

  let node = frontier.pop()
  while (node !== undefined) {
    if (targets?.has(node)) {
      remaining -= 1
      if (remaining === 0) break
    }
    const distance = distances[node]!
    for (let i = graph.offsets[node]!; i < graph.offsets[node + 1]!; i += 1) {
      const edge = graph.outgoingEdges[i]!
      if (graph.closed[edge]) continue
      const target = graph.edgeTargets[edge]!
      const cost = costs[edge]!
      requireNonnegativeFinite(cost, 'Routing cost')
      const candidate = checkedFinite(distance + cost, 'Shortest path distance')
      if (candidate < distances[target]!) {
        distances[target] = candidate
        predecessors[target] = edge
        frontier.addOrDecrease(target)
      }
    }
    node = frontier.pop()
  }
  return { distances, predecessors }
}
