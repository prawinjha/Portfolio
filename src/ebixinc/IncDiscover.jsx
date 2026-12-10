import './IncDiscover.css'

const A = '/ebixinc/'

// "What I Explored" cards (635:44518). Titles keep the Figma line breaks.
const explored = [
  {
    icon: 'discover-briefcase.svg',
    title: ['Business', 'Deep Dive'],
    points: ['Understood Ebix’s mission, vision and value proposition', 'Mapped industries, solutions, products and brands'],
  },
  {
    icon: 'discover-users.svg',
    title: ['User & Stakeholder Research'],
    points: ['Identified key user grouped and their goals.', 'Studied decision journeys and information needs'],
  },
  {
    icon: 'discover-compare.svg',
    title: ['Competitor & Benchmarking'],
    points: ['Analyzed enterprise tech websites', 'Identified strengths, gaps and experience patterns'],
  },
  {
    icon: 'discover-file-search.svg',
    title: ['Content & IA', 'Audit'],
    points: ['Audited existing content and structure', 'Identified overlaps, gaps and outdated information'],
  },
  {
    icon: 'discover-route.svg',
    title: ['Journey & Experience Mapping'],
    points: ['Mapped current user journeys', 'Identified friction points and drop-offs'],
  },
]

// Discover (Figma 630:44334). The #f8fafc band and 100px padding come from the page shell.
function IncDiscover() {
  return (
    <section className="ebix-section inc-discover" aria-labelledby="inc-discover-title">
      {/* 630:44335 */}
      <div className="inc-discover__intro">
        <img className="inc-discover__art" src={`${A}discover-magnifier.png`} alt="" width={420} height={280} />
        <div className="inc-discover__copy">
          <h2 className="inc-discover__title" id="inc-discover-title">Discover</h2>
          <div className="inc-discover__lead">
            <h3>Discovering Clarity in Complexity</h3>
            <p>
              I Started by deeply understanding Ebix — its business, ecosystem, users and content - to uncover the right opportunities and define the experience direction.
            </p>
          </div>
        </div>
      </div>

      {/* 635:44516 */}
      <div className="inc-discover__explored">
        <h3 className="inc-discover__subtitle">What I Explored</h3>
        <ul className="inc-discover__cards">
          {explored.map(({ icon, title, points }) => (
            <li className="inc-discover__card" key={icon}>
              <img src={`${A}${icon}`} alt="" width={100} height={100} />
              <h4>
                {title.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h4>
              <ul className="inc-discover__points">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default IncDiscover
