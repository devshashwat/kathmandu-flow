import { useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react'
import type { Session } from './rideSession'
import { I } from './RideIcon'

const bindings: Record<string, string> = {
  w: 'gas',
  arrowup: 'gas',
  s: 'reverse',
  arrowdown: 'reverse',
  a: 'left',
  arrowleft: 'left',
  d: 'right',
  arrowright: 'right',
  ' ': 'brake',
  q: 'rear',
}
export function useRiderInput(s: Session) {
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase(),
        down = e.type === 'keydown'
      if (
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        !s.ready ||
        s.ride.trafficStop ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return
      if (down && e.repeat) {
        if (bindings[k]) e.preventDefault()
        return
      }
      if (k === 'escape' && down) {
        e.preventDefault()
        if (s.screen === 'ride') s.open('menu')
        else if (s.screen !== 'map') s.back()
        return
      }
      if (k === 'm' && down) {
        e.preventDefault()
        s.open(s.screen === 'map' ? 'ride' : 'map')
        return
      }
      if (s.screen !== 'ride') return
      if (k === ' ' && e.target instanceof HTMLButtonElement && e.target.matches(':focus-visible'))
        return
      if (bindings[k]) {
        e.preventDefault()
        s.control(bindings[k], down)
        return
      }
      if (!down) return
      switch (k) {
        case 'h':
          if (s.profile.sound) s.sound.horn()
          break
        case 'e':
          s.action()
          break
        case 'r':
          s.recover()
          break
        case 'o':
          s.open('orders')
          break
        case 'l':
          s.open('scores')
          break
        case 'c':
          s.view?.aim()
          break
        case '+':
        case '=':
          s.view?.adjust(1.25)
          break
        case '-':
          s.view?.adjust(0.8)
          break
        default:
          return
      }
      e.preventDefault()
    }
    function blur() {
      s.clear()
      s.save()
    }
    function visibility() {
      s.sync()
    }
    const unlock = () => {
      if (s.started) s.unlock()
    }
    window.addEventListener('click', unlock, true)
    window.addEventListener('touchend', unlock, true)
    window.addEventListener('pointerdown', unlock)
    window.addEventListener('keydown', unlock)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', blur)
    window.addEventListener('pagehide', blur)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.removeEventListener('click', unlock, true)
      window.removeEventListener('touchend', unlock, true)
      window.removeEventListener('pointerdown', unlock)
      window.removeEventListener('keydown', unlock)
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', blur)
      window.removeEventListener('pagehide', blur)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [s])
}

function Pedal({
  s,
  input,
  label,
}: {
  s: Session
  input: 'gas' | 'brake' | 'rear'
  label: string
}) {
  function up(e: ReactPointerEvent<HTMLButtonElement>) {
    s.control(input, false)
    delete e.currentTarget.dataset.down
  }
  return (
    <button
      className={'pedal ' + input}
      aria-label={label}
      onPointerDown={(e) => {
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        e.currentTarget.dataset.down = 'yes'
        s.control(input, true)
      }}
      onPointerUp={up}
      onPointerCancel={up}
      onLostPointerCapture={up}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          s.control(input, true)
        }
      }}
      onKeyUp={() => s.control(input, false)}
      onBlur={() => s.control(input, false)}
    >
      <I name={input === 'rear' ? 'camera' : input} size={input === 'gas' ? 32 : 26} />
      <span>{label}</span>
    </button>
  )
}
export function TouchControls({ s }: { s: Session }) {
  const pointer = useRef<number | undefined>(undefined)
  function move(e: ReactPointerEvent<HTMLButtonElement>) {
    if (pointer.current !== e.pointerId) return
    const el = e.currentTarget,
      r = el.getBoundingClientRect(),
      dist = r.width * 0.34
    const x = (e.clientX - r.left - r.width / 2) / dist,
      y = (e.clientY - r.top - r.height / 2) / dist
    const m = Math.max(1, Math.hypot(x, y))
    el.style.setProperty('--tilt-x', (x / m) * dist + 'px')
    el.style.setProperty('--tilt-y', (y / m) * dist + 'px')
    const axis = (v: number, t: number) =>
      Math.sign(v) * Math.min(1, Math.max(0, (Math.abs(v) - t) / (1 - t)))
    s.steer(axis(x, 0.12), axis(y, 0.28))
  }
  function lift(e: ReactPointerEvent<HTMLButtonElement>) {
    if (pointer.current !== e.pointerId) return
    pointer.current = undefined
    s.steer(0, 0)
    e.currentTarget.removeAttribute('style')
  }
  return (
    <div className="touch-rig">
      <button
        className="rider-stick"
        aria-label="Steer, accelerate or reverse with joystick"
        onPointerDown={(e) => {
          e.preventDefault()
          pointer.current = e.pointerId
          e.currentTarget.setPointerCapture(e.pointerId)
          move(e)
        }}
        onPointerMove={move}
        onPointerUp={lift}
        onLostPointerCapture={lift}
        onPointerCancel={lift}
      >
        <svg
          viewBox="0 0 100 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M44 13 50 7 56 13M44 87 50 93 56 87M13 44 7 50 13 56M87 44 93 50 87 56" />
        </svg>
        <i />
      </button>
      <div className="pedals">
        <Pedal s={s} input="brake" label="Brake" />
        <Pedal s={s} input="gas" label="Gas" />
      </div>
    </div>
  )
}
