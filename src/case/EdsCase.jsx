import { CaseShell, Reel, Shot } from './CaseParts'
import './EdsCase.css'

// Ebix Experience Design System case study.
// Content follows the EDS Figma library (cover, governance, tokens, enterprise components and patterns pages).

// The four layers of the library, with their status on the Figma cover
const layers = [
  ['Foundations', 'Tokens, colour, type, spacing and elevation', 'Ready'],
  ['Components', '43 core components with usage guidelines', 'Ready'],
  ['Enterprise', '39 components for data-heavy business workflows', 'Ready'],
  ['Domains', 'Industry components built on the same foundations', 'Coming next'],
]

const stats = [
  ['82', 'components'],
  ['53', 'usage guidelines'],
  ['52', 'token collections'],
  ['6,152', 'component tokens'],
]

const problems = [
  'Inconsistent experiences',
  'Duplicate design effort',
  'No shared standards',
  'Hard to scale across domains',
]

const principles = [
  ['Consistency, not uniformity', 'Create a recognizable Ebix experience while allowing products and domains to address their unique needs.'],
  ['Clarity over complexity', 'Make complex workflows understandable, predictable and actionable.'],
  ['Reuse before reinvent', 'Prefer existing EDS components and patterns before introducing new solutions.'],
  ['Accessible by default', 'Accessibility is a fundamental part of every experience, not a final QA step.'],
  ['Data with purpose', 'Present information in ways that help users understand, decide and act.'],
  ['Design and code are one system', 'Figma components, design tokens and production components should evolve together.'],
  ['Responsible AI', 'AI should support people while keeping users informed, in control and able to review consequential decisions.'],
]

// Top to bottom: specialised on top, shared at the base
const architecture = [
  ['Domain systems', 'Insurance · Financial · Risk · Health · Travel · Payments · Education · AI'],
  ['EDS Enterprise', 'Components · Patterns · Data / Forms · Navigation · Workflow · Documents'],
  ['EDS Core', 'Brand · Foundations · Design Tokens · Icons · Accessibility · Motion'],
]

// Swatches are real EDS token values
const tokenSets = [
  {
    id: 'primitive',
    title: 'Primitive',
    label: 'Raw values',
    count: '168',
    unit: 'variables',
    note: 'The only layer allowed to contain hard-coded values.',
    rows: [{ name: 'primitives/color/accent/500', swatch: '#fd5d18', hex: '#FD5D18' }],
  },
  {
    id: 'semantic',
    title: 'Semantic',
    label: 'Design intent',
    count: '220',
    unit: 'variables',
    note: 'Aliases primitives into roles such as text, surface, border and action.',
    rows: [
      { name: 'color/text/primary', swatch: '#1d2844' },
      { name: 'color/action/primary/default', swatch: '#fd5d18' },
    ],
  },
  {
    id: 'component',
    title: 'Component',
    label: 'Component decisions',
    count: '6,152',
    unit: 'component tokens',
    note: 'Maps semantic meaning to a specific component contract.',
    rows: [
      { name: 'component/button/primary/default/background' },
      { name: 'component/input/text-field/state/focus/border' },
    ],
  },
]

const coreComponents = [
  'Icons', 'Buttons', 'Input', 'Select', 'Dropdown Menu', 'Pickers', 'Data Table', 'Pagination',
  'Badge, Tag & Status', 'Alert', 'Card', 'Tabs', 'Tooltip & Popover', 'Modal & Dialog',
  'Drawer & Side Sheet', 'Breadcrumb', 'Accordion', 'Avatar', 'Navigation', 'Empty State',
  'Progress', 'Spinner', 'Skeleton', 'Slider & Range', 'File Upload', 'Search', 'Filter Bar',
  'Form Pattern', 'Workspace', 'Dashboard', 'Analytics',
]

const families = [
  ['Advanced Data', 'Metrics, column manager, bulk actions, export and saved views'],
  ['Enterprise Forms', 'Review summary, validation summary and actions footer'],
  ['Business Entities', 'Person, organisation, contact and relationship summaries'],
  ['Workflow', 'Stepper, approval summary, task timeline and progress summary'],
  ['Financial Data', 'Account balance, transaction row, portfolio performance and payment status'],
  ['Communication & Collaboration', 'Comment thread, activity feed, participants and message composer'],
  ['Enterprise Search', 'Global search, query suggestions, results list and empty state'],
  ['Data Operations', 'Import & validation, bulk operations, export and operation queue'],
  ['Audit & History', 'Audit log, activity feed, change details and access history'],
  ['Notifications & Feedback', 'Inline validation, toast, system banner and action confirmation'],
]

const guideline = ['When to use', 'Do & don’t', 'Anatomy', 'Writing tips', 'Accessibility', 'Specs', 'Related components']

const patterns = [
  'Data Review Workspace',
  'Advanced Filter Builder',
  'Saved Search & Views',
  'Record Review & Comparison',
]

const contribution = [
  ['Search EDS', 'Check existing components, patterns and guidelines.'],
  ['Propose', 'Submit a clear proposal with use case and requirements.'],
  ['Review', 'Review with design, engineering and accessibility owners.'],
  ['Develop', 'Create, test and document the solution following EDS standards.'],
  ['Release', 'Publish to EDS library and communicate the update.'],
]

const approval = [
  ['Level 1 — Product', 'Product-specific work.'],
  ['Level 2 — Domain', 'Insurance · Financial · Risk · Health · Travel · Payments · Education · AI'],
  ['Level 3 — EDS Core', 'Global components and foundations.'],
]

const roles = [
  ['EDS steering', 'Set direction, priorities and governance.'],
  ['EDS core team', 'Maintain foundations, tokens, components and documentation.'],
  ['Domain representatives', 'Represent domain needs and contribute validated extensions.'],
  ['All contributors', 'Use EDS, report gaps and contribute improvements.'],
]

const releases = [
  ['0.1', 'Foundation / early components'],
  ['0.5', 'Pilot-ready'],
  ['1.0', 'Production-ready'],
  ['1.1', 'Enhancements'],
  ['2.0', 'Breaking changes'],
]

// Domains listed as "coming next" on the Figma cover
const domains = ['Insurance', 'Risk', 'Financial', 'Health', 'Travel', 'Payments', 'Education']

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
            <strong className="eds-strong">One system for clear, consistent experiences</strong> — from shared foundations to industry-ready domain components. A scalable design foundation bringing together principles, tokens, reusable components, enterprise patterns and governance, while respecting the needs of individual domains.
          </p>
          <Shot slot="eds" className="cs-hero__shot" eager />
        </section>

        <section className="cs-glance" aria-labelledby="glance-title">
          <h2 id="glance-title">Project overview</h2>
          <dl>
            <div><dt>My role</dt><dd>Design System Strategy &amp; UX Leadership</dd></div>
            <div><dt>Domains</dt><dd>Insurance · Financial · Risk · Health · Travel · Payments · Education · AI</dd></div>
            <div><dt>Scope</dt><dd>Governance · Foundations · Tokens · Core components · Enterprise components · Patterns</dd></div>
            <div>
              <dt>Status</dt>
              <dd>Foundations, core components and enterprise components are ready, each with usage guidelines. Domain components are coming next.</dd>
            </div>
          </dl>
        </section>

        <section className="cs-about" aria-labelledby="about-title">
          <h2 id="about-title">Overview</h2>
          <p className="cs-about__lead">
            A unified enterprise design system to bring <em>consistency, scalability and efficiency</em> across Ebix’s diverse product portfolio, including Insurance, Financial, Risk, Health, Travel, Payments, Education and AI.
          </p>
          <ol className="eds-tiers" aria-label="Layers of the EDS library">
            {layers.map(([title, text, status]) => (
              <li key={title} className={status === 'Ready' ? 'is-ready' : 'is-next'}>
                <h3>{title}</h3>
                <p>{text}</p>
                <p className="eds-status">{status}</p>
              </li>
            ))}
          </ol>
          <dl className="cs-metrics eds-stats" aria-label="EDS library in numbers">
            {stats.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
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
            <p>
              <strong className="eds-strong">One Ebix experience language.</strong> One coherent Ebix experience across products, platforms and domains — helping teams deliver better experiences, faster, with shared foundations, components and patterns.
            </p>
          </div>
          <dl className="cs-goals__list">
            {principles.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </section>

        <section className="cs-stage cs-stage--alt" aria-labelledby="arch-title">
          <header className="cs-stage__head">
            <h2 id="arch-title">System architecture</h2>
            <p className="cs-stage__intro">A scalable structure for a unified Ebix experience.</p>
          </header>
          <div className="eds-arch">
            <ol className="eds-arch__stack" aria-label="System layers, top to bottom">
              {architecture.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
          <p className="cs-purpose">Core defines what is shared. <span>Domain systems define what is specialized.</span></p>
        </section>

        <section className="cs-stage" aria-labelledby="tokens-title">
          <header className="cs-stage__head">
            <h2 id="tokens-title">Design tokens</h2>
            <p className="cs-stage__intro">
              Each layer has a different responsibility. Raw values stay isolated; product meaning is expressed through semantic aliases; components consume stable component-level decisions.
            </p>
          </header>
          <div className="eds-tok">
            {tokenSets.map((set) => (
              <article className="eds-tok__set" key={set.id}>
                <p className="eds-tok__label">{set.label}</p>
                <h3>{set.title}</h3>
                <p className="eds-tok__count"><strong>{set.count}</strong> {set.unit}</p>
                <p className="eds-tok__note">{set.note}</p>
                <ul>
                  {set.rows.map((row) => (
                    <li key={row.name} className={row.swatch ? '' : 'no-swatch'}>
                      {row.swatch && <span className="eds-tok__swatch" style={{ background: row.swatch }} aria-hidden="true" />}
                      <TokenName name={row.name} />
                      {row.hex && <span className="eds-tok__hex">{row.hex}</span>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="cs-purpose">One name. One meaning. <span>Multiple consumers.</span></p>
          <div className="eds-reel">
            <Reel
              kind="desktop"
              src="/eds/case-token-rules.webp"
              alt="EDS Token Architecture page: token naming, alias relationships, modes and themes, and consumption rules"
              caption="Token naming and rules · EDS Figma library"
            />
          </div>
        </section>

        <section className="cs-stage cs-stage--alt" aria-labelledby="comp-title">
          <header className="cs-stage__head">
            <h2 id="comp-title">Core components</h2>
            <p className="cs-stage__intro">43 accessible, reusable components, each with usage guidelines, built on EDS tokens.</p>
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
          <h3 className="cs-sub eds-patterns__title">Component library</h3>
          <ul className="cs-tags eds-patterns">
            {coreComponents.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </section>

        <section className="cs-stage" aria-labelledby="ent-title">
          <header className="cs-stage__head">
            <h2 id="ent-title">Enterprise components</h2>
            <p className="cs-stage__intro">39 components for data-heavy business workflows, grouped into ten families.</p>
          </header>
          <dl className="eds-families">
            {families.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
          <div className="eds-guide">
            <div className="eds-guide__text">
              <h3 className="cs-sub">Every family is documented the same way</h3>
              <p>So designers and developers know when to use a component, how to write for it and how it must behave.</p>
              <ol>
                {guideline.map((g) => <li key={g}>{g}</li>)}
              </ol>
            </div>
            <Reel
              kind="desktop"
              src="/eds/case-financial.webp"
              alt="Financial Data usage guidelines: components, inventory, when to use, do and don't, anatomy, writing tips, accessibility, specs and related components"
              caption="Financial Data usage guidelines"
            />
          </div>
        </section>

        <section className="cs-stage cs-stage--alt" aria-labelledby="pat-title">
          <header className="cs-stage__head">
            <h2 id="pat-title">Enterprise patterns</h2>
            <p className="cs-stage__intro">Components come together into complete workflows. The first set covers data and search.</p>
          </header>
          <ul className="cs-tags eds-patterns eds-patterns--top">
            {patterns.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="eds-screens">
            <figure>
              <img
                src="/eds/case-review.webp"
                alt="Data Review Workspace: summary metrics, filter bar with applied filters, saved views, bulk actions for 12 selected rows and a policy data table"
                loading="lazy"
                decoding="async"
              />
              <figcaption><strong>Data Review Workspace.</strong> Monitor a dataset, narrow results, review records and take contextual actions. <a href="/eds/case-review.webp" target="_blank" rel="noreferrer">Full screen<span className="cs-sr">: Data Review Workspace</span></a></figcaption>
            </figure>
            <figure>
              <img
                src="/eds/case-record.webp"
                alt="Record Review: policy details, review summary, audit log and change details comparing previous and current values"
                loading="lazy"
                decoding="async"
              />
              <figcaption><strong>Record Review.</strong> Inspect record details, compare current and previous values, and review the audit history. <a href="/eds/case-record.webp" target="_blank" rel="noreferrer">Full screen<span className="cs-sr">: Record Review</span></a></figcaption>
            </figure>
          </div>
        </section>

        <section className="cs-stage" aria-labelledby="gov-title">
          <header className="cs-stage__head">
            <h2 id="gov-title">Governance &amp; contribution</h2>
            <p className="cs-stage__intro">Clear ownership, focused reviews and consistent quality. Reuse before you create.</p>
          </header>
          <ol className="eds-flow">
            {contribution.map(([title, body]) => (
              <li key={title}>
                <span className="eds-flow__dot" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <div className="eds-gov">
            <div>
              <h3 className="cs-sub">Approval levels</h3>
              <dl className="eds-gov__list">
                {approval.map(([title, body]) => (
                  <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="cs-sub">Ownership &amp; roles</h3>
              <dl className="eds-gov__list">
                {roles.map(([title, body]) => (
                  <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <h3 className="cs-sub eds-patterns__title">Release model · Major.Minor.Patch</h3>
          <ol className="eds-releases">
            {releases.map(([v, label]) => (
              <li key={v}><strong>EDS {v}</strong><span>{label}</span></li>
            ))}
          </ol>
        </section>

        <section className="eds-domains" aria-labelledby="domains-title">
          <div className="eds-domains__head">
            <h2 id="domains-title">Coming next: domain systems</h2>
            <p>Industry components built on the same foundations, so each domain gets what it needs without breaking the shared experience.</p>
          </div>
          <ul className="eds-domains__list">
            {domains.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </section>

        <section className="eds-close" aria-labelledby="close-title">
          <h2 id="close-title">One shared foundation. <em>Experiences shaped for every domain.</em></h2>
          <p>EDS brings governance, foundations, tokens, components and enterprise patterns together, ready for Insurance, Risk, Financial, Health, Travel, Payments and Education.</p>
        </section>
      </div>
    </CaseShell>
  )
}
