import { useEffect, useState } from 'react'
import { Playground } from '../street/Playground'
import { Workspace } from '../features/playground/Workspace'
import { BraessLesson } from '../features/learn/BraessLesson'
import { OpenData } from '../features/open-data/OpenData'
import { ModelLab } from '../features/model-lab/ModelLab'

const sections = [
  { route: 'explore', name: 'Explore' },
  { route: 'playground', name: 'Playground' },
  { route: 'model-lab', name: 'Model Lab' },
  { route: 'learn', name: 'Learn' },
  { route: 'open-data', name: 'Open Data' },
] as const satisfies readonly { route: string; name: string }[]

type Route = (typeof sections)[number]['route']

function currentRoute(): { route: Route | 'editor'; roadId: string | null } {
  const [path, query] = window.location.hash.split('?')
  const matchingSection = sections.find(({ route }) => path === `#/${route}`)
  return {
    route: path === '#/editor' ? 'editor' : (matchingSection?.route ?? 'playground'),
    roadId:
      path === '#/editor' || matchingSection?.route === 'playground'
        ? new URLSearchParams(query).get('road')
        : null,
  }
}

export function App() {
  const [{ route, roadId }, setRoute] = useState(currentRoute)
  const [online, setOnline] = useState(() => navigator.onLine)
  const isWorkspace = route === 'explore' || route === 'editor'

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

  if (route === 'playground') return <Playground key={roadId} roadId={roadId} />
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
          <a className="brand" href="#/playground" aria-label="Kathmandu Flow home">
            <svg viewBox="0 0 44 36" width="42" height="35" fill="none" aria-hidden="true">
              <path
                d="M2 32h9c12 0 10-27 22-27h9M2 24h6c10 0 10-19 17-19M19 32c7 0 7-19 17-19h6"
                stroke="#fa4021"
                strokeWidth="4.5"
              />
            </svg>
            Kathmandu Flow
          </a>
          <nav aria-label="Main navigation" className="top-nav">
            {sections.map(({ route: section, name }) => (
              <a
                key={section}
                href={`#/${section}`}
                aria-current={route === section ? 'page' : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          {!online && (
            <div className="masthead-status" role="status">
              Offline
            </div>
          )}
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <div hidden={!isWorkspace}>
          <Workspace roadId={roadId} mode={route === 'editor' ? 'playground' : 'explore'} />
        </div>
        {route === 'model-lab' && <ModelLab />}
        {route === 'learn' && <BraessLesson />}
        {route === 'open-data' && <OpenData />}
      </main>
      <footer className="app-footer">
        <span>Kathmandu Flow · Traffic estimates use synthetic trips.</span>
        <div>
          <a href="#/open-data">Data &amp; attribution</a>
          <a href="#/learn">How the model works</a>
        </div>
      </footer>
    </>
  )
}
