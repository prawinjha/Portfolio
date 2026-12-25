import { useEffect } from 'react'
import { Contact, MobileMenu, SkipLink } from './Chrome'
import { NAV } from './nav'
import { projects } from '../projects'
import '../home/Home.css'
import '../case/Case.css'

export default function NotFound() {
  useEffect(() => {
    document.documentElement.classList.add('ut-page')
    return () => document.documentElement.classList.remove('ut-page')
  }, [])

  return (
    <div className="ut cs" id="top">
      <SkipLink />
      <MobileMenu base="/" />
      <header className="ut-bar cs-bar">
        <a className="ut-bar__name" href="/">Prawin Jha</a>
        <nav aria-label="Main navigation">
          {NAV.map(([label, hash]) => <a key={hash} href={`/${hash}`}>{label}</a>)}
        </nav>
      </header>
      <main className="cs-lost" id="content" tabIndex={-1}>
        <h1>This page doesn’t exist</h1>
        <p className="cs-hero__intro">The link may be old or mistyped. You can go to the <a href="/">home page</a> or open a case study.</p>
        <nav className="cs-next__more" aria-label="Case studies">
          <ul>
            {projects.map((p) => (
              <li key={p.slug}>
                <a href={`/projects/${p.slug}`}><span>{p.cardTitle}</span><span>{p.discipline}</span></a>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Contact />
    </div>
  )
}
