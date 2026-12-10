import './IncHomepage.css'

const A = '/ebixinc/'

// Annotation callouts (657:45938) — icon tiles are the Figma lucide frames incl. their circle.
const callouts = [
  { icon: 'homepage-icon-badge-check.svg', title: 'Clear Value Proposition', text: 'Communicates who we are and the value we create.' },
  { icon: 'homepage-icon-compass.svg', title: 'Explore by What Matters', text: 'Users can enter through Solutions, Services or Industries.' },
  { icon: 'homepage-icon-chart.svg', title: 'Proof of impact', text: 'Key numbers build credibility and showcase global scale.' },
  { icon: 'homepage-icon-newspaper.svg', title: 'Latest Insights', text: 'Thought leadership, case studies and news — easily accessible.' },
]

// Elbowed dashed connectors (657:45970 / 45975 / 45980 / 45985), in content-frame
// coordinates (1132 × 2200.66). Each starts at the right edge of a callout paragraph,
// turns with a 24px radius and ends in an equilateral arrow pointing at the screenshot.
const R = 24
function elbow(x0, y0, xm, y1, x1) {
  const dir = y1 < y0 ? -1 : 1
  return [
    `M${x0} ${y0}`,
    `H${xm - R}`,
    `A${R} ${R} 0 0 ${dir > 0 ? 1 : 0} ${xm} ${y0 + dir * R}`,
    `V${y1 - dir * R}`,
    `A${R} ${R} 0 0 ${dir > 0 ? 0 : 1} ${xm + R} ${y1}`,
    `H${x1 - 8}`,
  ].join(' ')
}

const connectors = [
  { d: elbow(305.5, 393, 353, 193.52, 400.5), tip: [400.5, 193.52] },
  { d: elbow(305.5, 635, 370, 740.1, 437.46), tip: [437.46, 740.1] },
  { d: elbow(305.5, 847, 614.5, 380.89, 707.55), tip: [707.55, 380.89] },
  { d: elbow(305.5, 1059, 353, 1447.95, 400.5), tip: [400.5, 1447.95] },
]

function Connectors() {
  return (
    <svg
      className="inc-homepage__connectors"
      width="1132"
      height="2201"
      viewBox="0 0 1132 2201"
      fill="none"
      aria-hidden="true"
    >
      {connectors.map(({ d, tip: [x, y] }) => (
        <g key={d}>
          <path d={d} className="inc-homepage__line" />
          <path d={`M${x} ${y} L${x - 9.2} ${y - 4.8} L${x - 9.2} ${y + 4.8} Z`} className="inc-homepage__arrow" />
        </g>
      ))}
    </svg>
  )
}

// Homepage Experience (657:45897 → content 657:45898).
function IncHomepage() {
  return (
    <section className="ebix-section inc-homepage" aria-labelledby="inc-homepage-title">
      <div className="inc-homepage__frame">
        <div className="inc-homepage__copy">
          <header className="inc-homepage__intro">
            <h2 id="inc-homepage-title" className="inc-homepage__title">Homepage Experience</h2>
            <div className="inc-homepage__lede">
              <h3>Simplify without oversimplifying</h3>
              <p>
                Our strategy is to create a clear, intuitive and connected experience that helps users quickly
                understand Ebix and find what matters to them.
              </p>
            </div>
          </header>

          <ul className="inc-homepage__callouts">
            {callouts.map((c) => (
              <li key={c.title} className="inc-homepage__callout">
                <img src={`${A}${c.icon}`} alt="" width="100" height="100" />
                <div>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* home 1 (657:45935) — full-length homepage design */}
        <figure className="inc-homepage__screen">
          <img
            src={`${A}homepage-screen.jpg`}
            alt="Redesigned Ebix homepage, full length"
            width="1355"
            height="4096"
            loading="lazy"
            decoding="async"
          />
        </figure>

        <Connectors />
      </div>
    </section>
  )
}

export default IncHomepage
