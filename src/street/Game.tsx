import { useEffect, useRef, useState } from 'react'
import { Icon } from '../components/Icon'
import { roadNetworkUrl, type Road } from '../data'
import type { createView } from './view'
import { places, type Place } from './places'
import './street.css'
import './game.css'
const empty: never[] = []
function Scene({
  roads,
  focus,
  place,
  onPlaces,
  revisit,
  hunt,
  hint,
  paused,
}: {
  roads: Road[]
  focus: Road
  place?: Place
  onPlaces: () => void
  revisit: number
  hunt: NonNullable<Parameters<typeof createView>[4]>
  hint: boolean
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
  const callback = useRef(hunt)
  useEffect(() => {
    callback.current = hunt
  }, [hunt])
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
        view.current = createView(canvas.current!, pin.current!, roads, () => {}, {
          get spot() {
            return callback.current.spot
          },
          capture: (photo) => callback.current.capture(photo),
          miss: () => callback.current.miss(),
        })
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
    if (initialized) view.current?.traffic({ edges: empty, paused })
  }, [paused, initialized])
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
          <button className="scene-note" onClick={() => location.reload()}>
            3D unavailable · Retry with WebGL enabled
          </button>
        </>
      ) : (
        <>
          {!ready && (
            <span role="status" className="scene-note">
              Opening {place?.name ?? focus.name}…
            </span>
          )}
          {status === 'partial' && <span className="scene-note">Some buildings unavailable</span>}
          <div ref={pin} className="spot" data-show={ready && hint}>
            <button
              aria-label="Photograph the highlighted detail"
              onClick={() => view.current?.snap()}
            >
              ◎
            </button>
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
                Album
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

type Stage = {
  place: Place
  spot: [number, number, number]
  clue: string
  detail: string
  fact: string
}
const at = (slug: string) => places.find((p) => p.slug === slug)!
const stages: Stage[] = [
  {
    place: at('boudhanath'),
    spot: [0, 28, 0],
    clue: 'Tap the golden spire above the eyes.',
    detail: 'Boudhanath',
    fact: 'The painted eyes face all four directions above the white dome.',
  },
  {
    place: {
      ...at('valley'),
      slug: 'clock',
      name: 'Durbar Marg',
      distance: 135,
      pitch: 0.29,
      yaw: -0.1,
      height: 9,
      location: [85.31665, 27.70728],
    },
    spot: [16.6, 22, -25],
    clue: 'Find and tap the face of the clock.',
    detail: 'Ghanta Ghar',
    fact: 'The clock tower stands by Tri-Chandra College, east of Rani Pokhari.',
  },
  {
    place: {
      ...at('durbar-square'),
      location: [85.30639, 27.70423],
      distance: 119,
      pitch: 0.44,
      yaw: -0.66,
    },
    spot: [-21.4, 12, -3.7],
    clue: 'Tap the three-tiered temple on a tall brick staircase.',
    detail: 'Maju Dega',
    fact: 'Nine stepped terraces lift this temple above the square.',
  },
  {
    place: at('swayambhunath'),
    spot: [9.2, 7, 19.1],
    clue: 'Tap the smaller ivory tower in front of the dome.',
    detail: 'Anantapur',
    fact: 'Two tall shikhara temples flank the approach to the hilltop stupa.',
  },
  {
    place: {
      ...at('valley'),
      slug: 'pond',
      name: 'Rani Pokhari',
      location: [85.31558, 27.70772],
      distance: 147,
      pitch: 0.55,
      yaw: 0.16,
      height: 5,
    },
    spot: [-26.6, 9, -10],
    clue: 'Find the temple surrounded by water.',
    detail: 'Bal Gopaleshwar',
    fact: 'A narrow causeway leads to the temple in the middle of the pond.',
  },
  {
    place: at('pashupatinath'),
    spot: [0, 15, 0],
    clue: 'Tap the upper golden roof by the Bagmati.',
    detail: 'Pashupatinath',
    fact: 'The two gilded roofs shelter a temple dedicated to Shiva.',
  },
  {
    place: at('dharahara'),
    spot: [0, 60, 0],
    clue: 'Tap the viewing balcony just below the dome.',
    detail: 'Dharahara',
    fact: 'The rebuilt tower rises above Sundhara, beside the remains of the earlier tower.',
  },
]
const key = 'ktm-postcards-v2'
type Album = Record<string, { photo: string; stars: number }>
function saved(): Album {
  try {
    const raw = JSON.parse(localStorage.getItem(key) ?? '{}')
    return Object.fromEntries(
      stages
        .map(({ place }) => place.slug)
        .filter(
          (k) =>
            typeof raw[k]?.photo === 'string' &&
            raw[k].photo.startsWith('data:image/jpeg;base64,') &&
            [1, 2, 3].includes(raw[k].stars),
        )
        .map((k) => [k, raw[k]]),
    )
  } catch {
    return {}
  }
}
function initial() {
  const slug = new URLSearchParams(location.hash.split('?')[1]).get('place')
  const album = saved()
  return (
    stages.find((s) => s.place.slug === slug) ??
    stages.find((s) => !album[s.place.slug]) ??
    stages[0]
  )
}
export function Game() {
  const [stage, setStage] = useState(initial),
    [album, setAlbum] = useState(saved)
  const [roads, setRoads] = useState<Road[]>([]),
    [error, setError] = useState(false)
  const [hint, setHint] = useState(false),
    [miss, setMiss] = useState(false),
    [reset, setReset] = useState(0)
  const [panel, setPanel] = useState<'album' | 'photo' | 'restart' | null>(null)
  const assisted = useRef(false)
  const [volatile, setVolatile] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const { place, spot, clue, detail, fact } = stage
  const road = roads.find((r) => r.id === place.roadId)
  const count = Object.keys(album).length
  useEffect(() => {
    const ctrl = new AbortController()
    fetch(roadNetworkUrl, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((data) => {
        if (!data.roads?.length) throw Error()
        setRoads(data.roads)
      })
      .catch(() => {
        if (!ctrl.signal.aborted) setError(true)
      })
    return () => ctrl.abort()
  }, [])
  useEffect(() => {
    if (panel) dialog.current?.showModal()
    else dialog.current?.close()
  }, [panel])
  function go(next: Stage) {
    assisted.current = false
    setStage(next)
    setMiss(false)
    setHint(false)
    setPanel(null)
    setReset((v) => v + 1)
    history.replaceState(null, '', '#/playground?place=' + next.place.slug)
  }
  function persist(next: Album) {
    setAlbum(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
      setVolatile(false)
    } catch {
      setVolatile(true)
    }
  }
  function capture(photo: string) {
    if (panel) return
    const stars = assisted.current ? 1 : miss ? 2 : 3
    persist({
      ...album,
      [place.slug]: { photo, stars: Math.max(stars, album[place.slug]?.stars ?? 0) },
    })
    setPanel('photo')
    setHint(false)
    setMiss(false)
  }
  const next = stages.find((s) => !album[s.place.slug])
  return (
    <main className="street-page quest">
      {place.slug === 'boudhanath' && (
        <picture className="street-poster" aria-hidden="true">
          <source
            media="(max-aspect-ratio: 4/5)"
            srcSet={import.meta.env.BASE_URL + 'street/quest-phone.jpg'}
          />
          <img src={import.meta.env.BASE_URL + 'street/quest.jpg'} alt="" />
        </picture>
      )}
      {road && (
        <Scene
          roads={roads}
          focus={road}
          place={place}
          revisit={reset}
          onPlaces={() => setPanel('album')}
          hint={hint}
          hunt={{ spot, capture, miss: () => setMiss(true) }}
          paused={!!panel || matchMedia('(prefers-reduced-motion: reduce)').matches}
        />
      )}
      {!road && (
        <button className="scene-note" onClick={() => location.reload()}>
          {error ? 'Unable to load · Retry' : 'Opening Kathmandu…'}
        </button>
      )}
      <header className="street-top">
        <div className="street-brand">
          <span aria-hidden="true">✦</span> Kathmandu Quest
        </div>
        <button
          className="tally"
          onClick={() => setPanel('album')}
          aria-label={'Postcards collected ' + count + ' of ' + stages.length}
        >
          {count} / {stages.length}
        </button>
      </header>
      <footer>
        <section className="clue">
          <div>
            <small>{place.name}</small>
            <h1>{clue}</h1>
            <p aria-live="polite">
              {hint
                ? 'Tap the glowing circle.'
                : miss
                  ? 'Try again or use Hint.'
                  : 'Drag to explore · Pinch to zoom'}
            </p>
          </div>
          <button
            onClick={() => {
              setHint(!hint)
              if (!hint) {
                assisted.current = true
                setReset((v) => v + 1)
              }
            }}
          >
            {hint ? 'Hide' : 'Hint'}
          </button>
        </section>
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap contributors
        </a>{' '}
        ·{' '}
        <a href="./docs/TERRAIN.md" target="_blank" rel="noreferrer">
          USGS · Copernicus
        </a>
      </footer>
      <dialog className="book" ref={dialog} onCancel={() => setPanel(null)} aria-label="Postcards">
        <button className="dismiss" aria-label="Close" onClick={() => setPanel(null)}>
          ×
        </button>
        {panel === 'photo' ? (
          <>
            <small>{next ? 'Postcard collected' : 'Quest complete · All seven found'}</small>
            <h2>
              {detail} <span className="stars">{'★'.repeat(album[place.slug]?.stars ?? 0)}</span>
            </h2>
            <img alt={detail + ' in your view'} src={album[place.slug]?.photo} />
            <p>{fact}</p>
            <button className="go" onClick={() => (next ? go(next) : setPanel('album'))}>
              {next ? 'Next clue' : 'See album'}
            </button>
            <a download={place.slug + '.jpg'} href={album[place.slug]?.photo}>
              Save postcard
            </a>
          </>
        ) : panel === 'restart' ? (
          <>
            <h2>Start again?</h2>
            <p>This clears the seven postcards from this browser.</p>
            <button
              className="go"
              onClick={() => {
                persist({})
                go(stages[0])
              }}
            >
              Clear and restart
            </button>
          </>
        ) : (
          <>
            <small>Kathmandu Quest</small>
            <h2>My postcards</h2>
            <strong>
              ★ {Object.values(album).reduce((sum, card) => sum + card.stars, 0)} / 21
            </strong>
            <p>
              Earn 3 stars on your first tap, 2 on a retry or 1 with a hint. Close a postcard to
              replay that stop.
            </p>
            {stages.map((s) => (
              <button
                key={s.place.slug}
                className="row"
                onClick={() => {
                  go(s)
                  if (album[s.place.slug]) setPanel('photo')
                }}
              >
                {album[s.place.slug] ? (
                  <img src={album[s.place.slug]?.photo} alt="" />
                ) : (
                  <span>◇</span>
                )}
                {s.place.name}
                <b>{album[s.place.slug] ? '★'.repeat(album[s.place.slug].stars) : '→'}</b>
              </button>
            ))}
            {count === stages.length && (
              <button onClick={() => setPanel('restart')}>Play again</button>
            )}
          </>
        )}
        {volatile && <p>Storage unavailable. Save your photos before leaving.</p>}
      </dialog>
    </main>
  )
}
