import { useEffect, useState } from 'react'
import { Icon, type IconName } from '../components/Icon'
import { Workspace } from '../features/playground/Workspace'
import { BraessLesson } from '../features/learn/BraessLesson'
import { OpenData } from '../features/open-data/OpenData'
import { ModelLab } from '../features/model-lab/ModelLab'

const sections = [
  { route: 'explore', name: 'Explore', icon: 'compass' },
  { route: 'playground', name: 'Playground', icon: 'flask' },
  { route: 'model-lab', name: 'Model Lab', icon: 'grid' },
  { route: 'learn', name: 'Learn', icon: 'book' },
  { route: 'open-data', name: 'Open Data', icon: 'data' },
] as const satisfies readonly { route: string; name: string; icon: IconName }[]

type Route = (typeof sections)[number]['route']

function currentRoute(): Route {
  const matchingSection = sections.find(({ route }) => window.location.hash === `#/${route}`)
  return matchingSection?.route ?? 'explore'
}

export function App() {
  const [route, setRoute] = useState(currentRoute)
  const [online, setOnline] = useState(() => navigator.onLine)
  const isWorkspace = route === 'explore' || route === 'playground'

  useEffect(() => {
    const updateRoute = () => {
      setRoute(currentRoute())
      window.scrollTo({ top: 0 })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    const updateConnectivity = () => setOnline(navigator.onLine)
    window.addEventListener('hashchange', updateRoute)
    window.addEventListener('online', updateConnectivity)
    window.addEventListener('offline', updateConnectivity)
    return () => {
      window.removeEventListener('hashchange', updateRoute)
      window.removeEventListener('online', updateConnectivity)
      window.removeEventListener('offline', updateConnectivity)
    }
  }, [])

  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Skip to content
      </a>
      <header className="masthead">
        <div className="masthead-inner">
          <a className="brand" href="#/explore" aria-label="Kathmandu Flow home">
            <span className="brand-mark">
              <Icon name="brand" size={22} />
            </span>
            <span>
              Kathmandu <strong>Flow</strong>
            </span>
          </a>
          <nav aria-label="Main navigation" className="top-nav">
            {sections.map(({ route: section, name, icon }) => (
              <a
                key={section}
                href={`#/${section}`}
                aria-current={route === section ? 'page' : undefined}
              >
                <Icon name={icon} size={16} />
                {name}
              </a>
            ))}
          </nav>
          <div className="masthead-status">
            <span className={online ? 'status-dot' : 'status-dot offline'} />
            {online ? 'Local simulation' : 'Offline'}
          </div>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <div hidden={!isWorkspace}>
          <Workspace mode={route === 'playground' ? 'playground' : 'explore'} />
        </div>
        {route === 'model-lab' && <ModelLab />}
        {route === 'learn' && <BraessLesson />}
        {route === 'open-data' && <OpenData />}
      </main>
      <footer className="app-footer">
        <span>
          Kathmandu Flow <span aria-hidden="true">·</span> A civic traffic playground
        </span>
        <div>
          <a href="#/open-data">Data &amp; attribution</a>
          <a href="#/learn">How the model works</a>
        </div>
      </footer>
    </>
  )
}
