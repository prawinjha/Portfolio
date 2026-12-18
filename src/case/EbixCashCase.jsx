import { CaseShell, Reel, Shot, StageRail } from './CaseParts'
import './EbixCashCase.css'

// EbixCash case study. Every line of copy comes from the previous case study page.

const A = '/ebixcash/'

// Logo slots keep the old page's crops: several source files carry padding or a second mark.
const brands = [
  ['challenge-logo-ebixcash-world-money.webp', 'EbixCash World Money', 38, [107.58, 163.27, -3.95, -20.63]],
  ['challenge-logo-smartclass.webp', 'Smartclass', 21],
  ['challenge-logo-aha-taxis.webp', 'AHA Taxis', 13],
  ['challenge-logo-mercury.webp', 'Mercury', 11, [120, 250.29, -10.71, -79.53]],
  ['challenge-logo-milessoft.webp', 'MilesSoft', 11],
  ['challenge-logo-indus.webp', 'Indus', 33, [172.39, 542.47, -36.62, -221.23]],
  ['challenge-logo-sasti.webp', 'Sasti Ticket', 29, [107.58, 130.96, -4.04, -14.72]],
  ['challenge-logo-via.webp', 'Via.com', 38],
  ['challenge-logo-lawson.webp', 'Lawson Travel', 29, [182.72, 100, 0, 0]],
  ['challenge-logo-routier.webp', 'Routier', 16, [306.18, 1081.82, -101.82, -460]],
  ['challenge-logo-ask-a-doctor.webp', 'Ask A Doctor 24x7', 13],
]

const unified = ['Money Transfer', 'Flights', 'Hotels', 'Bus Tickets', 'Forex', 'Insurance', 'Bill Payments', 'Recharge', 'Gift Cards', 'Ask a Doctor', 'FASTag', '…and more']

const challenges = [
  ['Fragmented digital presence', 'Multiple websites with different domains, brands and design languages caused a disconnected user experience.'],
  ['Inconsistent user experience', 'Every service had its own interface, navigation and journey, leading to confusion and learning curve for users.'],
  ['Low discoverability & cross-sell', 'Users focused only on the specific service website they knew, missing out on other relevant services within the ecosystem.'],
  ['No unified brand identity', 'Different brands created a fragmented perception and diluted the strength of the EbixCash umbrella brand.'],
  ['Maintenance overhead', 'Maintaining multiple websites increased cost, complexity and slowed down the ability to innovate and scale.'],
]

const goals = [
  ['Unify the ecosystem', 'Bring all consumer and business services together under one unified EbixCash platform.'],
  ['Simplify discovery', 'Make it easy for users to explore, understand and find the right service quickly.'],
  ['Drive engagement', 'Increase user engagement and repeat usage across multiple services.'],
  ['Strengthen brand', 'Build a strong, consistent brand identity that communicates trust and reliability.'],
  ['Improve efficiency', 'Reduce technology and operational overheads with a scalable, future-ready platform.'],
]

const stages = [
  { id: 'understand', label: 'Understand', title: 'Understand business needs', text: 'Reached out to the Business head to understand the vision, objectives and what exactly the unified platform needed to achieve.' },
  { id: 'engage', label: 'Engage', title: 'Engage each business unit', text: 'Approached every business (Via, World Money, SmartClass, AHA Taxis, Indus, MilesSoftware and others) to understand their services, users, workflows and unique requirements in depth.' },
  { id: 'discover', label: 'Discover', title: 'Discover competitors & users', text: 'Researched competitors and analyzed user behavior to identify core needs, gaps and opportunities.' },
  { id: 'define', label: 'Define', title: 'Define structure & strategy', text: 'Defined information architecture, user journeys and content strategy to bring all services together under one umbrella.' },
  { id: 'design', label: 'Design', title: 'Design & validate', text: 'Created wireframes, visual designs and interactive prototypes. Validated with stakeholders and users for feedback and alignment.' },
  { id: 'refine', label: 'Refine', title: 'Refine & deliver', text: 'Refined the experience based on feedback and delivered a scalable, consistent platform across website and mobile application.' },
]

const activities = [
  ['Stakeholder interviews', 'Conducted structured conversations with business heads, product owners and key teams across all business units.'],
  ['Aligned on priorities', 'Captured business expectations, user needs, operational concerns and measures of success.'],
  ['Synthesized insights', 'Consolidated insights into key themes to guide design decisions.'],
  ['Defined opportunities', 'Identified where a unified experience could create value for both users and the business.'],
]

const services = ['Money Transfer', 'Flights', 'Hotels', 'Forex', 'Insurance', 'Bill Payments', 'Recharge']

const questionRows = [
  ['Business objectives', ['What are your priorities?', 'What drives bookings?', 'What drives occupancy?', 'What drives transactions?', 'What drives policy sales?', 'What improves payments?', 'What drives recharges?']],
  ['User needs', ['What are your priorities?', 'What makes booking easy?', 'What makes users choose you?', 'What builds trust?', 'What simplifies purchase?', 'What makes payment effortless?', 'What makes recharge seamless?']],
  ['Current challenges', ['What are your priorities?', 'What prevents conversion?', 'What frustrates users?', 'Where is trust lost?', 'Where do users drop?', 'What causes failures?', 'What causes abandonment?']],
  ['Cross-sell potential', ['What are your priorities?', 'What can be offered next?', 'What complementary services exist?', 'What else can users need?', 'What can be bundled?', 'What other services fit?', 'What else can users discover?']],
  ['Success metrics', ['What are your priorities?', 'What KPIs matter?', 'Which metrics matter?', 'What defines success?', 'What indicates growth?', 'What defines improvement?', 'What indicates retention?']],
]

const engageSteps = [
  ['Stakeholder conversations', 'Understood business goals and challenges.'],
  ['Service deep dive', 'Mapped services, users and workflows.'],
  ['Experience mapping', 'Reviewed existing journeys and touch points.'],
  ['Identify synergies', 'Found overlaps and opportunities to connect services.'],
]

const ecosystem = ['EbixCash World Money', 'Ebix Smartclass', 'AHA Taxis', 'Mercury', 'MilesSoft', 'Indus', 'Sasti Ticket', 'Via.com', 'Lawson Travel', 'Routier', 'Ask A Doctor 24x7', '… and others']

// The old page repeated "Operations & support teams" as the Internal User's goal; that row is left out.
const personas = [
  { img: 'discover-persona-retail.webp', role: 'Retail User', summary: 'Individual using services for personal needs', rows: [['Goals', 'Easy access to multiple services'], ['Needs', 'Simple, trusted and quick experience'], ['Pain points', 'Multiple apps, repeated logins, confusing options']] },
  { img: 'discover-persona-business.webp', role: 'Business User', summary: 'SMEs & businesses using financial services', rows: [['Goals', 'Efficient collections, payouts and financial management'], ['Needs', 'Reliability, insights and control'], ['Pain points', 'Complex processes, scattered reports, limited visibility']] },
  { img: 'discover-persona-partner.webp', role: 'Channel Partner', summary: 'Agents/Partners serving customers', rows: [['Goals', 'Serve customers faster and grow business'], ['Needs', 'Easy tools, quick transactions, real-time status'], ['Pain points', 'Multiple systems, slow processes, inconsistent experience']] },
  { img: 'discover-persona-internal.webp', role: 'Internal User', summary: 'Operations & support teams', rows: [['Needs', 'Unified data, better tools and visibility'], ['Pain points', 'Siloed systems, manual work, context switching']] },
]

const competitors = ['Paytm', 'Google Pay', 'PhonePe', 'MobiKwik']
const parameters = [
  ['Service Breadth', [4, 4, 4, 2], 4],
  ['User Experience', [4, 3, 4, 3], 4],
  ['Trust & Security', [4, 3, 4, 3], 4],
  ['Cross Service Connectivity', [4, 4, 4, 3], 4],
]

const strategy = [
  ['User journey alignment', 'Aligned key journeys across personas to identify core flows and touchpoints.'],
  ['Service taxonomy', 'Grouped and organized services into clear categories for easy discovery.'],
  ['Information architecture', 'Designed scalable IA that connects services, content and transactions seamlessly.'],
  ['Navigation strategy', 'Created an intuitive navigation model for consistency across web and mobile.'],
  ['Cross-service experience', 'Enabled seamless movement across services with context and convenience.'],
]

const sitemap = [
  ['Explore', 'Discover all services and solutions', ['Popular Services', 'New & Featured', 'For You', 'Partner Ecosystem']],
  ['Services', 'Browse by category or need', [
    ['Payments', 'Pay, Collect, Payout'],
    ['Money Transfer', 'Domestic & International'],
    ['Foreign Exchange', 'Forex, Cards, Remittance'],
    ['Travel & Holidays', 'Flights, Hotels, Holidays'],
    ['Insurance', 'Life, Health, General'],
    ['Education', 'Fees, Learning'],
    ['Financial Services', 'Wealth & Asset Management'],
  ]],
  ['Transactions', 'Track, manage and history', ['All Transactions', 'Payment History', 'Transfer History', 'Refunds', 'Saved Beneficiaries', 'Scheduled Payments', 'Statements & Reports']],
  ['Offers', 'Deals, cashback and offers', ['All Offers', 'Cashback', 'Bank Offers', 'Partner Offers', 'Coupons', 'My Offers']],
  ['Support', 'Help, FAQs and contact support', ['Help Center', 'FAQs', 'Raise a Request', 'Track Request', 'Contact Us', 'Branches & Partners']],
  ['Profile', 'Manage account and preferences', ['My Profile', 'KYC & Verification', 'Payment Methods', 'Security Settings', 'Preferences', 'Logout']],
]

const approach = [
  ['Low-fidelity exploration', 'Explored multiple layouts and flows to solve key user journeys.'],
  ['High-fidelity design', 'Crafted clean, modern interfaces aligned to the EbixCash design system.'],
  ['Responsive experience', 'Consistent experience across web, tablet and mobile.'],
  ['Interactive prototype', 'Built interactive prototype for key flows and micro-interactions.'],
  ['Usability validation', 'Validated with users to refine flows, content and usability.'],
]

const webScreens = [
  ['validate-lofi-1.webp', 'Low-fidelity wireframe of the EbixCash home page', 'Low-fidelity wireframes · Home'],
  ['validate-lofi-2.webp', 'Low-fidelity wireframe of an EbixCash inner page', 'Low-fidelity wireframes · Inner page'],
  ['validate-web-home.webp', 'Hi-fidelity design of the EbixCash home page', 'Hi-fidelity wireframes (web) · Home'],
  ['validate-web-business.webp', 'Hi-fidelity design of the EbixCash for Business page', 'Hi-fidelity wireframes (web) · EbixCash for Business'],
]

const mobileScreens = [
  ['validate-mobile-181.webp', 'EbixCash app home screen', 'Home'],
  ['validate-mobile-184.webp', 'EbixCash app profile and QR screen', 'Profile and QR'],
  ['validate-mobile-186.webp', 'Recharge and bill payment screen', 'Recharge and bill payment'],
  ['validate-mobile-188.webp', 'Online forex store screen', 'Online forex store'],
  ['validate-mobile-185.webp', 'Add money to wallet screen', 'Add money to wallet'],
  ['validate-mobile-189.webp', 'Card verification code screen', 'Card verification code'],
]

const insights = [
  ['80%', 'Users found services easy to discover'],
  ['85%', 'Users found the experience clear & intuitive'],
  ['72%', 'Users completed key tasks faster than before'],
  ['Higher trust', 'Improved confidence in brand & platform'],
]

const refineSteps = [
  ['Feedback integration', 'Incorporated stakeholder and user feedback across key touch points.'],
  ['Usability improvements', 'Simplified flows, reduced friction and improved information clarity.'],
  ['Visual consistency', 'Unified components, typography, spacing and color usage.'],
  ['Quality assurance', 'Cross-browser, device and performance testing to ensure reliability.'],
  ['Final delivery', 'Production-ready handoff with assets, guidelines and documentation.'],
]

// The old page gave "Design System" the same line as "Feedback integration"; that copy-paste line is left out.
const handoff = [
  ['Design system', null],
  ['Documentation', 'Detailed documentation for uses, behavior and best practices.'],
  ['Developer handoff', 'Organized assets, specs and measurements for seamless development.'],
  ['Scalable foundation', 'Built for future growth with modular, reusable and flexible components.'],
  ['Post launch support', 'Ongoing support, monitoring and continuous improvement.'],
]

const impact = [
  ['Higher adoption', 'Increase in platform engagement'],
  ['Improved satisfaction', 'Better user satisfaction across key journeys'],
  ['Time saved', 'Reduced time to complete transactions'],
  ['More trust', 'Stronger trust and confidence in platform'],
  ['Scalable growth', 'A ready foundation to support future services'],
]

function StageHead({ id, n, title, children }) {
  return (
    <header className="cs-stage__head">
      <p className="cs-stage__n">Stage {n} of 6</p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="cs-stage__intro">{children}</p>
    </header>
  )
}

function Rating({ value }) {
  return (
    <span className="ec-dots" role="img" aria-label={`${value} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => <span key={i} className={i < value ? 'is-on' : undefined} />)}
    </span>
  )
}

function Flow({ items, label }) {
  return (
    <ol className="ec-flow" aria-label={label}>
      {items.map(([title, text]) => (
        <li key={title}><span className="ec-flow__dot" aria-hidden="true" /><h4>{title}</h4><p>{text}</p></li>
      ))}
    </ol>
  )
}

function Steps({ items, label }) {
  return (
    <ol className="ec-steps" aria-label={label}>
      {items.map(([title, text]) => <li key={title}><h4>{title}</h4><p>{text}</p></li>)}
    </ol>
  )
}

export default function EbixCashCase({ project }) {
  const details = [...project.details.slice(0, 4), ['Timeline', '4 months'], project.details[4]]

  return (
    <CaseShell slug="ebixcash">
      <section className="cs-hero" aria-labelledby="cs-title">
        <p className="cs-kicker"><a href="/#work">Selected work</a><span aria-hidden="true">/</span>EbixCash · Fintech · Web & mobile</p>
        <h1 id="cs-title">{project.title}</h1>
        <p className="cs-hero__intro">{project.intro}</p>
        <Shot slot="ebixcash" className="cs-hero__shot" eager />
      </section>

      <section className="cs-glance ec-glance" aria-labelledby="glance-title">
        <h2 id="glance-title">Project overview</h2>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="cs-about" aria-labelledby="about-title">
        <h2 id="about-title">About EbixCash</h2>
        <p className="cs-about__lead">
          EbixCash is a diverse <em>financial and technology ecosystem</em> bringing payments, travel, insurance, financial technology and consumer services together through a connected physical and digital network.
        </p>
        <div className="cs-about__more">
          <p>I worked on simplifying this diverse portfolio into a cohesive experience across web and mobile.</p>
          <dl className="ec-pair">
            <div><dt>One ecosystem</dt><dd>Diverse services unified under one platform.</dd></div>
            <div><dt>Two experiences</dt><dd>Tailored for discovery on web and action on mobile.</dd></div>
          </dl>
        </div>
      </section>

      <section className="cs-challenge" aria-labelledby="challenge-title">
        <div className="cs-challenge__head">
          <h2 id="challenge-title">The challenge</h2>
          <p>EbixCash had a wide range of consumer and business services, each running on separate websites with different brands, experiences and technology. The business needed all services brought together under one unified brand — EbixCash, creating a consistent and seamless experience for every user.</p>
        </div>
        <ol className="cs-challenge__list">
          {challenges.map(([title, body]) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>

      <section className="ec-shift" aria-labelledby="shift-title">
        <h2 id="shift-title">From many experiences to one unified platform</h2>
        <div className="ec-shift__grid">
          <div className="ec-shift__from">
            <h3 className="cs-sub"><span>From</span> Multiple websites, multiple brands</h3>
            <ul className="ec-logos">
              {brands.map(([file, name, h, crop]) => (
                <li key={file}>
                  <span className="ec-logos__slot" style={{ '--h': h }}>
                    <img
                      src={`${A}${file}`}
                      alt={name}
                      loading="lazy"
                      decoding="async"
                      style={crop ? { width: `${crop[0]}%`, height: `${crop[1]}%`, left: `${crop[2]}%`, top: `${crop[3]}%` } : undefined}
                    />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <span className="ec-shift__arrow" aria-hidden="true" />
          <div className="ec-shift__to">
            <h3 className="cs-sub"><span>To</span> One brand, one unified platform</h3>
            <p className="ec-shift__brand"><img src={`${A}logo.webp`} alt="EbixCash" width="212" height="63" loading="lazy" decoding="async" /></p>
            <ul className="cs-tags">
              {unified.map((s) => <li key={s}>{s}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-goals" aria-labelledby="goals-title">
        <div className="cs-goals__head">
          <h2 id="goals-title">Business goals</h2>
          <p><strong>One ecosystem. One brand. Limitless possibilities.</strong> Our goal was to unify diverse services, simplify experiences for users, and strengthen the EbixCash brand to drive engagement, growth and long-term value.</p>
        </div>
        <dl className="cs-goals__list">
          {goals.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="cs-route ec-route" aria-labelledby="route-title">
        <h2 id="route-title">My design process</h2>
        <p className="ec-route__lead">We worked closely with business leaders, individual business units and real users to unify all services under one brand and created a consistent, seamless experience across web and mobile.</p>
        <ol className="cs-route__line">
          {stages.map((s) => (
            <li key={s.id}><a href={`#${s.id}`}><span className="cs-route__dot" aria-hidden="true" />{s.label}</a></li>
          ))}
        </ol>
        <ol className="ec-route__notes">
          {stages.map((s) => <li key={s.id}><h3>{s.title}</h3><p>{s.text}</p></li>)}
        </ol>
      </section>

      <StageRail stages={stages} />

      {/* 1 Understand */}
      <section className="cs-stage" id="understand" aria-labelledby="understand-title">
        <StageHead id="understand" n={1} title="Understand business needs">
          We started by speaking with leadership and individual business teams to understand their goals, users, challenges, expectations, and measures of success. This created a shared foundation before moving into research and design.
        </StageHead>
        <h3 className="cs-sub">What we did</h3>
        <dl className="ec-cards">
          {activities.map(([title, body]) => <div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}
        </dl>

        <div className="ec-block">
          <h3 className="cs-sub">Key interview questions</h3>
          <p className="ec-block__lead">We spoke with stakeholders from each business unit using a consistent set of questions to capture their needs.</p>
          <p className="ec-hint">Swipe to see all seven services</p>
          <div className="ec-scroll" tabIndex={0} role="region" aria-label="Key interview questions by service, scrollable">
            <table className="ec-matrix">
              <thead>
                <tr><td />{services.map((s) => <th scope="col" key={s}>{s}</th>)}</tr>
              </thead>
              <tbody>
                {questionRows.map(([label, qs]) => (
                  <tr key={label}><th scope="row">{label}</th>{qs.map((q, i) => <td key={services[i]}>{q}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 2 Engage */}
      <section className="cs-stage cs-stage--alt" id="engage" aria-labelledby="engage-title">
        <StageHead id="engage" n={2} title="Engage each business unit">
          I collaborated with each business unit to understand their services, users and workflows before bringing them under one EbixCash experience.
        </StageHead>
        <h3 className="cs-sub">What I did</h3>
        <Flow items={engageSteps} label="What I did" />
        <div className="ec-block">
          <h3 className="cs-sub">Business ecosystem</h3>
          <ul className="ec-names">
            {ecosystem.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      </section>

      {/* 3 Discover */}
      <section className="cs-stage" id="discover" aria-labelledby="discover-title">
        <StageHead id="discover" n={3} title="Discover competitors & users">
          Researched competitors and deeply understood our users to uncover needs, pain points and opportunities for a unified experience.
        </StageHead>
        <h3 className="cs-sub">Key user personas</h3>
        <ul className="ec-personas">
          {personas.map((p) => (
            <li key={p.role}>
              <div className="ec-personas__who">
                <img src={`${A}${p.img}`} alt="" width="64" height="64" loading="lazy" decoding="async" />
                <div><h4>{p.role}</h4><p>{p.summary}</p></div>
              </div>
              <dl>
                {p.rows.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>

        <div className="ec-block">
          <h3 className="cs-sub">Competitors</h3>
          <p className="ec-hint">Swipe to compare all five</p>
          <div className="ec-scroll" tabIndex={0} role="region" aria-label="Competitor comparison, scrollable">
            <table className="ec-compare">
              <thead>
                <tr>
                  <th scope="col">Parameters</th>
                  {competitors.map((c) => <th scope="col" key={c}>{c}</th>)}
                  <th scope="col" className="ec-compare__us">EbixCash opportunity</th>
                </tr>
              </thead>
              <tbody>
                {parameters.map(([label, ratings, ours]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {ratings.map((v, i) => <td key={competitors[i]}><Rating value={v} /></td>)}
                    <td className="ec-compare__us"><Rating value={ours} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4 Define */}
      <section className="cs-stage cs-stage--alt" id="define" aria-labelledby="define-title">
        <StageHead id="define" n={4} title="Define structure & strategy">
          Translating insights into a unified information architecture, service structure and navigation strategy that connects multiple businesses under one seamless experience.
        </StageHead>
        <p className="cs-purpose ec-intent"><span>Our design intent</span> One platform. Multiple services. Simple to discover. Easy to use. Built to grow.</p>
        <Steps items={strategy} label="Structure and strategy" />

        <div className="cs-sitemap ec-sitemap" aria-label="EbixCash sitemap">
          <p className="cs-sitemap__root"><span>EbixCash</span></p>
          <ul className="cs-sitemap__branches">
            {sitemap.map(([title, text, items]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p className="ec-sitemap__text">{text}</p>
                <ul>
                  {items.map((item) => (Array.isArray(item)
                    ? <li key={item[0]}><strong>{item[0]}</strong> <span>{item[1]}</span></li>
                    : <li key={item}>{item}</li>))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 Design & validate */}
      <section className="cs-stage" id="design" aria-labelledby="design-title">
        <StageHead id="design" n={5} title="Design & validate">
          Designed, prototyped and validated the unified EbixCash experience across web and mobile to ensure usability, consistency and trust.
        </StageHead>
        <h3 className="cs-sub">Our design approach</h3>
        <Steps items={approach} label="Our design approach" />

        <div className="ec-block ec-reels">
          {webScreens.map(([src, alt, caption]) => (
            <Reel key={src} kind="desktop" src={`${A}${src}`} alt={alt} caption={caption} />
          ))}
        </div>

        <div className="ec-block">
          <h3 className="cs-sub">Hi-fidelity wireframes (mobile application)</h3>
          <div className="cs-reels__phones ec-phones">
            {mobileScreens.map(([src, alt, caption]) => (
              <Reel key={src} kind="phone" src={`${A}${src}`} alt={alt} caption={caption} />
            ))}
          </div>
        </div>

        <div className="ec-block">
          <h3 className="cs-sub">Validation insights</h3>
          <dl className="cs-metrics ec-metrics">
            {insights.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd className={value.endsWith('%') ? undefined : 'ec-metrics__word'}>{value}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      {/* 6 Refine */}
      <section className="cs-stage cs-stage--alt" id="refine" aria-labelledby="refine-title">
        <StageHead id="refine" n={6} title="Refine & deliver">
          Based on continuous feedback and rigorous testing, we refined the experience to ensure consistency, performance and scalability before delivering a production-ready solution.
        </StageHead>
        <h3 className="cs-sub">How we refined</h3>
        <Flow items={refineSteps} label="How we refined" />

        <div className="ec-block ec-handoff">
          <h3>Design system &amp; handoff</h3>
          <dl>
            {handoff.map(([title, text]) => <div key={title}><dt>{title}</dt>{text && <dd>{text}</dd>}</div>)}
          </dl>
        </div>

        <div className="ec-block">
          <h3 className="cs-sub">Impact &amp; outcomes</h3>
          <dl className="ec-impact">
            {impact.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="ec-takeaway" aria-labelledby="takeaway-title">
        <h2 id="takeaway-title">The final takeaway</h2>
        <p className="ec-takeaway__text">
          EbixCash was more than a platform consolidation exercise. It was an exercise in understanding <em>how different businesses, services and user needs could coexist within one meaningful ecosystem</em>.
        </p>
        <blockquote className="ec-takeaway__quote">
          <p>“The biggest design challenge wasn’t creating more screens — it was creating one experience that could make many businesses feel like one.”</p>
        </blockquote>
      </section>
    </CaseShell>
  )
}
