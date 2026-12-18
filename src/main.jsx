import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Case study preloader (markup and styles live in index.html).
// It leaves once the font and the opening screenshot are ready. It stays at least
// a moment so it never just flashes, and never longer than four seconds.
const root = document.documentElement
const boot = document.getElementById('boot')
if (boot && root.classList.contains('is-booting')) {
  const started = performance.now()
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

  const heroReady = () =>
    new Promise((resolve) => {
      requestAnimationFrame(() => {
        const img = document.querySelector('.cs-hero img')
        if (!img || img.complete) return resolve()
        img.addEventListener('load', resolve, { once: true })
        img.addEventListener('error', resolve, { once: true })
      })
    })

  const ready = Promise.all([document.fonts?.ready, heroReady()])

  Promise.race([ready, wait(4000)])
    .then(() => wait(Math.max(0, 450 - (performance.now() - started))))
    .then(() => {
      boot.classList.add('is-done')
      return wait(340)
    })
    .then(() => {
      root.classList.remove('is-booting')
      boot.remove()
    })
}
