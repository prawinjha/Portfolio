import './IncRole.css'

const A = '/ebixinc/'

// "What I Did" 3 × 2 grid — Figma frame 609:48787.
const tasks = [
  { icon: 'role-search-check.svg', title: 'User Research & Analysis', text: 'Studied users, business goals and competitors to understand needs, pain points and opportunities.' },
  { icon: 'role-network.svg', title: 'Information Architecture', text: 'Defined a scalable structure that organizes industries, solutions, services and brands by user intent.' },
  { icon: 'role-route.svg', title: 'Experience Design', text: 'Designed intuitive user flow and journeys to help users discover, explore and engage with ease.' },
  { icon: 'role-component.svg', title: 'Ui Design & Design System', text: 'Created a modern, consistent visual language and reusable components to ensure scalability and coherence.' },
  { icon: 'role-monitor-smartphone.svg', title: 'Responsive Design', text: 'Designed a fully responsive experience optimized for desktop, tablet and mobile.' },
  { icon: 'role-users-round.svg', title: 'Stakeholder Collaboration', text: 'Worked closely with stakeholders, developers and content teams throughout the project.' },
]

// Challenge / Approach cards — Figma frame 613:48914.
const cards = [
  { icon: 'role-goal.svg', h: 47.9991, title: 'The Challenge', text: 'Ebix operates across multiple industries, products and brands. The existing website did not communicate the breadth of our ecosystem clearly, making it hard for users to find relevant solutions or take the next step.' },
  { icon: 'role-lightbulb.svg', h: 48, title: 'My Approach', text: 'I focused on user intent, information architecture and visual clarity to build a seamless journey from discovery to engagement — bringing the entire Ebix ecosystem together under one unified experience.' },
]

function IncRole() {
  return (
    <section className="ebix-section inc-role" aria-labelledby="inc-role-title">
      <div className="inc-role__intro">
        <h2 className="inc-role__title" id="inc-role-title">My Role</h2>
        <p className="inc-role__lead">
          I led the end-to-end UX/UI redesign of the Ebix corporate website. The goal was to simplify a complex enterprise ecosystem and create a clear, connected experience that helps diverse audiences understand, explore and engage with Ebix.
        </p>
      </div>

      <div className="inc-role__did">
        <h3 className="inc-role__subtitle">What I Did</h3>
        <ul className="inc-role__grid">
          {tasks.map(({ icon, title, text }) => (
            <li className="inc-role__item" key={title}>
              <img src={`${A}${icon}`} alt="" width={80} height={80} />
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="inc-role__cards">
        {cards.map(({ icon, h, title, text }) => (
          <article className="inc-role__card" key={title}>
            <img src={`${A}${icon}`} alt="" width={48} height={h} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default IncRole
