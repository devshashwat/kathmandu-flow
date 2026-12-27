import { fallLimit } from './impact'
import { SoundButtons } from './StartRide'
import { address, restaurants } from './deliverySites'
import { useEffect, useId, useRef, useState } from 'react'
import { fare, meters, elapsed, rank, shiftSize, titles, type Job } from './dispatch'
import { I } from './RideIcon'
import type { Session } from './rideSession'

function Trip({ s, job }: { s: Session; job: Job }) {
  return (
    <div className="trip-path">
      <div>
        <i />
        {restaurants[job.pickup][0]}
      </div>
      <div>
        <i />
        {address(s.nav.stops, job.drop, job.unit)}
      </div>
    </div>
  )
}
function Orders({ s }: { s: Session }) {
  const job = s.profile.active
  return job ? (
    <>
      <div className="ticket">
        <strong>{job.item}</strong>
        <em>{fare(job.pay)}</em>
        <Trip job={job} s={s} />
      </div>
      <p>
        {job.picked
          ? 'Look for the customer by the house gate.'
          : 'Pull up by the restaurant counter.'}{' '}
        Stop within 9 m of the marker and tap {job.picked ? 'Deliver' : 'Pick up'} or press E.{' '}
        {job.seconds > job.limit ? 'The base fare is still yours.' : 'Finish in time for a tip.'}
      </p>
      <button className="honey" onClick={() => s.back()}>
        Continue delivery
      </button>
      <button className="glass" onClick={() => s.open('cancel')}>
        Cancel order
      </button>
    </>
  ) : (
    <>
      <p>Choose a job or keep exploring. Finish five for a leaderboard score.</p>
      <div className="job-list">
        {s.offers.map((o, i) => (
          <button
            key={o.pickup + i}
            className="ticket"
            onClick={() => s.take(o)}
            aria-label={'Accept ' + o.item + ' for ' + o.pay + ' rupees'}
          >
            <strong>{o.item}</strong>
            <em>{fare(o.pay)}</em>
            <Trip s={s} job={o} />
            <small>
              {meters(o.distance)}
              <br />
              {elapsed(o.limit)} tip timer
            </small>
          </button>
        ))}
      </div>
      <button
        className="glass"
        onClick={() => {
          s.offerSeed++
          s.open('orders')
        }}
      >
        Refresh orders
      </button>
      <button
        className="txt-button"
        onClick={() => {
          s.skip()
          s.back()
        }}
      >
        Free ride
      </button>
    </>
  )
}

function Scores({ s }: { s: Session }) {
  const p = s.profile
  const [name, setName] = useState(p.name)
  return (
    <>
      <div className="score-header">
        <I name="cup" size={33} />
        <div>
          <b>
            {p.deliveries} of {shiftSize} deliveries
          </b>
          <span>Current shift · {fare(p.money)}</span>
        </div>
      </div>
      <p>
        On-time streak · {p.chain} in a row · Best {p.bestChain}
      </p>
      <p>
        Best five-delivery shifts on this device. Highest earnings win, with faster rides breaking
        ties.
      </p>
      {p.scores.length ? (
        <ol className="ranks">
          {p.scores.slice(0, 10).map((r, i) => (
            <li key={r.at} className={s.score?.at === r.at ? 'personal' : ''}>
              <span>{i + 1}</span>
              <strong>
                {r.name}
                <small>
                  {r.onTime} on time · {elapsed(r.seconds)}
                </small>
              </strong>
              <b>{fare(r.money)}</b>
            </li>
          ))}
        </ol>
      ) : (
        <div className="first-score">Complete your first shift to claim the top spot.</div>
      )}
      <form
        className="name-tag"
        onSubmit={(e) => {
          e.preventDefault()
          if (!name.trim()) return
          p.name = name.trim()
          s.save()
          s.open('ride')
          s.toast('Riding as ' + p.name)
        }}
      >
        <label htmlFor="ridername">Name on your next score</label>
        <div>
          <input
            id="ridername"
            value={name}
            maxLength={16}
            autoComplete="off"
            onChange={(e) => setName(e.target.value)}
          />
          <button className="glass" disabled={!name.trim() || name.trim() === p.name}>
            Save
          </button>
        </div>
      </form>
    </>
  )
}
function Menu({ s }: { s: Session }) {
  const p = s.profile
  return (
    <>
      <p>
        {s.onFoot ? (
          <>
            {p.visited.length} places discovered · {meters(p.distance)} travelled
          </>
        ) : (
          <>
            {p.total} delivered · {fare(p.money)} · {meters(p.distance)} travelled · {s.crashes}/
            {fallLimit} falls
          </>
        )}
      </p>
      <button className="honey" onClick={() => s.back()}>
        {s.onFoot ? 'Resume walk' : 'Resume ride'}
      </button>
      <button
        className="glass lighting"
        aria-pressed={!!s.ride.goldenHour}
        aria-label="Golden hour"
        onClick={() => s.toggleLighting()}
      >
        <I name="sun" size={20} /> Golden hour <strong>{s.ride.goldenHour ? 'On' : 'Off'}</strong>
      </button>
      <button className="glass" onClick={() => s.open('restart')}>
        Restart game
      </button>
      <button className="glass" onClick={() => s.open('settings')}>
        <I name="settings" size={18} />
        Settings &amp; controls
      </button>
      <button className="txt-button" onClick={() => s.open('end')}>
        End game
      </button>
    </>
  )
}
function VolumeSlider({
  label,
  value,
  onChange,
}: {
  label: string
  value: number
  onChange: (value: number) => void
}) {
  const id = useId()
  return (
    <>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="range"
        min="0"
        max="100"
        step="1"
        value={value}
        aria-valuetext={value + '%'}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber)}
      />
      <span aria-hidden="true">{value}%</span>
    </>
  )
}
function Settings({ s }: { s: Session }) {
  const p = s.profile,
    l = rank(p.xp)
  const [expanded, setExpanded] = useState(!!document.fullscreenElement)
  return (
    <>
      <div className="score-header">
        <I name="helmet" size={38} />
        <div>
          <b>
            {p.name} · {titles[l]}
          </b>
          <span>
            Level {l + 1} · {p.xp} XP
          </span>
        </div>
      </div>
      <div className="ride-stats">
        <div>
          <b>{fare(p.lifetime)}</b>Ride earnings
        </div>
        <div>
          <b>{p.total}</b>Deliveries
        </div>
        <div>
          <b>
            {p.visited.length} / {s.nav.stops.length}
          </b>
          Places found
        </div>
        <div>
          <b>{meters(p.distance)}</b>Distance
        </div>
      </div>
      <button
        className="glass lighting"
        aria-pressed={!!s.ride.highDetail}
        onClick={() => s.toggleDetail()}
      >
        <I name="expand" size={18} /> High resolution{' '}
        <strong>{s.ride.highDetail ? 'On' : 'Off'}</strong>
        <span>{s.resolution}</span>
      </button>
      <div className="ride-volume">
        <VolumeSlider
          label="Bike volume"
          value={s.sound.engineVolume}
          onChange={(value) => s.engineLevel(value)}
        />
        <VolumeSlider
          label="Street sounds"
          value={s.sound.streetVolume}
          onChange={(value) => s.streetLevel(value)}
        />
        <VolumeSlider
          label="Flute volume"
          value={s.sound.musicVolume}
          onChange={(value) => s.musicLevel(value)}
        />
      </div>
      <SoundButtons s={s} />
      <div className="panel-buttons">
        <button onClick={() => s.open('orders')}>
          <I name="box" />
          Orders
        </button>
        <button onClick={() => s.open('map')}>
          <I name="map" />
          City map
        </button>
        <button onClick={() => s.open('scores')}>
          <I name="cup" />
          Leaderboard
        </button>
        <button onClick={() => s.recover()}>
          <I name="recover" />
          Back to road
        </button>
        <button onClick={() => s.open('help')}>
          <I name="settings" />
          Controls
        </button>
        {document.fullscreenEnabled && (
          <button
            onClick={async () => {
              try {
                if (document.fullscreenElement) await document.exitFullscreen()
                else await document.documentElement.requestFullscreen()
                setExpanded(!!document.fullscreenElement)
              } catch {
                s.toast('Full screen unavailable')
              }
            }}
          >
            <I name="expand" />
            {expanded ? 'Exit full screen' : 'Full screen'}
          </button>
        )}
        <button
          onClick={() => {
            s.view?.aim()
            s.back()
          }}
        >
          <I name="camera" />
          Center view
        </button>
      </div>
      <p>
        {s.crashes} {s.crashes === 1 ? 'crash' : 'crashes'} · {fare(p.repairs ?? 0)} repairs due
      </p>
      <small className="save-hint">
        {s.saving
          ? 'Reloading starts a fresh ride. This device keeps your scores and sound settings.'
          : 'Saving unavailable. Keep this page open to retain progress.'}
      </small>
    </>
  )
}

function Help({ s }: { s: Session }) {
  return (
    <>
      <div className="guide-list">
        <div>
          <strong>Explore on foot</strong>
          <p>
            Use the stick, arrows or WASD to walk. Tap Run or hold Shift to run. Drag to turn the
            view or use Q and E. Tap the camera or press V for first-person view. Switch between
            walking and riding with B when you have no order.
          </p>
        </div>
        <div>
          <strong>Ride</strong>
          <p>
            Hold Gas and steer with the stick. You can also push the stick forward to ride or pull
            back to reverse. On a keyboard use WASD or the arrow keys. Space brakes.
          </p>
        </div>
        <div>
          <strong>Look around</strong>
          <p>
            Drag the street view to look around. Pinch or scroll out past the rooftops to open the
            full city map. Press C to return to street level. On the bike, hold Q to look back. H
            sounds the horn. R returns you to the nearest mapped road.
          </p>
        </div>
        <div>
          <strong>Choose your destination</strong>
          <p>
            Tap the radar or press M to open the map. Pan, zoom out to see the city, or pick a
            place. Discovering a new stop earns 20 XP.
          </p>
        </div>
        <div>
          <strong>Ride safely</strong>
          <p>
            A fall breaks your streak. A pedestrian crash costs रु 100 and adds 18 seconds to your
            order. Other crashes cost रु 50 and 10 seconds. Unpaid repairs come out of the next
            delivery. After five falls, traffic police stop you for a Ma Pa Se check and the ride
            ends.
          </p>
        </div>
        <div>
          <strong>Deliver</strong>
          <p>
            Press O for jobs, E to interact. Stop by the gold marker at the restaurant, then take
            the food to the person waiting at the house gate. On-time deliveries earn tips and a
            streak. You can still deliver after the timer ends.
          </p>
        </div>
      </div>
      <button className="honey" onClick={() => s.back()}>
        Back to riding
      </button>
      <small className="save-hint">
        Game traffic, locations and fares are illustrative. ©{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          OpenStreetMap contributors
        </a>
        . Contains modified Copernicus Sentinel data (2025) and USGS terrain.{' '}
        <a href="./NOTICE.md" target="_blank" rel="noreferrer">
          Credits
        </a>
      </small>
    </>
  )
}
export function RidePanels({ s }: { s: Session }) {
  const ref = useRef<HTMLDialogElement>(null)
  const screen = s.screen
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  const title = {
    orders: s.profile.active ? 'Current order' : 'Available orders',
    menu: 'Paused',
    settings: 'Settings & controls',
    scores: 'Leaderboard',
    complete: 'Shift complete',
    cancel: 'Cancel this order?',
    help: 'How to ride',
    end: 'End game?',
    restart: 'Restart game?',
    ended: 'Ride finished',
    ride: '',
    map: '',
  }[screen]
  return (
    <dialog
      ref={ref}
      aria-labelledby="panel-title"
      className="rider-sheet"
      onCancel={(e) => {
        e.preventDefault()
        s.back()
      }}
      onClick={(e) => {
        if (e.target === ref.current) s.back()
      }}
    >
      <section>
        <header>
          <h2 id="panel-title">{title}</h2>
          {screen !== 'ended' && (
            <button className="circle-button" aria-label="Close panel" onClick={() => s.back()}>
              <I name="close" />
            </button>
          )}
        </header>
        {(screen === 'end' || screen === 'restart') && (
          <>
            <p>
              This ends your current ride and clears unfinished orders. Completed shift scores stay
              on this device.
            </p>
            <button
              className="honey"
              onClick={() => (screen === 'end' ? s.open('ended') : s.restart())}
            >
              {screen === 'end' ? 'Finish ride' : 'Start over'}
            </button>
            <button className="glass" onClick={() => s.back()}>
              Cancel
            </button>
          </>
        )}
        {screen === 'ended' && (
          <>
            <p>
              {s.profile.name} · {meters(s.profile.distance)} · {s.profile.xp} XP
            </p>
            <p>
              {s.profile.total} deliveries · {fare(s.profile.lifetime)} earned · {s.crashes}{' '}
              {s.crashes === 1 ? 'crash' : 'crashes'}
            </p>
            <button className="honey" onClick={() => s.restart()}>
              New game
            </button>
          </>
        )}
        {screen === 'menu' && <Menu s={s} />}
        {screen === 'settings' && <Settings s={s} />}
        {screen === 'orders' && <Orders s={s} />}
        {screen === 'scores' && <Scores s={s} />}
        {screen === 'help' && <Help s={s} />}
        {screen === 'cancel' && (
          <>
            <p>You’ll lose the fare and reset your on-time streak.</p>
            <button className="honey" onClick={() => s.open('ride')}>
              Keep riding
            </button>
            <button className="glass" onClick={() => s.cancel()}>
              Cancel order
            </button>
          </>
        )}
        {screen === 'complete' && s.score && (
          <>
            <div className="score-header">
              <I name="cup" size={36} />
              <div>
                <b>{fare(s.score.money)}</b>
                <span>
                  {s.score.onTime} on time · {elapsed(s.score.seconds)}
                </span>
              </div>
            </div>
            <p>
              {s.score.at === s.profile.scores[0]?.at ? 'A new personal best! ' : ''}You finished
              five deliveries. Your next shift starts wherever you are.
            </p>
            <button className="honey" onClick={() => s.open('orders')}>
              Next shift
            </button>
            <button className="glass" onClick={() => s.open('scores')}>
              Leaderboard
            </button>
            <button className="txt-button" onClick={() => s.back()}>
              Keep exploring
            </button>
          </>
        )}
      </section>
    </dialog>
  )
}
