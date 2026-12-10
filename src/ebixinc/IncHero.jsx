import './IncHero.css'

const A = '/ebixinc/'

// Stats row — Figma frame 608:48579.
const stats = [
  { icon: 'hero-globe.svg', w: 43, h: 43, value: '40+', label: 'Countries' },
  { icon: 'hero-users-round.svg', w: 42, h: 41.5, value: '200+', label: 'Clients' },
  { icon: 'hero-building.svg', w: 42, h: 43, value: '20+', label: 'Industries' },
  { icon: 'hero-network.svg', w: 43, h: 43, value: 'One', label: 'Connected Platform' },
]

// "About the Project" card columns — Figma frame 609:48646.
const facts = [
  { icon: 'hero-monitor.svg', label: 'Platform', text: 'Responsive Web' },
  { icon: 'hero-user-round.svg', label: 'Primary Users', text: 'Businesses, partners, Clients, Investors, Job Seekers' },
]

// MacBook mockup, assembled from the Figma device parts (606:39331).
function HeroLaptop() {
  return (
    <div className="inc-hero-mac" aria-hidden="true">
      <img className="inc-hero-mac__shadow" src={`${A}hero-mac-shadow.svg`} alt="" />
      <img className="inc-hero-mac__casing" src={`${A}hero-mac-casing.svg`} alt="" />
      <img className="inc-hero-mac__edging" src={`${A}hero-mac-edging.svg`} alt="" />
      <img className="inc-hero-mac__border" src={`${A}hero-mac-border.svg`} alt="" />
      <span className="inc-hero-mac__bar" />
      <div className="inc-hero-mac__screen">
        <div className="inc-hero-mac__shot">
          <img src={`${A}hero-laptop-screen.png`} alt="" />
        </div>
      </div>
      <img className="inc-hero-mac__camera" src={`${A}hero-mac-camera.svg`} alt="" />
      <img className="inc-hero-mac__base" src={`${A}hero-mac-base.svg`} alt="" />
    </div>
  )
}

function IncHero() {
  return (
    <section className="inc-hero" aria-labelledby="inc-hero-title">
      <div className="ebix-section inc-hero__inner">
        <div className="inc-hero__copy">
          <p className="inc-hero__kicker">Case Study — Website Redesign</p>
          <img className="inc-hero__logo" src={`${A}hero-logo.svg`} alt="Ebix" width={75} height={63.2253} />
          <h1 className="inc-hero__title" id="inc-hero-title">
            Transforming a Complex Enterprise into a Connected Digital Experience
          </h1>
          <p className="inc-hero__intro">
            Redesign the digital experience of a global technology company with a diverse ecosystem of solutions across Insurance, Finance, Health, Travel, Risk and Digital Services.
          </p>
          <ul className="inc-hero__stats">
            {stats.map(({ icon, w, h, value, label }) => (
              <li className="inc-hero__stat" key={label}>
                <img src={`${A}${icon}`} alt="" width={w} height={h} />
                <p>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="inc-hero__visual">
          <HeroLaptop />
        </div>

        <div className="inc-hero__about">
          <div className="inc-hero__about-main">
            <img src={`${A}hero-book-text.svg`} alt="" width={80} height={80} />
            <div>
              <h2>About the Project</h2>
              <p>
                A complete redesign of Ebix.com to create a clearer, more intuitive and more engaging experience — making it easier for users to understand Ebix, explore solutions and take action.
              </p>
            </div>
          </div>
          {facts.map(({ icon, label, text }) => (
            <div className="inc-hero__fact" key={label}>
              <img src={`${A}${icon}`} alt="" width={48} height={48} />
              <div>
                <h3>{label}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default IncHero
