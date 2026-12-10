import {
  BadgeCheck,
  BellRing,
  Brain,
  BriefcaseMedical,
  Calendar,
  CalendarCheck,
  CalendarClock,
  CalendarDays,
  CalendarPlus2,
  ChartNoAxesCombined,
  CircleUserRound,
  ClipboardList,
  Compass,
  Eye,
  GitCompareArrows,
  Goal,
  Heart,
  HeartHandshake,
  House,
  Lightbulb,
  ListFilter,
  MapPin,
  MessageCircle,
  MessageSquare,
  Mic,
  MousePointerClick,
  NotebookPen,
  NotebookTabs,
  RotateCcwClock,
  Route,
  Search,
  ShieldCheck,
  Star,
  TabletSmartphone,
  TicketCheck,
  TriangleAlert,
  UserRound,
  UserRoundCheck,
  UserRoundCog,
  UserRoundSearch,
  UsersRound,
  Video,
  WalletCards,
  Wrench,
} from 'lucide-react'
import BackToHome from './BackToHome'
import OtherWorks from './OtherWorks'
import './FreedomCaseStudy.css'

const serviceModes = [
  { title: 'Chat', detail: 'Talk freely', Icon: MessageCircle, color: '#54c298', tint: '#eaf8f1' },
  { title: 'Audio', detail: 'Speak your mind', Icon: Mic, color: '#2681fd', tint: '#edf4ff' },
  { title: 'Video', detail: 'Face to face', Icon: Video, color: '#8b64e8', tint: '#f1ecff' },
  { title: 'Book', detail: 'Easy scheduling', Icon: CalendarDays, color: '#20a982', tint: '#eaf8f1' },
]

const roleDetails = [
  { title: 'MY ROLE', Icon: UserRound, color: '#20a982', tint: '#e1f4ec', content: 'Product Designer / UX Designer' },
  { title: 'PLATFORMS', Icon: TabletSmartphone, color: '#2681fd', tint: '#eaf2fe', content: 'Mobile — iOS & Android' },
  { title: 'TEAM SIZE', Icon: UsersRound, color: '#f07884', tint: '#fff0f1', content: '7 Members', detail: '(Product-1, Designers-2, Dev-2, QA-1, PM-1)' },
  { title: 'TIMELINE', Icon: Calendar, color: '#38a76b', tint: '#e8f5eb', content: '6 Months' },
]

const objectives = [
  { text: 'Make therapy accessible, private and structured.', Icon: HeartHandshake },
  { text: 'Provide counsellors with easy-to-use tools.', Icon: Wrench },
  { text: 'Enable transparency in pricing, availability and quality.', Icon: Eye },
]

const offerings = [
  { text: 'Discover trusted counsellors', Icon: UserRoundSearch, color: '#27a278', tint: '#eaf7f2' },
  { text: 'Consult via chat, audio or video', Icon: MessageSquare, color: '#7658dd', tint: '#f0ecfc' },
  { text: 'Book appointments easily', Icon: CalendarCheck, color: '#7266df', tint: '#f0ecfc' },
  { text: 'Session notes & history', Icon: NotebookTabs, color: '#219c79', tint: '#eaf7f2' },
  { text: 'Secure payments with multiple options', Icon: WalletCards, color: '#2578f0', tint: '#ebf2fe' },
  { text: 'Feedback & ratings for quality care', Icon: Star, color: '#7658dd', tint: '#f0ecfc' },
]

const stakeholders = [
  { title: 'Clients / Counseling Seekers', detail: 'Find support and feel better', Icon: UserRoundSearch, color: '#28a66c', tint: '#e3f3e8' },
  { title: 'Counsellors / Therapists', detail: 'Manage practice and grow impact', Icon: UserRoundCheck, color: '#7c57df', tint: '#f0ecfc' },
  { title: 'Admin Team', detail: 'Ensure quality, safety and operations', Icon: UserRoundCog, color: '#2578f0', tint: '#ebf2fe' },
]

const challenges = [
  {
    title: 'Finding the Right Counsellor',
    detail: 'Users struggle to discover relevant counsellors based on specialization, language, rating and price.',
    color: '#2563eb',
  },
  {
    title: 'Booking Friction',
    detail: 'Complex steps in selecting slots, choosing session type and making payment cause drops-offs.',
    color: '#339954',
  },
  {
    title: 'Multiple Consultation Modes',
    detail: 'Users need a seamless experience across chat, audio and video sessions.',
    color: '#605ac7',
  },
  {
    title: 'Continuity & Engagement',
    detail: 'Maintaining history, notes, follow-ups and feedback is essential for ongoing care.',
    color: '#f47275',
  },
]

const researchMethods = [
  { title: 'Surveys', detail: '120+ responses from counseling seekers', Icon: ClipboardList, color: '#25a65e', tint: '#e4f3e7' },
  { title: 'User Interviews', detail: 'In-depth conversations with 15+ users', Icon: MessageSquare, color: '#7658dd', tint: '#f0ecfc' },
  { title: 'Competitor Analysis', detail: 'Studied 8+ mental health apps & platforms', Icon: GitCompareArrows, color: '#2578f0', tint: '#ebf2fe' },
]

const personas = [
  {
    name: 'Ankit, 28',
    role: 'Working Professional',
    image: '/freedom/persona-ankit.png',
    color: '#4cac82',
    tint: '#f7fbfa',
    needs: 'Stress management, anxiety support',
    pain: 'Busy schedule, limited time, hard to find right expert',
  },
  {
    name: 'Priya, 32',
    role: 'New Mother',
    image: '/freedom/persona-priya.png',
    color: '#9973df',
    tint: '#f9f7fd',
    needs: 'Emotional support, postpartum guidance',
    pain: 'Overwhelmed, needs privacy, judgment concerns',
  },
  {
    name: 'Ramesh, 45',
    role: 'Family Person',
    image: '/freedom/persona-ramesh.png',
    color: '#0560d3',
    tint: '#f7f9fd',
    needs: 'Relationship & family counseling',
    pain: 'Unsure where to start, cost transparency',
  },
]

const journeyStages = [
  { title: 'Discovery', detail: 'Find the right counsellor', Icon: Compass, color: '#54c298', tint: '#eff7f4' },
  { title: 'Booking', detail: 'Choose & schedule session', Icon: CalendarCheck, color: '#2681fd', tint: '#f1f6fd' },
  { title: 'Consultation', detail: 'Connect & get support', Icon: MessageSquare, color: '#7d54d7', tint: '#f5f2fc' },
  { title: 'Feedback', detail: 'Share feedback & continue care', Icon: MessageSquare, color: '#20a372', tint: '#f0f8f4' },
]

const journeyRows = [
  {
    title: 'User Actions',
    Icon: MousePointerClick,
    tint: '#f8fafe',
    kind: 'list',
    cells: [
      ['Explore counsellors', 'View profiles, reviews & fees', 'Shortlist preferred counsellor'],
      ['Select date & time', 'Choose session type (Chat/audio/video)', 'Make payment & confirm booking'],
      ['Join session', 'Communicate & share', 'Receive support & guidance'],
      ['Rate the session', 'Share feedback', 'View session notes & book again'],
    ],
  },
  {
    title: 'Touchpoints',
    Icon: MapPin,
    tint: '#f8fafe',
    kind: 'touchpoints',
    cells: [
      [
        { title: 'Home', Icon: House },
        { title: 'Search', Icon: Search },
        { title: 'Counsellor Profile', Icon: UserRoundCheck },
        { title: 'Review', Icon: Star },
      ],
      [
        { title: 'Calendar', Icon: CalendarCheck },
        { title: 'Session Type', Icon: MessageSquare },
        { title: 'Payment', Icon: WalletCards },
        { title: 'Confirmation', Icon: BadgeCheck },
      ],
      [
        { title: 'Chat', Icon: MessageSquare },
        { title: 'Audio Call', Icon: Mic },
        { title: 'Video Call', Icon: Video },
        { title: 'In-session Tools', Icon: NotebookPen },
      ],
      [
        { title: 'Feedback', Icon: HeartHandshake },
        { title: 'Session Notes', Icon: NotebookPen },
        { title: 'History', Icon: RotateCcwClock },
        { title: 'Reminders', Icon: BellRing },
      ],
    ],
  },
  {
    title: 'User Needs',
    Icon: Heart,
    tint: '#f3f7fe',
    kind: 'list',
    cells: [
      ['Find trusted & verified counsellors', 'Clear info on expertise, approach & fees'],
      ['Easy scheduling', 'Multiple payment options', 'Instant confirmation'],
      ['Safe, private & seamless experience', 'Effective communication', 'Feeling heard & supported'],
      ['Share feedback easily', 'Access session history', 'Continue the journey'],
    ],
  },
  {
    title: 'Pain Points',
    Icon: TriangleAlert,
    tint: '#fdf6f7',
    kind: 'list',
    cells: [
      ['Too many choices, hard to decide', 'Unclear information or fake reviews'],
      ['Limited availability', 'Complicated booking flow', 'Payment failures or doubts'],
      ['Technical issues', 'Privacy concerns', 'Hard to express feelings'],
      ['No structured feedback', 'Hard to track sessions', 'No follow-up reminders'],
    ],
  },
  {
    title: 'Opportunities',
    Icon: Lightbulb,
    tint: '#fdf8ee',
    kind: 'list',
    cells: [
      ['Smart filters & recommendations', 'Verified badges & real reviews', 'Transparent info & pricing'],
      ['Real-time availability', 'Save & manage payment methods', 'Smooth, simple booking flow'],
      ['Stable, high-quality calls', 'In-session tools & resources', 'Build trust & emotional safety'],
      ['Quick rating & feedback', 'Session notes & history', 'Reminders & next steps'],
    ],
  },
]

const architectureRows = [
  {
    row: 1,
    title: 'Search Counsellors',
    Icon: Search,
    color: '#4ba883',
    tint: '#f3f8f6',
    items: ['Specialization', 'Language', 'Rating', 'Pricing'],
  },
  {
    row: 2,
    title: 'Counsellor Profile',
    Icon: UserRoundCheck,
    color: '#744ac1',
    tint: '#f6f3f9',
    items: ['About', 'Experience', 'Languages', 'Rating', 'Fee', 'Availability'],
  },
  {
    row: 3,
    title: 'Book Appointment',
    Icon: CalendarPlus2,
    color: '#226deb',
    tint: '#f2f6fb',
    items: ['Date', 'Time', 'Chat', 'Audio', 'Video'],
  },
  {
    row: 4,
    title: 'My Appointment',
    Icon: CalendarCheck,
    color: '#ba5a0d',
    tint: '#fdf8ee',
    items: ['Upcoming', 'Past'],
  },
  {
    row: 5,
    title: 'Consultation',
    Icon: MessageSquare,
    color: '#5631be',
    tint: '#f5f2f9',
    items: ['Video', 'Audio', 'Chat'],
  },
  {
    row: 6,
    title: 'Session History',
    Icon: RotateCcwClock,
    color: '#4ba883',
    tint: '#f3f7f5',
    items: ['Previous Sessions', 'Notes', 'Exercise / Prescription'],
  },
  {
    row: 7,
    title: 'Profile',
    Icon: CircleUserRound,
    color: '#eb720f',
    tint: '#fef8f1',
    items: ['Account', 'Payments', 'Settings'],
  },
]

const ideationApproach = [
  { text: 'Understand user needs and pain points', Icon: TriangleAlert, color: '#25a65e', tint: '#e4f3e7' },
  { text: 'Brainstorm collaboratively with diverse perspectives', Icon: Brain, color: '#7666d6', tint: '#f0ecfc' },
  { text: 'Prioritize ideas based on impact and feasibility', Icon: ListFilter, color: '#2879f2', tint: '#ebf2fe' },
  { text: 'Validate ideas with users and iterate', Icon: TicketCheck, color: '#f06e75', tint: '#fff0f1' },
]

const featureIdeas = [
  { title: 'Smart Counsellor Match', detail: 'AI-powered recommendations based on needs, preferences and session history.', Icon: UserRoundSearch, color: '#339954', tint: '#e4f3e7' },
  { title: 'Flexible Booking', detail: 'Real-time availability, easy scheduling and multiple consultation modes.', Icon: CalendarClock, color: '#706ec2', tint: '#f0ecfc' },
  { title: 'Safe & Private', detail: 'End-to-end encryption, secure data handling and privacy-first experience.', Icon: ShieldCheck, color: '#2b66eb', tint: '#ebf2fe' },
  { title: 'In-session Support Tools', detail: 'Exercise, mood tracker, notes and resources to support progress during sessions.', Icon: BriefcaseMedical, color: '#cd4600', tint: '#fff3e7' },
  { title: 'Follow-up & Reminders', detail: 'Smart reminders for sessions, exercises and therapist follow-ups.', Icon: BellRing, color: '#2b66eb', tint: '#ebf2fe' },
  { title: 'Progress Insights', detail: 'Track emotional wellbeing with insights and session summaries.', Icon: ChartNoAxesCombined, color: '#f47275', tint: '#fff0f1' },
]

const wireframes = [
  { src: '/freedom/wireframe-01.png', alt: 'Low-fidelity home and plan wireframe', width: 840, height: 1871 },
  { src: '/freedom/wireframe-02.png', alt: 'Low-fidelity appointment and session type wireframe', width: 851, height: 1849 },
  { src: '/freedom/wireframe-03.png', alt: 'Low-fidelity booking flow wireframe', width: 863, height: 1823, bordered: true },
  { src: '/freedom/wireframe-04.png', alt: 'Low-fidelity discover screen wireframe', width: 875, height: 1798, frameHeight: 1073 },
  { src: '/freedom/wireframe-05.png', alt: 'Low-fidelity counsellor search wireframe', width: 890, height: 1767, frameHeight: 1002 },
  { src: '/freedom/wireframe-06.png', alt: 'Low-fidelity session and consultation wireframe', width: 941, height: 1672 },
  { src: '/freedom/wireframe-07.png', alt: 'Low-fidelity profile and preferences wireframe', width: 853, height: 1844 },
  { src: '/freedom/wireframe-08.png', alt: 'Low-fidelity session summary wireframe', width: 940, height: 1672 },
]

const visualScreens = {
  dashboard: { title: 'Dashboard', src: '/freedom/screen-dashboard.png', alt: 'Freedom app dashboard high-fidelity design', width: 786, height: 1740 },
  discover: { title: 'Discover Services', src: '/freedom/screen-discover.png', alt: 'Freedom app discover services high-fidelity design', width: 758, height: 4096 },
  sessionDetails: { title: 'Sessions Details', src: '/freedom/screen-session-details.png', alt: 'Freedom app session details high-fidelity design', width: 786, height: 2058 },
  sessionSummary: { title: 'Sessions Summary', src: '/freedom/screen-session-summary.png', alt: 'Freedom app session summary high-fidelity design', width: 786, height: 1860 },
  userProfile: { title: 'User Profile', src: '/freedom/screen-user-profile.png', alt: 'Freedom app user profile high-fidelity design', width: 786, height: 1740 },
  booking: { title: 'Booking Counsellor', src: '/freedom/screen-booking-counsellor.png', alt: 'Freedom app counsellor booking high-fidelity design', width: 786, height: 1710 },
  counsellorProfile: { title: 'Counsellor Profile', src: '/freedom/screen-counsellor-profile.png', alt: 'Freedom app counsellor profile high-fidelity design', width: 786, height: 2784 },
}

const coreOfferingScreens = [
  ['/freedom/screen-core-offering.png'],
  ['/freedom/screen-core-offering-01.png', '/freedom/screen-core-offering-04.png'],
  ['/freedom/screen-core-offering-02.png', '/freedom/screen-core-offering-05.png'],
  ['/freedom/screen-core-offering-03.png', '/freedom/screen-core-offering-06.png'],
]

const designPrinciples = [
  { title: 'Calm & Soothing', detail: 'Soft colors and gentle visuals to reduce stress.', icon: '/freedom/principle-calm.svg', iconHeight: 48 },
  { title: 'Trust & Safety', detail: 'Clean layouts and secure feel to build confidence.', icon: '/freedom/principle-trust.svg', iconHeight: 48 },
  { title: 'Clarity & Simplicity', detail: 'Clear hierarchy and spacing for effortless navigation.', icon: '/freedom/principle-clarity.svg', iconHeight: 48 },
  { title: 'Consistency', detail: 'Unified components and patterns across the app.', icon: '/freedom/principle-consistency.svg', iconHeight: 48 },
  { title: 'Empathy & Connection', detail: 'Human-centered design that feels warm and supportive.', icon: '/freedom/principle-empathy.svg', iconHeight: 46 },
]

const handoffSteps = [
  { title: 'Alignment', detail: 'Reviewed requirements, user flows and technical constraints with the team', icon: '/freedom/handoff-step-alignment.svg' },
  { title: 'Documentation', detail: 'Provided clear specs, behaviours, content rules and interaction guidelines.', icon: '/freedom/handoff-step-documentation.svg' },
  { title: 'Developer Handoff', detail: 'Shared design system, assets, and components specs in Figma.', icon: '/freedom/handoff-step-developer.svg' },
  { title: 'QA & Support', detail: 'Collaborated during development, QA and after release for refinements.', icon: '/freedom/handoff-step-qa.svg' },
]

const deliveredAssets = [
  { title: 'Design System', icon: '/freedom/handoff-asset-design-system.svg' },
  { title: 'Component Library', icon: '/freedom/handoff-asset-library.svg' },
  { title: 'UI Screens', icon: '/freedom/handoff-asset-screens.svg' },
  { title: 'Prototype', icon: '/freedom/handoff-asset-prototype.svg' },
  { title: 'Specs & Annotations', icon: '/freedom/handoff-asset-specs.svg' },
  { title: 'Assets & Icons', icon: '/freedom/handoff-asset-icons.svg' },
]

const metricCards = [
  {
    title: 'Adoption',
    description: 'Counsellors onboarded in the first six months',
    target: '1,000+',
    targetDetail: 'Counsellors onboarded',
    supporting: ['New counsellor sign-ups / month', 'Counsellor approval turnaround time'],
    icon: '/freedom/metric-adoption.svg',
    color: '#2ba86e',
    tint: '#f7fbfa',
    targetTint: '#eff7f3',
  },
  {
    title: 'Engagement',
    description: 'Average sessions per active user / month',
    target: '2.5+',
    targetDetail: 'Sessions per active user',
    supporting: ['Monthly active users', 'Average session duration'],
    icon: '/freedom/metric-engagement.svg',
    color: '#1b5ee5',
    tint: '#fafbfe',
    targetTint: '#edf2fd',
  },
  {
    title: 'Revenue',
    description: 'Monthly gross booking value',
    target: '₹50L+',
    targetDetail: 'Monthly gross booking value',
    supporting: ['New counsellor sign-ups / month', 'Counsellor approval turnaround time'],
    icon: '/freedom/metric-revenue.svg',
    color: '#623be3',
    tint: '#fbfafd',
    targetTint: '#f2effb',
  },
  {
    title: 'Retention',
    description: 'Percentage of clients booking repeat sessions',
    target: '35%+',
    targetDetail: 'Repeating booking rate',
    supporting: ['Repeat clients / month', 'Churn rate'],
    icon: '/freedom/metric-retention.svg',
    color: '#2ba86e',
    tint: '#f7fbfa',
    targetTint: '#eff7f3',
  },
]

const improvementSteps = [
  { title: 'Track', detail: 'Measure performance against targets', icon: '/freedom/metric-track.svg' },
  { title: 'Learn', detail: 'Gain insights from user behaviour', icon: '/freedom/metric-learn.svg' },
  { title: 'Iterate', detail: 'Improve features and experience', icon: '/freedom/metric-iterate.svg' },
  { title: 'Grow', detail: 'Scale impact and create value', icon: '/freedom/metric-grow.svg' },
]

const aiTools = [
  // Logo boxes and sprite crops copied from Figma (percentages are relative to the logo box)
  { title: 'ChatGPT', detail: 'Research, Content, Ideation', box: [60, 61], crop: { width: '434.73%', height: '141.47%', left: '-7.74%', top: '-17.6%' } },
  { title: 'Claude', detail: 'Analyze, Summarization, Insights Generation', box: [59, 60], crop: { width: '435.66%', height: '147.52%', left: '-124.11%', top: '-21.03%' } },
  { title: 'Figma AI', detail: 'UI Exploration, Content Ideas', box: [40, 60], crop: { width: '646.38%', height: '144.27%', left: '-365.83%', top: '-18.77%' } },
  { title: 'FigJam', detail: 'Journey Mapping', box: [59, 60], crop: { width: '545.83%', height: '178.96%', left: '-425.97%', top: '-33.53%' } },
]

function IconTile({ Icon, color = '#2563eb', tint = '#edf2fd', size = 50, iconSize }) {
  return (
    <span
      className="freedom-icon-tile"
      style={{ '--icon-color': color, '--icon-tint': tint, '--tile-size': `${size}px` }}
      aria-hidden="true"
    >
      <Icon size={iconSize || Math.round(size * 0.48)} strokeWidth={1.8} />
    </span>
  )
}

function SectionHeading({ title, description, id }) {
  return (
    <div className="freedom-section-heading">
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function JourneyRow({ row }) {
  return (
    <div className={`freedom-journey-row freedom-journey-row--${row.kind}`}>
      <div className="freedom-journey-axis" style={{ '--axis-tint': row.tint }}>
        <row.Icon aria-hidden="true" size={24} strokeWidth={1.8} />
        <strong>{row.title}</strong>
      </div>
      <div className="freedom-journey-cells">
        {row.cells.map((cell, index) => (
          <div className="freedom-journey-cell" key={`${row.title}-${index}`}>
            {row.kind === 'touchpoints' ? (
              <div className="freedom-touchpoints">
                {cell.map(({ title, Icon }) => (
                  <div className="freedom-touchpoint" key={title}>
                    <Icon aria-hidden="true" size={24} strokeWidth={1.7} />
                    <span>{title}</span>
                  </div>
                ))}
              </div>
            ) : (
              <ul>
                {cell.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function ScreenCard({ screen, className = '' }) {
  return (
    <figure className={`freedom-screen-card ${className}`}>
      <figcaption>{screen.title}</figcaption>
      <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" />
    </figure>
  )
}

function FreedomCaseStudy() {
  return (
    <>
    <BackToHome />
    <main className="freedom-case-page" id="top">
      <div className="freedom-canvas">
        <section className="freedom-hero" aria-labelledby="freedom-hero-title">
          <div className="freedom-hero-copy">
            <p className="freedom-kicker">Case Study — Mobile App</p>
            <div className="freedom-brand" aria-label="Freedom — Get Paramarsh">
              <img className="freedom-brand-mark" src="/freedom/hero-logo-mark.svg" alt="Freedom" />
              <img className="freedom-brand-tagline" src="/freedom/hero-logo-tagline.svg" alt="" />
              <img className="freedom-brand-leaves" src="/freedom/hero-logo-leaves.svg" alt="" />
            </div>
            <h1 id="freedom-hero-title">Get Paramarsh. Feel Free.</h1>
            <p className="freedom-hero-intro">
              <strong>Freedom App</strong> is a mobile-first counseling platform designed to connect people with licensed counsellors and therapists through <strong>chat, audio and video consultations</strong>.
            </p>
          </div>
          <div className="freedom-hero-services" aria-label="Ways to get support">
            {serviceModes.map(({ title, detail, Icon, color, tint }) => (
              <div className="freedom-service" key={title}>
                <IconTile Icon={Icon} color={color} tint={tint} size={60} iconSize={30} />
                <div>
                  <strong>{title}</strong>
                  <span>{detail}</span>
                </div>
              </div>
            ))}
          </div>
          <img
            className="freedom-hero-art"
            src="/freedom/hero-devices.png"
            alt="Freedom counseling app shown on two mobile phones"
            width={826}
            height={687}
            fetchPriority="high"
          />
        </section>

        <section className="freedom-section freedom-about" aria-labelledby="freedom-about-title">
          <SectionHeading
            id="freedom-about-title"
            title="About My Role"
            description="I led the end-to-end UX design of Freedom App, a mobile -first counseling platform that connects people with trusted therapists for guidance, support and better mental well-being."
          />
          <div className="freedom-role-row">
            <img
              className="freedom-about-art"
              src="/freedom/about-illustration.png"
              alt="A designer exploring a mental health app concept"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <div className="freedom-role-card">
              {roleDetails.map(({ title, Icon, color, tint, content, detail }) => (
                <div className="freedom-role-detail" key={title}>
                  <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={26} />
                  <div>
                    <strong>{title}</strong>
                    <p>{content}</p>
                    {detail && <span>{detail}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="freedom-mission">
            <img src="/freedom/mission-icon.svg" alt="" width={75} height={74} loading="lazy" decoding="async" />
            <span className="freedom-mission-divider" aria-hidden="true" />
            <div>
              <strong>My Design Mission</strong>
              <p>To design a simple, empathetic and trustworthy experience that makes counseling accessible, private and effective for everyone.</p>
            </div>
          </div>
        </section>

        <section className="freedom-section freedom-band freedom-understand" aria-labelledby="freedom-understand-title">
          <SectionHeading
            id="freedom-understand-title"
            title="01 — Understand the Business"
            description="The initial requirement was not simply to build a consultation app. The platform needed to create a trustworthy bridge between clients and qualified counsellors while also giving counsellors and administrators the tools to operate the service effectively."
          />
          <div className="freedom-business-panel">
            <div className="freedom-objectives">
              <h3>Objectives</h3>
              {objectives.map(({ text, Icon }) => (
                <div className="freedom-business-item" key={text}>
                  <IconTile Icon={Icon} color="#24a255" tint="#e3f2e7" size={50} iconSize={25} />
                  <p>{text}</p>
                </div>
              ))}
            </div>
            <div className="freedom-business-divider" aria-hidden="true" />
            <div className="freedom-offerings">
              <h3>Core Offerings</h3>
              <div className="freedom-offerings-grid">
                {offerings.map(({ text, Icon, color, tint }) => (
                  <div className="freedom-business-item" key={text}>
                    <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={25} />
                    <p>{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="freedom-stakeholders">
            <h3>Stakeholders</h3>
            <div className="freedom-stakeholder-grid">
              {stakeholders.map(({ title, detail, Icon, color, tint }) => (
                <article className="freedom-stakeholder-card" key={title}>
                  <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={25} />
                  <div><h4>{title}</h4><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-challenge" aria-labelledby="freedom-challenge-title">
          <SectionHeading
            id="freedom-challenge-title"
            title="02 — Identify the Core Challenge"
            description="Users often felt overwhelmed while searching for the right counsellor, unsure about trust, availability, cost and the consultation experience. Freedom App aims to remove these barriers and make every step simple, clear and reassuring."
          />
          <div className="freedom-challenge-content">
            <h3>Key Challenges</h3>
            <div className="freedom-challenge-grid">
              {challenges.map(({ title, detail, color }) => (
                <article className="freedom-challenge-card" key={title} style={{ '--challenge-color': color }}>
                  <h4>{title}</h4>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-discover" aria-labelledby="freedom-discover-title">
          <SectionHeading
            id="freedom-discover-title"
            title="03 — Discover Users & Their Needs"
            description="We conducted user research through surveys, interviews and competitor analysis to understand the real needs, pain points and expectations of people seeking mental health support."
          />
          <div className="freedom-research">
            <h3>Research Method</h3>
            <div className="freedom-research-row">
              <div className="freedom-research-list">
                {researchMethods.map(({ title, detail, Icon, color, tint }) => (
                  <article className="freedom-research-card" key={title}>
                    <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={25} />
                    <div><h4>{title}</h4><p>{detail}</p></div>
                  </article>
                ))}
              </div>
              <img
                className="freedom-discover-art"
                src="/freedom/discover-illustration.png"
                alt="A person researching mental health support on a laptop"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="freedom-personas">
            <h3>User Personas</h3>
            <div className="freedom-persona-wrap">
              {personas.map(({ name, role, image, color, tint, needs, pain }) => (
                <article className="freedom-persona-card" key={name} style={{ '--persona-color': color, '--persona-tint': tint }}>
                  <div className="freedom-persona-heading">
                    <img src={image} alt="" width={160} height={160} loading="lazy" decoding="async" />
                    <div><h4>{name}</h4><strong>{role}</strong></div>
                  </div>
                  <div className="freedom-persona-copy">
                    <div><strong>Needs</strong><p>{needs}</p></div>
                    <div><strong>Pain Points</strong><p>{pain}</p></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-journey" aria-labelledby="freedom-journey-title">
          <SectionHeading
            id="freedom-journey-title"
            title="04 — Map the User Journey"
            description="We mapped the end-to-end journey of users to understand their actions, emotions and needs at every step."
          />
          <div className="freedom-journey-scroll">
            <div className="freedom-journey-map">
              <div className="freedom-journey-stage-row">
                <div className="freedom-journey-axis freedom-journey-axis--stage">
                  <Route aria-hidden="true" size={24} strokeWidth={1.8} />
                  <strong>Journey Stage</strong>
                </div>
                <div className="freedom-journey-cells">
                  {journeyStages.map(({ title, detail, Icon, color, tint }) => (
                    <div className="freedom-journey-stage" key={title} style={{ '--stage-color': color, '--stage-tint': tint }}>
                      <IconTile Icon={Icon} color={color} tint="transparent" size={40} iconSize={26} />
                      <div><strong>{title}</strong><span>{detail}</span></div>
                    </div>
                  ))}
                </div>
              </div>
              {journeyRows.map((row) => <JourneyRow row={row} key={row.title} />)}
            </div>
          </div>
          <div className="freedom-journey-goal">
            <Goal aria-hidden="true" size={44} strokeWidth={1.8} />
            <strong>Goal</strong>
            <span className="freedom-journey-goal-divider" aria-hidden="true" />
            <p>Make every step intuitive, trustworthy and supportive — so users can focus on what truly matters: their mental well-being.</p>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-architecture" aria-labelledby="freedom-architecture-title">
          <SectionHeading
            id="freedom-architecture-title"
            title="05 — Define the Information Architecture"
            description="We structured Freedom App’s information architecture to help users find what they need, when they need it — quickly, easily and with clarity."
          />
          <div className="freedom-ia-scroll">
            <div className="freedom-ia-map">
              {architectureRows.map(({ row, title, Icon, color, tint, items }) => (
                <div className={`freedom-ia-row freedom-ia-row--${row}`} key={title}>
                  {row === 4 && (
                    <div className="freedom-ia-home">
                      <House aria-hidden="true" size={24} strokeWidth={1.8} />
                      <span>Home</span>
                    </div>
                  )}
                  <div className="freedom-ia-label" style={{ '--ia-color': color, '--ia-tint': tint }}>
                    <Icon aria-hidden="true" size={24} strokeWidth={1.8} />
                    <strong>{title}</strong>
                  </div>
                  <div className="freedom-ia-items" style={{ '--ia-tint': tint }}>
                    {items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-ideate" aria-labelledby="freedom-ideate-title">
          <div className="freedom-ideate-intro">
            <div>
              <SectionHeading
                id="freedom-ideate-title"
                title="06 — Ideate"
                description="We explored multiple ideas across features, experience enhancements and support tools to create a compassionate, effective and trustworthy mental wellbeing platform."
              />
            </div>
            <img
              src="/freedom/ideation-illustration.png"
              alt="A designer ideating mental wellness app features"
              width={1536}
              height={1024}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="freedom-ideation-approach">
            <h3>Ideation Approach</h3>
            <div className="freedom-approach-grid">
              {ideationApproach.map(({ text, Icon, color, tint }) => (
                <article className="freedom-approach-card" key={text}>
                  <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={25} />
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-feature-ideas">
            <h3>Feature Ideas</h3>
            <div className="freedom-feature-grid">
              {featureIdeas.map(({ title, detail, Icon, color, tint }) => (
                <article className="freedom-feature-card" key={title}>
                  <IconTile Icon={Icon} color={color} tint={tint} size={50} iconSize={25} />
                  <div><h4 style={{ color }}>{title}</h4><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-wireframes" aria-labelledby="freedom-wireframes-title">
          <SectionHeading
            id="freedom-wireframes-title"
            title="07 — Low-Fidelity Wireframes"
            description="These low-fidelity wireframes focus on layout, content hierarchy and user flow to validate structure and usability early in the design process."
          />
          <div className="freedom-wireframe-grid">
            {wireframes.map(({ src, alt, width, height, frameHeight, bordered }) => (
              <figure
                className={`freedom-wireframe${frameHeight ? ' freedom-wireframe--cropped' : ''}${bordered ? ' freedom-wireframe--bordered' : ''}`}
                style={frameHeight ? { '--wireframe-frame-height': frameHeight } : undefined}
                key={src}
              >
                <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-band freedom-visual-design" aria-labelledby="freedom-visual-title">
          <SectionHeading
            id="freedom-visual-title"
            title="08 — Visual Design"
            description="A calm, empathetic and trustworthy visual language that promotes well-being and builds connection."
          />
          <div className="freedom-visual-overview">
            <div className="freedom-visual-column freedom-visual-column--dashboard">
              <ScreenCard screen={visualScreens.dashboard} />
              <ScreenCard screen={visualScreens.userProfile} className="freedom-screen-card--offset-user" />
            </div>
            <div className="freedom-visual-column freedom-visual-column--discover">
              <ScreenCard screen={visualScreens.discover} />
            </div>
            <div className="freedom-visual-column freedom-visual-column--session">
              <ScreenCard screen={visualScreens.sessionDetails} />
              <ScreenCard screen={visualScreens.booking} className="freedom-screen-card--offset-booking" />
            </div>
            <div className="freedom-visual-column freedom-visual-column--summary">
              <ScreenCard screen={visualScreens.sessionSummary} />
              <ScreenCard screen={visualScreens.counsellorProfile} className="freedom-screen-card--offset-counsellor" />
            </div>
          </div>
          <div className="freedom-core-offering">
            <h3>Core Offering</h3>
            <div className="freedom-core-offering-grid">
              {coreOfferingScreens.map((screens, columnIndex) => (
                <div className="freedom-core-offering-column" key={columnIndex}>
                  {screens.map((src) => (
                    <img
                      src={src}
                      alt={`Freedom app core offering screen ${columnIndex + 1}`}
                      width={786}
                      height={src === '/freedom/screen-core-offering.png' ? 1788 : 3538}
                      key={src}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="freedom-design-principles">
            <h3>Design Principles</h3>
            <div className="freedom-principle-grid">
              {designPrinciples.map(({ title, detail, icon, iconHeight }) => (
                <article className="freedom-principle" key={title}>
                  <img src={icon} alt="" width={48} height={iconHeight} loading="lazy" decoding="async" />
                  <div><strong>{title}</strong><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-handoff" aria-labelledby="freedom-handoff-title">
          <SectionHeading
            id="freedom-handoff-title"
            title="Handoff"
            description="Designed the client experience as the primary mobile journey while establishing reusable patterns that could scale across counsellor and administrative workflows."
          />
          <div className="freedom-handoff-main">
            <div className="freedom-handoff-deliverables">
              <h3>Design Deliverables</h3>
              <p>A complete set of production-ready deliverables for development across all platforms.</p>
              <img
                src="/freedom/handoff-devices.png"
                alt="Freedom mobile application screens prepared for handoff"
                width={693}
                height={401}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="freedom-handoff-process">
              <h3>Handoff Process</h3>
              <ol>
                {handoffSteps.map(({ title, detail, icon }, index) => (
                  <li key={title}>
                    <img src={icon} alt="" width={40} height={40} loading="lazy" decoding="async" />
                    <div><strong><span>{index + 1}.</span> {title}</strong><p>{detail}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="freedom-assets-delivered">
            <h3>Assets Delivered</h3>
            <div className="freedom-delivered-grid">
              {deliveredAssets.map(({ title, icon }) => (
                <div className="freedom-delivered-card" key={title}>
                  <img src={icon} alt="" width={60} height={60} loading="lazy" decoding="async" />
                  <span>{title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="freedom-section-rule" aria-hidden="true" />
        </section>

        <section className="freedom-section freedom-metrics" aria-labelledby="freedom-metrics-title">
          <SectionHeading
            id="freedom-metrics-title"
            title="Success Metrics"
            description="The success of Freedom App will be measured across key adoption, engagement, revenue and retention metrics aligned to the business goals defined in the BRD."
          />
          <div className="freedom-metric-grid">
            {metricCards.map(({ title, description, target, targetDetail, supporting, icon, color, tint, targetTint }) => (
              <article className="freedom-metric-card" key={title} style={{ '--metric-color': color, '--metric-tint': tint, '--metric-target-tint': targetTint }}>
                <div className="freedom-metric-overview">
                  <img src={icon} alt="" width={80} height={80} loading="lazy" decoding="async" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                <div className="freedom-metric-target">
                  <strong>Target</strong>
                  <b>{target}</b>
                  <span>{targetDetail}</span>
                </div>
                <div className="freedom-metric-supporting">
                  <h4>Supporting Metrics</h4>
                  <ul>{supporting.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          <div className="freedom-improvement">
            <div className="freedom-improvement-intro">
              <img src="/freedom/metric-goal.svg" alt="" width={80} height={80} loading="lazy" decoding="async" />
              <div><h3>Continuous Improvement</h3><p>We will continuously track, learn and iterate to improve user experience, increase engagement and deliver sustainable business growth.</p></div>
            </div>
            <div className="freedom-improvement-grid">
              {improvementSteps.map(({ title, detail, icon }) => (
                <article className="freedom-improvement-card" key={title}>
                  <img src={icon} alt="" width={48} height={48} loading="lazy" decoding="async" />
                  <div><h4>{title}</h4><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="freedom-final-story" aria-labelledby="freedom-final-title">
          <h2 id="freedom-final-title">The Final Story</h2>
          <p>Freedom is more than an app — it’s a supportive companion that empowers people to take a positive step toward better mental well-being.</p>
        </section>

        <section className="freedom-section freedom-ai" aria-labelledby="freedom-ai-title">
          <div className="freedom-ai-intro">
            <h2 id="freedom-ai-title">How AI Empowered My Design Process</h2>
            <p>AI helped me ask better questions, explore more possibilities and design with greater empathy and accuracy.</p>
          </div>
          <div className="freedom-ai-tools">
            <h3>AI Tools in My Workflow</h3>
            <div className="freedom-ai-grid">
              {aiTools.map(({ title, detail, box, crop }) => (
                <article className="freedom-ai-card" key={title}>
                  <div className="freedom-ai-logo" style={{ width: box[0], height: box[1] }}>
                    <img src="/freedom/ai-tools.png" alt="" width={2172} height={724} loading="lazy" decoding="async" style={crop} />
                  </div>
                  <div><h4>{title}</h4><p>{detail}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <OtherWorks current="freedom" className="freedom-section freedom-other-works" />
      </div>
    </main>
    </>
  )
}

export default FreedomCaseStudy
