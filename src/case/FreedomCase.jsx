import { CaseShell, Reel, Shot, StageRail } from './CaseParts'
import './FreedomCase.css'

// Freedom case study. Every line of copy comes from the previous case study page.

const modes = [
  ['Chat', 'Talk freely'],
  ['Audio', 'Speak your mind'],
  ['Video', 'Face to face'],
  ['Book', 'Easy scheduling'],
]

const role = [
  ['My role', 'Product Designer / UX Designer'],
  ['Platforms', 'Mobile — iOS & Android'],
  ['Team size', '7 Members (Product-1, Designers-2, Dev-2, QA-1, PM-1)'],
  ['Timeline', '6 Months'],
  ['Status', 'Designed, not launched yet'],
]

const stages = [
  { id: 'understand', label: 'Understand' },
  { id: 'identify', label: 'Identify' },
  { id: 'discover', label: 'Discover' },
  { id: 'define', label: 'Define' },
  { id: 'ideate', label: 'Ideate' },
  { id: 'design', label: 'Design' },
]

const objectives = [
  'Make therapy accessible, private and structured.',
  'Provide counsellors with easy-to-use tools.',
  'Enable transparency in pricing, availability and quality.',
]

const offerings = [
  'Discover trusted counsellors',
  'Consult via chat, audio or video',
  'Book appointments easily',
  'Session notes & history',
  'Secure payments with multiple options',
  'Feedback & ratings for quality care',
]

const stakeholders = [
  ['Clients / Counselling Seekers', 'Find support and feel better'],
  ['Counsellors / Therapists', 'Manage practice and grow impact'],
  ['Admin Team', 'Ensure quality, safety and operations'],
]

const challenges = [
  ['Finding the Right Counsellor', 'Users struggle to discover relevant counsellors based on specialization, language, rating and price.'],
  ['Booking Friction', 'Complex steps in selecting slots, choosing session type and making payment cause drop-offs.'],
  ['Multiple Consultation Modes', 'Users need a seamless experience across chat, audio and video sessions.'],
  ['Continuity & Engagement', 'Maintaining history, notes, follow-ups and feedback is essential for ongoing care.'],
]

const research = [
  ['Surveys', '120+ responses from counselling seekers'],
  ['User Interviews', 'In-depth conversations with 15+ users'],
  ['Competitor Analysis', 'Studied 8+ mental health apps & platforms'],
]

const personas = [
  { name: 'Ankit, 28', role: 'Working Professional', image: '/freedom/persona-ankit.webp', needs: 'Stress management, anxiety support', pain: 'Busy schedule, limited time, hard to find right expert' },
  { name: 'Priya, 32', role: 'New Mother', image: '/freedom/persona-priya.webp', needs: 'Emotional support, postpartum guidance', pain: 'Overwhelmed, needs privacy, judgment concerns' },
  { name: 'Ramesh, 45', role: 'Family Person', image: '/freedom/persona-ramesh.webp', needs: 'Relationship & family counselling', pain: 'Unsure where to start, cost transparency' },
]

const journeyStages = [
  ['Discovery', 'Find the right counsellor'],
  ['Booking', 'Choose & schedule session'],
  ['Consultation', 'Connect & get support'],
  ['Feedback', 'Share feedback & continue care'],
]

const journeyRows = [
  ['User actions', [
    ['Explore counsellors', 'View profiles, reviews & fees', 'Shortlist preferred counsellor'],
    ['Select date & time', 'Choose session type (Chat/audio/video)', 'Make payment & confirm booking'],
    ['Join session', 'Communicate & share', 'Receive support & guidance'],
    ['Rate the session', 'Share feedback', 'View session notes & book again'],
  ]],
  ['Touchpoints', [
    ['Home', 'Search', 'Counsellor Profile', 'Review'],
    ['Calendar', 'Session Type', 'Payment', 'Confirmation'],
    ['Chat', 'Audio Call', 'Video Call', 'In-session Tools'],
    ['Feedback', 'Session Notes', 'History', 'Reminders'],
  ]],
  ['User needs', [
    ['Find trusted & verified counsellors', 'Clear info on expertise, approach & fees'],
    ['Easy scheduling', 'Multiple payment options', 'Instant confirmation'],
    ['Safe, private & seamless experience', 'Effective communication', 'Feeling heard & supported'],
    ['Share feedback easily', 'Access session history', 'Continue the journey'],
  ]],
  ['Pain points', [
    ['Too many choices, hard to decide', 'Unclear information or fake reviews'],
    ['Limited availability', 'Complicated booking flow', 'Payment failures or doubts'],
    ['Technical issues', 'Privacy concerns', 'Hard to express feelings'],
    ['No structured feedback', 'Hard to track sessions', 'No follow-up reminders'],
  ]],
  ['Opportunities', [
    ['Smart filters & recommendations', 'Verified badges & real reviews', 'Transparent info & pricing'],
    ['Real-time availability', 'Save & manage payment methods', 'Smooth, simple booking flow'],
    ['Stable, high-quality calls', 'In-session tools & resources', 'Build trust & emotional safety'],
    ['Quick rating & feedback', 'Session notes & history', 'Reminders & next steps'],
  ]],
]

const sitemap = [
  ['Search Counsellors', ['Specialization', 'Language', 'Rating', 'Pricing']],
  ['Counsellor Profile', ['About', 'Experience', 'Languages', 'Rating', 'Fee', 'Availability']],
  ['Book Appointment', ['Date', 'Time', 'Chat', 'Audio', 'Video']],
  ['My Appointment', ['Upcoming', 'Past']],
  ['Consultation', ['Video', 'Audio', 'Chat']],
  ['Session History', ['Previous Sessions', 'Notes', 'Exercise / Prescription']],
  ['Profile', ['Account', 'Payments', 'Settings']],
]

const approach = [
  'Understand user needs and pain points',
  'Brainstorm collaboratively with diverse perspectives',
  'Prioritize ideas based on impact and feasibility',
  'Validate ideas with users and iterate',
]

const features = [
  ['Smart Counsellor Match', 'AI-powered recommendations based on needs, preferences and session history.'],
  ['Flexible Booking', 'Real-time availability, easy scheduling and multiple consultation modes.'],
  ['Safe & Private', 'End-to-end encryption, secure data handling and privacy-first experience.'],
  ['In-session Support Tools', 'Exercise, mood tracker, notes and resources to support progress during sessions.'],
  ['Follow-up & Reminders', 'Smart reminders for sessions, exercises and therapist follow-ups.'],
  ['Progress Insights', 'Track emotional wellbeing with insights and session summaries.'],
]

const wireframes = [
  ['/freedom/wireframe-01.webp', 'Low-fidelity home and plan wireframe', 'Home and plan'],
  ['/freedom/wireframe-02.webp', 'Low-fidelity appointment and session type wireframe', 'Appointment and session type'],
  ['/freedom/wireframe-03.webp', 'Low-fidelity booking flow wireframe', 'Booking flow'],
  ['/freedom/wireframe-04.webp', 'Low-fidelity discover screen wireframe', 'Discover'],
  ['/freedom/wireframe-05.webp', 'Low-fidelity counsellor search wireframe', 'Counsellor search'],
  ['/freedom/wireframe-06.webp', 'Low-fidelity session and consultation wireframe', 'Session and consultation'],
  ['/freedom/wireframe-07.webp', 'Low-fidelity profile and preferences wireframe', 'Profile and preferences'],
  ['/freedom/wireframe-08.webp', 'Low-fidelity session summary wireframe', 'Session summary'],
]

const screens = [
  ['/freedom/screen-dashboard.webp', 'Freedom app dashboard high-fidelity design', 'Dashboard'],
  ['/freedom/screen-discover.webp', 'Freedom app discover services high-fidelity design', 'Discover Services'],
  ['/freedom/screen-session-details.webp', 'Freedom app session details high-fidelity design', 'Session Details'],
  ['/freedom/screen-session-summary.webp', 'Freedom app session summary high-fidelity design', 'Session Summary'],
  ['/freedom/screen-user-profile.webp', 'Freedom app user profile high-fidelity design', 'User Profile'],
  ['/freedom/screen-booking-counsellor.webp', 'Freedom app counsellor booking high-fidelity design', 'Booking Counsellor'],
  ['/freedom/screen-counsellor-profile.webp', 'Freedom app counsellor profile high-fidelity design', 'Counsellor Profile'],
]

const coreScreens = [
  ['/freedom/screen-core-offering.webp', 'Choose a category'],
  ['/freedom/screen-core-offering-01.webp', 'Career counselling'],
  ['/freedom/screen-core-offering-04.webp', 'Workplace counselling'],
  ['/freedom/screen-core-offering-02.webp', 'Mental health counselling'],
  ['/freedom/screen-core-offering-05.webp', 'People counselling'],
  ['/freedom/screen-core-offering-03.webp', 'Relationship counselling'],
  ['/freedom/screen-core-offering-06.webp', 'Workplace counselling, green theme'],
]

const principles = [
  ['Calm & Soothing', 'Soft colors and gentle visuals to reduce stress.'],
  ['Trust & Safety', 'Clean layouts and secure feel to build confidence.'],
  ['Clarity & Simplicity', 'Clear hierarchy and spacing for effortless navigation.'],
  ['Consistency', 'Unified components and patterns across the app.'],
  ['Empathy & Connection', 'Human-centered design that feels warm and supportive.'],
]

const handoff = [
  ['Alignment', 'Reviewed requirements, user flows and technical constraints with the team.'],
  ['Documentation', 'Provided clear specs, behaviours, content rules and interaction guidelines.'],
  ['Developer Handoff', 'Shared design system, assets, and components specs in Figma.'],
  ['QA & Support', 'Collaborated during development, QA and after release for refinements.'],
]

const assets = ['Design System', 'Component Library', 'UI Screens', 'Prototype', 'Specs & Annotations', 'Assets & Icons']

// Revenue's supporting metrics on the old page repeated Adoption's word for word, so they are left out
const targets = [
  { title: 'Adoption', description: 'Counsellors onboarded in the first six months', target: '1,000+', detail: 'Counsellors onboarded', supporting: ['New counsellor sign-ups / month', 'Counsellor approval turnaround time'] },
  { title: 'Engagement', description: 'Average sessions per active user / month', target: '2.5+', detail: 'Sessions per active user', supporting: ['Monthly active users', 'Average session duration'] },
  { title: 'Revenue', description: 'Monthly gross booking value', target: '₹50L+', detail: 'Monthly gross booking value', supporting: [] },
  { title: 'Retention', description: 'Percentage of clients booking repeat sessions', target: '35%+', detail: 'Repeat booking rate', supporting: ['Repeat clients / month', 'Churn rate'] },
]

const loop = [
  ['Track', 'Measure performance against targets'],
  ['Learn', 'Gain insights from user behaviour'],
  ['Iterate', 'Improve features and experience'],
  ['Grow', 'Scale impact and create value'],
]

const aiTools = [
  ['ChatGPT', 'Research, Content, Ideation'],
  ['Claude', 'Analyze, Summarization, Insights Generation'],
  ['Figma AI', 'UI Exploration, Content Ideas'],
  ['FigJam', 'Journey Mapping'],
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

export default function FreedomCase() {
  return (
    <CaseShell slug="freedom">
      <div className="cs-freedom">
        <section className="cs-hero" aria-labelledby="cs-title">
          <p className="cs-kicker"><a href="/#work">Selected work</a><span aria-hidden="true">/</span>Freedom · Mental health · Mobile</p>
          <h1 id="cs-title">Get Paramarsh. Feel Free.</h1>
          <p className="cs-hero__intro">
            Freedom App is a mobile-first counselling platform designed to connect people with licensed counsellors and therapists through chat, audio and video consultations.
          </p>
          <dl className="fr-modes" aria-label="Ways to get support">
            {modes.map(([title, detail]) => (
              <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
            ))}
          </dl>
          <Shot slot="freedom" className="cs-hero__shot" eager />
        </section>

        <section className="cs-glance" aria-labelledby="glance-title">
          <h2 id="glance-title">Project overview</h2>
          <dl>
            {role.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </section>

        <section className="cs-about" aria-labelledby="about-title">
          <h2 id="about-title">About my role</h2>
          <p className="cs-about__lead">
            I led the end-to-end UX design of Freedom App, a <em>mobile-first counselling platform</em> that connects people with trusted therapists for guidance, support and better mental well-being.
          </p>
          <div className="cs-about__more">
            <p><strong className="fr-strong">My design mission.</strong> To design a simple, empathetic and trustworthy experience that makes counselling accessible, private and effective for everyone.</p>
          </div>
        </section>

        <section className="cs-route" aria-labelledby="route-title">
          <h2 id="route-title">My design process</h2>
          <ol className="cs-route__line">
            {stages.map((s) => (
              <li key={s.id}><a href={`#${s.id}`}><span className="cs-route__dot" aria-hidden="true" />{s.label}</a></li>
            ))}
          </ol>
        </section>

        <StageRail stages={stages} />

        {/* 1 Understand */}
        <section className="cs-stage" id="understand" aria-labelledby="understand-title">
          <StageHead id="understand" n={1} title="Understand the business">
            The initial requirement was not simply to build a consultation app. The platform needed to create a trustworthy bridge between clients and qualified counsellors while also giving counsellors and administrators the tools to operate the service effectively.
          </StageHead>
          <div className="cs-understand">
            <div>
              <h3 className="cs-sub">Objectives</h3>
              <ol className="cs-questions">
                {objectives.map((o) => <li key={o}>{o}</li>)}
              </ol>
            </div>
            <div>
              <h3 className="cs-sub">Core offerings</h3>
              <ul className="cs-deliverables">
                {offerings.map((o) => <li key={o}>{o}</li>)}
              </ul>
            </div>
          </div>
          <h3 className="cs-sub fr-gap">Stakeholders</h3>
          <dl className="fr-trio">
            {stakeholders.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </section>

        {/* 2 Identify (dark) */}
        <section className="cs-stage fr-dark" id="identify" aria-labelledby="identify-title">
          <StageHead id="identify" n={2} title="Identify the core challenge">
            Users often felt overwhelmed while searching for the right counsellor, unsure about trust, availability, cost and the consultation experience. Freedom App aims to remove these barriers and make every step simple, clear and reassuring.
          </StageHead>
          <div className="fr-challenges">
            <h3>Key challenges</h3>
            <ol className="cs-challenge__list">
              {challenges.map(([title, body]) => (
                <li key={title}><h4>{title}</h4><p>{body}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* 3 Discover */}
        <section className="cs-stage cs-stage--alt" id="discover" aria-labelledby="discover-title">
          <StageHead id="discover" n={3} title="Discover users & their needs">
            We conducted user research through surveys, interviews and competitor analysis to understand the real needs, pain points and expectations of people seeking mental health support.
          </StageHead>

          <h3 className="cs-sub">Research method</h3>
          <dl className="fr-trio">
            {research.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>

          <h3 className="cs-sub fr-gap">User personas</h3>
          <ul className="fr-personas">
            {personas.map((p) => (
              <li key={p.name}>
                <div className="fr-personas__who">
                  <img src={p.image} alt="" width={160} height={160} loading="lazy" decoding="async" />
                  <div>
                    <p className="fr-personas__name">{p.name}</p>
                    <p className="fr-personas__role">{p.role}</p>
                  </div>
                </div>
                <dl>
                  <div><dt>Needs</dt><dd>{p.needs}</dd></div>
                  <div><dt>Pain points</dt><dd>{p.pain}</dd></div>
                </dl>
              </li>
            ))}
          </ul>

          <div className="cs-journey" aria-labelledby="journey-title">
            <h3 className="cs-sub" id="journey-title">Map the user journey</h3>
            <p className="fr-journey__lead">We mapped the end-to-end journey of users to understand their actions, emotions and needs at every step.</p>
            <p className="cs-journey__hint">Swipe to see all four stages</p>
            <div className="cs-journey__scroll" tabIndex={0} role="region" aria-label="User journey map, scrollable">
              <table className="cs-journey__table fr-journey">
                <thead>
                  <tr>
                    <td />
                    {journeyStages.map(([title, detail], i) => (
                      <th scope="col" key={title}>{i + 1}. {title}<span>{detail}</span></th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {journeyRows.map(([label, cells]) => (
                    <tr key={label} className={label === 'Opportunities' ? 'cs-journey__chance' : undefined}>
                      <th scope="row">{label}</th>
                      {cells.map((items, i) => (
                        <td key={i}><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="cs-purpose"><span>Goal</span> Make every step intuitive, trustworthy and supportive — so users can focus on what truly matters: their mental well-being.</p>
        </section>

        {/* 4 Define */}
        <section className="cs-stage" id="define" aria-labelledby="define-title">
          <StageHead id="define" n={4} title="Define the information architecture">
            We structured Freedom App’s information architecture to help users find what they need, when they need it — quickly, easily and with clarity.
          </StageHead>
          <div className="cs-sitemap" aria-label="Freedom information architecture">
            <p className="cs-sitemap__root"><span>Home</span></p>
            <ul className="cs-sitemap__branches">
              {sitemap.map(([title, items]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5 Ideate */}
        <section className="cs-stage cs-stage--alt" id="ideate" aria-labelledby="ideate-title">
          <StageHead id="ideate" n={5} title="Ideate">
            We explored multiple ideas across features, experience enhancements and support tools to create a compassionate, effective and trustworthy mental wellbeing platform.
          </StageHead>
          <h3 className="cs-sub">Ideation approach</h3>
          <ol className="cs-questions fr-approach">
            {approach.map((a) => <li key={a}>{a}</li>)}
          </ol>

          <h3 className="cs-sub fr-gap">Feature ideas</h3>
          <dl className="fr-trio">
            {features.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>

          <div className="fr-block">
            <h3 className="fr-block__title">Low-fidelity wireframes</h3>
            <p className="fr-block__lead">These low-fidelity wireframes focus on layout, content hierarchy and user flow to validate structure and usability early in the design process.</p>
            <div className="cs-reels__phones fr-phones">
              {wireframes.map(([src, alt, caption]) => (
                <Reel key={src} kind="phone" src={src} alt={alt} caption={caption} />
              ))}
            </div>
          </div>
        </section>

        {/* 6 Design */}
        <section className="cs-stage" id="design" aria-labelledby="design-title">
          <StageHead id="design" n={6} title="Visual design">
            A calm, empathetic and trustworthy visual language that promotes well-being and builds connection.
          </StageHead>
          <div className="cs-reels__phones fr-phones">
            {screens.map(([src, alt, caption]) => (
              <Reel key={src} kind="phone" src={src} alt={alt} caption={caption} />
            ))}
          </div>

          <div className="fr-block">
            <h3 className="fr-block__title">Core offering</h3>
            <div className="cs-reels__phones fr-phones">
              {coreScreens.map(([src, caption]) => (
                <Reel key={src} kind="phone" src={src} alt={`Freedom app screen: ${caption}`} caption={caption} />
              ))}
            </div>
          </div>

          <div className="cs-outcome">
            <h3>Design principles</h3>
            <dl className="fr-principles">
              {principles.map(([title, body]) => (
                <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* Handoff */}
        <section className="cs-stage cs-stage--alt" aria-labelledby="handoff-title">
          <header className="cs-stage__head">
            <h2 id="handoff-title">Handoff</h2>
            <p className="cs-stage__intro">Designed the client experience as the primary mobile journey while establishing reusable patterns that could scale across counsellor and administrative workflows.</p>
          </header>
          <div className="fr-handoff">
            <div>
              <h3 className="cs-sub">Design deliverables</h3>
              <p className="fr-handoff__lead">A complete set of production-ready deliverables for development across all platforms.</p>
              <figure className="fr-handoff__img">
                <img src="/freedom/handoff-devices.webp" alt="Freedom mobile application screens prepared for handoff" width={693} height={401} loading="lazy" decoding="async" />
              </figure>
              <h3 className="cs-sub fr-gap-sm">Assets delivered</h3>
              <ul className="cs-tags">
                {assets.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="cs-sub">Handoff process</h3>
              <ol className="fr-steps">
                {handoff.map(([title, body]) => (
                  <li key={title}><h4>{title}</h4><p>{body}</p></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Success metrics */}
        <section className="cs-stage" aria-labelledby="metrics-title">
          <header className="cs-stage__head">
            <h2 id="metrics-title">Success targets</h2>
            <p className="cs-stage__intro">Freedom App has not launched yet. These are the adoption, engagement, revenue and retention targets it will be measured against after launch, based on the business goals in the BRD.</p>
          </header>
          <ul className="fr-targets">
            {targets.map((t) => (
              <li key={t.title}>
                <h3>{t.title}</h3>
                <p className="fr-targets__desc">{t.description}</p>
                <p className="fr-targets__label">Target</p>
                <p className="fr-targets__value">{t.target}</p>
                <p className="fr-targets__detail">{t.detail}</p>
                {t.supporting.length > 0 && (
                  <>
                    <h4>Supporting metrics</h4>
                    <ul>{t.supporting.map((s) => <li key={s}>{s}</li>)}</ul>
                  </>
                )}
              </li>
            ))}
          </ul>

          <div className="cs-outcome">
            <h3>Continuous improvement</h3>
            <div className="fr-loop">
              <p>After launch, we will continuously track, learn and iterate to improve user experience, increase engagement and deliver sustainable business growth.</p>
              <ol>
                {loop.map(([title, body]) => (
                  <li key={title}><strong>{title}</strong><span>{body}</span></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="fr-story" aria-labelledby="story-title">
          <h2 id="story-title">The final story</h2>
          <p>Freedom is more than an app — it’s a supportive companion that empowers people to take a positive step toward better mental well-being.</p>
        </section>

        <section className="cs-ai fr-ai" aria-labelledby="ai-title">
          <h2 id="ai-title">How AI empowered my design process</h2>
          <p className="cs-ai__lead">AI helped me ask better questions, explore more possibilities and design with greater empathy and accuracy.</p>
          <h3 className="fr-ai__sub">AI tools in my workflow</h3>
          <dl>
            {aiTools.map(([title, body]) => (
              <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
            ))}
          </dl>
        </section>
      </div>
    </CaseShell>
  )
}
