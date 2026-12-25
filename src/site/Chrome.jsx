import { useEffect, useRef, useState } from 'react'
import { NAV } from './nav'

// Site chrome shared by the home page and the case studies.

const YEAR = new Date().getFullYear()

// First stop for keyboard users: jumps past the menu
export function SkipLink() {
  return <a className="ut-skip" href="#content">Skip to content</a>
}

export function MobileMenu({ base = '' }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const btn = useRef(null)
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const others = [...wrap.current.parentElement.children].filter((c) => c !== wrap.current)
    others.forEach((c) => { c.inert = true })
    document.documentElement.classList.add('ut-menu-open')
    panel.current.querySelector('a').focus({ preventScroll: true })
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const wide = window.matchMedia('(min-width: 681px)')
    const onWide = () => { if (wide.matches) setOpen(false) }
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    const button = btn.current
    return () => {
      others.forEach((c) => { c.inert = false })
      document.documentElement.classList.remove('ut-menu-open')
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
      button.focus({ preventScroll: true })
    }
  }, [open])

  // Close first so the page can scroll again, then go to the section
  const go = (e, href) => {
    if (!href.startsWith('#')) { setOpen(false); return }
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() => {
      document.querySelector(href)?.scrollIntoView()
      history.replaceState(null, '', href)
    })
  }

  return (
    <div className="ut-menuwrap" ref={wrap}>
      <button
        ref={btn}
        className={`ut-menubtn${open ? ' is-open' : ''}`}
        type="button"
        aria-expanded={open}
        aria-controls="ut-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span />
      </button>
      <div className={`ut-menu${open ? ' is-open' : ''}`} id="ut-menu" ref={panel}>
        <p className="ut-menu__name">Prawin Jha</p>
        <nav aria-label="Menu">
          <ol>
            {NAV.map(([label, hash], i) => {
              const href = base + hash
              return <li key={hash} style={{ '--i': i }}><a href={href} onClick={(e) => go(e, href)}>{label}</a></li>
            })}
          </ol>
        </nav>
        <div className="ut-menu__foot">
          <a href="mailto:prawinjha@gmail.com">prawinjha@gmail.com</a>
          <a href="https://www.linkedin.com/in/prawinjha/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <footer className="ut-contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Got something tangled?</h2>
      <a className="ut-contact__mail" href="mailto:prawinjha@gmail.com">prawinjha<wbr />@gmail.com</a>
      <div className="ut-contact__links">
        <a href="tel:+919910686363">+91 99106 86363</a>
        <a href="https://www.linkedin.com/in/prawinjha/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="ut-contact__foot">© {YEAR} Prawin Jha</p>
    </footer>
  )
}
