import './EdsHero.css'

const A = '/eds/'

// Hero architecture strip (956:64791) — four tinted tiles.
const layers = [
  { id: 'core', num: '01', title: 'CORE', text: 'Shared foundations and components' },
  { id: 'enterprise', num: '02', title: 'ENTERPRISE', text: 'Reusable enterprise components and patterns' },
  { id: 'domains', num: '03', title: 'DOMAINS', text: 'Domain-specific systems and workflows' },
  { id: 'products', num: '04', title: 'PRODUCTS', text: 'Consistent product experiences' },
]

// Role card (956:64809).
const roleDetails = [
  { icon: 'hero-role-user.svg', label: 'My Role', text: 'Design System Strategy & UX Leadership' },
  { icon: 'hero-role-scope.svg', label: 'Scope', text: 'Architecture · Foundations · Tokens · Components · Patterns · Governance' },
  {
    icon: 'hero-role-status.svg',
    label: 'Status',
    text: 'In progress. Selected foundations and component documentation are represented in the source file; some enterprise patterns remain planned.',
  },
]

function EdsHero() {
  return (
    <section className="eds-hero" aria-labelledby="eds-hero-title">
      <div className="ebix-section eds-hero__inner">
        {/* Copy block — Frame 10323 (956:64779) */}
        <div className="eds-hero__copy">
          <p className="eds-hero__kicker">Case Study — Enterprise Design System</p>
          <div className="eds-hero__heading">
            <img className="eds-hero__logo" src={`${A}hero-ebix-logo.svg`} alt="Ebix" width={75} height={63.2253} />
            <h1 className="eds-hero__title" id="eds-hero-title">Ebix Experience Design System</h1>
          </div>
          <p className="eds-hero__intro">
            <strong>Building a shared experience language for Ebix products.</strong>
            <span>
              A scalable design foundation bringing together principles, foundations, tokens, reusable components, enterprise patterns and governance - while respecting the needs of individual domains.
            </span>
          </p>
          <ol className="eds-hero__strip" aria-label="Design system architecture">
            {layers.map(({ id, num, title, text }) => (
              <li className={`eds-hero__tile eds-hero__tile--${id}`} key={id}>
                <span className="eds-hero__tile-num">{num}</span>
                <h2 className="eds-hero__tile-title">{title}</h2>
                <p className="eds-hero__tile-text">{text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Ebix Design System UI Cards (956:64808) — 1062 × 531, runs off the right edge */}
        <div className="eds-hero__visual">
          <img src={`${A}hero-ui-cards.png`} alt="" width={1062} height={531} />
        </div>

        <dl className="eds-hero__role">
          {roleDetails.map(({ icon, label, text }) => (
            <div className="eds-hero__role-item" key={label}>
              <img src={`${A}${icon}`} alt="" width={50} height={50} />
              <div>
                <dt>{label}</dt>
                <dd>{text}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default EdsHero
