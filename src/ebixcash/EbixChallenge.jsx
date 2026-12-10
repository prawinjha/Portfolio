import './EbixChallenge.css'

const A = '/ebixcash/'

// Brand logos on the "From" side (298:2621). `box` is the 80px-wide logo slot height;
// `crop` reproduces the Figma image fill crop (percent of the slot) when the source has padding.
const fromBrands = [
  { file: 'challenge-logo-ebixcash-world-money.png', name: 'EbixCash World Money', box: 38, crop: { w: 107.58, h: 163.27, l: -3.95, t: -20.63 } },
  { file: 'challenge-logo-smartclass.png', name: 'Smartclass', box: 21 },
  { file: 'challenge-logo-aha-taxis.png', name: 'AHA Taxis', box: 13 },
  { file: 'challenge-logo-mercury.png', name: 'Mercury', box: 11, crop: { w: 120, h: 250.29, l: -10.71, t: -79.53 } },
  { file: 'challenge-logo-milessoft.png', name: 'MilesSoft', box: 11 },
  { file: 'challenge-logo-indus.png', name: 'Indus', box: 33, crop: { w: 172.39, h: 542.47, l: -36.62, t: -221.23 } },
  { file: 'challenge-logo-sasti.png', name: 'Sasti Ticket', box: 29, crop: { w: 107.58, h: 130.96, l: -4.04, t: -14.72 } },
  { file: 'challenge-logo-via.png', name: 'Via.com', box: 38 },
  { file: 'challenge-logo-lawson.png', name: 'Lawson Travel', box: 29, crop: { w: 182.72, h: 100, l: 0, t: 0 } },
  { file: 'challenge-logo-routier.png', name: 'Routier', box: 16, crop: { w: 306.18, h: 1081.82, l: -101.82, t: -460 } },
  { file: 'challenge-logo-ask-a-doctor.png', name: 'Ask A Doctor 24x7', box: 13 },
]

// Unified services on the "To" side (298:2647). `nowrap` mirrors Figma's auto-width labels.
const toServices = [
  { icon: 'challenge-icon-money-transfer.svg', label: 'Money Transfer' },
  { icon: 'challenge-icon-flights.svg', label: 'Flights', nowrap: true },
  { icon: 'challenge-icon-hotels.svg', label: 'Hotels', nowrap: true },
  { icon: 'challenge-icon-bus.svg', label: 'Bus Tickets' },
  { icon: 'challenge-icon-forex.svg', label: 'Forex', nowrap: true },
  { icon: 'challenge-icon-insurance.svg', label: 'Insurance', nowrap: true },
  { icon: 'challenge-icon-bill.svg', label: 'Bill Payments' },
  { icon: 'challenge-icon-recharge.svg', label: 'Recharge', nowrap: true },
  { icon: 'challenge-icon-gift.svg', label: 'Gift Cards', nowrap: true },
  { icon: 'challenge-icon-doctor.svg', label: 'Ask a Doctor' },
  { icon: 'challenge-icon-fastag.svg', label: 'FASTag', nowrap: true },
  { icon: 'challenge-icon-more.svg', label: '...and More' },
]

// Key Challenges (298:2804).
const keyChallenges = [
  { icon: 'challenge-key-fragmented.svg', title: 'Fragmented Digital Presence', text: 'Multiple websites with different domains, brands and design languages caused a disconnected user experience.' },
  { icon: 'challenge-key-inconsistent.svg', title: 'Inconsistent User Experience', text: 'Every service had its own interface, navigation and journey, leading to confusion and learning curve for users.' },
  { icon: 'challenge-key-discoverability.svg', title: 'Low Discoverability & Cross-Sell', text: 'Users focused only on the specific service website they knew, missing out on other relevant services within the ecosystem.' },
  { icon: 'challenge-key-brand.svg', title: 'No Unified Brand Identity', text: 'Different brands created a fragmented perception and diluted the strength of the EbixCash umbrella brand.' },
  { icon: 'challenge-key-maintenance.svg', title: 'Maintenance Overhead', text: 'Maintaining multiple websites increased cost, complexity and slowed down the ability to innovate and scale.' },
]

function BrandLogo({ file, name, box, crop }) {
  const style = crop
    ? { width: `${crop.w}%`, height: `${crop.h}%`, left: `${crop.l}%`, top: `${crop.t}%` }
    : undefined
  return (
    <li className="ebix-challenge__brand">
      <span className="ebix-challenge__brand-slot" style={{ height: box }}>
        <img className={crop ? 'is-cropped' : undefined} src={`${A}${file}`} alt={name} style={style} />
      </span>
    </li>
  )
}

// From → To diagram, Figma group 298:2605 (1132 × 450).
function ChallengeDiagram() {
  return (
    <div className="ebix-challenge__diagram">
      <div className="ebix-challenge__from">
        <h4 className="ebix-challenge__label">
          <span>From:</span> Multiple Websites, Multiple Brands
        </h4>
        <ul className="ebix-challenge__brands">
          {fromBrands.map((brand) => (
            <BrandLogo key={brand.file} {...brand} />
          ))}
        </ul>
      </div>

      <img className="ebix-challenge__connectors" src={`${A}challenge-connectors.svg`} alt="" width={481} height={214} />

      <div className="ebix-challenge__to">
        <h4 className="ebix-challenge__label">
          <span>To:</span> One Brand, One Unified Platform
        </h4>
        <span className="ebix-challenge__to-logo">
          <img src={`${A}challenge-ebixcash-logo.png`} alt="EbixCash" />
        </span>
        <ul className="ebix-challenge__services">
          {toServices.map(({ icon, label, nowrap }) => (
            <li className="ebix-challenge__service" key={label}>
              <img src={`${A}${icon}`} alt="" width={24} height={24} />
              <span className={nowrap ? 'is-nowrap' : undefined}>{label}</span>
            </li>
          ))}
        </ul>
      </div>

      <img className="ebix-challenge__man" src={`${A}challenge-thinking-man.png`} alt="" width={230} height={230} />
    </div>
  )
}

function EbixChallenge() {
  return (
    <section className="ebix-section ebix-challenge" aria-labelledby="ebix-challenge-title">
      <div className="ebix-challenge__intro">
        <h2 className="ebix-challenge__title" id="ebix-challenge-title">The Challenge</h2>
        <div className="ebix-challenge__copy">
          <h3>From Many Experiences to One Unified Platform</h3>
          <p>
            EbixCash had a wide range of consumer and business services, each running on separate websites with different
            brands, experiences and technology. The business needed all services brought together under one unified brand —
            EbixCash, creating a consistent and seamless experience for every user.
          </p>
        </div>
      </div>

      <ChallengeDiagram />
      <hr className="ebix-challenge__divider" />

      <div className="ebix-challenge__keys">
        <h3 className="ebix-challenge__keys-title">Key Challenges</h3>
        <ul className="ebix-challenge__key-list">
          {keyChallenges.map(({ icon, title, text }) => (
            <li className="ebix-challenge__key" key={title}>
              <img src={`${A}${icon}`} alt="" width={100} height={100} />
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default EbixChallenge
