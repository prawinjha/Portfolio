import './EdsGovernance.css'

const A = '/eds/'

// Step cards (956:65111) — tinted card, solid icon circle (part of the SVG), title + role.
const steps = [
  { icon: 'governance-contribute.svg', title: 'Contribute', text: 'Design / Dev', tint: '#f3f0fd' },
  { icon: 'governance-review.svg', title: 'Review', text: 'Design System Team', tint: '#e7f3fd' },
  { icon: 'governance-approve.svg', title: 'Approve', text: '(VP / Director)', tint: '#e6f7f3' },
  { icon: 'governance-release.svg', title: 'Release', text: '(Versioned)', tint: '#f0ecfd' },
]

// Checklist (956:65136).
const checklist = [
  'Clear ownership and roles',
  'Contribution and review workflows',
  'Naming conventions and standards',
  'Versioning and release management',
]

// "Governance & Contribution" (956:65105).
function EdsGovernance() {
  return (
    <section className="ebix-section eds-governance" aria-labelledby="eds-governance-title">
      <header className="eds-governance__head">
        <h2 id="eds-governance-title" className="eds-governance__title">Governance &amp; Contribution</h2>
        <p className="eds-governance__intro">
          A structured model to maintain quality, consistency and adoption across teams.
        </p>
      </header>

      <ol className="eds-governance__steps">
        {steps.map((step) => (
          <li key={step.title} className="eds-governance__step" style={{ backgroundColor: step.tint }}>
            <img className="eds-governance__icon" src={`${A}${step.icon}`} alt="" width="60" height="60" />
            <div className="eds-governance__copy">
              <h3 className="eds-governance__step-title">{step.title}</h3>
              <p className="eds-governance__step-text">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <ul className="eds-governance__checklist">
        {checklist.map((item) => (
          <li key={item} className="eds-governance__check">
            <img src={`${A}governance-check.svg`} alt="" width="20" height="20" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EdsGovernance
