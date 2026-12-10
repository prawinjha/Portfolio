import './EdsArchitecture.css'

const A = '/eds/'

// Figma "EDS Architecture" (956:64860).
// Domain cards (956:64869) — icon sizes are the Figma frame sizes.
const domains = [
  { icon: 'arch-shield-check.svg', label: 'Insurance', w: 48, h: 48.0067 },
  { icon: 'arch-shield-exclamation-point.svg', label: 'Risk', w: 48, h: 48.0067 },
  { icon: 'arch-heart-pulse.svg', label: 'Health', w: 48, h: 46.0317 },
  { icon: 'arch-credit-card.svg', label: 'Payment', w: 48, h: 48 },
  { icon: 'arch-landmark.svg', label: 'Financial', w: 48.002, h: 47.999 },
  { icon: 'arch-plane.svg', label: 'travel', w: 48.375, h: 48.375 },
]

// Layer stack (956:64908), top to bottom.
const layers = [
  { icon: 'arch-workflow.svg', title: 'Patterns', text: 'Repeatable user workflows.', tint: '#f3f0fd' },
  { icon: 'arch-component.svg', title: 'Components', text: 'Reusable UI building blocks.', tint: '#e7f3fd' },
  { icon: 'arch-variable.svg', title: 'Design Tokens', text: 'Primitive → semantic.', tint: '#e6f7f3' },
  { icon: 'principles-layers.svg', title: 'Foundations', text: 'Color, type, spacing.', tint: '#f0ecfd' },
]

// Group 10520 (956:64900): drops from each domain card into one bus line.
const dropX = [1, 194, 387, 582, 771, 960]

function DomainConnectors() {
  return (
    <svg className="eds-arch__bus" width="961" height="60" viewBox="0 0 961 60" fill="none" aria-hidden="true">
      <line x1="0" y1="59" x2="961" y2="59" stroke="#5920DC" strokeWidth="2" />
      {dropX.map((x) => (
        <line key={x} x1={x} y1="0" x2={x} y2="60" stroke="#5920DC" strokeWidth="2" />
      ))}
    </svg>
  )
}

// Arrow 1 (956:64909): 608px spine behind the stack, arrowhead pointing up into the bus.
function StackArrow() {
  return (
    <svg className="eds-arch__arrow" width="14.7279" height="609" viewBox="0 0 14.7279 609" fill="none" aria-hidden="true">
      <path
        transform="translate(14.7279 0) rotate(90)"
        d="M1 7.36396V8.36396H609V7.36396V6.36396H1V7.36396ZM0.292893 6.65685C-0.0976311 7.04738 -0.0976311 7.68054 0.292893 8.07107L6.65685 14.435C7.04738 14.8256 7.68054 14.8256 8.07107 14.435C8.46159 14.0445 8.46159 13.4113 8.07107 13.0208L2.41421 7.36396L8.07107 1.70711C8.46159 1.31658 8.46159 0.683418 8.07107 0.292893C7.68054 -0.097631 7.04738 -0.097631 6.65685 0.292893L0.292893 6.65685Z"
        fill="#7C3AED"
      />
    </svg>
  )
}

function EdsArchitecture() {
  return (
    <section className="ebix-section eds-arch" aria-labelledby="eds-arch-title">
      <div className="eds-arch__copy">
        <h2 className="eds-arch__title" id="eds-arch-title">EDS Architecture</h2>
        <p className="eds-arch__lead">A shared foundation connects design decisions to product experiences.</p>
      </div>

      <div className="eds-arch__diagram">
        <div className="eds-arch__top">
          <ul className="eds-arch__domains">
            {domains.map(({ icon, label, w, h }) => (
              <li className="eds-arch__domain" key={label}>
                <img src={`${A}${icon}`} alt="" width={w} height={h} />
                <h3>{label}</h3>
              </li>
            ))}
          </ul>
          <DomainConnectors />
        </div>

        <div className="eds-arch__stack">
          <StackArrow />
          <span className="eds-arch__spine" aria-hidden="true" />
          <ol className="eds-arch__layers">
            {layers.map(({ icon, title, text, tint }) => (
              <li className="eds-arch__layer" key={title} style={{ background: tint }}>
                <img src={`${A}${icon}`} alt="" width={60} height={60} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default EdsArchitecture
