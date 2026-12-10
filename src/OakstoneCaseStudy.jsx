import {
  Accessibility,
  ArrowBigDownDash,
  BadgeCheck,
  Bookmark,
  BookOpenCheck,
  Brain,
  BriefcaseBusiness,
  ChartColumnIncreasing,
  ChartNoAxesColumnIncreasing,
  ChartNoAxesCombined,
  CircleAlert,
  CircleCheck,
  CircleCheckBig,
  CircleUserRound,
  ClipboardList,
  Clock,
  Component,
  FileText,
  FileUser,
  Frown,
  GraduationCap,
  Heart,
  House,
  Layers,
  Lightbulb,
  ListPlus,
  ListVideo,
  Laugh,
  MapPin,
  Meh,
  MonitorSmartphone,
  MousePointerClick,
  PenTool,
  Search,
  SearchCheck,
  SearchX,
  Smile,
  Sparkles,
  SquarePlay,
  Stethoscope,
  Target,
  Trophy,
  UserRound,
  UsersRound,
  Waypoints,
} from 'lucide-react'
import BackToHome from './BackToHome'
import OtherWorks from './OtherWorks'
import './OakstoneCaseStudy.css'

const oakstoneIconComponents = {
  accessibility: Accessibility,
  arrowBigDownDash: ArrowBigDownDash,
  badgeCheck: BadgeCheck,
  book: BookOpenCheck,
  bookmark: Bookmark,
  brain: Brain,
  briefcase: BriefcaseBusiness,
  branch: Waypoints,
  bulb: Lightbulb,
  chart: ChartNoAxesColumnIncreasing,
  chartColumn: ChartColumnIncreasing,
  chartCombined: ChartNoAxesCombined,
  check: CircleCheckBig,
  circleAlert: CircleAlert,
  circleCheck: CircleCheck,
  circleUser: CircleUserRound,
  clipboard: ClipboardList,
  clock: Clock,
  component: Component,
  devices: MonitorSmartphone,
  fileText: FileText,
  fileUser: FileUser,
  frown: Frown,
  graduationCap: GraduationCap,
  heart: Heart,
  house: House,
  layers: Layers,
  lightbulb: Lightbulb,
  listPlus: ListPlus,
  listVideo: ListVideo,
  laugh: Laugh,
  mapPin: MapPin,
  meh: Meh,
  monitorSmartphone: MonitorSmartphone,
  mousePointerClick: MousePointerClick,
  pen: PenTool,
  search: Search,
  searchCheck: SearchCheck,
  searchX: SearchX,
  smile: Smile,
  sparkles: Sparkles,
  squarePlay: SquarePlay,
  stethoscope: Stethoscope,
  target: Target,
  trophy: Trophy,
  user: UserRound,
  users: UsersRound,
  waypoints: Waypoints,
}

function OakstoneLineIcon({ name }) {
  const Icon = oakstoneIconComponents[name]

  if (!Icon) {
    throw new Error(`Unknown Oakstone icon: ${name}`)
  }

  return <Icon aria-hidden="true" />
}

function OakstoneStageImage({ className, src, alt }) {
  return (
    <figure className={`oakstone-stage-image ${className}`}>
      <img src={src} alt={alt} />
    </figure>
  )
}

function OakstoneCaseStudy({ project }) {
  const challenges = [
    {
      icon: 'branch',
      title: 'Complex navigation',
      body: 'Information hierarchy was complicated, making it difficult for users to find what they need.',
      color: '#f45135',
      tint: '#ffefed',
    },
    {
      icon: 'searchX',
      title: 'Poor content discoverability',
      body: 'Relevant courses and resources weren’t easy to find or surface.',
      color: '#2463f6',
      tint: '#e8f0ff',
    },
    {
      icon: 'devices',
      title: 'Inconsistent cross-platform experience',
      body: 'Web and mobile experiences lacked consistency in layout, interactions and functionality.',
      color: '#18a96b',
      tint: '#e4f8ef',
    },
    {
      icon: 'chart',
      title: 'Limited learning progress visibility',
      body: 'Users found it difficult to track completed content and remaining requirements.',
      color: '#7952e8',
      tint: '#eee9ff',
    },
    {
      icon: 'brain',
      title: 'High cognitive load',
      body: 'Too much information and clutter created overwhelm and reduced focus.',
      color: '#e88900',
      tint: '#fff1d9',
    },
  ]

  const goals = [
    {
      icon: 'searchCheck',
      title: 'Improve Content Discovery',
      body: 'Help users find the most relevant CME content quickly and effortlessly.',
      color: '#2670f7',
      tint: '#e8f1ff',
    },
    {
      icon: 'heart',
      title: 'Increase Engagement',
      body: 'Encourage longer and more frequent learning sessions across all devices.',
      color: '#08ae75',
      tint: '#e4f8f0',
    },
    {
      icon: 'devices',
      title: 'Improve Cross-platform Experience',
      body: 'Deliver a consistent, seamless experience across web, iOS and Android.',
      color: '#8557f5',
      tint: '#f0ebff',
    },
    {
      icon: 'check',
      title: 'Increase Course Completion',
      body: 'Simplify the learning journey and help users complete more courses.',
      color: '#fa8b16',
      tint: '#fff0e5',
    },
    {
      icon: 'smile',
      title: 'Improve Product Satisfaction',
      body: 'Create a modern, intuitive experience that users love and trust.',
      color: '#42bde8',
      tint: '#e8f8fc',
    },
  ]

  const process = [
    ['book', 'Understand', '#2463f6', '#e7efff'],
    ['search', 'Identify', '#10b9c9', '#e8f8fa'],
    ['target', 'Define', '#10a76b', '#e5f7ef'],
    ['bulb', 'Ideate', '#8a5cf6', '#f0ebff'],
    ['pen', 'Design', '#d83ec1', '#faeafa'],
    ['chartCombined', 'Analyze', '#2463f6', '#e7efff'],
  ]

  return (
    <>
      <BackToHome />
      <main className="case-page oakstone-case-page" id="top">
      <div className="oakstone-canvas">
        <section className="oakstone-hero" aria-labelledby="oakstone-title">
          <div className="oakstone-hero-copy">
            <p className="oakstone-kicker">{project.kicker}</p>
            <a className="oakstone-home-link" href="/" aria-label="Return to Prawin Jha’s portfolio">
              <img src="/oakstone-hero-logo.png" alt="Oakstone CME" />
            </a>
            <h1 id="oakstone-title">{project.title}</h1>
            <p className="oakstone-intro">{project.intro}</p>
          </div>
          <img
            className="oakstone-device-art"
            src="/oakstone-devices.png"
            alt="Oakstone CME learning platform displayed on a laptop and phone"
          />
        </section>

        <section className="oakstone-overview oakstone-positioned" aria-labelledby="oakstone-overview-title">
          <h2 id="oakstone-overview-title">Project Overview</h2>
          <dl>
            {project.details.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="oakstone-about oakstone-positioned" aria-labelledby="oakstone-about-title">
          <h2 id="oakstone-about-title">About the Oakstone CME</h2>
          <p>Oakstone CMEInfo Insider is a <strong>digital learning platform</strong> designed for physicians, specialists, residents, and healthcare professionals to access accredited Continuing Medical Education (CME) content. The platform provides video lectures, board reviews, journal summaries, clinical updates, quizzes, and playlists, enabling users to earn CME credits anytime, anywhere.</p>
          <p>The objective was to modernize the experience across web and mobile while making educational content easier to discover, consume, and manage.</p>
        </section>

        <section className="oakstone-challenge oakstone-positioned" aria-labelledby="oakstone-challenge-title">
          <div className="oakstone-challenge-copy">
            <h2 id="oakstone-challenge-title">The Challenge</h2>
            <p>Healthcare professionals needed a faster, simpler way to discover relevant CME content and manage their learning journey across web and mobile.</p>
          </div>
          <img className="oakstone-feature-art" src="/oakstone-challenge-art.png" alt="" />
          <div className="oakstone-feature-divider" />
          <div className="oakstone-challenge-grid">
            {challenges.map((item) => (
              <article
                className="oakstone-problem-card"
                key={item.title}
                style={{ '--oakstone-icon-color': item.color, '--oakstone-icon-tint': item.tint }}
              >
                <span className="oakstone-icon-circle"><OakstoneLineIcon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="oakstone-goals oakstone-positioned" aria-labelledby="oakstone-goals-title">
          <img className="oakstone-feature-art" src="/oakstone-goals-art.png" alt="" />
          <div className="oakstone-goals-copy">
            <h2 id="oakstone-goals-title">Business Goals</h2>
            <p>Our redesign is aligned with key business objectives to deliver measurable value for users and the organization.</p>
          </div>
          <div className="oakstone-feature-divider" />
          <div className="oakstone-goals-grid">
            {goals.map((item) => (
              <article
                className="oakstone-goal-card"
                key={item.title}
                style={{ '--oakstone-icon-color': item.color, '--oakstone-icon-tint': item.tint }}
              >
                <span className="oakstone-icon-circle"><OakstoneLineIcon name={item.icon} /></span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="oakstone-design-process oakstone-positioned" aria-labelledby="oakstone-process-title">
          <h2 id="oakstone-process-title">My Design Process</h2>
          <img className="oakstone-process-art" src="/oakstone-process-art.png" alt="" />
          <ol className="oakstone-process-grid">
            {process.map(([icon, label, color, tint], index) => (
              <li
                className="oakstone-process-step"
                key={label}
                style={{ '--oakstone-icon-color': color, '--oakstone-icon-tint': tint }}
              >
                <span className="oakstone-icon-circle"><OakstoneLineIcon name={icon} /></span>
                <span>{label}</span>
                {index < process.length - 1 && <span className="oakstone-process-arrow" aria-hidden="true">→</span>}
              </li>
            ))}
          </ol>
        </section>

        <section className="oakstone-research-stage oakstone-understand oakstone-positioned" aria-labelledby="oakstone-understand-title">
          <h2 id="oakstone-understand-title">01 — Understand</h2>
          <p className="oakstone-research-intro">Before designing anything, I began by understanding the business goals, user needs, and existing pain through research and stakeholder collaboration.</p>
          <div className="oakstone-understand-grid">
            <article className="oakstone-research-panel oakstone-interview-panel">
              <h3><span className="oakstone-panel-icon"><OakstoneLineIcon name="fileUser" /></span><span className="oakstone-panel-title">Stakeholder<br />Interview Questions</span></h3>
              <ol>
                <li>What are the primary business goals?</li>
                <li>Who are our primary users?</li>
                <li>What problems are we trying to solve?</li>
                <li>How does the platform differentiate itself?</li>
                <li>Which features generate the highest engagement?</li>
                <li>What are the biggest customer complaints?</li>
                <li>How do we define success?</li>
              </ol>
            </article>
            <article className="oakstone-research-panel oakstone-deliverables-panel">
              <h3><span className="oakstone-panel-icon"><OakstoneLineIcon name="fileText" /></span><span className="oakstone-panel-title">Deliverables</span></h3>
              <ol>
                <li><span className="oakstone-deliverable-label"><OakstoneLineIcon name="book" />Product understanding</span><span className="oakstone-deliverable-index">01</span></li>
                <li><span className="oakstone-deliverable-label"><OakstoneLineIcon name="target" />Business goals</span><span className="oakstone-deliverable-index">02</span></li>
                <li><span className="oakstone-deliverable-label"><OakstoneLineIcon name="chartColumn" />Success metrics</span><span className="oakstone-deliverable-index">03</span></li>
                <li><span className="oakstone-deliverable-label"><OakstoneLineIcon name="clipboard" />Project scope</span><span className="oakstone-deliverable-index">04</span></li>
              </ol>
            </article>
          </div>
        </section>
        <section className="oakstone-research-stage oakstone-identify oakstone-positioned" aria-labelledby="oakstone-identify-title">
          <h2 id="oakstone-identify-title">02 — Identify</h2>
          <p className="oakstone-research-intro">I analyzed research findings to identify key user segments, map their journey, and uncover pain points and opportunities that shape meaningful design solutions.</p>
          <div className="oakstone-identify-grid">
            <article className="oakstone-research-panel oakstone-ux-research">
              <h3>UX Research</h3>
              <p>We conducted user interviews with 15 physicians across various specialties to uncover their pain points and learning habits.</p>
              <ol>
                <li>Competitive Analysis</li>
                <li>Existing Product Review</li>
                <li>Analytics Review</li>
                <li>Customer Support Feedback</li>
              </ol>
            </article>
            <div className="oakstone-insight-stack">
              <article className="oakstone-insight-card insight-users"><span><OakstoneLineIcon name="users" /></span><div><h3>Key User Insights</h3><p>Users need a simpler way to discover relevant content quickly and stay updated with what matters most.</p></div></article>
              <article className="oakstone-insight-card insight-pains"><span><OakstoneLineIcon name="circleAlert" /></span><div><h3>Key Pain Points</h3><p>Complex navigation, inconsistent experience, and lack of progress visibility create friction.</p></div></article>
              <article className="oakstone-insight-card insight-opportunities"><span><OakstoneLineIcon name="sparkles" /></span><div><h3>Key Opportunities</h3><p>Personalized content, intuitive navigation, and progress tracking can drive engagement.</p></div></article>
            </div>
          </div>
          <section className="oakstone-persona" aria-labelledby="oakstone-persona-title">
            <h3 id="oakstone-persona-title">User Persona</h3>
            <div className="oakstone-persona-profile">
              <div className="oakstone-persona-avatar" aria-hidden="true">ST</div>
              <div className="oakstone-persona-details">
                <h4>Sarah Thompson</h4>
                <em>Family Medicine Physician</em>
                <p><OakstoneLineIcon name="user" /><strong>Age:</strong> 35</p>
                <p><OakstoneLineIcon name="briefcase" /><strong>Experience:</strong> 12+ years</p>
                <p><OakstoneLineIcon name="mapPin" /><strong>Location:</strong> Boston, MA</p>
                <p><OakstoneLineIcon name="monitorSmartphone" /><strong>Primary Devices:</strong> Desktop · Mobile</p>
                <blockquote>I need quick access to the right content at the right time so I can stay current and provide better care.</blockquote>
              </div>
              <div className="oakstone-persona-needs">
                <h4>Goal</h4>
                <ul>
                  <li>Stay current with medical research and guidelines</li>
                  <li>Earn CME credits efficiently</li>
                  <li>Find relevant, trustworthy content quickly</li>
                  <li>Fit continuing education into a busy schedule</li>
                </ul>
                <h4>Frustrations</h4>
                <ul>
                  <li>Takes too long to find relevant content</li>
                  <li>Too much content makes selection difficult</li>
                  <li>Inconsistent experience across devices</li>
                  <li>Limited visibility into CME progress</li>
                </ul>
              </div>
            </div>
          </section>
          <section className="oakstone-journey" aria-labelledby="oakstone-journey-title">
            <h3 id="oakstone-journey-title">User Journey Map</h3>
            <div className="oakstone-journey-table-wrap">
              <table className="oakstone-journey-table" aria-label="Healthcare professional user journey">
                <thead><tr><th scope="col"></th><th scope="col"><span>1. Discover</span></th><th scope="col"><span>2. Explore</span></th><th scope="col"><span>3. Learn</span></th><th scope="col"><span>4. Apply</span></th><th scope="col"><span>5. Track</span></th></tr></thead>
                <tbody>
                  <tr className="journey-actions-row"><th scope="row">User Actions</th><td>Looks for relevant content or courses</td><td>Browses content, reads details</td><td>Starts learning through modules</td><td>Applies learnings in real work scenarios</td><td>Checks progress and achievements</td></tr>
                  <tr className="journey-emotions-row">
                    <th scope="row">Emotions</th>
                    <td colSpan="5">
                      <div className="oakstone-journey-emotions">
                        <svg aria-hidden="true" viewBox="0 0 925 115" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="journey-emotion-gradient" x1="0" x2="1">
                              <stop offset="0%" stopColor="#0ea5e9" />
                              <stop offset="38%" stopColor="#2563eb" />
                              <stop offset="55%" stopColor="#9333ea" />
                              <stop offset="75%" stopColor="#f97316" />
                              <stop offset="100%" stopColor="#10b981" />
                            </linearGradient>
                          </defs>
                          <path d="M92 45 C155 45 215 45 277 45 S374 72 462 68 S564 30 647 28 S757 9 832 9" />
                        </svg>
                        {[
                          ['confused', 'Confused'],
                          ['overwhelmed', 'Overwhelmed'],
                          ['engaged', 'Engaged'],
                          ['confident', 'Confident'],
                          ['motivated', 'Motivated'],
                        ].map(([emotion, label]) => (
                          <div className="oakstone-journey-emotion" key={emotion}>
                            <span className={`oakstone-journey-face oakstone-journey-face-${emotion}`} aria-hidden="true">
                              <span className="journey-face-eye" />
                              <span className="journey-face-eye" />
                              <span className="journey-face-mouth" />
                            </span>
                            <span>{label}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                  <tr className="journey-pain-row"><th scope="row">Pain Points</th><td>Hard to find relevant content</td><td>Too many options, not sure what to choose</td><td>Content not always engaging or easy to understand</td><td>Hard to find real world application examples</td><td>No clear visibility of progress or completion</td></tr>
                  <tr className="journey-opportunity-row"><th scope="row">Opportunities</th><td>Improve search and content recommendation</td><td>Simplify content categories and filters</td><td>Make content engaging and easy to consume</td><td>Provide practical examples and tools</td><td>Show clear progress and completion</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </section>

        <section className="oakstone-stage-intro oakstone-positioned oakstone-define-heading" aria-labelledby="oakstone-define-title">
          <h2 id="oakstone-define-title">03 — Define</h2>
          <p>With the problems identified, I shaped the information architecture around what users need to find, learn, and manage effortlessly.</p>
        </section>
        <section className="oakstone-sitemap oakstone-positioned" aria-label="Oakstone information architecture">
          <div className="oakstone-sitemap-home"><OakstoneLineIcon name="house" /><span>Home</span></div>
          <div className="oakstone-sitemap-columns">
            {[
              { title: 'Specialties', icon: 'stethoscope', items: ['All Specialties', 'My Specialties', 'Popular Specialties', 'Browse by Topic'] },
              { title: 'Courses', icon: 'graduationCap', items: ['All Courses', 'Featured Courses', 'CME / CE Courses', 'Course Categories'] },
              { title: 'Videos', icon: 'squarePlay', items: ['All Videos', 'Featured Videos', 'By Topic', 'By Duration', 'Latest Videos'] },
              { title: 'Journal Reviews', icon: 'book', items: ['All Journal Reviews', 'Latest Reviews', 'By Specialty', 'By Publication', 'Clinical Updates'] },
              { title: 'Playlists', icon: 'listVideo', items: ['All Playlists', 'Featured Playlists', 'My Playlists', 'Create Playlist'] },
              { title: 'Saved Content', icon: 'bookmark', items: ['Saved Courses', 'Saved Videos', 'Saved Journal Reviews', 'Saved Viewed'] },
              { title: 'CME Credits', icon: 'badgeCheck', items: ['My CME Dashboard', 'CME Certificates', 'Credits By Year', 'Credit History', 'Requirements'] },
              { title: 'Profile', icon: 'circleUser', items: ['Profile', 'Account Information', 'My Activity', 'Communication Preferences', 'Payment Method', 'Sign Out'] },
            ].map(({ title, icon, items }) => (
              <div className="oakstone-sitemap-branch" key={title}>
                <h3><OakstoneLineIcon name={icon} />{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>
        <section className="oakstone-purpose oakstone-positioned" aria-labelledby="oakstone-purpose-title">
          <span className="oakstone-purpose-icon" aria-hidden="true">
            <OakstoneLineIcon name="fileText" />
            <OakstoneLineIcon name="lightbulb" />
          </span>
          <div>
            <h2 id="oakstone-purpose-title">Purpose</h2>
            <p>The information architecture is designed to help healthcare professionals quickly discover relevant CME content, continue learning, and track their progress with ease.</p>
          </div>
        </section>

        <section className="oakstone-stage-intro oakstone-positioned oakstone-ideate-heading" aria-labelledby="oakstone-ideate-title">
          <h2 id="oakstone-ideate-title">04 — Ideate</h2>
          <p>Based on user insights, I explored multiple solutions through low-fidelity wireframes to address key pain points and improve the overall learning experience.</p>
        </section>
        <OakstoneStageImage
          className="oakstone-wireframe-stage oakstone-positioned"
          src="/oakstone-wireframe-stage.png"
          alt="Low-fidelity desktop web-app wireframes for Oakstone CME"
        />
        <div className="oakstone-screen-gallery oakstone-wireframe-gallery oakstone-positioned">
          <img src="/oakstone-wireframes-a.png" alt="Low-fidelity Oakstone mobile and tablet wireframes" />
          <img src="/oakstone-wireframes-b.png" alt="Additional Oakstone course and video wireframes" />
          <img src="/oakstone-wireframes-c.png" alt="Additional Oakstone app wireframes" />
        </div>

        <section className="oakstone-stage-intro oakstone-positioned oakstone-design-heading" aria-labelledby="oakstone-design-title">
          <h2 id="oakstone-design-title">05 — Design</h2>
          <p>The final UI adopted. I applied the visual language, components, and interactions to bring the experience to life.</p>
        </section>
        <OakstoneStageImage
          className="oakstone-final-design-stage oakstone-positioned"
          src="/oakstone-final-design-stage.png"
          alt="High-fidelity desktop Oakstone CME web-app screens"
        />
        <div className="oakstone-screen-gallery oakstone-final-gallery oakstone-positioned">
          <img src="/oakstone-final-screens-a.png" alt="Oakstone mobile experience screens" />
          <img src="/oakstone-final-screens-b.png" alt="Oakstone mobile course and video screens" />
          <img src="/oakstone-final-screens-c.png" alt="Oakstone mobile learning and profile screens" />
        </div>

        <section className="oakstone-outcome oakstone-positioned" aria-label="Key outcomes from design">
          <h2><span><OakstoneLineIcon name="trophy" /></span>Key Outcome<br />from Design</h2>
          <p><OakstoneLineIcon name="layers" />Clear visual hierarchy improves content discovery.</p>
          <p><OakstoneLineIcon name="component" />Consistent components enable faster development and scalability.</p>
          <p><OakstoneLineIcon name="mousePointerClick" />Clean layouts and micro interactions enhance user engagement.</p>
          <p><OakstoneLineIcon name="accessibility" />Accessible design ensures inclusive and seamless learning for all.</p>
        </section>
        <section className="oakstone-stage-intro oakstone-positioned oakstone-analyze-heading" aria-labelledby="oakstone-analyze-title">
          <h2 id="oakstone-analyze-title">06 — Analyze</h2>
          <p>I measured success through data, user feedback, and usability testing to refine the experience and drive continuous improvement.</p>
        </section>
        <section className="oakstone-metrics oakstone-positioned" aria-labelledby="oakstone-metrics-title">
          <h3 id="oakstone-metrics-title">Success Metrics</h3>
          <div className="oakstone-metrics-grid">
            {[
              { icon: 'searchCheck', value: '68%', label: 'Increase in Content Discovery', change: '68%' },
              { icon: 'badgeCheck', value: '42%', label: 'Increase in Course Completions', change: '42%' },
              { icon: 'clock', value: '33%', label: 'Increase in Avg. Session Duration', change: '33%' },
              { icon: 'listPlus', value: '57%', label: 'Increase in Saves to Playlist', change: '57%' },
              { icon: 'smile', value: '4.6', suffix: ' / 5', label: 'User Satisfaction Score', change: '0.6' },
              { icon: 'arrowBigDownDash', value: '39%', label: 'Increase in Resource Downloads', change: '68%' },
            ].map(({ icon, value, suffix, label, change }) => (
              <article key={label}>
                <span><OakstoneLineIcon name={icon} /></span>
                <strong>{value}{suffix && <span>{suffix}</span>}</strong>
                <p>{label}</p>
                <div className="oakstone-metric-change">
                  <img src="/oakstone-metric-up.svg" alt="" aria-hidden="true" />
                  <span>{change}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="oakstone-insights oakstone-positioned" aria-labelledby="oakstone-insights-title">
          <h3 id="oakstone-insights-title">Key Insights</h3>
          <div className="oakstone-insights-grid">
            <section><h4><span><OakstoneLineIcon name="circleCheck" /></span>What’s Working Well</h4><ul>
              <li>Data and user feedback highlighted what’s working well and areas to improve.</li>
              <li>Resume learning feature is widely used and appreciated.</li>
              <li>Playlists and saved content organization improved engagement.</li>
              <li>Clean UI and consistent patterns enhanced overall usability.</li>
            </ul></section>
            <div className="oakstone-insights-divider" aria-hidden="true" />
            <section><h4><span><OakstoneLineIcon name="circleAlert" /></span>Areas to Improve</h4><ul>
              <li>Some users want more filters in search and browse.</li>
              <li>Downloads management can be more intuitive.</li>
              <li>A few users expect offline video playback.</li>
              <li>More customization options for playlists.</li>
            </ul></section>
          </div>
        </section>
        <section className="oakstone-ai-process oakstone-positioned" aria-labelledby="oakstone-ai-title">
          <h2 id="oakstone-ai-title"><OakstoneLineIcon name="brain" />AI-Augmented Process</h2>
          <p>Throughout this project, I utilized AI tools to accelerate my workflow and enhance creativity:</p>
          <ul>
            <li><strong>Research Clustering:</strong> Used LLMs to quickly synthesize qualitative themes from user interview transcripts.</li>
            <li><strong>Ideation:</strong> Generated diverse “How Might We” (HMW) questions to brainstorm solutions for complex navigation.</li>
            <li><strong>Copywriting:</strong> Drafted clear, concise microcopy and initial case study outlines.</li>
          </ul>
        </section>

        <OtherWorks current="oakstone" className="oakstone-other-works oakstone-positioned" />
      </div>
    </main>
    </>
  )
}

export default OakstoneCaseStudy
