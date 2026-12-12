import { useEffect, useState } from 'react'
import { Icon } from '../../components/Icon'
import { integer } from '../../components/Labels'
import { braessShortcutId, createBraessNetwork } from '../../core/fixtures/braess'
import type { AssignmentResult } from '../../core/types'
import { createAssignmentClient } from '../../workers/assignment-client'

const lessonNumber = new Intl.NumberFormat('en', { maximumFractionDigits: 4 })

const lessonEdges = [
  { id: 'O-A', path: 'M 84 159 L 256 63', x: 145, y: 91 },
  { id: 'A-D', path: 'M 293 65 L 466 160', x: 403, y: 91 },
  { id: 'O-B', path: 'M 84 181 L 256 276', x: 145, y: 259 },
  { id: 'B-D', path: 'M 293 275 L 466 181', x: 403, y: 259 },
  { id: 'A-B', path: 'M 275 77 L 275 262', x: 320, y: 171 },
]

function fixtureTime(seconds?: number | null) {
  return seconds == null ? '—' : `${lessonNumber.format(seconds / 60)} min`
}

function BraessDiagram({
  result,
  shortcutOpen,
}: {
  result?: AssignmentResult
  shortcutOpen: boolean
}) {
  const edges = new Map(result?.edges.map((edge) => [edge.id, edge]))
  return (
    <figure className="braess-diagram">
      <svg
        viewBox="0 0 550 342"
        role="img"
        aria-label="Four-junction network. Origin O branches to A and B, then rejoins at destination D. The optional one-way shortcut points from A to B."
      >
        <defs>
          <marker
            id="route-arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
            markerUnits="userSpaceOnUse"
          >
            <path d="M0 0L6 3 0 6z" fill="context-stroke" />
          </marker>
        </defs>
        {lessonEdges.map(({ id, path, x, y }) => {
          const edge = edges.get(id)
          const off = id === braessShortcutId && !shortcutOpen
          const width = edge?.flowPcuPerHour ? 2 + Math.min(edge.flowPcuPerHour / 600, 8) : 2
          return (
            <g key={id}>
              <path
                className={
                  off
                    ? 'lesson-edge edge-off'
                    : id === braessShortcutId
                      ? 'lesson-edge shortcut'
                      : 'lesson-edge'
                }
                d={path}
                strokeWidth={width}
                markerEnd={off ? undefined : 'url(#route-arrow)'}
                fill="none"
              />
              <text x={x} y={y} dominantBaseline="middle" textAnchor="middle">
                {off ? 'Closed' : fixtureTime(edge?.travelTimeSeconds)}
              </text>
            </g>
          )
        })}
        {[
          { id: 'O', x: 62, y: 170 },
          { id: 'A', x: 275, y: 54 },
          { id: 'B', x: 275, y: 286 },
          { id: 'D', x: 488, y: 170 },
        ].map(({ id, x, y }) => (
          <g key={id} className="lesson-node">
            <circle cx={x} cy={y} r="22" />
            <text x={x} y={y} dominantBaseline="central" textAnchor="middle">
              {id}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>Line width represents modeled flow. Labels show travel time per edge.</figcaption>
    </figure>
  )
}

export function BraessLesson() {
  const [demand, setDemand] = useState(4000)
  const [cost, setCost] = useState(0)
  const [shortcutOpen, setShortcutOpen] = useState(false)
  const [mode, setMode] = useState<'ue' | 'so'>('ue')
  const [result, setResult] = useState<AssignmentResult>()
  const [reference, setReference] = useState<AssignmentResult>()
  const [error, setError] = useState('')
  const [pending, setPending] = useState(true)

  useEffect(() => {
    const client = createAssignmentClient()
    let active = true
    setPending(true)
    setError('')
    const network = createBraessNetwork(demand, cost * 60)
    const closedEdgeIds = shortcutOpen ? [] : [braessShortcutId]
    const delay = window.setTimeout(() => {
      void (async () => {
        try {
          const selected = await client.run({
            network,
            mode,
            closedEdgeIds,
            scenarioVersion: 1,
            seed: 1,
          })
          const compared = await client.run({
            network,
            mode: mode === 'ue' ? 'so' : 'ue',
            closedEdgeIds,
            scenarioVersion: 2,
            seed: 1,
          })
          if (active) {
            setResult(selected)
            setReference(compared)
            setPending(false)
          }
        } catch (error) {
          if (active) {
            setError(error instanceof Error ? error.message : 'The assignment could not run.')
            setPending(false)
          }
        }
      })()
    }, 60)
    return () => {
      active = false
      window.clearTimeout(delay)
      client.dispose()
    }
  }, [cost, demand, mode, shortcutOpen])

  const selected = pending || error ? undefined : result
  const ue = mode === 'ue' ? selected : reference
  const so = mode === 'so' ? selected : reference
  const price =
    ue?.converged && so?.converged && so.totalSystemTravelTimePcuSecondsPerHour > 0
      ? ue.totalSystemTravelTimePcuSecondsPerHour / so.totalSystemTravelTimePcuSecondsPerHour
      : undefined
  const flows = new Map(selected?.edges.map((edge) => [edge.id, edge.flowPcuPerHour]))

  return (
    <div className="lesson-page page-frame">
      <div className="content-intro">
        <div className="place-line">
          <Icon name="book" size={15} /> Traffic mathematics
        </div>
        <h1>Braess’s paradox</h1>
        <p>
          Can adding a road make everyone’s trip slower? Open the shortcut and see how route choices
          change.
        </p>
      </div>
      <div className="lesson-grid">
        <section className="lesson-visual panel" aria-labelledby="lesson-network">
          <div className="panel-heading">
            <h2 id="lesson-network">
              <Icon name="map" size={17} /> Four-junction network
            </h2>
            <span className="badge demand-badge">Synthetic fixture</span>
          </div>
          <BraessDiagram result={selected} shortcutOpen={shortcutOpen} />
          <div className="lesson-paths" aria-label="Path flows">
            <div>
              <span>O → A → D</span>
              <strong>{selected ? integer.format(flows.get('A-D') ?? 0) : '—'}</strong>
              <small>travelers/h</small>
            </div>
            <div>
              <span>O → B → D</span>
              <strong>{selected ? integer.format(flows.get('O-B') ?? 0) : '—'}</strong>
              <small>travelers/h</small>
            </div>
            <div>
              <span>O → A → B → D</span>
              <strong>{selected ? integer.format(flows.get(braessShortcutId) ?? 0) : '—'}</strong>
              <small>travelers/h</small>
            </div>
          </div>
        </section>
        <section className="lesson-controls panel" aria-labelledby="lesson-controls">
          <div className="panel-heading">
            <h2 id="lesson-controls">
              <Icon name="flask" size={17} /> Experiment settings
            </h2>
          </div>
          <div className="lesson-control-body">
            <label className="shortcut-control">
              <input
                type="checkbox"
                checked={shortcutOpen}
                onChange={(event) => setShortcutOpen(event.currentTarget.checked)}
              />{' '}
              Shortcut open
            </label>
            <div className="range-control">
              <label htmlFor="lesson-demand">Travelers per hour</label>
              <output htmlFor="lesson-demand">{integer.format(demand)}</output>
              <input
                id="lesson-demand"
                type="range"
                min="500"
                max="7000"
                step="100"
                value={demand}
                onChange={(event) => setDemand(event.currentTarget.valueAsNumber)}
              />
            </div>
            <div className="range-control">
              <label htmlFor="lesson-cost">Shortcut travel time</label>
              <output htmlFor="lesson-cost">{cost} min</output>
              <input
                id="lesson-cost"
                type="range"
                min="0"
                max="40"
                step="1"
                value={cost}
                onChange={(event) => setCost(event.currentTarget.valueAsNumber)}
              />
            </div>
            <label className="field-label" htmlFor="lesson-assignment">
              Assignment model
            </label>
            <div className="select-wrap">
              <select
                id="lesson-assignment"
                value={mode}
                onChange={(event) => setMode(event.currentTarget.value === 'so' ? 'so' : 'ue')}
              >
                <option value="ue">User equilibrium</option>
                <option value="so">System optimum</option>
              </select>
              <Icon name="down" size={14} />
            </div>
          </div>
          <dl className="lesson-metrics" aria-live="polite">
            <div>
              <dt>Mean travel time</dt>
              <dd>{fixtureTime(selected?.meanTravelTimeSeconds)}</dd>
            </div>
            <div>
              <dt>Total travel time</dt>
              <dd>
                {selected
                  ? `${lessonNumber.format(selected.totalSystemTravelTimePcuSecondsPerHour / 60)} traveler·min/h`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt>Price of anarchy</dt>
              <dd>{price === undefined ? '—' : `${lessonNumber.format(price)}×`}</dd>
            </div>
          </dl>
          {pending && (
            <p className="sr-only" role="status">
              Updating the assignment.
            </p>
          )}
          {selected && (!ue?.converged || !so?.converged) && (
            <p className="lesson-warning">
              One assignment reached its numerical budget. Travel times are approximate.
            </p>
          )}
          {error && (
            <p className="inline-error" role="alert">
              {error}
            </p>
          )}
        </section>
      </div>
      <section className="lesson-explanation panel">
        <h2>Why the shortcut can backfire</h2>
        <p>
          User equilibrium places each traveler on a route with the lowest available travel time at
          the resulting traffic levels. The shortcut makes both congestion-sensitive roads available
          on one path. When many travelers choose that path, time increases on both links.
        </p>
        <p>
          System optimum minimizes travel time across all travelers. It accounts for the delay an
          additional traveler imposes on other people using the same link.
        </p>
        <details>
          <summary>Show the calculation</summary>
          <p>
            For the congestion-sensitive links, the travel time in minutes is the edge flow divided
            by 100. The other outer links each take 45 minutes. With 4,000 travelers per hour and
            the shortcut closed, demand splits evenly and each route takes 20 + 45 = 65 minutes.
            With a zero-minute shortcut open, travelers at equilibrium use both variable links and
            take 40 + 40 = 80 minutes.
          </p>
          <p>
            The price of anarchy divides the user-equilibrium total travel time by the
            system-optimal total for the same network and demand.
          </p>
        </details>
      </section>
    </div>
  )
}
