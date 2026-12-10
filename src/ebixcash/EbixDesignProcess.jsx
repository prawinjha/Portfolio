import './EbixDesignProcess.css'

const A = '/ebixcash/'

// Six process steps (317:1225). `arrow` is the curved connector (317:1238 …
// 317:1267) drawn in the gap after the step; `arrowTop` is its Figma y offset.
const steps = [
  {
    icon: 'process-briefcase.svg',
    title: 'Understand Business Needs',
    text: 'Reached out to the Business head to understand the vision, objectives and what exactly the unified platform needed to achieve.',
    arrow: { file: 'process-arrow-1.svg', w: 25, h: 51, top: 195.75 },
  },
  {
    icon: 'process-user.svg',
    title: 'Engage Each Business Unit',
    text: 'Approached every business (Via, World Money, SmartClass, AHA Taxis, Indus, MilesSoftware and others) to understand their services, users, workflows and unique requirements in depth.',
    arrow: { file: 'process-arrow-2.svg', w: 25, h: 48, top: 197.72 },
  },
  {
    icon: 'process-search-check.svg',
    title: 'Discover Competitors & Users',
    text: 'Researched competitors and analyzed user behavior to identify core needs, gaps and opportunities.',
    arrow: { file: 'process-arrow-3.svg', w: 25, h: 20, top: 180.6 },
  },
  {
    icon: 'process-network.svg',
    title: 'Define Structure & Strategy',
    text: 'Defined information architecture, user journeys and content strategy to bring all services together under one umbrella.',
    arrow: { file: 'process-arrow-4.svg', w: 25, h: 27, top: 183.75 },
  },
  {
    icon: 'process-pen-tool.svg',
    title: 'Design & Validate',
    text: 'Created wireframes, visual designs and interactive prototypes. Validated with stakeholders abd users for feedback and alignment.',
    arrow: { file: 'process-arrow-5.svg', w: 25, h: 30, top: 179.72 },
  },
  {
    icon: 'process-rocket.svg',
    title: 'Refine & Deliver',
    text: 'Refined the experience based on feedback and delivered a scalable, consistent platform across website and mobile application.',
  },
]

// "My Design Process" — Figma group 317:1214.
function EbixDesignProcess() {
  return (
    <section className="ebix-section ebix-process" aria-labelledby="ebix-process-title">
      {/* Heading + "Our Approach" card (317:1215) */}
      <div className="ebix-process__head">
        <h2 className="ebix-process__title" id="ebix-process-title">My Design Process</h2>
        <div className="ebix-process__approach">
          <img className="ebix-process__approach-icon" src={`${A}process-target.svg`} alt="" width={120} height={120} />
          <span className="ebix-process__approach-rule" aria-hidden="true" />
          <div className="ebix-process__approach-copy">
            <h3>Our Approach</h3>
            <p>
              We worked closely with business leaders, individual business units and real users to unify all services under one brand and created a consistent, seamless experience across web and mobile.
            </p>
          </div>
        </div>
      </div>

      {/* Steps (317:1224) */}
      <ol className="ebix-process__steps">
        {steps.map(({ icon, title, text, arrow }) => (
          <li className="ebix-process__step" key={title}>
            <img className="ebix-process__step-icon" src={`${A}${icon}`} alt="" width={100} height={100} />
            <div className="ebix-process__step-copy">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            {arrow && (
              <img
                className="ebix-process__arrow"
                src={`${A}${arrow.file}`}
                alt=""
                width={arrow.w}
                height={arrow.h}
                style={{ top: `${arrow.top}px` }}
              />
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}

export default EbixDesignProcess
