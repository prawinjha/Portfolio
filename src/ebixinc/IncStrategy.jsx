import './IncStrategy.css'

const A = '/ebixinc/'

// Design principles (646:45672). Figma labels the first card "O1" (letter O);
// rendered as "01" to match the other numbers.
const principles = [
  { num: '01', icon: 'strategy-briefcase.svg', title: 'Lead with the business', text: 'Explain Ebix before exposing its product depth.' },
  { num: '02', icon: 'strategy-target.svg', title: 'Organize by user intent', text: 'Users should enter through an industry, solution or business need.' },
  { num: '03', icon: 'strategy-layers.svg', title: 'Reveal complexity progressively', text: 'Don’t show everything at once. Guide users step by step.' },
  { num: '04', icon: 'strategy-component.svg', title: 'Build visual consistency', text: 'One Ebix experience across a diverse ecosystem.' },
]

// Design Strategy (646:45364)
function IncStrategy() {
  return (
    <section className="ebix-section inc-strategy" aria-labelledby="inc-strategy-title">
      <div className="inc-strategy__head">
        <h2 id="inc-strategy-title" className="inc-strategy__title">Design Strategy</h2>
        <div className="inc-strategy__lead">
          <h3 className="inc-strategy__subtitle">Simplify without oversimplifying</h3>
          <p className="inc-strategy__text">
            Our strategy is to create a clear, intuitive and connected experience that helps users quickly understand Ebix and find what matters to them.
          </p>
        </div>
      </div>

      <div className="inc-strategy__principles">
        <h3 className="inc-strategy__principles-title">Our Design Principles</h3>
        <ul className="inc-strategy__cards">
          {principles.map((p) => (
            <li key={p.num} className="inc-strategy__card">
              <span className="inc-strategy__num">{p.num}</span>
              <img src={`${A}${p.icon}`} width="100" height="100" alt="" />
              <div className="inc-strategy__card-copy">
                <h4 className="inc-strategy__card-title">{p.title}</h4>
                <p className="inc-strategy__card-text">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default IncStrategy
