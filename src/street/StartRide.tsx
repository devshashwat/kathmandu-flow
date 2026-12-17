import { useState } from 'react'
import { starts, exploreStarts, type StartId } from './deliverySites'
import type { Session } from './rideSession'
import { I } from './RideIcon'
import './start.css'

const monuments = {
  ghats:
    'M2 32H38M4 36H13M18 36H25M29 36H36M4 32V27H10V23H15V19M25 19V23H30V27H36V32M8 17Q14 16 16 12H24Q26 16 32 17L30 19H10ZM16 12V10H24V12M12 9L20 5L28 9L27 10H13ZM20 5V2M18 27V21H22V27M10 27H30',
  galli:
    'M3 36V6H12V36M28 36V9H37V36M3 16H12M28 19H37M6 36V27H10V36M31 36V27H35V36M12 8Q20 16 28 10M12 15Q21 23 28 17M15 10V14L18 12M20 12L21 16L24 12M3 36H37',
  avenue:
    'M2 35H38M5 35V20H15V35M25 35V20H35V35M3 20L10 15L15 18M37 20L30 15L25 18M15 35V13H25V35M12 13L20 6L28 13ZM20 6V2M18 35V26Q20 22 22 26V35M8 24H12M28 24H32M8 28H12M28 28H32M18 17H22V21H18Z',
  pagoda:
    'M3 35H37M7 35V31H33V35M11 31V25M29 31V25M17 31V25H23V31M3 23Q13 22 15 18H25Q27 22 37 23L33 25H7ZM15 18V15M25 18V15M8 13Q16 13 20 6Q24 13 32 13L28 15H12ZM20 6V2',
  stupa:
    'M2 35H38L35 31H5ZM7 31Q7 20 15 19H25Q33 20 33 31M15 19V13H25V19M17 16H18M22 16H23M16 13L20 3L24 13M18 9H22M19 6H21M20 3Q12 19 2 20M20 3Q28 19 38 20M5 19L6 22M9 17L11 19M35 19L34 22M31 17L29 19',
  hill: 'M1 35L8 27L12 30L17 25H26L31 29L34 28L39 35ZM14 25Q14 18 18 18V13H24V18Q28 18 28 25M18 13L21 4L24 13M20 9H22M19 16H20M22 16H23M21 4Q15 16 3 17M21 4Q27 16 37 17M18 32H24M19 29H23M5 8L8 10L11 7',
  palace:
    'M3 35H37M5 35V31H35V35M8 31V24H32V31M8 24L6 21H34L32 24M10 21V16H30V21M10 16L12 11L14 16M26 16L28 11L30 16M16 16Q16 10 20 4Q24 10 24 16M20 4V1M20 24V31M14 24V31M26 24V31M16 17V21M24 17V21M20 17V21',
  tower:
    'M7 35H33M12 35V32H28V35M15 32L16 15H24L25 32M12 12H28L24 15H16ZM14 12V9Q20 1 26 9V12M20 5V1M13 9H27M20 19V21M20 25V27M29 21L32 23L35 20M5 15L7 17L10 14',
}
export function SoundButtons({ s }: { s: Session }) {
  const sound = s.profile.sound
  const [tested, mark] = useState(false)
  return (
    <div className="audio-check">
      <button
        onClick={() => {
          s.toggleSound()
          mark(false)
        }}
        aria-pressed={sound}
      >
        <I name={sound ? 'sound' : 'mute'} size={19} />
        Sound {sound ? 'on' : 'off'}
      </button>
      <button
        onClick={() => {
          s.testSound()
          mark(true)
        }}
      >
        Test sound
      </button>
      {sound && s.sound.status === 'blocked' ? (
        <small role="status">Audio paused. Tap Test sound to retry.</small>
      ) : (
        tested &&
        sound && <small role="status">Listen for the chime. Check media volume if silent.</small>
      )}
    </div>
  )
}
export function StartRide({
  s,
  begin,
}: {
  s: Session
  begin: (id: StartId, explore: boolean) => void
}) {
  const [explore, setMode] = useState(false)
  return (
    <main className="start-ride">
      <div className="start-wrap">
        <header>
          <div className="start-script">
            <span lang="ne">काठमाडौं</span>
            <i />
            <i />
            <i />
          </div>
          <h1>
            Kathmandu <em>Flow</em>
          </h1>
        </header>
        <section>
          <div role="group" aria-label="Game mode" className="game-mode">
            <button aria-pressed={!explore} onClick={() => setMode(false)}>
              <I name="box" size={19} />
              Delivery
            </button>
            <button aria-pressed={explore} onClick={() => setMode(true)}>
              <I name="map" size={19} />
              Explore
            </button>
          </div>
          <h2>{explore ? 'Where do you want to walk?' : 'Where do you want to start?'}</h2>
          <div className={explore ? 'spawn-options explore-starts' : 'spawn-options'}>
            {(explore ? exploreStarts : starts).map(([id, name, art]) => (
              <button key={id} onClick={() => begin(id, explore)}>
                <svg
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d={monuments[art]} />
                </svg>
                <span>{name}</span>
              </button>
            ))}
          </div>
          <SoundButtons s={s} />
        </section>
      </div>
    </main>
  )
}
