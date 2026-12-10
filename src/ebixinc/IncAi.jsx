import './IncAi.css'

const A = '/ebixinc/'

// Cards of grid 675:47144. Figma spells "AI" as "Al" (lowercase L) in the
// "Al helped us" labels — rendered here as "AI".
const stages = [
  {
    icon: 'ai-research.svg',
    title: 'Research',
    text: 'Understand the business, industries, competitors and user landscape.',
    helped: ['Organize large volumes of information', 'Identify patterns across industries and solutions', 'Extract key insights and market signals'],
  },
  {
    icon: 'ai-define.svg',
    title: 'Define',
    text: 'Define business challenges, audience needs and success metrics.',
    helped: ['Synthesize research findings', 'Structure problems and opportunities', 'Build clear audience and journey frameworks'],
  },
  {
    icon: 'ai-ideate.svg',
    title: 'Ideate',
    text: 'Generate options across structure, navigation and content.',
    helped: ['Explore multiple information architectures', 'Evaluate navigation models', 'Generate content structures and taxonomies'],
  },
  {
    icon: 'ai-design.svg',
    title: 'Design',
    text: 'Translate strategy into layouts, components and visual direction.',
    helped: ['Accelerate visual exploration', 'Generate layout variations', 'Evaluate direction against best practices'],
  },
  {
    icon: 'ai-validate.svg',
    title: 'Validate',
    text: 'Validate usability, clarity and information hierarchy.',
    helped: ['AI-assisted heuristic reviews', 'Identify hierarchy and content gaps', 'Flag usability and accessibility issues'],
  },
  {
    icon: 'ai-refine.svg',
    title: 'Refine',
    text: 'Refine based on feedback, data and business priorities.',
    helped: ['Summarize feedback and prioritize improvements', 'Compare options and trade-offs', 'Act as a design-review partner'],
  },
]

function StageCard({ icon, title, text, helped }) {
  return (
    <li className="inc-ai__card">
      <div className="inc-ai__stage">
        <img className="inc-ai__icon" src={`${A}${icon}`} alt="" width="50" height="50" />
        <div className="inc-ai__copy">
          <h3 className="inc-ai__name">{title}</h3>
          <p className="inc-ai__text">{text}</p>
        </div>
      </div>
      <span className="inc-ai__divider" aria-hidden="true" />
      <div className="inc-ai__helped">
        <h4 className="inc-ai__label">AI helped us</h4>
        <ul className="inc-ai__list">
          {helped.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </li>
  )
}

// AI-Augmented Design (Figma frame 595:31260).
function IncAi() {
  return (
    <section className="ebix-section inc-ai" aria-labelledby="inc-ai-title">
      <h2 className="inc-ai__title" id="inc-ai-title">AI-Augmented Design</h2>
      <p className="inc-ai__intro">
        Throughout the Ebix website redesign, AI tools acted as force multipliers — helping us research faster, synthesize smarter and explore more possibilities.
      </p>
      <ul className="inc-ai__grid">
        {stages.map((stage) => (
          <StageCard key={stage.title} {...stage} />
        ))}
      </ul>
    </section>
  )
}

export default IncAi
