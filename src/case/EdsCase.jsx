import { CaseShell, Shot } from './CaseParts'
import './EdsCase.css'

// Ebix Experience Design System case study. Copy comes from the previous EDS page (src/eds/*).

const tiers = [
  ['Core', 'Shared foundations and components'],
  ['Enterprise', 'Reusable enterprise components and patterns'],
  ['Domains', 'Domain-specific systems and workflows'],
  ['Products', 'Consistent product experiences'],
]

const problems = [
  'Inconsistent experiences',
  'Duplicate design effort',
  'No shared standards',
  'Hard to scale across domains',
]

const principles = [
  ['Consistency', 'Shared patterns across products'],
  ['Clarity', 'Simple, purposeful interfaces'],
  ['Accessibility', 'Inclusive by default'],
  ['Scalability', 'Flexible for every domain'],
]

const domains = ['Insurance', 'Risk', 'Health', 'Payment', 'Financial', 'Travel']

// Top to bottom, as in the original architecture diagram
const layers = [
  ['Patterns', 'Repeatable user workflows.'],
  ['Components', 'Reusable UI building blocks.'],
  ['Design Tokens', 'Primitive → semantic.'],
  ['Foundations', 'Color, type, spacing.'],
]

// Swatches are real EDS token values
const tokenSets = [
  {
    id: 'primitive',
    title: 'Primitive tokens',
    count: '173',
    label: 'Raw values',
    rows: [{ name: 'primitive/color/brand/blue/900', swatch: '#013fe4' }],
  },
  {
    id: 'semantic',
    title: 'Semantic tokens',
    count: '241',
    label: 'Design intent',
    rows: [
      { name: 'color/text/primary', swatch: '#1d2844' },
      { name: 'color/action/primary/default', swatch: '#fd5d18', hex: '#FD5D18' },
      { name: 'color/action/secondary/default', swatch: '#2d80f9', hex: '#2D80F9' },
    ],
  },
]

const patterns = ['Form Patterns', 'Data Tables', 'Cards', 'Navigation', 'Feedback']

const governance = [
  ['Contribute', 'Design / Dev'],
  ['Review', 'Design System Team'],
  ['Approve', 'VP / Director'],
  ['Release', 'Versioned'],
]

const checklist = [
  'Clear ownership and roles',
  'Contribution and review workflows',
  'Naming conventions and standards',
  'Versioning and release management',
]

const options = [
  ['Option 1', 'default'],
  ['Option 2', 'hover'],
  ['Option 3', 'focus'],
  ['Option 4', 'selected'],
]

// Token names may wrap after each "/" on narrow screens
function TokenName({ name }) {
  const parts = name.split('/')
  return (
    <span className="eds-tok__name">
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <>/<wbr /></>}
        </span>
      ))}
    </span>
  )
}

export default function EdsCase({ project }) {
  return (
    <CaseShell slug="eds">
      <div className="eds-page">
        <section className="cs-hero" aria-labelledby="cs-title">
          <p className="cs-kicker">
            <a href="/#work">Selected work</a>
            <span aria-hidden="true">/</span>
            Ebix EDS · Enterprise design system
          </p>
          <h1 id="cs-title">{project.title}</h1>
          <p className="cs-hero__intro">
            <strong className="eds-strong">Building a shared experience language for Ebix products.</strong>{' '}
            A scalable design foundation bringing together principles, foundations, tokens, reusable components, enterprise patterns and governance — while respecting the needs of individual domains.
          </p>
          <Shot slot="eds" className="cs-hero__shot" />
        </section>

        <section className="cs-glance" aria-labelledby="glance-title">
          <h2 id="glance-title">Project overview</h2>
          <dl>
            <div><dt>My role</dt><dd>Design System Strategy &amp; UX Leadership</dd></div>
            <div><dt>Domains</dt><dd>Insurance · Risk · Health · Payment · Financial · Travel</dd></div>
            <div><dt>Scope</dt><dd>Architecture · Foundations · Tokens · Components · Patterns · Governance</dd></div>
            <div>
              <dt>Status</dt>
              <dd>In progress. Selected foundations and component documentation are represented in the source file; some enterprise patterns remain planned.</dd>
            </div>
          </dl>
        </section>

        <section className="cs-about" aria-labelledby="about-title">
          <h2 id="about-title">Overview</h2>
          <p className="cs-about__lead">
            A unified enterprise design system to bring <em>consistency, scalability and efficiency</em> across Ebix’s diverse product portfolio, including Insurance, Financial, Risk, Health, Travel, Payments, Education and AI.
          </p>
          <ol className="eds-tiers" aria-label="Design system architecture">
            {tiers.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="cs-challenge" aria-labelledby="challenge-title">
          <div className="cs-challenge__head">
            <h2 id="challenge-title">The challenge</h2>
            <p>
              <strong className="eds-strong">Inconsistent experiences across Ebix products.</strong>{' '}
              Product teams worked across different patterns, duplicated design effort, and lacked shared standards. This made it harder to deliver consistent experiences and scale across business domains.
            </p>
          </div>
          <ol className="cs-challenge__list">
            {problems.map((title) => (
              <li key={title}><h3>{title}</h3></li>
            ))}
          </ol>
        </section>

        <section className="cs-goals" aria-labelledby="principles-title">
          <div className="cs-goals__head">
            <h2 id="principles-title">Vision &amp; design principles</h2>
            <p>A scalable design foundation that enables cohesive, accessible and high-quality experiences across all Ebix products.</p>
          </div>
          <dl className="cs-goals__list">
            {principles.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </section>

        <section className="cs-stage cs-stage--alt" aria-labelledby="arch-title">
          <header className="cs-stage__head">
            <h2 id="arch-title">EDS architecture</h2>
            <p className="cs-stage__intro">A shared foundation connects design decisions to product experiences.</p>
          </header>
          <div className="eds-arch">
            <ul className="eds-arch__domains" aria-label="Business domains">
              {domains.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <ol className="eds-arch__stack" aria-label="System layers, top to bottom">
              {layers.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="cs-stage" aria-labelledby="tokens-title">
          <header className="cs-stage__head">
            <h2 id="tokens-title">Design tokens &amp; foundations</h2>
            <p className="cs-stage__intro">From raw values to clear, reusable design intent.</p>
          </header>
          <div className="eds-tok">
            {tokenSets.map((set) => (
              <article className="eds-tok__set" key={set.id}>
                <p className="eds-tok__label">{set.label}</p>
                <h3>{set.title}</h3>
                <p className="eds-tok__count"><strong>{set.count}</strong> variables</p>
                <ul>
                  {set.rows.map((row) => (
                    <li key={row.name}>
                      <span className="eds-tok__swatch" style={{ background: row.swatch }} aria-hidden="true" />
                      <TokenName name={row.name} />
                      {row.hex && <span className="eds-tok__hex">{row.hex}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cs-purpose">Raw values stay isolated. <span>Semantic aliases express product meaning.</span></p>
        </section>

        <section className="cs-stage cs-stage--alt" aria-labelledby="comp-title">
          <header className="cs-stage__head">
            <h2 id="comp-title">Components &amp; patterns</h2>
            <p className="cs-stage__intro">A growing library of accessible, reusable components and enterprise patterns.</p>
          </header>
          <ul className="eds-comp">
            <li>
              <h3>Buttons</h3>
              <p className="eds-sr">Primary, secondary and tertiary buttons</p>
              <div className="eds-comp__demo eds-comp__buttons" aria-hidden="true">
                <span className="eds-btn eds-btn--primary">Primary</span>
                <span className="eds-btn eds-btn--secondary">Secondary</span>
                <span className="eds-btn eds-btn--tertiary">Tertiary</span>
              </div>
            </li>
            <li>
              <h3>Input</h3>
              <p className="eds-sr">Text field with default, hover, focus and disabled states</p>
              <div className="eds-comp__demo" aria-hidden="true">
                <span className="eds-field__label">Label</span>
                <span className="eds-field">Enter text</span>
                <span className="eds-field__label eds-field__label--states">States</span>
                <span className="eds-states">
                  {['default', 'hover', 'focus', 'disabled'].map((s) => (
                    <span key={s} className={`eds-field eds-field--${s}`} />
                  ))}
                </span>
              </div>
            </li>
            <li>
              <h3>Select</h3>
              <p className="eds-sr">Open single select with default, hover, focused and selected options</p>
              <div className="eds-comp__demo" aria-hidden="true">
                <span className="eds-field eds-field--trigger">Select an option<span className="eds-chev" /></span>
                <span className="eds-menu">
                  {options.map(([label, state]) => (
                    <span key={label} className={`eds-opt eds-opt--${state}`}>
                      {label}
                      {state === 'selected' && <span className="eds-tick" />}
                    </span>
                  ))}
                </span>
              </div>
            </li>
          </ul>
          <h3 className="cs-sub eds-patterns__title">Enterprise patterns</h3>
          <ul className="cs-tags eds-patterns">
            {patterns.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>

        <section className="cs-stage" aria-labelledby="gov-title">
          <header className="cs-stage__head">
            <h2 id="gov-title">Governance &amp; contribution</h2>
            <p className="cs-stage__intro">A structured model to maintain quality, consistency and adoption across teams.</p>
          </header>
          <ol className="eds-flow">
            {governance.map(([title, who]) => (
              <li key={title}>
                <span className="eds-flow__dot" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{who}</p>
              </li>
            ))}
          </ol>
          <ul className="eds-checks">
            {checklist.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="eds-domains" aria-labelledby="domains-title">
          <div className="eds-domains__head">
            <h2 id="domains-title">Applying EDS across domains</h2>
            <p>A consistent foundation, adapted for different business contexts.</p>
          </div>
          <ul className="eds-domains__list">
            {domains.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </section>

        <section className="eds-close" aria-labelledby="close-title">
          <h2 id="close-title">One shared foundation. <em>Experiences shaped for every domain.</em></h2>
          <p>EDS brings design foundations, reusable components and enterprise patterns together across Insurance, Risk, Health, Payment, Financial and Travel.</p>
        </section>
      </div>
    </CaseShell>
  )
}
