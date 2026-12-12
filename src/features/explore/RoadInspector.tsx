import { Icon } from '../../components/Icon'
import { distance, integer, minutes, number, roadClass } from '../../components/Labels'
import type { AssignmentResult, EdgeAssignment } from '../../core/types'
import type { Road } from '../../data'

export function roadAssignments(roads: readonly Road[], result?: AssignmentResult) {
  const readings: Record<string, EdgeAssignment> = {}
  if (!result) return readings
  const byId = new Map(result.edges.map((edge) => [edge.id, edge]))
  for (const road of roads) {
    const edges = road.flowEdgeIds.flatMap((id) => {
      const edge = byId.get(id)
      return edge ? [edge] : []
    })
    const peak = edges.reduce<EdgeAssignment | undefined>((greatest, edge) => {
      if (!greatest || edge.volumeCapacityRatio > greatest.volumeCapacityRatio) return edge
      if (greatest.closed && !edge.closed) return edge
      return greatest
    }, undefined)
    if (peak) readings[road.id] = peak
  }
  return readings
}

export function RoadInspector({
  road,
  closed,
  reading,
  snapshot,
  onToggle,
  onClear,
}: {
  road?: Road
  closed: boolean
  reading?: EdgeAssignment
  snapshot?: string
  onToggle: (road: Road) => void
  onClear: () => void
}) {
  return (
    <aside className="inspector panel" aria-labelledby="road-inspector-title">
      <div className="inspector-heading">
        <h2 className="sr-only" id="road-inspector-title" tabIndex={-1}>
          <Icon name="info" size={17} /> Road inspector
        </h2>
        {road && (
          <button
            className="icon-button clear-road"
            aria-label="Clear road selection"
            type="button"
            onClick={onClear}
          >
            <Icon name="close" size={16} />
          </button>
        )}
      </div>
      {!road ? (
        <div className="inspector-empty">
          <div className="empty-icon">
            <Icon name="road" size={24} />
          </div>
          <h3>Select a road</h3>
          <p>Choose a road on the map or use the road search to inspect it.</p>
        </div>
      ) : (
        <>
          <div className="inspector-summary">
            <div className={closed ? 'road-state closed' : 'road-state'}>
              <span />
              {closed ? 'Closed' : 'Open'}
            </div>
            <h3>{road.name}</h3>
            {road.nameNe && road.nameNe !== road.name && (
              <p className="road-ne" lang="ne">
                {road.nameNe}
              </p>
            )}
            <p className="road-class">
              {roadClass(road.highway)} · {distance(road.lengthMeters)} ·{' '}
              {road.direction === 'one-way' ? 'One-way' : 'Two-way'}
            </p>
          </div>
          <button
            className={closed ? 'button reopen-button' : 'button close-road-button'}
            type="button"
            disabled={!road.flowEdgeIds.length}
            onClick={() => onToggle(road)}
          >
            <Icon name={closed ? 'check' : 'block'} size={17} />{' '}
            {closed ? 'Reopen road' : 'Close road'}
          </button>
          <details className="provenance">
            <summary>
              <Icon name="data" size={15} /> Road details <Icon name="down" size={14} />
            </summary>
            <dl className="inspection-facts">
              <div>
                <dt>Direction</dt>
                <dd>{road.direction === 'one-way' ? 'One-way' : 'Two-way'}</dd>
              </div>
              <div>
                <dt>Speed</dt>
                <dd>{integer.format(road.speedKph)} km/h</dd>
              </div>
              <div>
                <dt>Capacity</dt>
                <dd>{integer.format(road.capacityPcuPerHour)} PCU/h</dd>
              </div>
              <div>
                <dt>Modeled flow</dt>
                <dd>
                  {closed
                    ? '0 PCU/h'
                    : reading
                      ? `${integer.format(reading.flowPcuPerHour)} PCU/h`
                      : '—'}
                </dd>
              </div>
              <div>
                <dt>Travel time</dt>
                <dd>{closed ? 'Closed' : minutes(reading?.travelTimeSeconds)}</dd>
              </div>
              <div>
                <dt>Volume / capacity</dt>
                <dd>
                  {closed ? 'Closed' : reading ? number.format(reading.volumeCapacityRatio) : '—'}
                </dd>
              </div>
            </dl>
            <dl>
              <div>
                <dt>Geometry</dt>
                <dd>{road.source}</dd>
              </div>
              <div>
                <dt>Snapshot</dt>
                <dd>{snapshot?.slice(0, 10) || 'See Open Data'}</dd>
              </div>
              <div>
                <dt>Speed source</dt>
                <dd>{road.speedSource ?? 'Class default'}</dd>
              </div>
              <div>
                <dt>Lane source</dt>
                <dd>
                  {road.lanesSource ?? 'Class default'} · {road.lanes}
                </dd>
              </div>
              <div>
                <dt>Capacity</dt>
                <dd>Engineering assumption per direction</dd>
              </div>
              <div>
                <dt>Confidence</dt>
                <dd>{road.attributeStatus === 'synthetic' ? 'Synthetic' : 'Uncalibrated'}</dd>
              </div>
            </dl>
            <p>Flow, time and volume-to-capacity ratio use the busiest modeled direction.</p>
          </details>
        </>
      )}
    </aside>
  )
}
