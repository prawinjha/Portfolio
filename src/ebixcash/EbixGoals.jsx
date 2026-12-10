import './EbixGoals.css'

const A = '/ebixcash/'

// Goal columns — Figma 303:2888.
const goals = [
  { icon: 'goals-network.svg', title: 'Unify the Ecosystem', text: 'Bring all consumer and business services together under one unified EbixCash platform.' },
  { icon: 'goals-search-check.svg', title: 'Simplify Discovery', text: 'Make it easy for users to explore, understand and find the right service quickly.' },
  { icon: 'goals-pointer-click.svg', title: 'Drive Engagement', text: 'Increase user engagement and repeat usage across multiple services.' },
  { icon: 'goals-badge.svg', title: 'Strengthen Brand', text: 'Build a strong, consistent brand identity that communicates trust and reliability.' },
  { icon: 'goals-gauge.svg', title: 'Improve Efficiency', text: 'Reduce technology and operational overheads with a scalable, future-ready platform.' },
]

// Business Goals — Figma group 303:2877.
function EbixGoals() {
  return (
    <section className="ebix-section ebix-goals" aria-labelledby="ebix-goals-title">
      <div className="ebix-goals__top">
        <div className="ebix-goals__copy">
          <h2 className="ebix-goals__title" id="ebix-goals-title">Business Goals</h2>
          <div className="ebix-goals__text">
            <h3>One Ecosystem. One Brand. Limitless Possibilities.</h3>
            <p>
              Our goal was to unify diverse services, simplify experiences for users, and strengthen the EbixCash brand to
              drive engagement, growth and long-term value.
            </p>
          </div>
        </div>
        <div className="ebix-goals__art">
          <img src={`${A}goals-target.png`} alt="" width={466} height={311} />
        </div>
      </div>

      <ul className="ebix-goals__list">
        {goals.map(({ icon, title, text }) => (
          <li className="ebix-goals__item" key={title}>
            <img src={`${A}${icon}`} alt="" width={100} height={100} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EbixGoals
