import './EbixRefine.css'

const A = '/ebixcash/'

// "How We Refined" (395:1116) — five steps joined by dashed arrow connectors.
const refineSteps = [
  { icon: 'refine-feedback.svg', title: 'Feedback Integration', text: 'Incorporated stakeholder and user feedback across key touch points.' },
  { icon: 'refine-usability.svg', title: 'Usability Improvements', text: 'Simplified flows, reduced friction and improved information clarity.' },
  { icon: 'refine-visual.svg', title: ['Visual', 'Consistency'], text: 'Unified components, typography, spacing and color usage.' },
  { icon: 'refine-quality.svg', title: ['Quality', 'Assurance'], text: 'Cross-browser, device and performance testing to ensure reliability.' },
  { icon: 'refine-delivery.svg', title: ['Final', 'Delivery'], text: 'Production-ready handoff with assets, guidelines and documentation.' },
]

// "Design System & Handoff" card (395:1275).
const handoffItems = [
  { icon: 'refine-ds-system.svg', title: 'Design System', text: 'Incorporated stakeholder and user feedback across key touch points.' },
  { icon: 'refine-ds-docs.svg', title: 'Documentation', text: 'Detailed documentation for uses, behavior and best practices.' },
  { icon: 'refine-ds-handoff.svg', title: 'Developer Handoff', text: 'Organized assets, specs and measurements for seamless development.' },
  { icon: 'refine-ds-scalable.svg', title: 'Scalable Foundation', text: 'Built for future growth with modular, reusable and flexible components.' },
  { icon: 'refine-ds-support.svg', title: 'Post Launch Support', text: 'Ongoing support, monitoring and continuous improvement.' },
]

// "Impact & Outcomes" (400:31404) — columns separated by vertical rules.
const impactItems = [
  { icon: 'refine-impact-adoption.svg', title: 'Higher Adoption', text: 'Increase in platform engagement' },
  { icon: 'refine-impact-satisfaction.svg', title: 'Improved Satisfaction', text: 'Better user satisfaction across key journeys' },
  { icon: 'refine-impact-time.svg', title: 'Time Saved', text: 'Reduced time to complete transactions' },
  { icon: 'refine-impact-trust.svg', title: 'More Trust', text: 'Stronger trust and confidence in platform' },
  { icon: 'refine-impact-growth.svg', title: 'Scalable Growth', text: 'ready foundation to support future services' },
]

function RefineItem({ icon, title, text, connector = false }) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <li className="ebix-refine__item">
      <img className="ebix-refine__icon" src={`${A}${icon}`} alt="" width="100" height="100" />
      <div className="ebix-refine__copy">
        <h4 className="ebix-refine__item-title">
          {lines.map((line, i) => (
            <span key={line}>{i > 0 && ' '}{line}</span>
          ))}
        </h4>
        <p className="ebix-refine__item-text">{text}</p>
      </div>
      {connector && (
        <img className="ebix-refine__connector" src={`${A}refine-connector.svg`} alt="" width="25" height="8" />
      )}
    </li>
  )
}

function EbixRefine() {
  return (
    <section className="ebix-section ebix-refine" aria-labelledby="ebix-refine-title">
      <h2 className="ebix-refine__title" id="ebix-refine-title">06 — Refine &amp; Deliver</h2>
      <p className="ebix-refine__intro">
        Based on continuous feedback and rigorous testing, we redefined the experience to ensure consistency, performance and scalability before delivering a production-ready solutions.
      </p>

      <div className="ebix-refine__group">
        <h3 className="ebix-refine__label">How We Refined</h3>
        <ol className="ebix-refine__row ebix-refine__row--steps">
          {refineSteps.map((item, i) => (
            <RefineItem key={item.icon} {...item} connector={i < refineSteps.length - 1} />
          ))}
        </ol>
      </div>

      <div className="ebix-refine__group ebix-refine__group--card">
        <h3 className="ebix-refine__label">Design System &amp; Handoff</h3>
        <ul className="ebix-refine__row">
          {handoffItems.map((item) => (
            <RefineItem key={item.icon} {...item} />
          ))}
        </ul>
      </div>

      <div className="ebix-refine__group">
        <h3 className="ebix-refine__label">Impact &amp; Outcomes</h3>
        <ul className="ebix-refine__row ebix-refine__row--impact">
          {impactItems.map((item) => (
            <RefineItem key={item.icon} {...item} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default EbixRefine
