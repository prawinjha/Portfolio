import './EdsDomains.css'

const A = '/eds/'

// Domain tiles (956:64971) — tinted tile with a coloured Lucide icon (exact Figma SVGs).
const domains = [
  { icon: 'domains-insurance.svg', w: 48, h: 48.0067, label: 'Insurance', tint: '#e6f4fd' },
  { icon: 'domains-risk.svg', w: 48, h: 48.0067, label: 'Risk', tint: '#eaf9f6' },
  { icon: 'domains-health.svg', w: 48, h: 46.0317, label: 'Health', tint: '#feeef8' },
  { icon: 'domains-payment.svg', w: 48, h: 48, label: 'Payment', tint: '#eef1fe' },
  { icon: 'domains-financial.svg', w: 48.002, h: 47.999, label: 'Financial', tint: '#eaf9f5' },
  { icon: 'domains-travel.svg', w: 48.375, h: 48.375, label: 'Travel', tint: '#e3edfd' },
]

// "Applying EDS Across Domains" (956:64966).
function EdsDomains() {
  return (
    <section className="ebix-section eds-domains" aria-labelledby="eds-domains-title">
      <header className="eds-domains__head">
        <h2 id="eds-domains-title" className="eds-domains__title">Applying EDS Across Domains</h2>
        <p className="eds-domains__intro">A consistent foundation, adapted for different business contexts.</p>
      </header>

      <ul className="eds-domains__grid">
        {domains.map((d) => (
          <li key={d.label} className="eds-domains__tile" style={{ backgroundColor: d.tint }}>
            <img className="eds-domains__icon" src={`${A}${d.icon}`} alt="" width={d.w} height={d.h} />
            <h3 className="eds-domains__label">{d.label}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EdsDomains
