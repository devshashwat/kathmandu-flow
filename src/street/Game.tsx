import { fetchWithTimeout } from './streetFetch'
import { fallLimit } from './impact'
import { restaurants, address } from './deliverySites'
import { StartRide } from './StartRide'
import { valleyRoads } from './navigation'
import { useEffect, useRef, useState, useReducer } from 'react'
import { roadNetworkUrl, type Road } from '../data'
import { routes } from './stories'
import { elapsed, fare, meters, shiftSize } from './dispatch'
import { Session } from './rideSession'
import { RideMap } from './RideMap'
import { TouchControls, useRiderInput } from './RideControls'
import { RidePanels } from './RidePanels'
import { I } from './RideIcon'
import './rider.css'

function Loading({ failed, retry }: { failed?: boolean; retry: () => void }) {
  return (
    <div className="ride-load" role="status">
      <div className="ride-wordmark">
        <small lang="ne">काठमाडौं</small>
        <h1>
          Kathmandu <i>Flow</i>
        </h1>
        {failed ? (
          <>
            <p>
              Couldn’t open the 3D city. Check your connection and enable WebGL 2 in your browser.
            </p>
            <button className="honey" onClick={retry}>
              Try again
            </button>
          </>
        ) : (
          <>
            <div className="load-track" />
            <p>Loading Kathmandu’s streets…</p>
          </>
        )}
      </div>
    </div>
  )
}

function Instruments({ s }: { s: Session }) {
  const km = Math.round(Math.abs(s.speed))
  return (
    <div className="rider-speed" aria-label={km + ' kilometres per hour'}>
      <svg className="tach" viewBox="0 0 148 148" aria-hidden="true">
        {Array.from({ length: 37 }, (_, n) => (
          <path
            key={n}
            d={n % 6 === 0 ? 'M74 6V20' : 'M74 6V15'}
            transform={'rotate(' + (n - 18) * 7 + ' 74 74)'}
            stroke={n * 2 <= km ? '#ffcf5b' : '#ffffff69'}
            strokeWidth={n % 6 === 0 ? 3.6 : 2.5}
            strokeLinecap="round"
          />
        ))}
      </svg>
      <b>{km}</b>
      <small>KM/H</small>
      <em>{s.speed < -0.4 ? 'R' : km ? 'D' : 'N'}</em>
    </div>
  )
}

function JobHud({ s }: { s: Session }) {
  const p = s.profile,
    j = p.active,
    goal = s.goal
  if (s.offer) {
    const o = s.offers[0]
    return (
      <section className="ride-offer floating" aria-label="Dispatch phone">
        <div className="phone-top">
          <span>FLOW</span>
          <i />
          <span>4G ▮▮▮</span>
        </div>
        <div className="new-order">
          <I name="box" size={18} /> New order <span>{fare(o.pay)}</span>
          <button aria-label="Dismiss order and free ride" onClick={() => s.skip()}>
            <I name="close" size={18} />
          </button>
        </div>
        <b>{o.item}</b>
        <div className="order-line">
          {restaurants[o.pickup][0]} → {address(s.nav.stops, o.drop, o.unit)} ·{' '}
          {meters(o.deliveryDistance)}
        </div>
        <div className="order-buttons">
          <button className="honey" onClick={() => s.action()}>
            Accept order <kbd>E</kbd>
          </button>
          <button className="free-btn" onClick={() => s.skip()}>
            Free ride
          </button>
        </div>
      </section>
    )
  }
  if (goal) {
    const prompt = j ? (j.picked ? 'Deliver' : 'Pick up') : 'Waypoint'
    return (
      <div className="nav-wrap">
        <button className="ride-guide floating" onClick={() => s.open(j ? 'orders' : 'map')}>
          <span className="needle" style={{ transform: 'rotate(' + s.bearing + 'rad)' }}>
            <I name="pin" size={26} />
          </span>
          <span className="guide-title">
            <small>
              {prompt} · {meters(s.remaining)}
            </small>
            <b>{goal.name}</b>
          </span>
          {j && (
            <span className="bonus-clock">
              <I name="clock" size={15} />
              {j.seconds < j.limit ? elapsed(j.limit - j.seconds) : 'No tip'}
            </span>
          )}
        </button>
        {j && (
          <span className="fare-label">
            {j.item} · {fare(j.pay)}
            {p.chain > 0 ? ' · ' + p.chain + ' on time' : ''}
          </span>
        )}
      </div>
    )
  }
  if (s.onFoot)
    return (
      <button className="available floating" onClick={() => s.open('map', true)}>
        <I name="map" size={21} /> City map <kbd>M</kbd>
      </button>
    )
  return (
    <button className="available floating" onClick={() => s.open('orders')}>
      <I name="box" size={23} /> Find orders <kbd>O</kbd>
    </button>
  )
}

function Checkpoint({ s }: { s: Session }) {
  const restart = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (s.gameOver) restart.current?.focus({ preventScroll: true })
  }, [s.gameOver])
  return (
    <section className="traffic-stop" aria-live="polite" aria-label="Traffic police">
      <div className="police-call">
        <span>Traffic police</span>
        <strong lang="ne">मापसे जाँच</strong>
      </div>
      <div className="stop-result">
        {s.gameOver ? (
          <>
            <h2>Game over</h2>
            <p>Too many accidents. Traffic police have stopped you for a Ma Pa Se breath test.</p>
            <small>
              {s.crashes} falls · {s.profile.total} delivered · {meters(s.profile.distance)} ridden
            </small>
            <button ref={restart} className="honey" onClick={() => s.restart()}>
              Restart game
            </button>
          </>
        ) : (
          <p>Five falls. Pull over for a Ma Pa Se check.</p>
        )}
      </div>
    </section>
  )
}
function Rider({ roads, restart }: { roads: Road[]; restart: () => void }) {
  const [s] = useState(() => new Session(roads))
  const [, draw] = useReducer((v) => v + 1, 0)
  const [failure, fail] = useState(false)
  const [attempt, retry] = useReducer((n) => n + 1, 0)
  const canvas = useRef<HTMLCanvasElement>(null),
    pin = useRef<HTMLDivElement>(null)
  useRiderInput(s)
  const started = s.started
  useEffect(() => () => s.teardown(), [s])
  useEffect(() => {
    s.onRestart = restart
  }, [restart, s])
  useEffect(() => {
    let dead = false
    s.render = () => {
      if (!dead) draw()
    }
    if (!started)
      return () => {
        dead = true
      }
    const host = canvas.current!
    let lost = false
    const error = () => {
      lost = true
      if (!dead) {
        s.ready = false
        s.ride.paused = true
        s.clear()
        s.sound.update(0, false)
        fail(true)
      }
    }
    host.addEventListener('webglcontextlost', error)
    async function load() {
      const { createView } = await import('./view')
      if (dead) return
      const v = createView(host, pin.current!, roads, () => {}, {
        id: 0,
        stop: routes[0][0],
        get picked() {
          return !!s.profile.active?.picked
        },
        report: () => {},
        ride: s.ride,
      })
      s.view = v
      const result = await v.focus(roads[0])
      if (dead || lost || !result) return
      s.ready = true
      s.partial = result === 'partial'
      s.sync()
      if (s.partial) s.toast('Some street details are unavailable.')
    }
    void load().catch((e) => {
      console.error(e)
      error()
    })
    const timer = setInterval(() => {
      if (s.ready && !s.ride.paused) s.clock()
    }, 500)
    return () => {
      dead = true
      clearInterval(timer)
      host.removeEventListener('webglcontextlost', error)
      s.view?.dispose()
      s.view = undefined
    }
  }, [roads, s, started, attempt])
  if (!started) return <StartRide s={s} begin={(id, explore) => s.start(id, explore)} />
  const p = s.profile,
    job = p.active
  const full = s.screen === 'map'
  const close = () => s.open('ride')
  return (
    <main
      onClickCapture={(e) => {
        if (s.profile.sound && (e.target as Element).closest('button')) s.sound.tap()
      }}
      className="ride-world"
      aria-label="Kathmandu Flow delivery game"
    >
      <canvas
        key={attempt}
        className="ride-viewport"
        ref={canvas}
        data-ready={s.ready}
        aria-label={
          s.onFoot
            ? 'Walk in Kathmandu with WASD or arrows. Hold Shift to run. Press M for the map.'
            : '3D motorcycle ride through Kathmandu. Use WASD or the arrow keys to ride, and M to open the map.'
        }
      />
      <div ref={pin} className="ride-pin" hidden>
        <div>
          <I name={job ? (job.picked ? 'flag' : 'shop') : 'marker'} size={21} />
        </div>
      </div>
      {!s.ready && (
        <Loading
          failed={failure}
          retry={() => {
            fail(false)
            s.aerial = false
            retry()
          }}
        />
      )}
      {s.ready && s.ride.trafficStop && <Checkpoint s={s} />}
      {s.ready && !s.ride.trafficStop && (
        <>
          <div className="ride-vignette" />
          <div className="ride-hud" hidden={full}>
            {!s.onFoot && (
              <button
                className="ride-horn floating circle-button"
                aria-label="Horn"
                onClick={() => {
                  if (s.profile.sound) s.sound.horn()
                  else s.toggleSound()
                }}
              >
                <I name="horn" />
              </button>
            )}
            {p.sound && s.sound.status === 'blocked' && (
              <button className="restore-sound honey" onClick={() => s.testSound()}>
                Tap for sound
              </button>
            )}
            <div className="ride-jobs">
              {s.aerial ? (
                <div className="aerial-actions">
                  <button className="available floating" onClick={() => s.open('map', true)}>
                    <I name="map" size={20} />
                    Whole city
                  </button>
                  <button className="honey" onClick={() => s.view?.aim()}>
                    <I name="marker" size={18} />
                    Return to me
                  </button>
                </div>
              ) : (
                <JobHud s={s} />
              )}
            </div>
            <div className="wallet-row">
              {!s.offer && !job ? (
                <button
                  className="wallet mode-button floating"
                  aria-label={s.onFoot ? 'Ride bike' : 'Walk'}
                  title="Switch transport (B)"
                  onClick={() => s.switchMode()}
                >
                  <I name={s.onFoot ? 'bike' : 'walk'} size={22} />
                  {s.onFoot ? 'Ride bike' : 'Walk'}
                  <kbd>B</kbd>
                </button>
              ) : (
                <button
                  className="wallet floating"
                  aria-label={
                    'Shift progress, ' +
                    p.deliveries +
                    ' of ' +
                    shiftSize +
                    ' orders, ' +
                    p.money +
                    ' rupees'
                  }
                  onClick={() => s.open('scores')}
                >
                  <strong>{fare(p.money)}</strong>
                  <span>
                    <I name="box" size={17} />
                    {p.deliveries}/{shiftSize}
                  </span>
                </button>
              )}
              <button
                className="circle-button floating"
                title={p.sound ? 'Mute game' : 'Enable sound'}
                aria-label={p.sound ? 'Mute game' : 'Enable sound'}
                onClick={() => s.toggleSound()}
              >
                <I name={p.sound ? 'sound' : 'mute'} size={20} />
              </button>
              {s.onFoot ? (
                <button
                  className="circle-button floating perspective"
                  aria-label="First-person view"
                  aria-pressed={!!s.ride.firstPerson}
                  title="First-person view (V)"
                  onClick={() => s.togglePerspective()}
                >
                  <I name="camera" />
                </button>
              ) : (
                <button
                  className="circle-button trophy floating"
                  aria-label="Leaderboard"
                  title="Leaderboard (L)"
                  onClick={() => s.open('scores')}
                >
                  <I name="cup" />
                </button>
              )}
              <button
                className="circle-button floating"
                aria-label="Pause game"
                title="Pause (Esc)"
                onClick={() => s.open('menu')}
              >
                <I name="pause" size={19} />
              </button>
            </div>
            <div className="street-address">
              <I name="marker" size={18} />
              <span>{s.road}</span>
            </div>
            <div className="ride-bottom">{!s.onFoot && <Instruments s={s} />}</div>
            <div className="ride-keys">
              <span>
                <kbd>W</kbd>
                <kbd>A</kbd>
                <kbd>S</kbd>
                <kbd>D</kbd> {s.onFoot ? 'Walk' : 'Ride'}
              </span>
              <span>
                {s.onFoot ? (
                  <>
                    <kbd>Shift</kbd> Run
                  </>
                ) : (
                  <>
                    <kbd>Space</kbd> Brake
                  </>
                )}
              </span>
              <span>
                <kbd>M</kbd> Map
              </span>
              <span>
                {s.onFoot ? (
                  <>
                    <kbd>Q</kbd>
                    <kbd>E</kbd> Turn
                    <kbd>V</kbd> View
                  </>
                ) : (
                  <>
                    <kbd>O</kbd> Orders
                  </>
                )}
              </span>
            </div>
            <TouchControls s={s} />
            {job && !s.ride.recovering && s.near && (
              <button className="ride-action honey" onClick={() => s.action()}>
                {s.slow ? (
                  <>
                    <I name={job.picked ? 'check' : 'box'} />
                    {job.picked ? 'Deliver' : 'Pick up'} <kbd>E</kbd>
                  </>
                ) : (
                  <>Stop to {job.picked ? 'deliver' : 'pick up'}</>
                )}
              </button>
            )}
            <div className="ride-notifications" aria-live="polite">
              {s.ride.recovering && s.crashes > 0 && (
                <span className="fall-count">
                  {s.crashes} / {fallLimit} falls
                  {s.crashes === fallLimit - 1 ? ' · Next fall ends the ride' : ''}
                </span>
              )}
              {(s.announcement || s.ride.recovering) && (
                <span>{s.announcement || 'Getting back on the bike…'}</span>
              )}
            </div>
            <a
              className="ride-credit"
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noreferrer"
            >
              © OpenStreetMap contributors
            </a>
          </div>
          <div className={full ? 'radar-full' : 'ride-radar'}>
            <RideMap
              roads={roads}
              stops={s.nav.stops}
              pos={p.pos}
              route={s.ride.route ?? []}
              goal={s.goal?.point}
              visited={p.visited}
              full={full}
              overview={s.wholeCity}
              onFoot={s.onFoot}
              onPick={(stop) => s.waypoint(stop)}
              onPoint={(pt) => {
                const road = s.nav.nearestRoad(pt)
                s.waypoint({ name: road.name || 'Map waypoint', point: road.point })
              }}
              onOpen={() => s.open('map')}
              onClose={close}
              onResume={close}
              onClear={() => s.waypoint()}
              delivering={!!job}
            />
          </div>
          {s.screen !== 'ride' && !full && <RidePanels key={s.screen} s={s} />}
        </>
      )}
    </main>
  )
}

export function Game() {
  const [session, newGame] = useReducer((n) => n + 1, 0)
  const [roads, setRoads] = useState<Road[]>()
  const [failed, fail] = useState(false)
  useEffect(() => {
    const ctrl = new AbortController()
    fetchWithTimeout(roadNetworkUrl, 12000, ctrl.signal)
      .then(async (r) => {
        if (!r.ok) throw new Error('Network data missing')
        const data = await r.json()
        if (!Array.isArray(data.roads) || !data.roads.length)
          throw new Error('No streets available')
        if (!ctrl.signal.aborted) setRoads(valleyRoads(data.roads))
      })
      .catch(() => {
        if (!ctrl.signal.aborted) fail(true)
      })
    return () => ctrl.abort()
  }, [])
  return roads ? (
    <Rider key={session} roads={roads} restart={newGame} />
  ) : (
    <Loading failed={failed} retry={() => location.reload()} />
  )
}
