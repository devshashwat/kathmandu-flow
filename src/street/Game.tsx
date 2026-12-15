import { useCallback, useState, useRef, useEffect } from 'react'
import { roadNetworkUrl, type Road } from '../data'
import type { createView } from './view'
import {
  personal,
  cast,
  routes,
  readSave,
  fresh,
  points,
  type Save,
  type Position,
} from './stories'
import './street.css'
import './game.css'

const empty: never[] = []
const key = (id: number) => 'ktm-life-1-' + id
const portrait = (id: number) => <span className={'face p' + id} aria-hidden="true" />
type Panel = 'play' | 'phone' | 'talk' | 'reply' | 'dash' | 'reward' | 'review' | 'load' | 'restart'
let network: Promise<Road[]> | undefined
function getRoads() {
  return (network ??= fetch(roadNetworkUrl)
    .then((r) => r.json())
    .then((data) => {
      if (!data.roads?.length) throw Error()
      return data.roads as Road[]
    })
    .catch((e) => {
      network = undefined
      throw e
    }))
}
export function Game() {
  const [selected, select] = useState<number>()
  const [session, play] = useState<{ id: number; save: Save }>()
  const [load, showLoad] = useState(false)
  if (session)
    return (
      <Story
        id={session.id}
        initial={session.save}
        exit={() => {
          play(undefined)
          select(undefined)
          showLoad(false)
        }}
      />
    )
  const saved = cast.map((_, i) => readSave(i))
  const id = selected ?? 0,
    hero = cast[id],
    save = saved[id]
  return (
    <main className="stories">
      <section>
        <div className="mast">
          <b lang="ne">काठमाडौं</b>
          <span>NEPAL</span>
          {saved.some(Boolean) && (
            <button
              onClick={() => {
                showLoad(!load)
                select(undefined)
              }}
            >
              {load ? 'All stories' : 'Load game'}
            </button>
          )}
        </div>
        {selected === undefined ? (
          <>
            <h1>
              Kathmandu <i>Stories</i>
            </h1>
            <p>
              {load ? 'Continue a saved story on this device.' : 'Choose a character to begin.'}
            </p>
            <div className="choices">
              {cast.map((c, i) => {
                const slot = saved[i]
                return load && !slot ? null : (
                  <button
                    key={i}
                    onClick={() => (load && slot ? play({ id: i, save: slot }) : select(i))}
                  >
                    {portrait(i)}
                    <span className="caption">
                      <small>{c.role}</small>
                      <strong>
                        {c.name.split(' ')[0]}
                        {i === 2 ? ' Uncle' : ''}
                      </strong>
                      <span>
                        {load && slot
                          ? slot.entries.length +
                            ' / ' +
                            routes[i].length +
                            ' · ' +
                            points(slot.entries.length) +
                            ' pts'
                          : c.goal}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </>
        ) : (
          <div className="bio">
            {portrait(id)}
            <div>
              <small>
                {hero.role} · {hero.age}
              </small>
              <h1>{hero.name}</h1>
              <p>{hero.bio}</p>
              <p className="tutorial">
                {id === 0
                  ? 'Accept orders, collect packages and ride to customers.'
                  : id === 1
                    ? 'Meet locals and rate each café in your notebook.'
                    : 'Find a neighbour at each sacred site and hear their story.'}{' '}
                Follow the gold marker. Hold W or ↑ to move, or push the joystick up. Press E or tap
                the action button when close.
              </p>
              <button className="primary" onClick={() => play({ id, save: save ?? fresh() })}>
                {save ? 'Continue' : 'Start story'} →
              </button>
              <button onClick={() => select(undefined)}>Back</button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}
function Story({ id, initial, exit }: { id: number; initial: Save; exit: () => void }) {
  const [save, setSave] = useState(initial)
  const [panel, set] = useState<Panel>(
    !id && !initial.accepted && initial.entries.length < routes[id].length ? 'phone' : 'play',
  )
  const [status, statusTo] = useState('loading'),
    [warning, warn] = useState(false),
    [savedAt, stamp] = useState('')
  const [distance, range] = useState(Infinity),
    [rating, rate] = useState(0),
    [note, write] = useState(''),
    [question, ask] = useState(false)
  const [generation, reload] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null),
    pin = useRef<HTMLDivElement>(null),
    arrow = useRef<HTMLSpanElement>(null)
  const view = useRef<ReturnType<typeof createView> | null>(null),
    pos = useRef<Position | undefined>(initial.pos)
  const current = useRef(initial)
  const count = save.entries.length,
    list = routes[id],
    complete = count === list.length
  const stop = list[Math.min(count, list.length - 1)],
    hero = cast[id],
    bike = id === 0
  const answer = question ? stop.reply : personal[id][Math.min(count, list.length - 1)]
  const money = list.slice(0, count).reduce((n, s) => n + s.pay, 0)
  const pickup = bike && !save.picked,
    near = distance <= (bike ? 6 : 4)
  const active = panel === 'play' && status === 'ready'
  const persist = useCallback(
    (next = current.current) => {
      const slot = { ...next, pos: pos.current }
      current.current = slot
      try {
        localStorage.setItem(key(id), JSON.stringify(slot))
        warn(false)
        return true
      } catch {
        warn(true)
        return false
      }
    },
    [id],
  )
  function change(next: Save) {
    setSave(next)
    persist(next)
  }
  function reset(next: Save) {
    write('')
    rate(0)
    pos.current = next.pos
    change(next)
    reload((g) => g + 1)
    range(Infinity)
    statusTo('loading')
    set(bike && !next.accepted && next.entries.length < list.length ? 'phone' : 'play')
  }
  useEffect(() => {
    persist()
    const flush = () => {
      persist()
    }
    window.addEventListener('pagehide', flush)
    const timer = setInterval(flush, 5000)
    return () => {
      window.removeEventListener('pagehide', flush)
      clearInterval(timer)
    }
  }, [persist])
  useEffect(() => {
    let dead = false
    const host = canvas.current!
    const fail = () => {
      if (!dead) statusTo('failed')
    }
    host.addEventListener('webglcontextlost', fail)
    Promise.all([getRoads(), import('./view')])
      .then(async ([roads, { createView }]) => {
        if (dead) return
        const v = (view.current = createView(host, pin.current!, roads, () => {}, {
          id,
          stop,
          position: pos.current,
          get picked() {
            return current.current.picked
          },
          report(p, d, a) {
            if (dead) return
            pos.current = p
            range(Math.ceil(d - 0.001))
            if (arrow.current) arrow.current.style.transform = 'rotate(' + -a + 'rad)'
          },
        }))
        const result = await v.focus(roads[0], undefined, stop)
        if (!dead && result) statusTo('ready')
      })
      .catch(fail)
    return () => {
      dead = true
      host.removeEventListener('webglcontextlost', fail)
      view.current?.dispose()
      view.current = null
    }
  }, [id, stop, generation])
  function interact() {
    if (!active) return
    if (complete) return set('dash')
    if (bike && !save.accepted) return set('phone')
    if (!near) return view.current?.aim()
    ask(false)
    set('talk')
  }
  const action = useRef(interact)
  useEffect(() => {
    action.current = interact
  })
  useEffect(() => {
    const v = view.current
    if (!v) return
    v.traffic({
      edges: empty,
      paused: !active || matchMedia('(prefers-reduced-motion: reduce)').matches,
    })
    v.refresh()
    if (!active) return
    const held = new Set<string>()
    const axis = (a: string, b: string) => Number(held.has(a) || held.has(b))
    function keyMove(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      if (
        ![
          'w',
          'a',
          's',
          'd',
          'arrowleft',
          'arrowright',
          'arrowup',
          'arrowdown',
          'q',
          'r',
          'e',
          'escape',
          'm',
          ' ',
        ].includes(k)
      )
        return
      if (k === ' ' && e.target instanceof HTMLButtonElement) return
      e.preventDefault()
      if (e.type === 'keydown') {
        if (e.repeat) return
        if (k === 'e' || k === ' ') return action.current()
        if (k === 'escape' || k === 'm') return set('dash')
        held.add(k)
      } else held.delete(k)
      v?.drive(
        axis('d', 'arrowright') - axis('a', 'arrowleft'),
        axis('s', 'arrowdown') - axis('w', 'arrowup'),
        Number(held.has('r')) - Number(held.has('q')),
      )
    }
    function clear() {
      held.clear()
      v?.drive(0, 0)
    }
    window.addEventListener('keydown', keyMove)
    window.addEventListener('keyup', keyMove)
    window.addEventListener('blur', clear)
    return () => {
      clear()
      window.removeEventListener('keydown', keyMove)
      window.removeEventListener('keyup', keyMove)
      window.removeEventListener('blur', clear)
    }
  }, [active, status, generation])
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
  function stopStick(e: React.SyntheticEvent<HTMLButtonElement>) {
    e.currentTarget.style.removeProperty('--dx')
    e.currentTarget.style.removeProperty('--dy')
    view.current?.drive(0, 0)
  }
  function finish(entry: string) {
    const entries = [...save.entries, entry]
    const last = entries.length === list.length
    if (!last) {
      pos.current = undefined
      statusTo('loading')
      range(Infinity)
    }
    change({ entries, accepted: false, picked: false })
    rate(0)
    write('')
    set('reward')
  }
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (panel === 'play') dialog.current?.close()
    else {
      dialog.current?.showModal()
      dialog.current?.scrollTo(0, 0)
    }
  }, [panel])
  const objective = complete
    ? 'Story complete'
    : bike
      ? !save.accepted
        ? 'Open phone'
        : pickup
          ? 'Collect order'
          : 'Deliver to ' + stop.person
      : 'Meet ' + stop.person
  function resume() {
    set(bike && !complete && !save.accepted ? 'phone' : 'play')
  }
  return (
    <main className="street-page life">
      {status === 'loading' && (
        <div className="loadcity" aria-hidden="true">
          {portrait(id)}
          <strong>{stop.name}</strong>
          <span>{bike ? 'Ride' : 'Walk'} with WASD, arrows or the joystick</span>
        </div>
      )}
      <canvas
        ref={canvas}
        className="neighborhood"
        role="img"
        aria-label="Kathmandu street. Drag to look around."
        data-ready={status === 'ready'}
      />
      <div
        ref={pin}
        className="marker"
        style={{ visibility: active && !complete ? 'visible' : 'hidden' }}
      >
        ◆
      </div>
      <div className="hud">
        <button
          onClick={() => {
            stamp('')
            set('dash')
          }}
        >
          {portrait(id)}
          <span>
            {hero.name.split(' ')[0]} · {points(count)} pts
            <small>{bike ? 'Rs ' + money : count + ' / ' + list.length} · Dashboard</small>
          </span>
        </button>
        <button onClick={() => (bike && !complete ? set('phone') : view.current?.reset())}>
          {bike && !complete ? 'Phone' : 'Recenter'}
        </button>
      </div>
      {warning && <div className="volatile">Storage unavailable · progress is temporary</div>}
      {status !== 'ready' ? (
        <button
          className="scene-note"
          disabled={status !== 'failed'}
          onClick={() => status === 'failed' && reset(current.current)}
        >
          {status === 'failed' ? 'Couldn’t load 3D · Check WebGL and retry' : 'Loading streets…'}
        </button>
      ) : (
        <>
          <button className="guide" onClick={() => view.current?.aim()}>
            <span ref={arrow}>↑</span>
            <span>
              <small>{objective}</small>
              {stop.name} · {Number.isFinite(distance) ? distance + ' m' : '…'}
            </span>
          </button>
          <div className="walk-pad">
            <button
              className="stick"
              aria-label="Move"
              onPointerDown={steer}
              onPointerMove={steer}
              onPointerUp={stopStick}
              onPointerCancel={stopStick}
              onLostPointerCapture={stopStick}
            >
              <span />
            </button>
          </div>
          <button className="act" onClick={interact}>
            {complete ? 'Journal' : !near ? 'Face goal' : pickup ? 'Pick up' : 'Talk'}
            <kbd>E</kbd>
          </button>
          <div className="keys">
            WASD / arrows to {bike ? 'ride' : 'walk'} · Drag or Q / R to turn · E to interact · M
            for menu
          </div>
        </>
      )}
      <a
        className="credits"
        href={import.meta.env.BASE_URL + 'docs/DATA_SOURCES.md'}
        target="_blank"
        rel="noreferrer"
      >
        © OpenStreetMap contributors · USGS · Copernicus
      </a>
      <dialog
        ref={dialog}
        aria-label={panel}
        onCancel={(e) => {
          e.preventDefault()
          if (panel === 'phone' && !save.accepted) set('dash')
          else if (panel === 'dash' && bike && !complete && !save.accepted) set('phone')
          else resume()
        }}
      >
        {panel === 'phone' && (
          <>
            <small>Sujan’s phone · Order {count + 1}</small>
            <h2>{stop.item}</h2>
            <p>
              {stop.name} · {stop.person}
            </p>
            <p>
              {save.picked
                ? 'Order collected. Ride to the customer.'
                : 'Pick up at the gold marker, then ride to the customer.'}
            </p>
            <button
              className="primary"
              onClick={() => {
                change({ ...save, accepted: true })
                set('play')
              }}
            >
              {save.accepted ? 'Resume order' : 'Accept order'} · Rs {stop.pay}
            </button>
            <button onClick={() => set('dash')}>Dashboard</button>
          </>
        )}
        {panel === 'talk' && (
          <>
            <small>{stop.name}</small>
            <h2>{pickup ? 'Dispatch' : stop.person}</h2>
            <p>
              {pickup ? 'Here’s your order. Check the name on the bag before you go.' : stop.line}
            </p>
            {pickup ? (
              <button
                className="primary"
                onClick={() => {
                  change({ ...save, picked: true })
                  range(Infinity)
                  view.current?.aim()
                  set('play')
                }}
              >
                Collect for {stop.person}
              </button>
            ) : (
              <>
                <button
                  className="primary"
                  onClick={() => {
                    ask(true)
                    set('reply')
                  }}
                >
                  {bike
                    ? 'Yes! Here you go.'
                    : id === 1
                      ? 'What would you recommend?'
                      : 'Tell me more.'}
                </button>
                <button
                  onClick={() => {
                    ask(false)
                    set('reply')
                  }}
                >
                  {bike
                    ? 'Let’s check together.'
                    : id === 1
                      ? 'I’m writing for college.'
                      : 'I’m collecting stories for my granddaughter.'}
                </button>
              </>
            )}
            <button onClick={() => set('play')}>Later</button>
          </>
        )}
        {panel === 'reply' && (
          <>
            <small>{stop.person}</small>
            <h2>
              {question
                ? '“Of course!”'
                : bike
                  ? '“Everything’s here.”'
                  : '“Then write this down.”'}
            </h2>
            <p>{answer}</p>
            <button
              className="primary"
              onClick={() =>
                id === 1 ? set('review') : finish(bike ? stop.item + ' · Rs ' + stop.pay : answer)
              }
            >
              {bike ? 'Complete delivery' : id === 1 ? 'Write review' : 'Add to diary'}
            </button>
          </>
        )}
        {panel === 'review' && (
          <>
            <small>Private café notebook</small>
            <h2>{stop.name}</h2>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  aria-label={n + ' stars'}
                  aria-pressed={n === rating}
                  onClick={() => rate(n)}
                >
                  {n <= rating ? '★' : '☆'}
                </button>
              ))}
            </div>
            <textarea
              aria-label="Your review"
              value={note}
              maxLength={280}
              placeholder="What would you tell a friend?"
              onChange={(e) => write(e.target.value)}
            />
            <button
              disabled={!rating || !note.trim()}
              className="primary"
              onClick={() => finish('★ ' + rating + '/5 · ' + note.trim())}
            >
              Save review
            </button>
            <button onClick={() => set('play')}>Back</button>
          </>
        )}
        {panel === 'reward' && (
          <>
            <small>
              {list[count - 1].name} · +{points(count) - points(count - 1)} pts
            </small>
            <h2>
              {complete
                ? 'Story complete'
                : bike
                  ? 'Payment received'
                  : id === 1
                    ? 'Review saved'
                    : 'Diary updated'}
            </h2>
            <p>{complete ? hero.end : save.entries[count - 1]}</p>
            <button className="primary" onClick={() => (complete ? set('dash') : resume())}>
              {complete ? 'View dashboard' : bike ? 'Next order' : 'Next · ' + stop.name}
            </button>
          </>
        )}
        {panel === 'dash' && (
          <>
            <small>Dashboard · {hero.role}</small>
            <h2>{hero.name}</h2>
            <p>
              {points(count)} points · {count} / {list.length}{' '}
              {['deliveries', 'reviews', 'visits'][id]} {bike && ' · Rs ' + money}
            </p>
            <progress value={count} max={list.length} />
            <p>
              {complete
                ? hero.end
                : (bike ? 'Ride' : 'Walk') +
                  ' toward the gold marker. Use WASD or arrows, or push the joystick. Drag to look around. Press E or tap Talk when close.'}
            </p>
            <button className="primary" onClick={resume}>
              {complete ? 'Free roam' : 'Resume'}
            </button>
            <div className="row">
              <button
                onClick={() => {
                  if (persist()) stamp('Saved on this device')
                }}
              >
                Save game
              </button>
              <button onClick={() => set('load')}>Load game</button>
            </div>
            <small role="status">
              {warning ? 'Storage unavailable' : savedAt || 'Autosave · This browser'}
            </small>
            <button
              onClick={() => {
                persist()
                exit()
              }}
            >
              Switch character
            </button>
            <button
              onClick={() => {
                view.current?.reset()
                resume()
              }}
            >
              Reset position
            </button>
            <h3>{['Earnings', 'Café notebook', 'Walking diary'][id]}</h3>
            {list.map((s, i) => (
              <p key={s.slug}>
                <b>{s.name}</b>
                <br />
                {save.entries[i] ?? (count === i ? 'Current stop' : 'Locked')}
              </p>
            ))}
            <button onClick={() => set('restart')}>Restart story</button>
          </>
        )}
        {panel === 'load' && (
          <>
            <h2>Load game</h2>
            <p>Restore the latest autosave for {hero.name} in this browser.</p>
            <button
              className="primary"
              disabled={!readSave(id)}
              onClick={() => reset(readSave(id)!)}
            >
              Restore save
            </button>
            <button onClick={() => set('dash')}>Cancel</button>
          </>
        )}
        {panel === 'restart' && (
          <>
            <h2>Restart story?</h2>
            <p>This replaces only {hero.name}’s progress.</p>
            <button onClick={() => set('dash')}>Cancel</button>
            <button onClick={() => reset(fresh())}>Start over</button>
          </>
        )}
      </dialog>
    </main>
  )
}
