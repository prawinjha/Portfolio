import './EbixHero.css'

const A = '/ebixcash/'

const highlights = [
  { icon: 'hero-network.svg', title: 'One Ecosystem', text: 'Diverse services unified under one platform.' },
  { icon: 'hero-monitor-smartphone.svg', title: 'Two Experiences', text: 'Tailored for discovery on web and action on mobile.' },
]

const roleDetails = [
  { icon: 'role-user.svg', label: 'My Role', lead: 'Senior UI/UX Manager', lines: ['UX Strategy · Research IA · UI/UX Design · Design System · Prototyping'] },
  { icon: 'role-team.svg', label: 'Team', lines: ['Design · Product · Business Development · Engineering'] },
  { icon: 'role-platforms.svg', label: 'Platforms', lines: ['Responsive Website', 'Mobile Application'] },
  { icon: 'role-timeline.svg', label: 'Timeline', lines: ['4 Months'] },
]

// MacBook + phone mockup, assembled from the Figma device parts (279:1057).
function HeroDevices() {
  return (
    <div className="ebix-hero-art" aria-hidden="true">
      <div className="ebix-mac">
        <img className="ebix-mac__shadow" src={`${A}mac-shadow.svg`} alt="" />
        <img className="ebix-mac__casing" src={`${A}mac-outside-casing.svg`} alt="" />
        <img className="ebix-mac__edging" src={`${A}mac-rubber-edging.svg`} alt="" />
        <img className="ebix-mac__border" src={`${A}mac-screen-border.svg`} alt="" />
        <span className="ebix-mac__bar" />
        <div className="ebix-mac__screen">
          <img className="ebix-mac__shot-top" src={`${A}hero-laptop-top.png`} alt="" />
          <div className="ebix-mac__shot-bottom">
            <img src={`${A}hero-laptop-bottom.png`} alt="" />
          </div>
        </div>
        <img className="ebix-mac__camera" src={`${A}mac-camera.svg`} alt="" />
        <img className="ebix-mac__base" src={`${A}mac-bottom-casing.svg`} alt="" />
      </div>

      <div className="ebix-phone">
        <img className="ebix-phone__rect5" src={`${A}phone-rect5.svg`} alt="" />
        <img className="ebix-phone__rect4" src={`${A}phone-rect4.svg`} alt="" />
        <img className="ebix-phone__rect8" src={`${A}phone-rect8.svg`} alt="" />
        <div className="ebix-phone__screen">
          <img src={`${A}hero-phone-screen.png`} alt="" />
        </div>
        <img className="ebix-phone__e1" src={`${A}phone-ellipse1.svg`} alt="" />
        <img className="ebix-phone__e2" src={`${A}phone-ellipse2.svg`} alt="" />
        <img className="ebix-phone__e3" src={`${A}phone-ellipse3.svg`} alt="" />
        <span className="ebix-phone__btn ebix-phone__btn--a" />
        <span className="ebix-phone__btn ebix-phone__btn--b" />
        <span className="ebix-phone__notch" />
      </div>
    </div>
  )
}

function EbixHero() {
  return (
    <section className="ebix-hero" aria-labelledby="ebix-hero-title">
      <div className="ebix-section ebix-hero__inner">
        <div className="ebix-hero__copy">
          <p className="ebix-hero__kicker">Case Study — Mobile &amp; Web App</p>
          <img className="ebix-hero__logo" src={`${A}logo.png`} alt="EbixCash" width={212} height={63} />
          <h1 className="ebix-hero__title" id="ebix-hero-title">Designing a Financial Airport</h1>
          <p className="ebix-hero__intro">
            Bringing payments, travel, financial services and business solutions together through one connected experience across web and mobile.
          </p>
          <ul className="ebix-hero__highlights">
            {highlights.map(({ icon, title, text }, index) => (
              <li className="ebix-hero__highlight" key={title}>
                {index > 0 && <span className="ebix-hero__highlight-rule" aria-hidden="true" />}
                <img src={`${A}${icon}`} alt="" width={80} height={80} />
                <div>
                  <h2>{title}</h2>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="ebix-hero__visual">
          <HeroDevices />
        </div>

        <dl className="ebix-hero__role">
          {roleDetails.map(({ icon, label, lead, lines }) => (
            <div className="ebix-hero__role-item" key={label}>
              <img src={`${A}${icon}`} alt="" width={50} height={50} />
              <div>
                <dt>{label}</dt>
                {lead && <dd className="ebix-hero__role-lead">{lead}</dd>}
                <dd>
                  {lines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default EbixHero
