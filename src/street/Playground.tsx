import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { distance, integer } from '../components/Labels'
import type { Road } from '../data'
import type { EdgeAssignment } from '../core/types'
import { useExperiment } from '../features/playground/useExperiment'
import { mostAffectedRoads } from '../features/playground/changes'
import { MapOverview } from '../map/MapOverview'
import type { ContextData } from '../map/model'
import type { createView } from './view'
import { places, type Place } from './places'
import './street.css'

const stops = [
  'osm-171215507-31149202-268301932',
  'osm-4840388-31152736-1464034173',
  'osm-224839048-9684915039-313286659',
  'osm-171603746-943246313-268301932',
  'osm-233087384-1805146156-5066917669',
]
const empty: EdgeAssignment[] = []
const emptyRoads: Road[] = []
const placeAliases: Record<string, string> = {
  valley: 'काठमाडौं उपत्यका काठमाडौँ',
  boudhanath: 'बौद्धनाथ बौद्ध बौध्द बौधा bouddha bauddha boudha stupa',
  swayambhunath: 'स्वयम्भूनाथ स्वयम्भू monkey temple stupa',
  'durbar-square': 'काठमाडौं दरबार क्षेत्र बसन्तपुर basantapur hanuman dhoka maju dega',
  pashupatinath: 'पशुपतिनाथ पशुपति temple',
  dharahara: 'धरहरा bhimsen tower',
}

function locationHash(roadId: string, place?: Place) {
  return '#/playground?' + (place ? 'place=' + place.slug : 'road=' + encodeURIComponent(roadId))
}

function StreetScene({
  roads,
  focus,
  place,
  onPlaces,
  revisit,
  edges,
  closed,
  onSelect,
  paused,
}: {
  roads: Road[]
  focus: Road
  place?: Place
  onPlaces: () => void
  revisit: number
  edges: readonly EdgeAssignment[]
  closed?: string
  onSelect: (r: Road) => void
  paused: boolean
}) {
  const [walking, setWalking] = useState(false)
  function steer(e: React.PointerEvent<HTMLButtonElement>) {
    const stick = e.currentTarget
    if (e.type === 'pointerdown') stick.setPointerCapture(e.pointerId)
    if (!stick.hasPointerCapture(e.pointerId)) return
    const box = stick.getBoundingClientRect()
    const dx = e.clientX - box.left - box.width / 2,
      dy = e.clientY - box.top - box.height / 2
    const radius = Math.max(32, Math.hypot(dx, dy))
    stick.style.setProperty('--dx', (dx / radius) * 30 + 'px')
    stick.style.setProperty('--dy', (dy / radius) * 30 + 'px')
    view.current?.drive(dx / radius, dy / radius)
  }
  function stop(e: React.SyntheticEvent<HTMLButtonElement>) {
    e.currentTarget.style.removeProperty('--dx')
    e.currentTarget.style.removeProperty('--dy')
    view.current?.drive(0, 0)
  }
  const canvas = useRef<HTMLCanvasElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const view = useRef<ReturnType<typeof createView> | null>(null)
  const [status, setStatus] = useState('loading')
  const [displayed, setDisplayed] = useState<string>()
  const callback = useRef(onSelect)
  const context = useRef<ContextData>({ type: 'FeatureCollection', features: [] })
  useEffect(() => {
    callback.current = onSelect
  }, [onSelect])
  useEffect(() => {
    let cancel = false
    const host = canvas.current!
    const fallback = () => {
      view.current?.dispose()
      view.current = null
      setStatus('fallback')
    }
    host.addEventListener('webglcontextlost', fallback)
    import('./view')
      .then(({ createView }) => {
        if (cancel) return
        view.current = createView(canvas.current!, pin.current!, roads, (r) => callback.current(r))
        setStatus('starting')
      })
      .catch(() => {
        if (!cancel) setStatus('fallback')
      })
    return () => {
      cancel = true
      host.removeEventListener('webglcontextlost', fallback)
      view.current?.dispose()
      view.current = null
    }
  }, [roads])
  const initialized = status !== 'loading' && status !== 'fallback'
  const target = place?.slug ?? focus.id
  useEffect(() => {
    setWalking(false)
    view.current?.walk(false)
  }, [target, revisit])
  useEffect(() => {
    if (!initialized) return
    let cancel = false
    view.current
      ?.focus(focus, undefined, place)
      .then((s) => {
        if (!cancel && s) {
          setDisplayed(target)
          setStatus(s)
        }
      })
      .catch(() => {
        if (!cancel) setStatus('fallback')
      })
    return () => {
      cancel = true
    }
  }, [focus, initialized, place, target])
  useEffect(() => {
    if (initialized) view.current?.traffic({ edges, paused, closed })
  }, [edges, paused, closed, initialized])
  const ready = displayed === target && (status === 'ready' || status === 'partial')
  return (
    <>
      <canvas
        ref={canvas}
        className="neighborhood"
        role="img"
        aria-label="3D street scene. Drag to move, pinch to zoom or use the map controls."
        data-ready={ready}
      />
      {status === 'fallback' ? (
        <>
          <MapOverview
            data={context}
            contextLoaded={false}
            camera={{ street: false, target: focus }}
            onCameraChange={() => {}}
            roads={roads}
            selectedRoadId={focus.id}
            onSelectRoad={(id) => {
              const r = roads.find((r) => r.id === id)
              if (r) onSelect(r)
            }}
            closedRoadIds={closed ? [closed] : []}
          />
          <span className="scene-note">3D unavailable · Select a road on the map</span>
        </>
      ) : (
        <>
          {!ready && (
            <span role="status" className="scene-note">
              Opening {place?.name ?? focus.name}…
            </span>
          )}
          {status === 'partial' && <span className="scene-note">Some buildings unavailable</span>}
          <div
            className="place-marker"
            ref={pin}
            data-ready={ready}
            data-closed={!!closed && closed === focus.id}
          >
            {focus.name}
            {closed === focus.id ? ' · Closed' : ''}
          </div>
          {ready && (
            <div className="view-switch">
              <button
                onClick={() => {
                  view.current?.walk(!walking)
                  setWalking(!walking)
                }}
              >
                <Icon name={walking ? 'map' : 'road'} />
                {walking ? 'Map' : 'Walk'}
              </button>
              <button aria-haspopup="dialog" onClick={onPlaces}>
                <Icon name="pin" />
                Places
              </button>
            </div>
          )}
          {walking && ready && (
            <div className="walk-pad">
              <button
                className="stick"
                aria-label="Move with joystick or arrow keys"
                onPointerDown={steer}
                onPointerMove={steer}
                onPointerUp={stop}
                onPointerCancel={stop}
                onLostPointerCapture={stop}
                onBlur={stop}
                onKeyUp={stop}
                onKeyDown={(e) => {
                  const d: Record<string, [number, number]> = {
                    ArrowUp: [0, -1],
                    ArrowDown: [0, 1],
                    ArrowLeft: [-1, 0],
                    ArrowRight: [1, 0],
                  }
                  if (d[e.key]) {
                    e.preventDefault()
                    view.current?.drive(...d[e.key])
                  }
                }}
              >
                <span />
              </button>
              <small>Drag to look around</small>
            </div>
          )}
          <div role="group" aria-label="Map controls" className="view-tools" hidden={walking}>
            <button aria-label="Zoom in" title="Zoom in" onClick={() => view.current?.adjust(1.22)}>
              +
            </button>
            <button
              aria-label="Zoom out"
              title="Zoom out"
              onClick={() => view.current?.adjust(0.82)}
            >
              −
            </button>
            <button
              aria-label="Rotate view"
              title="Rotate view"
              onClick={() => view.current?.adjust(1, Math.PI / 6)}
            >
              <Icon name="reset" size={22} />
            </button>
            <button
              aria-label="Reset view"
              title="Reset view"
              onClick={() => view.current?.reset()}
            >
              <Icon name="compass" size={22} />
            </button>
          </div>
        </>
      )}
    </>
  )
}

export function Playground({ roadId, place }: { roadId: string | null; place?: Place }) {
  const sim = useExperiment(false)
  const roads = sim.bundle?.roads ?? emptyRoads
  const selected = place?.roadId ?? roadId ?? stops[0]
  const [revisit, setRevisit] = useState(0)
  const road =
    roads.find((r) => r.id === selected) ?? roads.find((r) => r.id === stops[0]) ?? roads[0]
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [panel, setPanel] = useState<'menu' | 'find' | 'places' | 'results' | null>(null)
  const [query, setQuery] = useState('')
  const [copy, setCopy] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const [before, setBefore] = useState(false)
  const baseline = sim.baselineRun.result,
    result = sim.result,
    closed = sim.closedRoads[0]
  const running = sim.experimentRun.status === 'running'
  const active = before ? baseline : (result ?? baseline)
  const changes = baseline && result ? mostAffectedRoads(roads, baseline, result) : []
  const top =
    changes.find((c) => c.delta > 0 && c.road.name !== closed?.name) ??
    changes.find((c) => c.road.name !== closed?.name) ??
    changes[0]
  const timeDelta =
    baseline?.meanTravelTimeSeconds != null && result?.meanTravelTimeSeconds != null
      ? result.meanTravelTimeSeconds - baseline.meanTravelTimeSeconds
      : null
  const impact =
    timeDelta == null
      ? 'There are no completed trips to compare.'
      : Math.abs(timeDelta) < 0.05
        ? 'Average travel time stays the same.'
        : 'The average completed trip takes ' +
          (Math.abs(timeDelta) < 1
            ? 'less than a second'
            : integer.format(Math.abs(timeDelta)) + ' seconds') +
          (timeDelta > 0 ? ' longer.' : ' less time.')
  const q = query.trim().toLowerCase()
  const destinations = places.filter(
    (p) =>
      panel === 'places' ||
      (q && (p.name.toLowerCase().includes(q) || placeAliases[p.slug]?.includes(q))),
  )
  const matches = q
    ? roads
        .filter((r) => [r.name, r.nameNe].some((text) => text?.toLowerCase().includes(q)))
        .sort((a, b) => b.lengthMeters - a.lengthMeters)
        .slice(0, 60)
    : stops.flatMap((id) => roads.filter((r) => r.id === id))
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal()
      if (panel === 'find') search.current?.focus()
    } else dialog.current?.close()
  }, [panel])
  function choose(r: Road, destination?: Place) {
    if (destination && closed) sim.undo()
    if (destination === place && r.id === road.id) setRevisit((v) => v + 1)
    window.location.hash = locationHash(r.id, destination)
    setCopy('')
    setPanel(null)
    setQuery('')
    setBefore(false)
  }
  function reopen() {
    sim.undo()
    setBefore(false)
    setPanel(null)
    if (closed) choose(closed)
  }
  async function share() {
    const url = new URL(window.location.href)
    url.hash = locationHash(road.id, place)
    try {
      await navigator.clipboard.writeText(url.href)
      setCopy('Link copied')
    } catch {
      setCopy(url.href)
    }
  }
  const problem = sim.baselineRun.error || sim.experimentRun.error
  return (
    <main id="main-content" className="street-page" tabIndex={-1}>
      {!place && selected === stops[0] && (
        <picture className="street-poster" aria-hidden="true">
          <source
            media="(max-aspect-ratio: 4/5)"
            srcSet={import.meta.env.BASE_URL + 'street/durbar-phone.jpg'}
          />
          <img src={import.meta.env.BASE_URL + 'street/durbar.jpg'} alt="" fetchPriority="high" />
        </picture>
      )}
      {road && (
        <StreetScene
          roads={roads}
          focus={road}
          place={place}
          onPlaces={() => setPanel('places')}
          revisit={revisit}
          edges={active?.edges ?? empty}
          closed={before ? undefined : closed?.id}
          paused={paused || !!panel}
          onSelect={choose}
        />
      )}
      <header className="street-top">
        <div className="street-brand">
          <img src={import.meta.env.BASE_URL + 'mark.svg'} width="32" alt="" />
          Kathmandu Flow
        </div>
        <div className="street-actions">
          <button
            aria-label="Find a road"
            title="Find a road"
            onClick={() => {
              setQuery('')
              setPanel('find')
            }}
          >
            <Icon name="search" size={22} />
            <span>Find a road</span>
          </button>
          <button
            aria-label={paused ? 'Play traffic' : 'Pause traffic'}
            title={paused ? 'Play traffic' : 'Pause traffic'}
            onClick={() => setPaused(!paused)}
          >
            <Icon name={paused ? 'play' : 'pause'} size={20} />
          </button>
          <button aria-label="Menu" title="Menu" onClick={() => setPanel('menu')}>
            <svg width="23" height="22" viewBox="0 0 22 22" aria-hidden="true">
              <path d="M2 5h18M2 11h18M2 17h18" stroke="currentColor" strokeWidth="1.9" />
            </svg>
          </button>
        </div>
      </header>
      <div className="street-bottom">
        <section className="street-card" aria-live="polite">
          {sim.loadError ? (
            <>
              <p role="alert">{sim.loadError}</p>
              <button className="do-it" onClick={sim.retryLoad}>
                Retry loading
              </button>
            </>
          ) : !road ? (
            <p>Loading Kathmandu…</p>
          ) : problem ? (
            <>
              <p role="alert">{problem}</p>
              <button className="do-it" onClick={closed ? reopen : sim.retryLoad}>
                {closed ? 'Reopen road' : 'Retry'}
              </button>
            </>
          ) : running || (result && !baseline) ? (
            <>
              <h1>Finding alternate routes…</h1>
              <button className="do-it" onClick={reopen}>
                Cancel
              </button>
            </>
          ) : result && closed && baseline ? (
            <div className="street-outcome">
              <div>
                <h1>
                  {closed.name} {before ? 'before closure' : 'is closed'}
                </h1>
                <p>
                  {result.unservedDemand > (baseline?.unservedDemand ?? 0) ? (
                    'Some trips can no longer reach their destination.'
                  ) : top ? (
                    <>
                      {top.delta > 0 ? 'More' : 'Less'} traffic on{' '}
                      <button className="jump-result" onClick={() => choose(top.road)}>
                        {top.road.name} <Icon name="external" size={15} />
                      </button>
                    </>
                  ) : (
                    'Little change on nearby roads.'
                  )}
                </p>
              </div>
              <div className="outcome-actions">
                <button onClick={() => setBefore(!before)}>
                  {before ? 'Show closure' : 'Show before'}
                </button>
                <button onClick={() => setPanel('results')}>Details</button>
                <button className="do-it" onClick={reopen}>
                  Reopen road
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className={place ? 'street-copy place-copy' : 'street-copy'}>
                {place ? (
                  <>
                    <h1>{place.name}</h1>
                    <p>
                      Try closing {distance(road.lengthMeters)} of {road.name}.
                    </p>
                  </>
                ) : (
                  <>
                    <h1>What if we closed {road.name}?</h1>
                    <p>
                      Close this {distance(road.lengthMeters)} stretch to see where traffic goes.
                    </p>
                  </>
                )}
              </div>
              <button
                className="do-it"
                onClick={() => {
                  // A walker may be several blocks away or facing another direction.
                  // Both sides of the comparison should show the selected road.
                  if (place) choose(road)
                  else setRevisit((value) => value + 1)
                  void sim.runExample(road)
                }}
              >
                <Icon name="block" size={20} />
                Close road
              </button>
            </>
          )}
        </section>
        <div className="credit-line">
          <span>Simulated traffic · Illustrated city</span>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors
          </a>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="street-sheet"
        aria-labelledby="sheet-heading"
        onCancel={() => setPanel(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setPanel(null)
        }}
      >
        <div className="sheet-content">
          <header>
            <h2 id="sheet-heading">
              {panel === 'places'
                ? 'Places'
                : panel === 'find'
                  ? 'Find a road'
                  : panel === 'results'
                    ? 'Traffic changes'
                    : 'Kathmandu Flow'}
            </h2>
            <button aria-label="Close panel" onClick={() => setPanel(null)}>
              <Icon name="close" size={23} />
            </button>
          </header>
          {panel === 'find' || panel === 'places' ? (
            <>
              {panel === 'find' && (
                <input
                  ref={search}
                  aria-label="Road search"
                  placeholder="Road or place · सडक वा स्थान"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              )}
              <div className="sheet-list">
                {panel === 'find' && destinations.length > 0 && <p>Places</p>}
                {destinations.map((p) => {
                  const nearby = roads.find((r) => r.id === p.roadId)
                  return (
                    nearby && (
                      <button
                        key={p.slug}
                        aria-current={p === place ? 'location' : undefined}
                        onClick={() => choose(nearby, p)}
                      >
                        <Icon name={p.slug === 'valley' ? 'map' : 'pin'} />
                        <span>{p.name}</span>
                        <Icon name={p === place ? 'check' : 'chevron'} />
                      </button>
                    )
                  )
                })}
                {panel === 'find' && !q && <p>Explore a neighborhood</p>}
                {panel === 'find' && destinations.length > 0 && matches.length > 0 && <p>Roads</p>}
                {panel === 'find' &&
                  matches.map((r) => (
                    <button key={r.id} onClick={() => choose(r)}>
                      <Icon name="pin" />
                      <span>
                        {r.name} {r.nameNe && <small lang="ne">{r.nameNe}</small>}
                      </span>
                      <small>{distance(r.lengthMeters)}</small>
                    </button>
                  ))}
                {!matches.length && !destinations.length && <p>No matches. Try a shorter name.</p>}
              </div>
            </>
          ) : panel === 'results' && baseline && result ? (
            <>
              <p>{impact}</p>
              {result.unservedDemand > 0 && (
                <p>
                  {integer.format(result.unservedDemand)} passenger car units per hour cannot reach
                  their destination.
                </p>
              )}
              <div className="sheet-list">
                {changes.map(({ road: r, delta }) => (
                  <button key={r.id} onClick={() => choose(r)}>
                    <span>{r.name}</span>
                    {delta > 0 ? '+' : ''}
                    {integer.format(delta)} / h <Icon name="chevron" />
                  </button>
                ))}
              </div>
              <p>
                Changes show the most affected direction on each street, in passenger car units per
                hour. Select a street to visit it.
              </p>
              {(!result.converged || !baseline.converged) && (
                <p>The model stopped before convergence. These results are approximate.</p>
              )}
            </>
          ) : (
            <>
              <p>
                Tap Places to visit a landmark. Drag with one finger to move. Double-tap to zoom in.
                Use two fingers to pinch, twist or slide up and down to tilt. Tap Walk and push the
                joystick to move. Drag the street to look around. Tap Map to return. Tap a mapped
                road or use search, then choose Close road. Reopen it to try another.
              </p>
              <div className="sheet-list">
                <button disabled={!road} onClick={share}>
                  <Icon name="link" />
                  {copy === 'Link copied' ? copy : place ? 'Copy place link' : 'Copy street link'}
                </button>
                {copy.startsWith('http') && (
                  <input
                    aria-label={place ? 'Place link' : 'Street link'}
                    readOnly
                    value={copy}
                    onFocus={(e) => e.target.select()}
                  />
                )}
                <a href="#/explore">
                  <Icon name="map" />
                  City map
                </a>
                <a href={'#/editor?road=' + encodeURIComponent(road?.id ?? '')}>
                  <Icon name="layers" />
                  Advanced editor
                </a>
                <a href="#/learn">
                  <Icon name="book" />
                  How traffic works
                </a>
                <a href="#/open-data">
                  <Icon name="data" />
                  Data and sources
                </a>
              </div>
              <p>
                These trips are simulated. The street view uses mapped footprints and illustrative
                details. Quick closures leave your saved editor scenario unchanged.
              </p>
            </>
          )}
        </div>
      </dialog>
    </main>
  )
}
