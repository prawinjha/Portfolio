import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './App.css'
import { useMotion } from './motion'
import FreedomCaseStudy from './FreedomCaseStudy'
import OakstoneCaseStudy from './OakstoneCaseStudy'
import EbixCashCaseStudy from './EbixCashCaseStudy'
import EbixIncCaseStudy from './EbixIncCaseStudy'
import EdsCaseStudy from './EdsCaseStudy'
import { projects } from './projects'


const process = [
  {
    title: 'Understand',
    image: '/home-process-understand.png',
    text: 'My process starts with understanding the user goals and business requirements which helps in scoping the rest of the process.',
    points: ['Product Understanding', 'Stakeholder Interviews'],
  },
  {
    title: 'Identify',
    image: '/home-process-identify.png',
    text: 'Next, I move to identify the problem/s which provides a direction for conducting the research to gather insights and explore opportunities.',
    points: ['Prepare Use Cases', 'UX Research'],
  },
  {
    title: 'Define',
    image: '/home-process-define.png',
    text: 'Based on the findings, I pen down the structure of the journey our user will be experiencing while interacting with the product.',
    points: ['User Journey Map', 'Information Architecture'],
  },
  {
    title: 'Ideate',
    image: '/home-process-ideate.png',
    text: 'It’s time to start the mind rolling so that I can find an optimal solution for every problem identified in previous steps, based on priority.',
    points: ['Low Fidelity Sketches', 'High Fidelity Wireframe'],
  },
  {
    title: 'Design',
    image: '/home-process-design.png',
    text: 'Once the solutions are ready, I gear them up so that they can be used to create a live demo for validating the findings and assumptions (if any).',
    points: ['Visual Design', 'Interactive Prototype'],
  },
  {
    title: 'Analyze',
    image: '/home-process-analyze.png',
    text: 'It’s fun time as I get to check the product’s behaviour with the user actions to keep going back to the notebook to identify improvements.',
    points: ['Usability Testing', 'Metric Analysis'],
  },
]

const homeProjectCards = [
  {
    slug: 'oakstone',
    name: 'Oakstone',
    tagline: 'From MVP to a Scalable Healthcare Platform',
    accent: '#F1973D',
  },
  {
    slug: 'freedom',
    name: 'Freedom',
    tagline: 'Designing a Trusted Counseling Experience',
    accent: '#59BA89',
    marksAfter: true,
  },
  {
    slug: 'ebixcash',
    name: 'Ebixcash',
    tagline: 'Unifying Multiple Services Under One Brand',
    accent: '#6435B5',
  },
  {
    slug: 'ebix',
    name: 'Ebix',
    tagline: 'Transforming a Complex Enterprise into a Connected Experience',
    accent: '#2563EB',
    marksAfter: true,
  },
  {
    slug: 'eds',
    name: 'Ebix EDS',
    tagline: 'A Shared Design System for Ebix Products',
    accent: '#2563EB',
  },
]

const brandMarks = {
  oakstone: [
    { background: '/home-mark-squircle.svg', foreground: '/home-mark-address.svg' },
    '/home-mark-one.svg',
    '/home-mark-two.svg',
  ],
  freedom: ['/home-mark-one.svg', '/home-mark-two.svg'],
  ebixcash: [
    { background: '/home-mark-squircle.svg', foreground: '/home-mark-address-ebixcash.svg' },
    '/home-mark-one.svg',
    '/home-mark-two.svg',
  ],
  ebix: [{ background: '/home-mark-squircle.svg', foreground: '/home-mark-address.svg' }],
  eds: [{ background: '/home-mark-squircle.svg', foreground: '/home-mark-address.svg' }],
}

const toolGroups = [
  ['Design', ['Adobe creative cloud', 'Figma', 'FigJam']],
  ['Research & Collaboration', ['Miro', 'Confluence', 'Slack', 'Zoom', 'Microsoft Teams']],
  ['Product Management', ['Jira', 'Azure DevOps']],
  ['AI', ['ChatGPT', 'Claude', 'Gemini', 'Stitch', 'Cursor', 'Lovable', 'Figma AI']],
  ['Development', ['VS Code', 'HTML', 'CSS', 'Javascript', 'React']],
]

const skillGroups = [
  ['Research & Strategy', ['UX Research', 'User Interviews', 'Journey Mapping', 'Design Thinking', 'Information Architecture']],
  ['Experience Design', ['Interaction Design', 'User Experience Design', 'User Interface Design', 'Wireframing', 'Prototyping', 'Design Systems', 'Accessibility']],
  ['AI & Innovation', ['AI-Augmented Design', 'AI-Assisted Research', 'Prompt Engineering for Designers', 'Rapid Prototyping with AI']],
  ['Leadership', ['Product Strategy', 'Cross-Functional Collaboration', 'Design Mentoring']],
]

// Connector lines from the Figma "How do I design?" section. The grey track is the
// original shape; a light streak + dot travel along its centre line toward the arrowhead.
const processConnectors = {
  left: {
    width: 344.585,
    height: 509,
    track: 'M343.585 0C344.137 2.41411e-08 344.585 0.447715 344.585 1V9C344.585 9.55228 344.137 10 343.585 10C343.033 9.99998 342.585 9.55227 342.585 9V8C342.585 6.89543 341.69 6 340.585 6H338.585C337.48 6 336.585 6.89543 336.585 8V507C336.585 508.105 335.69 509 334.585 509H5.58496C4.48039 509 3.58496 508.105 3.58496 507V483.74C3.58496 482.786 2.43162 482.308 1.75726 482.983L1.70745 483.033C1.3168 483.423 0.683251 483.423 0.292658 483.032C-0.0976925 482.642 -0.0975832 482.009 0.292902 481.618L3.90918 478.002C3.91026 478.001 3.91201 478.001 3.91309 478.002C3.91416 478.003 3.91591 478.003 3.91699 478.002L4.16603 477.753C4.30464 477.614 4.52936 477.614 4.66798 477.753L8.7079 481.792C9.09847 482.183 9.09861 482.816 8.70822 483.206C8.31766 483.597 7.68409 483.597 7.2934 483.206C6.66303 482.576 5.58496 483.022 5.58496 483.914V505C5.58496 506.105 6.48039 507 7.58496 507H332.585C333.69 507 334.585 506.105 334.585 505V5C334.585 4.44773 335.033 4.00002 335.585 4H340.585C341.69 4 342.585 3.10457 342.585 2V1C342.585 0.447726 343.033 1.64684e-05 343.585 0Z',
    // Ideate → Design
    route: 'M343.6 5 H335.6 V508 H4.6 V479',
  },
  right: {
    width: 337,
    height: 799.586,
    track: 'M321.705 0.292969C322.096 0.683451 322.095 1.31681 321.705 1.70729C321.074 2.33798 321.52 3.41699 322.412 3.41699H335.498C335.625 3.41699 335.747 3.44077 335.859 3.48418C335.994 3.53612 336.132 3.58594 336.275 3.58594C336.676 3.58594 337 3.91039 337 4.31062V797.586C337 798.69 336.105 799.586 335 799.586H6C4.89543 799.586 4 798.69 4 797.586V792.586C4 791.481 3.10457 790.586 2 790.586H1C0.447715 790.586 -4.82823e-08 790.138 0 789.586C3.25602e-05 789.034 0.447735 788.586 1 788.586H9C9.55226 788.586 9.99997 789.034 10 789.586C10 790.138 9.55229 790.586 9 790.586H8C6.89543 790.586 6 791.481 6 792.586V795.586C6 796.69 6.89543 797.586 8 797.586H333C334.105 797.586 335 796.69 335 795.586V7.41701C335 6.31244 334.105 5.41699 333 5.41699H322.238C321.284 5.41699 320.806 6.57064 321.481 7.24534L321.531 7.29545C321.921 7.68614 321.921 8.31961 321.531 8.71017C321.14 9.10056 320.507 9.10042 320.116 8.70984L316.5 5.09303C316.499 5.09177 316.499 5.08977 316.5 5.08838C316.501 5.08699 316.501 5.08499 316.5 5.08373L316.265 4.84886C316.119 4.70257 316.119 4.46539 316.265 4.31911L320.291 0.29297C320.681 -0.097513 321.315 -0.0975138 321.705 0.292969Z',
    // Analyze → back to Identify
    route: 'M5 789.6 V798.6 H336 V4.4 H318',
  },
}

function ProcessConnector({ side, delay }) {
  const { width, height, track, route } = processConnectors[side]
  const duration = '3.6s'
  const begin = `${delay}s`

  return (
    <svg
      className={`figma-process__decoration figma-process__decoration--${side}`}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      overflow="visible"
      aria-hidden="true"
    >
      <path d={track} fill="#D9D9D9" />
      <g className="figma-process__flow">
        <path
          d={route}
          pathLength="100"
          stroke={`url(#process-flow-${side})`}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="18 200"
          strokeDashoffset="18"
        >
          <animate attributeName="stroke-dashoffset" values="18;-100" dur={duration} begin={begin} repeatCount="indefinite" />
        </path>
        <circle r="3.5" fill="#2563EB" className="figma-process__flow-dot">
          <animateMotion path={route} dur={duration} begin={begin} repeatCount="indefinite" keyPoints="0;1;1" keyTimes="0;0.85;1" calcMode="linear" />
          <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.05;0.8;0.86;1" dur={duration} begin={begin} repeatCount="indefinite" />
        </circle>
      </g>
      <defs>
        <linearGradient id={`process-flow-${side}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={width} y2={height}>
          <stop offset="0" stopColor="#60A5FA" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ProjectMarks({ slug }) {
  return (
    <span className="figma-project__marks" aria-hidden="true">
      {brandMarks[slug].map((mark, index) => (
        typeof mark === 'string'
          ? <img key={mark} src={mark} alt="" />
          : (
            <span className="figma-project__mark-stack" key={`${slug}-${index}`}>
              <img src={mark.background} alt="" />
              <img src={mark.foreground} alt="" />
            </span>
          )
      ))}
    </span>
  )
}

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

function HomePage() {
  return (
    <main className="home-page home-figma" id="home">
      <section className="figma-hero" aria-label="Introduction">
        <div className="figma-hero__inner">
          <div className="figma-hero__copy">
            <div className="figma-hero__title">
              <img src="/home-wave-hand.svg" alt="" />
              <h1>Hi, This is <span>Prawin Jha.</span></h1>
            </div>
            <p className="figma-hero__description">
              I design digital products and user experiences by <strong>understanding the problem</strong> first, then creating simple, intuitive solutions that benefit both <strong>users and businesses</strong>.
            </p>
            <nav className="figma-hero__links" aria-label="Home sections">
              <a href="#work">
                What have I created?
                <img src="/home-link-work.svg" alt="" />
              </a>
              <a href="#process">
                How do I design?
                <img src="/home-link-process.svg" alt="" />
              </a>
              <a href="#about">
                Who am I?
                <img src="/home-link-about.svg" alt="" />
              </a>
            </nav>
          </div>
          <div className="figma-hero__art">
            <img src="/home-hero-figma.png" alt="Designer working on a digital product" />
          </div>
        </div>
        <a className="figma-hero__scroll" href="#work" aria-label="Scroll to selected work">
          <img src="/home-scroll-arrow.svg" alt="" />
        </a>
      </section>

      <section className="figma-work" id="work">
        <div className="figma-section-heading figma-work__heading">
          <h2>What have I created?</h2>
          <p>01 — <span>SELECTED WORKS</span></p>
        </div>
        <div className="figma-project-list">
          {homeProjectCards.map((card) => {
            const project = projects.find((item) => item.slug === card.slug)

            return (
            <a
              className={`figma-project figma-project--${card.slug}`}
              href={`/projects/${project.slug}`}
              key={card.slug}
              aria-label={`${card.name} — view case study`}
            >
              <div className="figma-project__visual">
                <img src={project.image} alt="" />
              </div>
              <div className="figma-project__brand">
                <div className="figma-project__brand-row">
                  {card.marksAfter ? (
                    <>
                      <span>{card.name}</span>
                      <ProjectMarks slug={card.slug} />
                    </>
                  ) : (
                    <>
                      <ProjectMarks slug={card.slug} />
                      <span>{card.name}</span>
                    </>
                  )}
                </div>
                <span className="figma-project__cta">
                  View case study
                  <img src="/home-project-arrow.svg" alt="" />
                </span>
              </div>
              <div className="figma-project__callout" style={{ backgroundColor: card.accent }}>
                <span>{card.tagline}</span>
              </div>
            </a>
            )
          })}
        </div>
      </section>

      <section className="figma-process" id="process">
        <div className="figma-section-heading figma-process__heading">
          <h2>How do I design?</h2>
          <p>02 — <span>methodology</span></p>
        </div>
        <div className="figma-process__grid">
          <ProcessConnector side="left" delay={0} />
          <ProcessConnector side="right" delay={1.8} />
          {process.map((step, index) => (
            <article className={`figma-process-card figma-process-card--${index + 1}`} key={step.title}>
              <div className="figma-process-card__art">
                <img src={step.image} alt="" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="figma-process-card__copy">
                <h3>{step.title}</h3>
                <p>
                  {step.title === 'Ideate'
                    ? <>It’s time to start the mind rolling so that I can find an <strong>optimal solution</strong> for every problem identified in previous steps, based on priority.</>
                    : step.text}
                </p>
                <ul>
                  {step.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="figma-about" id="about">
        <div className="figma-section-heading figma-about__heading">
          <h2>Who am I?</h2>
          <p>03 — <span>BACKGROUND</span></p>
        </div>
        <div className="figma-about__layout">
          <div className="figma-about__main">
            <div className="figma-about__profile">
              <img src="/home-profile-figma.png" alt="Portrait of Prawin Jha" />
              <div>
                <h3>Prawin Jha</h3>
                <p>Product Design Lead at Zinnia</p>
              </div>
            </div>
            <div className="figma-about__bio">
              <h3>Brief about me</h3>
              <div>
                <p>
                  I’m a <strong>Product Design Leader</strong> with over 17 years of experience creating digital products that solve real user problems and deliver measurable business value. My approach begins with research—understanding users, uncovering insights, and defining the right problems before designing intuitive, scalable experiences.
                </p>
                <p>
                  Today, I leverage <strong>AI as a design partner</strong> to accelerate research, explore ideas, validate concepts, and improve design workflows, while ensuring every decision is grounded in human needs, accessibility, and strategic thinking.
                </p>
              </div>
            </div>
            <div className="figma-about__tools">
              <h3>Tools</h3>
              {toolGroups.map(([group, tools]) => (
                <div className="figma-about__tool-group" key={group}>
                  <h4>{group}</h4>
                  <div>
                    {tools.map((tool) => <span key={tool}>{tool}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="figma-about__skills">
            <h3>Skills &amp; Experties</h3>
            <div className="figma-about__skill-list">
              {skillGroups.map(([group, skills]) => (
                <div className="figma-about__skill-group" key={group}>
                  <h4>{group}</h4>
                  <ul>
                    {skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="figma-contact" id="contact">
        <div className="figma-contact__inner">
          <div className="figma-contact__art">
            <img src="/home-contact-figma.png" alt="" />
          </div>
          <div className="figma-contact__copy">
            <div>
              <h2>prawinjha@gmail.com</h2>
              <p>Let’s transform complex problems into simple, meaningful experiences.</p>
            </div>
            <div className="figma-contact__links">
              <a href="tel:+919910686363">
                <img src="/home-contact-phone.svg" alt="" />
                +91 9910686363
              </a>
              <a href="https://www.linkedin.com/in/prawinjha/" target="_blank" rel="noreferrer">
                <img className="figma-contact__linkedin" src="/home-contact-linkedin.svg" alt="" />
                <span>https://www.linkedin.com/in/prawinjha/</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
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
    document.title = project
      ? `${project.name} — Prawin Jha`
      : 'Prawin Jha — Product Designer'
  }, [project])

  useMotion(path)

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      {project
        ? project.slug === 'oakstone'
          ? <OakstoneCaseStudy project={project} />
          : project.slug === 'freedom'
            ? <FreedomCaseStudy />
            : project.slug === 'ebixcash'
              ? <EbixCashCaseStudy />
              : project.slug === 'ebix'
                ? <EbixIncCaseStudy />
                : project.slug === 'eds'
                  ? <EdsCaseStudy />
                  : <ProjectPage project={project} />
        : <HomePage />}
    </>
  )
}

export default App
