import { useEffect, useRef, useState } from 'react'
import { media } from './media'
import './Home.css'

// Project colours from the live site, darkened just enough to read as large text.
const work = [
  { slug: 'oakstone', color: '#d4691c', name: 'Oakstone CME', field: 'Healthcare · Web & mobile', line: 'From MVP to a scalable learning platform for physicians.' },
  { slug: 'freedom', color: '#2e9466', name: 'Freedom', field: 'Mental health · Mobile', line: 'A counselling experience people can trust from the first tap.' },
  { slug: 'ebixcash', color: '#6435b5', name: 'EbixCash', field: 'Fintech · Web & mobile', line: 'Payments, travel and finance unified under one brand.' },
  { slug: 'ebix', color: '#2563eb', name: 'Ebix', field: 'Enterprise · Website', line: 'A global enterprise, explained as one connected story.' },
  { slug: 'eds', color: '#1d4ed8', name: 'Ebix EDS', field: 'Design system', line: 'One shared foundation for every Ebix product.' },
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
  ['68%', 'more content discovered'],
  ['42%', 'more courses completed'],
  ['33%', 'longer sessions'],
  ['57%', 'more saves to playlist'],
]

const YEAR = new Date().getFullYear()

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Media({ slot, className = '' }) {
  const m = media[slot]
  if (m.src) {
    return <img className={`ut-media ${className}`} src={m.src} alt={m.alt} style={{ aspectRatio: m.ratio }} loading="lazy" />
  }
  return (
    <div className={`ut-media ut-ph ${className}`} style={{ aspectRatio: m.ratio }} role="img" aria-label={`Placeholder: ${m.alt}`}>
      <span>{m.label}</span>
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

  useEffect(() => {
    const el = wrap.current
    const update = () => {
      const r = el.getBoundingClientRect()
      const travel = r.height - window.innerHeight
      const p = travel > 0 ? Math.min(Math.max(-r.top / travel, 0), 1) : 0
      progress.current = p
      if (!reduced) {
        const show = Math.min(Math.max((p - 0.55) / 0.3, 0), 1)
        lineTwo.current.style.opacity = String(show)
        lineTwo.current.style.transform = `translateY(${(1 - show) * 40}px)`
        cue.current.style.opacity = String(1 - Math.min(p * 4, 1))
      }
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    let stop = () => {}
    let cancelled = false
    import('./tangle').then(({ mountTangle }) => {
      if (!cancelled) stop = mountTangle(canvas.current, { getProgress: () => progress.current, reduced })
    })
    return () => {
      cancelled = true
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      stop()
    }
  }, [reduced])

  return (
    <section className={`ut-hero${reduced ? ' is-reduced' : ''}`} ref={wrap} aria-label="Introduction">
      <div className="ut-hero__stage">
        <canvas className="ut-hero__canvas" ref={canvas} aria-hidden="true" />
        <header className="ut-bar">
          <a className="ut-bar__name" href="/">Prawin Jha</a>
          <nav aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>
        <h1 className="ut-hero__title">
          <span className="ut-hero__one">Complex products,</span>
          <span className="ut-hero__two" ref={lineTwo}>made clear.</span>
        </h1>
        <p className="ut-hero__lead">
          Prawin Jha, Product Design Lead at Zinnia. 17 years untangling healthcare, fintech and enterprise products.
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
        I start with the problem, not the pixels. Research first, then the simplest structure that works for the people using it <em>and</em> the business paying for it.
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
        <p>Five products where the hard part was making many things feel like one.</p>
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
        <p className="ut-featured__kicker">Oakstone CME, in numbers</p>
        <h2 id="featured-title">Physicians found more, finished more, and stayed longer.</h2>
        <a className="ut-arrow-link" href="/projects/oakstone">Read the case study</a>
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

function Process() {
  return (
    <section className="ut-process" id="process" aria-labelledby="process-title">
      <h2 id="process-title">One line from question to answer.</h2>
      <ol className="ut-process__line">
        {steps.map(([title, text, methods]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
            <p className="ut-process__methods">{methods}</p>
          </li>
        ))}
      </ol>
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
      <Media slot="aboutWide" className="ut-about__image" />
      <div className="ut-about__body">
        <h2 id="about-title">Prawin Jha</h2>
        <p className="ut-about__role">Product Design Lead at Zinnia</p>
        <p>I’m a product design leader with over 17 years of experience creating digital products that solve real user problems and deliver measurable business value.</p>
        <p>My work spans research and strategy, experience design, design systems, cross-functional collaboration and design mentoring.</p>
      </div>
      <dl className="ut-about__skills">
        <div><dt>Research & strategy</dt><dd>UX research, interviews, journey mapping, information architecture</dd></div>
        <div><dt>Experience design</dt><dd>Interaction and UI design, prototyping, design systems, accessibility</dd></div>
        <div><dt>Leadership</dt><dd>Product strategy, cross-functional collaboration, mentoring</dd></div>
        <div><dt>Tools</dt><dd>Figma, FigJam, Adobe CC, Miro, Jira, Azure DevOps, VS Code, React</dd></div>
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
