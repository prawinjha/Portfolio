import './EbixDefine.css'
import { useCenteredScroll } from '../useCenteredScroll'

const A = '/ebixcash/'

// Strategy steps (362:1791). Arrows are the Figma elbow connectors (362:1805…1828),
// positioned in the row's 1132px coordinate space.
const steps = [
  { icon: 'define-step-route.svg', title: 'User Journey Alignment', text: 'Aligned key journeys across personas to identify core flows and touchpoints.' },
  { icon: 'define-step-timeline.svg', title: 'Service Taxonomy', text: 'Grouped and organized services into clear categories for easy discovery.' },
  { icon: 'define-step-network.svg', title: 'Information Architecture', text: 'Designed scalable IA that connects services, content and transactions seamlessly.' },
  { icon: 'define-step-waypoints.svg', title: 'Navigation Strategy', text: 'Created and intuitive navigation model for consistency across web and mobile.' },
  { icon: 'define-step-workflow.svg', title: 'Cross-Service Experience', text: 'Enabled seamless movement across services with context and convenience.' },
]

const stepArrows = [
  { dir: 'up', left: 204.9, top: 141.6 },
  { dir: 'down', left: 437.3, top: 144.75 },
  { dir: 'up', left: 669.7, top: 141.6 },
  { dir: 'down', left: 902.1, top: 149.25 },
]

// Sitemap (366:2591): 6 category columns, 180px wide on a 190px pitch.
// `pillWidth` and `tint` come from each column's pill stack (Frame 10627).
const sitemap = [
  {
    icon: 'define-cat-compass.svg', title: 'Explore', text: 'Discover all services and solutions',
    pillWidth: 170, tint: '#fff',
    items: ['Popular Services', 'New & Featured', 'For You', 'Partner Ecosystem'],
  },
  {
    icon: 'define-cat-grid.svg', title: 'Services', text: 'Browse by category or need',
    pillWidth: 200, tint: '#fff',
    items: [
      { icon: 'define-svc-payments.svg', title: 'Payments', sub: 'Pay, Collect, Payout' },
      { icon: 'define-svc-transfer.svg', title: 'Money Transfer', sub: 'Domestic & International' },
      { icon: 'define-svc-forex.svg', title: 'Foreign Exchange', sub: 'Forex, Cards, Remittance' },
      { icon: 'define-svc-travel.svg', title: 'Travel & Holidays', sub: 'Flights, Hotels, Holidays', center: true },
      { icon: 'define-svc-insurance.svg', title: 'Insurance', sub: 'Life, Health, General' },
      { icon: 'define-svc-education.svg', title: 'Education', sub: 'Fees, Learning' },
      { icon: 'define-svc-financial.svg', title: 'Financial Services', sub: 'Wealth & Asset Management', center: true },
    ],
  },
  {
    icon: 'define-cat-transactions.svg', title: 'Transactions', text: 'Track, manage and history',
    pillWidth: 170, tint: '#f0f8f2',
    items: ['All Transactions', 'Payment History', 'Transfer History', 'Refunds', 'Saved Beneficiaries', 'Scheduled Payments', 'Statements & Reports'],
  },
  {
    icon: 'define-cat-offers.svg', title: 'Offers', text: 'Deals, cashback and offers',
    pillWidth: 180, tint: '#fdf4ec',
    items: ['All Offers', 'Cashback', 'Bank Offers', 'Partner Offers', 'Coupons', 'My Offers'],
  },
  {
    icon: 'define-cat-support.svg', title: 'Support', text: 'Help, FAQs and contact support',
    pillWidth: 180, tint: '#f6f3fe',
    items: ['Help Center', 'FAQs', 'Raise a Request', 'Track Request', 'Contact Us', 'Branches & Partners'],
  },
  {
    icon: 'define-cat-profile.svg', title: 'Profile', text: 'Manage account and preferences',
    pillWidth: 180, tint: '#eff8f9',
    items: ['My Profile', 'KYC & Verification', 'Payment Methods', 'Security Settings', 'Preferences', 'Logout'],
  },
]

const COL_PITCH = 190
const COL_CENTER = 90

function SitemapPill({ item }) {
  if (typeof item === 'string') {
    return <li className="ebix-define-map__pill">{item}</li>
  }
  return (
    <li className={`ebix-define-map__pill ebix-define-map__pill--rich${item.center ? ' is-centered' : ''}`}>
      <img src={`${A}${item.icon}`} width="40" height="40" alt="" />
      <span className="ebix-define-map__pill-text">
        <strong>{item.title}</strong>
        <span>{item.sub}</span>
      </span>
    </li>
  )
}

// Information architecture diagram, built at Figma's 1130×858 size.
function Sitemap() {
  const scrollRef = useCenteredScroll()
  return (
    <div className="ebix-define-map__scroll" ref={scrollRef}>
      <figure className="ebix-define-map" aria-label="EbixCash sitemap">
        {/* Connectors (366:2686): trunk, 2px spine, drops ending in 6px dots */}
        <span className="ebix-define-map__trunk" aria-hidden="true" />
        <span className="ebix-define-map__dot ebix-define-map__dot--trunk" aria-hidden="true" />
        <span className="ebix-define-map__spine" aria-hidden="true" />
        {sitemap.map((col, i) => (
          <span
            key={col.title}
            className="ebix-define-map__drop"
            style={{ left: `${COL_CENTER + i * COL_PITCH}px` }}
            aria-hidden="true"
          />
        ))}

        {/* Logo box (366:2777) */}
        <div className="ebix-define-map__root">
          <span className="ebix-define-map__logo">
            <img src={`${A}define-logo.png`} alt="EbixCash" />
          </span>
        </div>

        {sitemap.map((col, i) => (
          <div
            key={col.title}
            className="ebix-define-map__col"
            style={{ left: `${i * COL_PITCH}px`, '--pill-bg': col.tint, '--pill-w': `${col.pillWidth}px` }}
          >
            <div className="ebix-define-map__card">
              <img src={`${A}${col.icon}`} width="50" height="50" alt="" />
              <h3 className="ebix-define-map__card-title">{col.title}</h3>
              <p className="ebix-define-map__card-text">{col.text}</p>
            </div>
            <span className="ebix-define-map__stub" aria-hidden="true" />
            <ul className="ebix-define-map__pills">
              {col.items.map((item) => (
                <SitemapPill key={typeof item === 'string' ? item : item.title} item={item} />
              ))}
            </ul>
          </div>
        ))}
      </figure>
    </div>
  )
}

function EbixDefine() {
  return (
    <section className="ebix-section ebix-section--ruled ebix-define" aria-labelledby="ebix-define-title">
      {/* Heading, intro and design-intent card (279:1329) */}
      <div className="ebix-define__head">
        <h2 id="ebix-define-title" className="ebix-define__title">04 — Define Structure &amp; Strategy</h2>
        <div className="ebix-define__intro-row">
          <p className="ebix-define__intro">
            Translating insights into a unified information architecture, service structure and navigation strategy that connects multiple businesses under one seamless experience.
          </p>
          <div className="ebix-define__intent">
            <img className="ebix-define__intent-icon" src={`${A}define-target.svg`} width="120" height="120" alt="" />
            <span className="ebix-define__intent-rule" aria-hidden="true" />
            <div className="ebix-define__intent-copy">
              <h3 className="ebix-define__intent-title">Our Design Intent</h3>
              <div className="ebix-define__intent-lines">
                <p>One platform. Multiple services.</p>
                <p className="ebix-define__intent-strong">Simple to discover. Easy to use. Built to grow.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strategy steps (362:1791) */}
      <div className="ebix-define__steps-wrap">
        <ol className="ebix-define__steps">
          {steps.map((step) => (
            <li key={step.title} className="ebix-define__step">
              <img src={`${A}${step.icon}`} width="100" height="100" alt="" />
              <div className="ebix-define__step-copy">
                <h3 className="ebix-define__step-title">{step.title}</h3>
                <p className="ebix-define__step-text">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        {stepArrows.map((arrow) => (
          <img
            key={arrow.left}
            className="ebix-define__arrow"
            src={`${A}define-arrow-${arrow.dir}.svg`}
            width="25"
            height="20"
            style={{ left: `${arrow.left}px`, top: `${arrow.top}px` }}
            alt=""
          />
        ))}
      </div>

      <Sitemap />
    </section>
  )
}

export default EbixDefine
