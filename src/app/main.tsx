import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../fonts.css'
import '../design/styles.css'
import { Game } from '../street/Game'

const root = document.getElementById('root')

if (root) {
  // The retired simulator is available only to its original regression suite.
  const Entry =
    import.meta.env.DEV && import.meta.env.MODE === 'archive' ? (await import('./App')).App : Game
  createRoot(root).render(
    <StrictMode>
      <Entry />
    </StrictMode>,
  )
}
