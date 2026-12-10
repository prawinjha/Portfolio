import './IncArchitecture.css'
import { useCenteredScroll } from '../useCenteredScroll'

const A = '/ebixinc/'

// Sitemap categories (643:45100): 8 columns on a 142px pitch (132px column + 10px gap).
// Two-line items keep Figma's line break (\n, rendered with white-space: pre).
// Each sub-list (Group 1050x) is a 2px #d9d9d9 line with a 6px dot at every item.
const categories = [
  {
    icon: 'ia-icon-users.svg', title: 'Who We Are',
    items: ['Overview', 'Mission & Vision', 'Values', 'Leadership', 'Global Reach', 'Mission & Vision', 'Company\nTimeline'],
  },
  {
    icon: 'ia-icon-blocks.svg', title: 'Solutions',
    items: ['Insurance', 'Finance', 'Health', 'Risk &\nCompliance', 'Wealth\nManagement', 'Travel', 'Technology &\nPlatforms', 'EbixONE'],
  },
  { icon: 'ia-icon-briefcase.svg', title: 'Services', items: ['Payments', 'Travel', 'EdTech &\nInsurance'] },
  {
    icon: 'ia-icon-badge.svg', title: 'Brands',
    items: ['A.D.A.M', 'Delphi', 'EbixCabs', 'EbixCash', 'EbixSmartClass', 'Mercury', 'Oakstone', 'Personal Best', 'Via', 'Zillious'],
  },
  { icon: 'ia-icon-lightbulb.svg', title: 'Insights', items: ['News & Press', 'Blogs', 'Case Studies', 'Events', 'Resources'] },
  {
    icon: 'ia-icon-chart.svg', title: 'Investors',
    items: ['Overview', 'Financials', 'Filings & Reports', 'Stock Information', 'Governance', 'Investor Relations'],
  },
  { icon: 'ia-icon-briefcase.svg', title: 'Careers', items: ['Life at Ebix', 'Open Positions', 'Why Join Us'] },
  { icon: 'ia-icon-message.svg', title: 'Contact', items: ['Get in Touch', 'Global Offices'] },
]

// Drops from the spine to each card, read from the connector union (643:45062):
// x = line centre, y = dot centre, in the diagram's 1132px coordinate space.
const drops = [
  { x: 60, y: 144 },
  { x: 193, y: 144 },
  { x: 332, y: 144 },
  { x: 471, y: 145 },
  { x: 616, y: 145 },
  { x: 761, y: 144 },
  { x: 900, y: 144 },
  { x: 1043, y: 144 },
]

function Sitemap() {
  const scrollRef = useCenteredScroll()
  return (
    <div className="inc-ia__scroll" ref={scrollRef}>
      <figure className="inc-ia__map" aria-label="Ebix sitemap">
        {/* Connectors (643:45062): trunk + dot, 2px spine, drops ending in 6px dots */}
        <span className="inc-ia__trunk" aria-hidden="true" />
        <span className="inc-ia__spine" aria-hidden="true" />
        {drops.map((d) => (
          <span
            key={d.x}
            className="inc-ia__drop"
            style={{ left: `${d.x - 1}px`, height: `${d.y - 123}px` }}
            aria-hidden="true"
          />
        ))}

        {/* Logo box (643:45093) */}
        <div className="inc-ia__root">
          <img src={`${A}ia-logo.svg`} width="55" height="46.3652" alt="Ebix" />
        </div>

        <div className="inc-ia__cols">
          {categories.map((cat) => (
            <div key={cat.title} className="inc-ia__col">
              <div className="inc-ia__card">
                <img src={`${A}${cat.icon}`} width="50" height="50" alt="" />
                <h3 className="inc-ia__card-title">{cat.title}</h3>
              </div>
              <ul className="inc-ia__items">
                {cat.items.map((item, i) => (
                  <li key={`${item}-${i}`} className="inc-ia__item">{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </figure>
    </div>
  )
}

// Information Architecture (595:31016)
function IncArchitecture() {
  return (
    <section className="ebix-section inc-ia" aria-labelledby="inc-ia-title">
      <div className="inc-ia__head">
        <h2 id="inc-ia-title" className="inc-ia__title">Information Architecture</h2>
        <p className="inc-ia__intro">
          A logical structure that helps users quickly understand Ebix, explore the right solutions and take action with confidence.
        </p>
      </div>
      <Sitemap />
    </section>
  )
}

export default IncArchitecture
