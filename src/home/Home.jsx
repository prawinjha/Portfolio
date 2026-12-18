import { useEffect, useRef, useState } from 'react'
import { media } from './media'
import './Home.css'

// Project colours from the live site, darkened just enough to read as large text.
const work = [
  { slug: 'oakstone', color: '#d4691c', name: 'Oakstone CME', field: 'Healthcare · Web & mobile', line: 'From MVP to a scalable learning platform for physicians.' },
  { slug: 'freedom', color: '#2e9466', name: 'Freedom', field: 'Mental health · Mobile', line: 'A counseling experience people can trust from the first tap.' },
  { slug: 'ebixcash', color: '#6435b5', name: 'EbixCash', field: 'Fintech · Web & mobile', line: 'Payments, travel and finance unified under one brand.' },
  { slug: 'ebix', color: '#2563eb', name: 'Ebix', field: 'Enterprise · Website', line: 'A global enterprise, explained as one connected story.' },
  { slug: 'eds', color: '#1d4ed8', name: 'Ebix EDS', field: 'Design system', line: 'A shared design system for Ebix products.' },
]

const steps = [
  ['Understand', 'User goals and business needs set the scope.', 'Product understanding · Stakeholder interviews'],
  ['Identify', 'Name the real problems before chasing solutions.', 'Use cases · UX research'],
  ['Define', 'Shape the journey and the structure behind it.', 'Journey maps · Information architecture'],
  ['Ideate', 'Explore widely, then pick by priority.', 'Sketches · Wireframes'],
  ['Design', 'Make it real enough to test.', 'Visual design · Interactive prototypes'],
  ['Analyze', 'Watch it in use, and go back to the notebook.', 'Usability testing · Metric analysis'],
]

const metrics = [
  ['82', 'components'],
  ['53', 'usage guidelines'],
  ['52', 'token collections'],
  ['6,152', 'component tokens'],
]

const YEAR = new Date().getFullYear()

// Phones and touch tablets: no scroll pinning (it is unreliable with mobile browser bars)
const AUTO_HERO = '(max-width: 680px), (hover: none) and (pointer: coarse)'
const NAV = [['Work', '#work'], ['Process', '#process'], ['About', '#about'], ['Contact', '#contact']]

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Media({ slot, className = '' }) {
  const m = media[slot]
  if (m.src && m.frame) {
    return (
      <div className={`ut-media ut-shot ut-shot--${m.frame} ${className}`} style={{ aspectRatio: m.ratio, background: m.bg }}>
        <img src={m.src} alt={m.alt} loading="lazy" decoding="async" />
      </div>
    )
  }
  if (m.src) {
    return <img className={`ut-media ${className}`} src={m.src} alt={m.alt} style={{ aspectRatio: m.ratio }} loading="lazy" decoding="async" />
  }
  return (
    <div className={`ut-media ut-ph ${className}`} style={{ aspectRatio: m.ratio }} role="img" aria-label={`Placeholder: ${m.alt}`}>
      <span>{m.label}</span>
    </div>
  )
}

function MobileMenu() {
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
            {NAV.map(([label, href], i) => (
              <li key={href} style={{ '--i': i }}><a href={href} onClick={(e) => go(e, href)}>{label}</a></li>
            ))}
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

function Hero() {
  const wrap = useRef(null)
  const canvas = useRef(null)
  const lineTwo = useRef(null)
  const cue = useRef(null)
  const progress = useRef(0)
  const [reduced] = useState(prefersReduced)
  // Phones: the knot untangles by itself after load instead of being pinned to scroll
  const [auto] = useState(() => window.matchMedia(AUTO_HERO).matches)

  useEffect(() => {
    const el = wrap.current
    const paint = (p) => {
      progress.current = p
      if (reduced) return
      const show = Math.min(Math.max((p - 0.55) / 0.3, 0), 1)
      lineTwo.current.style.opacity = String(show)
      lineTwo.current.style.transform = `translateY(${(1 - show) * 40}px)`
      cue.current.style.opacity = String(1 - Math.min(p * 4, 1))
    }
    const update = () => {
      if (auto) return
      const r = el.getBoundingClientRect()
      const travel = r.height - window.innerHeight
      paint(travel > 0 ? Math.min(Math.max(-r.top / travel, 0), 1) : 0)
    }
    let tick = 0
    let flat = null // the 2D thread on touch screens, once loaded
    if (auto && !reduced) {
      const start = performance.now() + 700
      const step = (now) => {
        const t = Math.min(Math.max((now - start) / 2600, 0), 1)
        paint(t)
        flat?.draw(t, now)
        tick = t < 1 ? requestAnimationFrame(step) : 0
      }
      tick = requestAnimationFrame(step)
    } else {
      update()
    }
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    let stop = () => {}
    let cancelled = false
    if (auto) {
      import('./tangle2d').then(({ mountTangle2D }) => {
        if (cancelled) return
        flat = mountTangle2D(canvas.current)
        flat.draw(reduced ? 0 : progress.current, performance.now())
        stop = flat.stop
      })
    } else {
      import('./tangle').then(({ mountTangle }) => {
        if (!cancelled) stop = mountTangle(canvas.current, { getProgress: () => progress.current, reduced })
      })
    }
    return () => {
      cancelled = true
      cancelAnimationFrame(tick)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      stop()
    }
  }, [reduced, auto])

  return (
    <section className={`ut-hero${reduced ? ' is-reduced' : ''}${auto ? ' is-auto' : ''}`} ref={wrap} aria-label="Introduction">
      <div className="ut-hero__stage">
        <canvas className="ut-hero__canvas" ref={canvas} aria-hidden="true" />
        <header className="ut-bar">
          <a className="ut-bar__name" href="/">Prawin Jha</a>
          <nav aria-label="Main navigation">
            {NAV.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
        </header>
        <h1 className="ut-hero__title">
          <span className="ut-hero__one">Complex products,</span>
          <span className="ut-hero__two" ref={lineTwo}>made clear.</span>
        </h1>
        <p className="ut-hero__lead">
          Prawin Jha, Product Design Lead at Zinnia. Over 17 years designing digital products, from healthcare to fintech and enterprise.
        </p>
        <p className="ut-hero__cue" ref={cue} aria-hidden="true">Scroll to untangle</p>
      </div>
    </section>
  )
}

function Statement() {
  return (
    <section className="ut-statement" aria-label="Approach">
      <p className="ut-statement__text">
        I start with the problem, not the pixels. Research first, then the simplest structure that works for the people using it <em>and</em> the business behind it.
      </p>
      <Media slot="portrait" className="ut-statement__portrait" />
    </section>
  )
}

function Work() {
  const list = useRef(null)
  const follower = useRef(null)
  const [active, setActive] = useState(null)

  useEffect(() => {
    const el = list.current
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return undefined
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0
    const loop = () => {
      x += (tx - x) * 0.18
      y += (ty - y) * 0.18
      follower.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0
    }
    const move = (e) => {
      const r = el.getBoundingClientRect()
      tx = e.clientX - r.left
      ty = e.clientY - r.top
      if (!raf) raf = requestAnimationFrame(loop)
    }
    el.addEventListener('pointermove', move)
    return () => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="ut-work" id="work" aria-labelledby="work-title">
      <div className="ut-work__head">
        <h2 id="work-title">Selected work</h2>
        <p>Five case studies across healthcare, mental health, fintech and enterprise.</p>
      </div>
      <div className="ut-work__stage" ref={list} onPointerLeave={() => setActive(null)}>
      <ol className="ut-work__list">
        {work.map((w) => (
          <li key={w.slug}>
            <a
              className="ut-row"
              href={`/projects/${w.slug}`}
              style={{ '--row-accent': w.color }}
              onPointerEnter={() => setActive(w.slug)}
              onFocus={() => setActive(w.slug)}
              onBlur={() => setActive(null)}
            >
              <span className="ut-row__name">{w.name}</span>
              <span className="ut-row__field">{w.field}</span>
              <span className="ut-row__line">{w.line}</span>
              <Media slot={w.slug} className="ut-row__thumb" />
            </a>
          </li>
        ))}
      </ol>
        <div className={`ut-work__follower${active ? ' is-on' : ''}`} ref={follower} aria-hidden="true">
          {work.map((w) => (
            <div key={w.slug} className={`ut-work__frame${active === w.slug ? ' is-active' : ''}`}>
              <Media slot={w.slug} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="ut-featured" aria-labelledby="featured-title">
      <Media slot="featured" className="ut-featured__image" />
      <div className="ut-featured__copy">
        <p className="ut-featured__kicker">Ebix Experience Design System, so far</p>
        <h2 id="featured-title">One foundation for many experiences.</h2>
        <p className="ut-featured__lead">Shared tokens, components and patterns for insurance, risk, health, payment, financial and travel products.</p>
        <a className="ut-arrow-link" href="/projects/eds">Read the case study</a>
      </div>
      <dl className="ut-featured__metrics">
        {metrics.map(([n, label]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

// One small line drawing per step. Paths draw themselves in when a step is chosen.
const sketches = [
  // Understand: the tangle as it arrives
  [['M40 170 C 70 70 160 60 150 140 C 140 220 70 220 90 170 C 110 110 230 80 240 150 C 250 220 160 240 170 180 C 180 120 300 90 300 160 C 300 220 230 220 240 170 C 250 120 330 130 360 150', 0]],
  // Identify: the same tangle, one knot circled
  [
    ['M40 170 C 70 70 160 60 150 140 C 140 220 70 220 90 170 C 110 110 230 80 240 150 C 250 220 160 240 170 180 C 180 120 300 90 300 160 C 300 220 230 220 240 170 C 250 120 330 130 360 150', 'faint'],
    ['M205 165 m -48 0 a 48 48 0 1 0 96 0 a 48 48 0 1 0 -96 0', 'accent'],
  ],
  // Define: a structure
  [
    ['M170 50 h60 v40 h-60 Z', 0],
    ['M200 90 V130 M90 130 H310 M90 130 V160 M200 130 V160 M310 130 V160', 0],
    ['M60 160 h60 v40 h-60 Z M170 160 h60 v40 h-60 Z', 0],
    ['M280 160 h60 v40 h-60 Z', 'accent'],
    ['M90 200 V230 M75 230 h30 M200 200 V230 M185 230 h30', 0],
  ],
  // Ideate: many directions, one chosen
  [
    ['M60 150 C 140 150, 180 60, 330 50 M60 150 C 150 150, 200 110, 330 100 M60 150 C 160 150, 220 200, 330 200 M60 150 C 140 150, 190 250, 330 250', 'faint'],
    ['M60 150 C 150 150, 220 150, 340 150', 'accent'],
  ],
  // Design: a screen
  [
    ['M80 50 h240 a10 10 0 0 1 10 10 v180 a10 10 0 0 1 -10 10 h-240 a10 10 0 0 1 -10 -10 v-180 a10 10 0 0 1 10 -10 Z', 0],
    ['M70 82 H330', 0],
    ['M100 112 h120 M100 136 h180 M100 160 h150', 0],
    ['M100 196 h90 a12 12 0 0 1 0 24 h-90 a12 12 0 0 1 0 -24 Z', 'accent'],
  ],
  // Analyze: measure, then loop back to the start
  [
    ['M60 220 V80 M60 220 H340', 0],
    ['M80 200 L140 170 L200 180 L260 120 L320 100', 0],
    ['M320 100 C 380 40, 120 20, 70 70', 'accent'],
    ['M70 70 l4 -18 M70 70 l18 4', 'accent'],
  ],
]

function Sketch({ index }) {
  return (
    <svg className="ut-steps__sketch" viewBox="0 0 400 300" aria-hidden="true" key={index}>
      {sketches[index].map(([d, tone], i) => (
        <path key={i} d={d} pathLength="1" className={tone ? `is-${tone}` : undefined} style={{ '--i': i }} />
      ))}
    </svg>
  )
}

// Desktop with motion allowed: the section pins and scrolling walks the six stops.
// Elsewhere (phones, short windows, reduced motion) the stops are chosen by tap.
const SCROLL_MODE = '(min-width: 900px) and (min-height: 640px) and (hover: hover) and (prefers-reduced-motion: no-preference)'

function Process() {
  const [active, setActive] = useState(0)
  const [scrollMode, setScrollMode] = useState(() => window.matchMedia(SCROLL_MODE).matches)
  const outer = useRef(null)
  const tabs = useRef([])
  const last = steps.length - 1

  useEffect(() => {
    const mq = window.matchMedia(SCROLL_MODE)
    const onChange = () => setScrollMode(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!scrollMode) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const r = outer.current.getBoundingClientRect()
      const range = r.height - window.innerHeight
      const p = Math.min(1, Math.max(0, -r.top / range))
      setActive(Math.min(last, Math.floor(p * steps.length)))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [scrollMode, last])

  // In scroll mode, choosing a stop scrolls to the middle of its stretch.
  const choose = (i, focus = false) => {
    if (scrollMode) {
      const r = outer.current.getBoundingClientRect()
      const range = r.height - window.innerHeight
      const top = window.scrollY + r.top + ((i + 0.5) / steps.length) * range
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setActive(i)
    if (focus) tabs.current[i]?.focus({ preventScroll: true })
  }

  const onKey = (e) => {
    const map = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: last }
    if (!(e.key in map)) return
    e.preventDefault()
    choose(Math.min(last, Math.max(0, map[e.key])), true)
  }

  const [title, text, methods] = steps[active]
  const next = active === last ? 0 : active + 1

  return (
    <section className="ut-process" id="process" aria-labelledby="process-title">
      <div className="ut-process__head">
        <h2 id="process-title">One line from question to answer.</h2>
        <p>{scrollMode
          ? 'Six stops, and the last one leads back to the first. Keep scrolling to move along the line.'
          : 'Six stops, and the last one leads back to the first. Choose a step to see what happens there.'}</p>
      </div>

      <div
        ref={outer}
        className={`ut-steps${scrollMode ? ' is-scroll' : ''}`}
        style={{ '--p': active / steps.length, '--n': steps.length }}
      >
        <div className="ut-steps__pin">
          <div className="ut-steps__railwrap">
            <div className="ut-steps__track" aria-hidden="true"><span /></div>
            <div className="ut-steps__rail" role="tablist" aria-label="Design process" onKeyDown={onKey}>
              {steps.map(([name], i) => (
                <button
                  key={name}
                  ref={(el) => { tabs.current[i] = el }}
                  type="button"
                  role="tab"
                  id={`step-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="step-panel"
                  tabIndex={i === active ? 0 : -1}
                  className={`ut-steps__stop${i < active ? ' is-done' : ''}${i === active ? ' is-active' : ''}`}
                  onClick={() => choose(i)}
                >
                  <span className="ut-steps__dot" />
                  <span className="ut-steps__name">{name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="ut-steps__panel" id="step-panel" role="tabpanel" aria-labelledby={`step-tab-${active}`}>
            <div className="ut-steps__copy" key={active}>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="ut-steps__methods" aria-label="Methods">
                {methods.split(' · ').map((m) => <li key={m}>{m}</li>)}
              </ul>
              <button type="button" className="ut-steps__next" onClick={() => choose(next, true)}>
                {active === last ? 'Back to the start' : `Next: ${steps[next][0]}`}
                <span aria-hidden="true">{active === last ? ' ↺' : scrollMode ? ' ↓' : ' →'}</span>
              </button>
            </div>
            <Sketch index={active} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Partner() {
  return (
    <section className="ut-ai" aria-labelledby="ai-title">
      <h2 id="ai-title">AI is my design partner. People are still the point.</h2>
      <ul className="ut-ai__uses">
        <li>Faster research</li>
        <li>Wider exploration</li>
        <li>Quicker validation</li>
        <li>Lighter workflows</li>
      </ul>
      <p className="ut-ai__tools">ChatGPT, Claude, Gemini, Stitch, Cursor, Lovable and Figma AI, with every decision grounded in human needs, accessibility and strategy.</p>
    </section>
  )
}

function About() {
  return (
    <section className="ut-about" id="about" aria-labelledby="about-title">
      <div className="ut-about__body">
        <h2 id="about-title">Prawin Jha</h2>
        <p className="ut-about__role">Product Design Lead at Zinnia</p>
        <p>I’m a product design leader with over 17 years of experience creating digital products that solve real user problems and deliver measurable business value.</p>
        <p>My work spans research and strategy, experience design, design systems, cross-functional collaboration and design mentoring.</p>
      </div>
      <dl className="ut-about__skills">
        <div><dt>Research & strategy</dt><dd>UX research, interviews, journey mapping, information architecture</dd></div>
        <div><dt>Experience design</dt><dd>Interaction and UI design, prototyping, design systems, accessibility</dd></div>
        <div><dt>Leadership</dt><dd>Product strategy, cross-functional collaboration, design mentoring</dd></div>
        <div><dt>Tools</dt><dd>Figma, FigJam, Figma AI, Adobe CC, Miro, Jira, Azure DevOps, VS Code, React, ChatGPT, Claude Code, Lovable</dd></div>
      </dl>
    </section>
  )
}

function Contact() {
  return (
    <section className="ut-contact" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title">Got something tangled?</h2>
      <a className="ut-contact__mail" href="mailto:prawinjha@gmail.com">prawinjha<wbr />@gmail.com</a>
      <div className="ut-contact__links">
        <a href="tel:+919910686363">+91 99106 86363</a>
        <a href="https://www.linkedin.com/in/prawinjha/" target="_blank" rel="noreferrer">LinkedIn</a>
      </div>
      <p className="ut-contact__foot">© {YEAR} Prawin Jha</p>
    </section>
  )
}


export default function Home() {
  useEffect(() => {
    document.documentElement.classList.add('ut-page')
    return () => document.documentElement.classList.remove('ut-page')
  }, [])

  return (
    <main className="ut" id="home">
      <MobileMenu />
      <Hero />
      <Statement />
      <Work />
      <Featured />
      <Process />
      <Partner />
      <About />
      <Contact />
    </main>
  )
}
