import { CaseShell, Reel, Shot, StageRail } from './CaseParts'
import './EbixCase.css'

// Ebix (Ebix Inc website) case study. Every line of copy comes from the previous case study page.

const A = '/ebixinc/'

const tasks = [
  ['User research & analysis', 'Studied users, business goals and competitors to understand needs, pain points and opportunities.'],
  ['Information architecture', 'Defined a scalable structure that organizes industries, solutions, services and brands by user intent.'],
  ['Experience design', 'Designed intuitive user flows and journeys to help users discover, explore and engage with ease.'],
  ['UI design & design system', 'Created a modern, consistent visual language and reusable components to ensure scalability and coherence.'],
  ['Responsive design', 'Designed a fully responsive experience optimized for desktop, tablet and mobile.'],
  ['Stakeholder collaboration', 'Worked closely with stakeholders, developers and content teams throughout the project.'],
]

const scale = [
  ['40+', 'Countries'],
  ['20+', 'Industries'],
  ['$8B+', 'Annual money remittances managed'],
  ['450+', 'Products & technology solutions'],
  ['9M+', 'Health insurance members'],
  ['One', 'Connected platform'],
]

const ecosystem = [
  ['Insurance', 'P&C, Life, Health & Employee Benefits'],
  ['Finance', 'Lending, Payments, Remittance & Financial Services'],
  ['Health', 'Health Insurance, Content & Care Enablement'],
  ['Risk & compliance', 'Risk Intelligence, Fraud Detection & Compliance Solutions'],
  ['Wealth management', 'Solutions for Advisors, Brokerage & Wealth Firms'],
  ['Travel', 'Travel Technology, Mobility & Corporate Travel Solutions'],
  ['Technology & platforms', 'Digital Platforms, Data, AI & Integration for Enterprise Ecosystems'],
]

const stages = [
  { id: 'discover', label: 'Discover' },
  { id: 'structure', label: 'Structure' },
  { id: 'strategy', label: 'Strategy' },
  { id: 'homepage', label: 'Homepage' },
  { id: 'responsive', label: 'Responsive' },
]

const explored = [
  ['Business deep dive', ['Understood Ebix’s mission, vision and value proposition', 'Mapped industries, solutions, products and brands']],
  ['User & stakeholder research', ['Identified key user groups and their goals', 'Studied decision journeys and information needs']],
  ['Competitor & benchmarking', ['Analyzed enterprise tech websites', 'Identified strengths, gaps and experience patterns']],
  ['Content & IA audit', ['Audited existing content and structure', 'Identified overlaps, gaps and outdated information']],
  ['Journey & experience mapping', ['Mapped current user journeys', 'Identified friction points and drop-offs']],
]

const sitemap = [
  ['Who We Are', ['Overview', 'Mission & Vision', 'Values', 'Leadership', 'Global Reach', 'Company Timeline']],
  ['Solutions', ['Insurance', 'Finance', 'Health', 'Risk & Compliance', 'Wealth Management', 'Travel', 'Technology & Platforms', 'EbixONE']],
  ['Services', ['Payments', 'Travel', 'EdTech & Insurance']],
  ['Brands', ['A.D.A.M', 'Delphi', 'EbixCabs', 'EbixCash', 'EbixSmartClass', 'Mercury', 'Oakstone', 'Personal Best', 'Via', 'Zillious']],
  ['Insights', ['News & Press', 'Blogs', 'Case Studies', 'Events', 'Resources']],
  ['Investors', ['Overview', 'Financials', 'Filings & Reports', 'Stock Information', 'Governance', 'Investor Relations']],
  ['Careers', ['Life at Ebix', 'Open Positions', 'Why Join Us']],
  ['Contact', ['Get in Touch', 'Global Offices']],
]

const principles = [
  ['Lead with the business', 'Explain Ebix before exposing its product depth.'],
  ['Organize by user intent', 'Users should enter through an industry, solution or business need.'],
  ['Reveal complexity progressively', 'Don’t show everything at once. Guide users step by step.'],
  ['Build visual consistency', 'One Ebix experience across a diverse ecosystem.'],
]

const callouts = [
  ['Clear value proposition', 'Communicates who we are and the value we create.'],
  ['Explore by what matters', 'Users can enter through Solutions, Services or Industries.'],
  ['Proof of impact', 'Key numbers build credibility and showcase global scale.'],
  ['Latest insights', 'Thought leadership, case studies and news — easily accessible.'],
]

const features = [
  ['Fluid layouts', 'Content reflows intelligently to fit any screen size.'],
  ['Adaptive components', 'Components resize, stack or collapse for optimal usability.'],
  ['Readable typography', 'Font sizes and line heights adjust for effortless reading.'],
  ['Touch optimized', 'Larger tap targets and touch friendly interactions for mobile users.'],
  ['Performance first', 'Optimized images, assets and code for fast, reliable experiences.'],
]

// Full-page designs from the redesigned site
const pages = [241, 240, 242, 239, 244, 243, 238]

const ai = [
  ['Research', 'Understand the business, industries, competitors and user landscape.', ['Organize large volumes of information', 'Identify patterns across industries and solutions', 'Extract key insights and market signals']],
  ['Define', 'Define business challenges, audience needs and success metrics.', ['Synthesize research findings', 'Structure problems and opportunities', 'Build clear audience and journey frameworks']],
  ['Ideate', 'Generate options across structure, navigation and content.', ['Explore multiple information architectures', 'Evaluate navigation models', 'Generate content structures and taxonomies']],
  ['Design', 'Translate strategy into layouts, components and visual direction.', ['Accelerate visual exploration', 'Generate layout variations', 'Evaluate direction against best practices']],
  ['Validate', 'Validate usability, clarity and information hierarchy.', ['AI-assisted heuristic reviews', 'Identify hierarchy and content gaps', 'Flag usability and accessibility issues']],
  ['Refine', 'Refine based on feedback, data and business priorities.', ['Summarize feedback and prioritize improvements', 'Compare options and trade-offs', 'Act as a design-review partner']],
]

function StageHead({ id, n, title, children }) {
  return (
    <header className="cs-stage__head">
      <p className="cs-stage__n">Stage {n} of {stages.length}</p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="cs-stage__intro">{children}</p>
    </header>
  )
}

export default function EbixCase({ project }) {
  return (
    <CaseShell slug="ebix">
      <section className="cs-hero" aria-labelledby="cs-title">
        <p className="cs-kicker"><a href="/#work">Selected work</a><span aria-hidden="true">/</span>Ebix · Enterprise · Website</p>
        <h1 id="cs-title">{project.title}</h1>
        <p className="cs-hero__intro">{project.intro}</p>
        <Shot slot="ebix" className="cs-hero__shot" eager />
      </section>

      <section className="cs-glance" aria-labelledby="glance-title">
        <h2 id="glance-title">Project overview</h2>
        <dl>
          {project.details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </section>

      <section className="cs-about" aria-labelledby="about-title">
        <h2 id="about-title">About the project</h2>
        <p className="cs-about__lead">
          A complete redesign of Ebix.com to create a <em>clearer, more intuitive and more engaging experience</em> — making it easier for users to understand Ebix, explore solutions and take action.
        </p>
      </section>

      <section className="cs-goals" aria-labelledby="role-title">
        <div className="cs-goals__head">
          <h2 id="role-title">My role</h2>
          <p>I led the end-to-end UX/UI redesign of the Ebix corporate website. The goal was to simplify a complex enterprise ecosystem and create a clear, connected experience that helps diverse audiences understand, explore and engage with Ebix.</p>
        </div>
        <h3 className="cs-sub">What I did</h3>
        <dl className="cs-goals__list">
          {tasks.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="eb-pair" aria-label="The challenge and my approach">
        <div className="eb-pair__side">
          <h2>The challenge</h2>
          <p>Ebix operates across multiple industries, products and brands. The existing website did not communicate the breadth of our ecosystem clearly, making it hard for users to find relevant solutions or take the next step.</p>
        </div>
        <span className="eb-pair__arrow" aria-hidden="true" />
        <div className="eb-pair__side eb-pair__side--answer">
          <h2>My approach</h2>
          <p>I focused on user intent, information architecture and visual clarity to build a seamless journey from discovery to engagement — bringing the entire Ebix ecosystem together under one unified experience.</p>
        </div>
      </section>

      <section className="eb-biz" aria-labelledby="biz-title">
        <div className="cs-goals__head">
          <h2 id="biz-title">Understanding the business</h2>
          <p>Ebix is a global technology company that powers digital ecosystems and exchanges across multiple industries and geographies. Ebix serves a wide spectrum of industries with end-to-end solutions and platforms.</p>
        </div>
        <dl className="cs-metrics">
          {scale.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <h3 className="cs-sub eb-biz__eco-title">A diverse ecosystem</h3>
        <dl className="eb-eco">
          {ecosystem.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
      </section>

      <section className="cs-route eb-route" aria-labelledby="route-title">
        <h2 id="route-title">My design process</h2>
        <ol className="cs-route__line">
          {stages.map((s) => (
            <li key={s.id}><a href={`#${s.id}`}><span className="cs-route__dot" aria-hidden="true" />{s.label}</a></li>
          ))}
        </ol>
      </section>

      <StageRail stages={stages} />

      {/* 1 Discover */}
      <section className="cs-stage" id="discover" aria-labelledby="discover-title">
        <StageHead id="discover" n={1} title="Discover">
          I started by deeply understanding Ebix — its business, ecosystem, users and content — to uncover the right opportunities and define the experience direction.
        </StageHead>
        <p className="eb-statement">Discovering clarity in complexity</p>
        <h3 className="cs-sub">What I explored</h3>
        <ul className="eb-explored">
          {explored.map(([title, points]) => (
            <li key={title}>
              <h4>{title}</h4>
              <ul>{points.map((p) => <li key={p}>{p}</li>)}</ul>
            </li>
          ))}
        </ul>
      </section>

      {/* 2 Structure */}
      <section className="cs-stage cs-stage--alt" id="structure" aria-labelledby="structure-title">
        <StageHead id="structure" n={2} title="Structure">
          A logical structure that helps users quickly understand Ebix, explore the right solutions and take action with confidence.
        </StageHead>
        <h3 className="cs-sub">Information architecture</h3>
        <div className="cs-sitemap" aria-label="Ebix sitemap">
          <p className="cs-sitemap__root"><span>Ebix</span></p>
          <ul className="cs-sitemap__branches">
            {sitemap.map(([title, items]) => (
              <li key={title}>
                <h4>{title}</h4>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 Strategy */}
      <section className="cs-stage" id="strategy" aria-labelledby="strategy-title">
        <StageHead id="strategy" n={3} title="Strategy">
          Our strategy is to create a clear, intuitive and connected experience that helps users quickly understand Ebix and find what matters to them.
        </StageHead>
        <h3 className="cs-sub">Design strategy</h3>
        <p className="eb-statement">Simplify without oversimplifying</p>
        <h3 className="cs-sub">Our design principles</h3>
        <ol className="eb-principles">
          {principles.map(([title, body]) => (
            <li key={title}>
              <span className="eb-principles__dot" aria-hidden="true" />
              <h4>{title}</h4>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4 Homepage */}
      <section className="cs-stage cs-stage--alt" id="homepage" aria-labelledby="homepage-title">
        <StageHead id="homepage" n={4} title="Homepage">
          A clear value proposition, intuitive exploration paths, proof of impact, and accessible insights help people move from understanding to action.
        </StageHead>
        <div className="eb-home">
          <div className="eb-home__notes">
            <h3 className="cs-sub">Homepage experience</h3>
            <dl>
              {callouts.map(([title, body]) => (
                <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
              ))}
            </dl>
          </div>
          <Reel kind="desktop" src={`${A}homepage-screen.webp`} alt="Redesigned Ebix homepage, full length" caption="Redesigned homepage" />
        </div>
      </section>

      {/* 5 Responsive */}
      <section className="cs-stage" id="responsive" aria-labelledby="responsive-title">
        <StageHead id="responsive" n={5} title="Responsive">
          A responsive design system that adapts seamlessly across devices — ensuring clarity, consistency and performance everywhere.
        </StageHead>
        <figure className="eb-devices">
          <img className="eb-devices__laptop" src={`${A}responsive-laptop.webp`} width="1888" height="1416" alt="The Ebix homepage on a laptop" loading="lazy" decoding="async" />
          <img className="eb-devices__tablet" src={`${A}responsive-tablet.webp`} width="1038" height="778" alt="The Ebix homepage on a tablet" loading="lazy" decoding="async" />
          <img className="eb-devices__phone" src={`${A}responsive-phone.webp`} width="974" height="730" alt="The Ebix homepage on a phone" loading="lazy" decoding="async" />
        </figure>
        <h3 className="cs-sub">Responsive design</h3>
        <dl className="eb-features">
          {features.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
        <div className="eb-pages">
          <p className="eb-pages__hint">Swipe to see all seven pages</p>
          <div className="eb-pages__row" tabIndex={0} role="region" aria-label="Page designs from the redesigned site, scrollable">
            {pages.map((id) => (
              <figure className="cs-reel eb-page" key={id}>
                <div className="cs-reel__frame" data-reel="">
                  <img src={`${A}responsive-shot-${id}.webp`} width="720" alt="A page design from the redesigned Ebix website" loading="lazy" decoding="async" />
                </div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cs-ai eb-ai" aria-labelledby="ai-title">
        <h2 id="ai-title">AI-augmented design</h2>
        <p className="cs-ai__lead">Throughout the Ebix website redesign, AI tools acted as force multipliers — helping us research faster, synthesize smarter and explore more possibilities.</p>
        <dl>
          {ai.map(([title, body, helped]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>
                <p>{body}</p>
                <p className="eb-ai__label">AI helped us</p>
                <ul>{helped.map((h) => <li key={h}>{h}</li>)}</ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="eb-takeaway" aria-labelledby="takeaway-title">
        <h2 id="takeaway-title">The final takeaway</h2>
        <p className="eb-takeaway__lead">Designing for complexity taught me to simplify with purpose.</p>
        <p className="eb-takeaway__text">Ebix challenged me to look beyond individual pages and design a connected experience across a complex enterprise ecosystem.</p>
        <figure className="eb-takeaway__quote">
          <figcaption>The biggest takeaway</figcaption>
          <blockquote><p>Good UX doesn’t remove complexity — it makes complexity easier to understand, navigate and act on.</p></blockquote>
        </figure>
      </section>
    </CaseShell>
  )
}
