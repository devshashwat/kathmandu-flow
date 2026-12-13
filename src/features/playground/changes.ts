import type { Road } from '../../data'
import type { AssignmentResult } from '../../core/types'
export function mostAffectedRoads(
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
