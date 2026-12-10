import './EbixDiscover.css'

const A = '/ebixcash/'

// Key User Persona cards (353:1021).
const personas = [
  {
    avatar: 'discover-persona-retail.png',
    role: 'Retail User',
    color: '#5e21d0',
    summary: 'Individual using services for personal needs',
    goals: 'Easy access to multiple services',
    needs: 'Simple, trusted and quick experience',
    pains: 'Multiple apps, repeated logins, confusing options',
  },
  {
    avatar: 'discover-persona-business.png',
    role: 'Business User',
    color: '#2563eb',
    summary: 'SMEs & businesses using financial services',
    goals: 'Efficient collections, payouts and financial management',
    needs: 'Reliability, insights and control',
    pains: 'Complex processes, scattered reports, limited visibility',
  },
  {
    avatar: 'discover-persona-partner.png',
    role: 'Channel Partner',
    color: '#1a9c60',
    summary: 'Agents/Partners serving customers',
    goals: 'Serve customers faster and grow business',
    needs: 'Easy tools, quick transactions, real-time status',
    pains: 'Multiple systems, slow processes, inconsistent experience',
  },
  {
    avatar: 'discover-persona-internal.png',
    role: 'Internal User',
    color: '#fe5e09',
    summary: 'Operations & support teams',
    goals: 'Operations & support teams',
    needs: 'Unified data, better tools and visibility',
    pains: 'Siloed systems, manual work, context switching',
  },
]

// Competitor comparison (359:1547). Ratings are filled dots out of 5, read per cell from the Figma frames.
const competitors = ['Paytm', 'Google Pay', 'PhonePe', 'MobiKwik']

const parameters = [
  { label: 'Service Breadth', ratings: [4, 4, 4, 2], ebix: 4 },
  { label: 'User Experience', ratings: [4, 3, 4, 3], ebix: 4 },
  { label: 'Trust & Security', ratings: [4, 3, 4, 3], ebix: 4 },
  { label: 'Cross Service Connectivity', ratings: [4, 4, 4, 3], ebix: 4 },
]

// Paytm wordmark (359:1551): five vertically flipped groups placed by their Figma insets (top right bottom left, %).
const paytmParts = [
  { file: 'discover-paytm-g52.svg', inset: '15.34% 0.02% 0.53% 72.88%' },
  { file: 'discover-paytm-g56.svg', inset: '0.1% 29.53% 0.1% 56.97%' },
  { file: 'discover-paytm-g60.svg', inset: '16.15% 45.56% 0.43% 37.63%' },
  { file: 'discover-paytm-g64.svg', inset: '16.15% 83.21% 0.52% 0.03%' },
  { file: 'discover-paytm-g68.svg', inset: '16.23% 64.72% 0.82% 18.35%' },
]

// Google Pay wordmark (359:1563): gradient "G" masked by the G outline, plus the P, a, y paths.
const gpayParts = [
  { file: 'discover-gpay-path2.svg', inset: '4.17% 41.09% 22.21% 40.63%' },
  { file: 'discover-gpay-path3.svg', inset: '23.7% 21.99% 20.56% 60.67%' },
  { file: 'discover-gpay-path4.svg', inset: '25.35% 0 0 79.77%' },
]

function PaytmLogo() {
  return (
    <span className="ebix-discover__brand ebix-discover__brand--paytm" role="img" aria-label="Paytm">
      {paytmParts.map(({ file, inset }) => (
        <img key={file} className="ebix-discover__flip" src={`${A}${file}`} alt="" style={{ inset }} />
      ))}
    </span>
  )
}

function GPayLogo() {
  return (
    <span className="ebix-discover__brand ebix-discover__brand--gpay" role="img" aria-label="Google Pay">
      <span className="ebix-discover__gpay-g" style={{ maskImage: `url(${A}discover-gpay-mask.svg)`, WebkitMaskImage: `url(${A}discover-gpay-mask.svg)` }}>
        <img src={`${A}discover-gpay-g.png`} alt="" />
      </span>
      {gpayParts.map(({ file, inset }) => (
        <img key={file} src={`${A}${file}`} alt="" style={{ inset }} />
      ))}
    </span>
  )
}

const brandLogos = [
  <PaytmLogo key="paytm" />,
  <GPayLogo key="gpay" />,
  <img key="phonepe" className="ebix-discover__brand" src={`${A}discover-phonepe.svg`} alt="PhonePe" width={100} height={30} />,
  <img key="mobikwik" className="ebix-discover__brand" src={`${A}discover-mobikwik.svg`} alt="MobiKwik" width={100} height={55} />,
]

function Rating({ value }) {
  return (
    <span className="ebix-discover__dots" role="img" aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < value ? 'is-on' : undefined} />
      ))}
    </span>
  )
}

function PersonaCard({ avatar, role, color, summary, goals, needs, pains }) {
  const rows = [['Goals', goals], ['Needs', needs], ['Pain Points', pains]]
  return (
    <li className="ebix-discover__persona">
      <div className="ebix-discover__persona-head">
        <img src={`${A}${avatar}`} alt="" width={80} height={80} loading="lazy" />
        <div>
          <h4 style={{ color }}>{role}</h4>
          <p>{summary}</p>
        </div>
      </div>
      <dl className="ebix-discover__persona-rows">
        {rows.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </li>
  )
}

function EbixDiscover() {
  return (
    <section className="ebix-section ebix-section--ruled ebix-discover" aria-labelledby="ebix-discover-title">
      <div className="ebix-discover__head">
        <h2 className="ebix-discover__title" id="ebix-discover-title">03 — Discover Competitors &amp; Users</h2>
        <p className="ebix-discover__intro">
          Researched competitors and deeply understood our users to uncover needs, pain points and opportunities for a unified experience.
        </p>
      </div>

      <div className="ebix-discover__group">
        <h3 className="ebix-discover__label">Key User Persona</h3>
        <ul className="ebix-discover__personas">
          {personas.map((persona) => (
            <PersonaCard key={persona.role} {...persona} />
          ))}
        </ul>
      </div>

      <div className="ebix-discover__group">
        <h3 className="ebix-discover__label">Competitors</h3>
        <div className="ebix-discover__scroll">
          <div className="ebix-discover__table" role="table" aria-label="Competitor comparison">
            <span className="ebix-discover__ebix-bg" aria-hidden="true" />
            <div className="ebix-discover__row" role="row" style={{ '--row': 1 }}>
              <span className="ebix-discover__param ebix-discover__param--head" role="columnheader">Parameters</span>
              {brandLogos.map((logo, i) => (
                <span className="ebix-discover__cell" role="columnheader" key={competitors[i]}>{logo}</span>
              ))}
              <span className="ebix-discover__ebix ebix-discover__ebix--head" role="columnheader">
                <span className="ebix-discover__ebix-logo">
                  <img src={`${A}discover-ebixcash-logo.png`} alt="EbixCash" />
                </span>
                <span>EbixCash Opportunity</span>
              </span>
            </div>
            {parameters.map(({ label, ratings, ebix }, rowIndex) => (
              <div className="ebix-discover__row" role="row" key={label} style={{ '--row': rowIndex + 2 }}>
                <span className="ebix-discover__param" role="rowheader">{label}</span>
                {ratings.map((value, i) => (
                  <span className="ebix-discover__cell" role="cell" key={competitors[i]}>
                    <Rating value={value} />
                  </span>
                ))}
                <span className="ebix-discover__ebix" role="cell">
                  <Rating value={ebix} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default EbixDiscover
