import { useEffect, useState } from 'react'
import { media } from '../home/media'
import { Contact, MobileMenu, SkipLink } from '../site/Chrome'
import { NAV } from '../site/nav'
import '../home/Home.css'
import './Case.css'

const ORDER = ['oakstone', 'freedom', 'ebixcash', 'ebix', 'eds', 'propelui']
// Short names, as in the home page's work list
const NAMES = { oakstone: 'Oakstone CME', freedom: 'Freedom', ebixcash: 'EbixCash', ebix: 'Ebix', eds: 'Ebix EDS', propelui: 'PropelUI' }
const FIELDS = {
  oakstone: 'Healthcare · Web & mobile',
  freedom: 'Mental health · Mobile',
  ebixcash: 'Fintech · Web & mobile',
  ebix: 'Enterprise · Website',
  eds: 'Design system',
  propelui: 'Education · Website',
}

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// A project screen shown whole on its soft tint, the same image as on the home page
export function Shot({ slot, className = '', eager = false }) {
  const m = media[slot]
  return (
    <div className={`cs-shot cs-shot--${m.frame} ${className}`} style={{ background: m.bg }}>
      <img src={m.src} alt={m.alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" />
    </div>
  )
}

// A long screenshot in a device frame. As the page scrolls past, the screen scrolls inside the frame.
export function Reel({ src, alt, kind = 'desktop', caption }) {
  return (
    <figure className={`cs-reel cs-reel--${kind}`}>
      <div className="cs-reel__frame" data-reel="">
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      {caption && (
        <figcaption>
          {caption}
          <a href={src} target="_blank" rel="noreferrer">Full screen<span className="cs-sr">: {caption}</span></a>
        </figcaption>
      )}
    </figure>
  )
}

// Drives every Reel on the page from native scroll. No pinning, so it behaves the same on phones.
function useReels(reduced) {
  useEffect(() => {
    if (reduced) return undefined
    let raf = 0
    const run = () => {
      raf = 0
      const vh = window.innerHeight
      document.querySelectorAll('[data-reel]').forEach((frame) => {
        const r = frame.getBoundingClientRect()
        if (r.bottom < -200 || r.top > vh + 200) return
        const img = frame.firstElementChild
        const travel = img.offsetHeight - frame.clientHeight
        if (travel <= 0) return
        const p = Math.min(Math.max((vh * 0.85 - r.top) / (vh * 0.7 + r.height), 0), 1)
        img.style.transform = `translate3d(0, ${(-p * travel).toFixed(1)}px, 0)`
      })
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(run) }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('load', queue)
    // images load lazily; re-measure as each one arrives
    document.addEventListener('load', queue, true)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      window.removeEventListener('load', queue)
      document.removeEventListener('load', queue, true)
    }
  }, [reduced])
}

// Floating progress pill that follows the reader through the six stages
export function StageRail({ stages }) {
  const [active, setActive] = useState(-1)
  const [on, setOn] = useState(false)

  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const vh = window.innerHeight
      const els = stages.map((s) => document.getElementById(s.id))
      if (els.some((el) => !el)) return
      const first = els[0].getBoundingClientRect()
      const last = els[els.length - 1].getBoundingClientRect()
      setOn(first.top < vh * 0.6 && last.bottom > vh * 0.5)
      let i = -1
      els.forEach((el, n) => { if (el.getBoundingClientRect().top <= vh * 0.45) i = n })
      setActive(Math.max(i, 0))
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(run) }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [stages])

  return (
    <nav className={`cs-rail${on ? ' is-on' : ''}`} aria-label="Case study stages">
      <ol>
        {stages.map((s, i) => (
          <li key={s.id} className={i < active ? 'is-done' : i === active ? 'is-current' : ''}>
            <a href={`#${s.id}`} aria-current={i === active ? 'step' : undefined}>
              <span className="cs-rail__dot" aria-hidden="true" />
              <span className="cs-rail__name">{s.label}</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="cs-rail__now" aria-hidden="true">
        {stages[Math.max(active, 0)].label}
        <span>{Math.max(active, 0) + 1} of {stages.length}</span>
      </p>
    </nav>
  )
}

function NextCase({ current }) {
  const at = ORDER.indexOf(current)
  const next = ORDER[(at + 1) % ORDER.length]
  const others = ORDER.filter((slug) => slug !== current && slug !== next)

  return (
    <section className="cs-next" aria-labelledby="next-title">
      <a className="cs-next__main" href={`/projects/${next}`}>
        <span className="cs-next__label" id="next-title">Next case study</span>
        <span className="cs-next__name">{NAMES[next]}</span>
        <span className="cs-next__field">{FIELDS[next]}</span>
        <Shot slot={next} className="cs-next__shot" />
      </a>
      <div className="cs-next__more">
        <h2>More work</h2>
        <ul>
          {others.map((slug) => (
            <li key={slug}>
              <a href={`/projects/${slug}`}>
                <span>{NAMES[slug]}</span>
                <span>{FIELDS[slug]}</span>
              </a>
            </li>
          ))}
        </ul>
        <a className="cs-next__all" href="/#work">All work</a>
      </div>
    </section>
  )
}

// Page frame shared by every case study: bar, menu, next case and contact
export function CaseShell({ slug, children }) {
  const [reduced] = useState(prefersReduced)
  useReels(reduced)

  useEffect(() => {
    document.documentElement.classList.add('ut-page')
    return () => document.documentElement.classList.remove('ut-page')
  }, [])

  return (
    <div className={`ut cs${reduced ? ' is-reduced' : ''}`} id="top">
      <SkipLink />
      <MobileMenu base="/" />
      <header className="ut-bar cs-bar">
        <a className="ut-bar__name" href="/">Prawin Jha</a>
        <nav aria-label="Main navigation">
          {NAV.map(([label, hash]) => <a key={hash} href={`/${hash}`}>{label}</a>)}
        </nav>
      </header>
      <main id="content" tabIndex={-1}>
        {children}
        <NextCase current={slug} />
      </main>
      <Contact />
    </div>
  )
}

