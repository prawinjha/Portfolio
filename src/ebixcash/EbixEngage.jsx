import './EbixEngage.css'

const A = '/ebixcash/'

// "What I Did" steps (342:2076). `connector` is the dashed arrow drawn before the step (Figma connector lines 342:2089/2096/2104).
const steps = [
  { icon: 'engage-briefcase.svg', title: 'Stakeholder Conversations', text: 'Understood business goals and challenges.' },
  { icon: 'engage-user-round.svg', title: 'Service Deep Dive', text: 'Mapped services, users and workflows.', connector: 'elbow' },
  { icon: 'engage-search-check.svg', title: 'Experience Mapping', text: 'Reviewed existing journeys and touch points.', connector: 'straight' },
  { icon: 'engage-network.svg', title: 'Identify Synergies', text: 'Found overlaps and opportunities to connect services.', connector: 'straight' },
]

// Business Ecosystem logo tiles (342:2107). `crop` mirrors the Figma image fill offsets (w, h, left, top in %); without it the image covers its box.
const logos = [
  { file: 'engage-ebixcash-world-money.png', name: 'EbixCash World Money', h: 38, crop: [107.58, 163.27, -3.95, -20.63] },
  { file: 'engage-smartclass.png', name: 'Ebix Smartclass', h: 21 },
  { file: 'engage-aha-taxis.png', name: 'AHA Taxis', h: 13 },
  { file: 'engage-mercury.png', name: 'Mercury', h: 11, crop: [120, 250.29, -10.71, -79.53] },
  { file: 'engage-milessoft.jpg', name: 'MilesSoft', h: 11 },
  { file: 'engage-indus.png', name: 'Indus', h: 33, crop: [172.39, 542.47, -36.62, -221.23] },
  { file: 'engage-sasti.png', name: 'Sasti Ticket', h: 29, crop: [107.58, 130.96, -4.04, -14.72] },
  { file: 'engage-via.jpg', name: 'Via.com', h: 38 },
  { file: 'engage-lawson.png', name: 'Lawson Travel', h: 29, crop: [182.72, 100, 0, 0] },
  { file: 'engage-routier.jpg', name: 'Routier', h: 16, crop: [306.18, 1081.82, -101.82, -460] },
  { file: 'engage-ask-a-doctor.png', name: 'Ask A Doctor 24x7', h: 13 },
]

function LogoTile({ file, name, h, crop }) {
  const style = crop
    ? { width: `${crop[0]}%`, height: `${crop[1]}%`, left: `${crop[2]}%`, top: `${crop[3]}%` }
    : undefined
  return (
    <li className="ebix-engage__logo">
      <span className={`ebix-engage__logo-box${crop ? ' is-cropped' : ''}`} style={{ height: h }}>
        <img src={`${A}${file}`} alt={name} style={style} loading="lazy" />
      </span>
    </li>
  )
}

function EbixEngage() {
  return (
    <section className="ebix-section ebix-section--ruled ebix-engage" aria-labelledby="ebix-engage-title">
      <div className="ebix-engage__head">
        <h2 className="ebix-engage__title" id="ebix-engage-title">02 — Engage Each Business Unit</h2>
        <p className="ebix-engage__intro">
          I collaborated with each business unit to understand their services, users and workflows before bringing them under one EbixCash experience.
        </p>
      </div>

      <div className="ebix-engage__body">
        <div className="ebix-engage__group">
          <h3 className="ebix-engage__label">What I Did</h3>
          <ol className="ebix-engage__steps">
            {steps.map(({ icon, title, text, connector }) => (
              <li className="ebix-engage__step" key={title}>
                {connector && (
                  <img
                    className={`ebix-engage__connector ebix-engage__connector--${connector}`}
                    src={`${A}engage-connector-${connector}.svg`}
                    alt=""
                    width={24}
                    height={connector === 'elbow' ? 20 : 10}
                  />
                )}
                <img className="ebix-engage__icon" src={`${A}${icon}`} alt="" width={100} height={100} />
                <div className="ebix-engage__step-copy">
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="ebix-engage__group">
          <h3 className="ebix-engage__label">Business Ecosystem</h3>
          <ul className="ebix-engage__logos">
            {logos.map((logo) => (
              <LogoTile key={logo.file} {...logo} />
            ))}
            <li className="ebix-engage__logo ebix-engage__logo--text">... and others</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default EbixEngage
