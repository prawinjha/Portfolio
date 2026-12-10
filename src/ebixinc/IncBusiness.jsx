import './IncBusiness.css'

const A = '/ebixinc/'

// Stats card (624:44156) — icon sizes follow each Figma asset's own dimensions.
const stats = [
  { icon: 'business-globe.svg', w: 48, h: 48, value: '40+', label: 'Countries' },
  { icon: 'business-arrows.svg', w: 48, h: 48, value: '250+', label: 'Transactions Processed Every Year' },
  { icon: 'business-banknote.svg', w: 48, h: 40, value: '$8B+', label: 'Annual Money Remittances Managed' },
  { icon: 'business-globe-check.svg', w: 48, h: 48, value: '25K+', label: 'Enterprise Clients Worldwide' },
  { icon: 'business-boxes.svg', w: 48, h: 48.67, value: '450+', label: 'Products & Technology Solutions' },
  { icon: 'business-shield-plus.svg', w: 48, h: 48.01, value: '9M+', label: 'Health Insurance Members' },
]

// "A Diverse Ecosystem" row (627:44283).
const ecosystem = [
  { icon: 'business-eco-insurance.svg', w: 54, h: 54.01, title: 'Insurance', text: 'P&C, Life, Health & Employee Benefits' },
  { icon: 'business-eco-finance.svg', w: 54, h: 54, title: 'Finance', text: 'Lending, payments, Remittance & Financial Services' },
  { icon: 'business-eco-health.svg', w: 54, h: 51.79, title: 'Health', text: 'Health Insurance, Content & Care Enablement' },
  { icon: 'business-eco-insurance.svg', w: 54, h: 54.01, title: 'Risk & Compliance', text: 'Risk Intelligence, Fraud Detection & Compliance Solutions' },
  { icon: 'business-eco-wealth.svg', w: 54, h: 54, title: 'Wealth Management', text: 'Solutions for Advisors, Brokerage & Wealth Firms' },
  { icon: 'business-eco-travel.svg', w: 54.42, h: 54.42, title: 'Travel', text: 'Travel Technology, Mobility & Corporate Travel Solutions' },
  { icon: 'business-eco-tech.svg', w: 54, h: 54, title: 'Technology & Platforms', text: 'Digital Platforms, Data, AI & Integration for Enterprise Ecosystems' },
]

// Understanding the Business (Figma group 624:304).
function IncBusiness() {
  return (
    <section className="ebix-section inc-business" aria-labelledby="inc-business-title">
      <div className="inc-business__intro">
        <h2 className="inc-business__title" id="inc-business-title">Understanding the Business</h2>
        <p className="inc-business__text">
          Ebix is a global technology company that powers digital ecosystems and exchanges across multiple industries and geographies. Ebix serves a wide spectrum of industries with end-to-end solutions and platforms.
        </p>
      </div>

      <ul className="inc-business__stats">
        {stats.map(({ icon, w, h, value, label }) => (
          <li className="inc-business__stat" key={value}>
            <img src={`${A}${icon}`} alt="" width={w} height={h} />
            <div>
              <p className="inc-business__stat-value">{value}</p>
              <p className="inc-business__stat-label">{label}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="inc-business__eco">
        <h3 className="inc-business__eco-title">A Diverse Ecosystem</h3>
        <ul className="inc-business__eco-list">
          {ecosystem.map(({ icon, w, h, title, text }) => (
            <li className="inc-business__eco-item" key={title}>
              <img src={`${A}${icon}`} alt="" width={w} height={h} />
              <h4>{title}</h4>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default IncBusiness
