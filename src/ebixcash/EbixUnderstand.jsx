import './EbixUnderstand.css'

const A = '/ebixcash/'

// "What We Did" cards (325:1426)
const activities = [
  { icon: 'understand-message-square.svg', title: 'Stakeholder Interviews', text: 'Conducted structured conversations with business heads, product owners and key teams across all business units' },
  { icon: 'understand-target.svg', title: 'Aligned on Priorities', text: 'Captured business expectations, user needs, operational concerns and measures of success.' },
  { icon: 'understand-layers.svg', title: 'Synthesized Insights', text: 'Consolidated insights into key themes to guide design decisions.' },
  { icon: 'understand-lightbulb.svg', title: 'Defined Opportunities', text: 'Identified where a unified experience could create value for both users and the business.' },
]

// Matrix header (332:1770)
const services = [
  { icon: 'understand-money-transfer.svg', label: 'Money Transfer' },
  { icon: 'understand-flights.svg', label: 'Flights' },
  { icon: 'understand-hotels.svg', label: 'Hotels' },
  { icon: 'understand-forex.svg', label: 'Forex' },
  { icon: 'understand-insurance.svg', label: 'Insurance' },
  { icon: 'understand-bill-payments.svg', label: 'Bill Payments' },
  { icon: 'understand-recharge.svg', label: 'Recharge' },
]

// Matrix rows (332:1799) — one question per service, in header order.
const questionRows = [
  {
    label: 'Business Objectives',
    questions: ['What are your priorities?', 'What drives bookings?', 'What drives occupancy?', 'What drives transactions?', 'What drives policy sales?', 'What improves payments?', 'What drives recharges?'],
  },
  {
    label: 'User Needs',
    questions: ['What are your priorities?', 'What makes booking easy?', 'What makes users choose you?', 'What builds trust?', 'What simplifies purchase?', 'What makes payment effortless?', 'What makes recharge seamless?'],
  },
  {
    label: 'Current Challenges',
    questions: ['What are your priorities?', 'What prevents conversion?', 'What frustrates users?', 'Where is trust lost?', 'Where do users drop?', 'What causes failures?', 'What causes abandonment?'],
  },
  {
    label: 'Cross-sell Potential',
    questions: ['What are your priorities?', 'What can be offered next?', 'What complementary services exist?', 'What else can users need?', 'What can be bundled?', 'What other services fit?', 'What else can users discover?'],
  },
  {
    label: 'Success Metrics',
    questions: ['What are your priorities?', 'What KPIs matter?', 'Which metrics matter?', 'What defines success?', 'What indicates growth?', 'What defines improvement?', 'What indicates retention?'],
  },
]

// "01 — Understand Business Needs" — Figma frame 279:1251 (content 279:1252).
function EbixUnderstand() {
  return (
    <section className="ebix-section ebix-section--ruled ebix-understand" aria-labelledby="ebix-understand-title">
      {/* 279:1253 */}
      <div className="ebix-understand__intro">
        <h2 className="ebix-understand__title" id="ebix-understand-title">01 — Understand Business Needs</h2>
        <p className="ebix-understand__lead">
          We started by speaking with leadership and individual business teams to understand their goals, users, challenges, expectations, and measures of success. This created a shared foundation before moving into research and design.
        </p>
      </div>

      {/* 325:1424 */}
      <div className="ebix-understand__block">
        <h3 className="ebix-understand__subtitle">What We Did</h3>
        <ul className="ebix-understand__cards">
          {activities.map(({ icon, title, text }) => (
            <li className="ebix-understand__card" key={title}>
              <img src={`${A}${icon}`} alt="" width={60} height={60} />
              <div>
                <h4>{title}</h4>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* 332:1765 */}
      <div className="ebix-understand__questions">
        <div className="ebix-understand__questions-head">
          <h3 className="ebix-understand__subtitle">Key Interview Questions</h3>
          <p>We spoke with stakeholders from each business unit using a consistent set of questions to capture to capture their needs.</p>
        </div>

        <div className="ebix-understand__matrix-scroll" tabIndex={0} role="region" aria-label="Key interview questions by service">
          <table className="ebix-understand__matrix">
            <thead>
              <tr>
                <td className="ebix-understand__corner" />
                {services.map(({ icon, label }) => (
                  <th scope="col" key={label}>
                    <img src={`${A}${icon}`} alt="" width={60} height={60} />
                    <span>{label}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {questionRows.map(({ label, questions }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {questions.map((question, index) => (
                    <td key={services[index].label}>{question}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default EbixUnderstand
