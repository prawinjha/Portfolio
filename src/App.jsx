import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './App.css'
import { useMotion } from './motion'
import FreedomCase from './case/FreedomCase'
import OakstoneCase from './case/OakstoneCase'
import EbixCashCase from './case/EbixCashCase'
import EbixCase from './case/EbixCase'
import EdsCase from './case/EdsCase'
import PropelCase from './case/PropelCase'
import { projects } from './projects'
import Home from './home/Home'
import NotFound from './site/NotFound'
import { NOT_FOUND_TITLE, pages } from './seo'


function ArrowIcon() {
  return <ArrowUpRight aria-hidden="true" />
}

function SiteHeader({ isHome }) {
  return (
    <header className="site-header">
      <a className="site-brand" href="/" aria-label="Prawin Jha home">
        <span className="brand-monogram">P</span>
        <span>PRAWIN JHA</span>
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href={isHome ? '#work' : '/#work'}>Work</a>
        <a href={isHome ? '#process' : '/#process'}>Process</a>
        <a href={isHome ? '#about' : '/#about'}>About</a>
        <a className="nav-contact" href={isHome ? '#contact' : '/#contact'}>
          Contact <ArrowIcon />
        </a>
      </nav>
    </header>
  )
}

function ProjectLogo({ project }) {
  if (project.slug === 'oakstone') {
    return (
      <div className="oakstone-logo-window">
        <img src={project.logo} alt="Oakstone CME" />
      </div>
    )
  }

  if (project.slug === 'freedom') {
    return (
      <div className="freedom-logo" aria-label="Freedom — Get Paramarsh">
        <img className="freedom-logo-leaves" src="/freedom-leaves.svg" alt="" />
        <img className="freedom-logo-main" src="/freedom-mark.svg" alt="Freedom" />
        <img className="freedom-logo-tagline" src="/freedom-wordmark.svg" alt="Get Paramarsh" />
      </div>
    )
  }

  if (project.logo) {
    return <img className={`project-logo project-logo-${project.slug}`} src={project.logo} alt={`${project.name} logo`} />
  }

  return <span className={`project-wordmark project-wordmark-${project.slug}`}>{project.name}</span>
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

function ProjectPage({ project }) {
  const relatedProjects = projects.filter((item) => item.slug !== project.slug)

  return (
    <main className="case-page" id="top" style={{ '--project-accent': project.accent, '--project-tint': project.tint }}>
      <SiteHeader />
      <nav className="case-switcher" aria-label="Portfolio pages">
        <a className="switcher-home" href="/">← All work</a>
        <div>
          {projects.map((item) => (
            <a
              aria-current={item.slug === project.slug ? 'page' : undefined}
              className={item.slug === project.slug ? 'active' : ''}
              href={`/projects/${item.slug}`}
              key={item.slug}
            >
              {item.cardTitle}
            </a>
          ))}
        </div>
      </nav>

      <section className="case-hero">
        <div className="case-hero-copy">
          <p className="case-kicker">{project.kicker}</p>
          <ProjectLogo project={project} />
          <h1>{project.title}</h1>
          <p className="case-intro">{project.intro}</p>
          {project.metrics && (
            <div className="case-metrics">
              {project.metrics.map(([value, label]) => (
                <div key={label}><strong>{value}</strong><span>{label}</span></div>
              ))}
            </div>
          )}
        </div>
        <div className={`case-hero-visual case-hero-visual-${project.slug}`}>
          <img src={project.image} alt={project.alt} />
        </div>
      </section>

      <section className="project-overview">
        <div className="overview-heading">
          <p className="eyebrow">PROJECT OVERVIEW</p>
          <h2>At a glance</h2>
        </div>
        <dl className="overview-list">
          {project.details.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {project.sections.map((section, index) => (
        <ProjectSection section={section} index={index} project={project} key={section.title} />
      ))}

      <section className="other-work-section">
        <SectionHeading eyebrow="KEEP EXPLORING" title="Other works" />
        <div className="related-grid">
          {relatedProjects.map((item) => (
            <a className="related-card" href={`/projects/${item.slug}`} key={item.slug}>
              <div className="related-image"><img src={item.image} alt={item.alt} /><ArrowIcon /></div>
              <div><h3>{item.cardTitle}</h3><span>VIEW CASE STUDY ↗</span></div>
            </a>
          ))}
        </div>
        <a className="back-home" href="/">← Back to Prawin’s portfolio</a>
      </section>
      <footer className="site-footer">
        <a className="site-brand" href="/"><span className="brand-monogram">P</span><span>PRAWIN JHA</span></a>
        <a href="/#contact">LET’S CONNECT ↗</a>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  )
}

function ProjectSection({ section, index, project }) {
  return (
    <section className={`story-section ${index % 2 === 0 ? 'story-section-tinted' : ''}`}>
      <div className="story-inner">
        <div className="story-heading">
          <p className="eyebrow">{section.eyebrow}</p>
          <h2>{section.title}</h2>
          <p>{section.body}</p>
        </div>
        {section.cards && (
          <div className={`story-card-grid story-card-grid-${section.cards.length}`}>
            {section.cards.map(([title, body], cardIndex) => (
              <article className="story-card" key={title}>
                <span className="story-card-number">{String(cardIndex + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        )}
        {section.steps && (
          <ol className="process-steps">
            {section.steps.map((step, stepIndex) => (
              <li key={step}><span>{String(stepIndex + 1).padStart(2, '0')}</span>{step}</li>
            ))}
          </ol>
        )}
        {section.metrics && (
          <div className="outcome-grid">
            {section.metrics.map(([value, label]) => (
              <div key={label}><strong>{value}</strong><span>{label}</span></div>
            ))}
          </div>
        )}
        {index === 0 && (
          <figure className="story-image">
            <img src={project.image} alt={project.alt} />
          </figure>
        )}
      </div>
    </section>
  )
}


function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const project = path.startsWith('/projects/')
    ? projects.find((item) => item.slug === path.slice('/projects/'.length))
    : null

  useEffect(() => {
    document.title = pages.find((page) => page.path === path)?.title ?? NOT_FOUND_TITLE
  }, [path])

  useMotion(path)

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      {project
        ? project.slug === 'oakstone'
          ? <OakstoneCase project={project} />
          : project.slug === 'freedom'
            ? <FreedomCase project={project} />
            : project.slug === 'ebixcash'
              ? <EbixCashCase project={project} />
              : project.slug === 'ebix'
                ? <EbixCase project={project} />
                : project.slug === 'eds'
                  ? <EdsCase project={project} />
                  : project.slug === 'propelui'
                    ? <PropelCase project={project} />
                    : <ProjectPage project={project} />
        : path === '/' ? <Home /> : <NotFound />}
    </>
  )
}

export default App
