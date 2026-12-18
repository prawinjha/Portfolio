import { CaseShell, Reel, Shot, StageRail } from './CaseParts'

// Oakstone CME case study. Every line of copy comes from the previous case study page.

const challenges = [
  ['Complex navigation', 'Information hierarchy was complicated, making it difficult for users to find what they need.'],
  ['Poor content discoverability', 'Relevant courses and resources weren’t easy to find or surface.'],
  ['Inconsistent cross-platform experience', 'Web and mobile experiences lacked consistency in layout, interactions and functionality.'],
  ['Limited learning progress visibility', 'Users found it difficult to track completed content and remaining requirements.'],
  ['High cognitive load', 'Too much information and clutter created overwhelm and reduced focus.'],
]

const goals = [
  ['Improve content discovery', 'Help users find the most relevant CME content quickly and effortlessly.'],
  ['Increase engagement', 'Encourage longer and more frequent learning sessions across all devices.'],
  ['Improve cross-platform experience', 'Deliver a consistent, seamless experience across web, iOS and Android.'],
  ['Increase course completion', 'Simplify the learning journey and help users complete more courses.'],
  ['Improve product satisfaction', 'Create a modern, intuitive experience that users love and trust.'],
]

const stages = [
  { id: 'understand', label: 'Understand' },
  { id: 'identify', label: 'Identify' },
  { id: 'define', label: 'Define' },
  { id: 'ideate', label: 'Ideate' },
  { id: 'design', label: 'Design' },
  { id: 'analyze', label: 'Analyze' },
]

const questions = [
  'What are the primary business goals?',
  'Who are our primary users?',
  'What problems are we trying to solve?',
  'How does the platform differentiate itself?',
  'Which features generate the highest engagement?',
  'What are the biggest customer complaints?',
  'How do we define success?',
]

const journey = [
  { step: 'Discover', action: 'Looks for relevant content or courses', feeling: 'Confused', mood: 0.62, pain: 'Hard to find relevant content', chance: 'Improve search and content recommendation' },
  { step: 'Explore', action: 'Browses content, reads details', feeling: 'Overwhelmed', mood: 0.86, pain: 'Too many options, not sure what to choose', chance: 'Simplify content categories and filters' },
  { step: 'Learn', action: 'Starts learning through modules', feeling: 'Engaged', mood: 0.48, pain: 'Content not always engaging or easy to understand', chance: 'Make content engaging and easy to consume' },
  { step: 'Apply', action: 'Applies learnings in real work scenarios', feeling: 'Confident', mood: 0.3, pain: 'Hard to find real world application examples', chance: 'Provide practical examples and tools' },
  { step: 'Track', action: 'Checks progress and achievements', feeling: 'Motivated', mood: 0.12, pain: 'No clear visibility of progress or completion', chance: 'Show clear progress and completion' },
]

const sitemap = [
  ['Specialties', ['All Specialties', 'My Specialties', 'Popular Specialties', 'Browse by Topic']],
  ['Courses', ['All Courses', 'Featured Courses', 'CME / CE Courses', 'Course Categories']],
  ['Videos', ['All Videos', 'Featured Videos', 'By Topic', 'By Duration', 'Latest Videos']],
  ['Journal Reviews', ['All Journal Reviews', 'Latest Reviews', 'By Specialty', 'By Publication', 'Clinical Updates']],
  ['Playlists', ['All Playlists', 'Featured Playlists', 'My Playlists', 'Create Playlist']],
  ['Saved Content', ['Saved Courses', 'Saved Videos', 'Saved Journal Reviews', 'Saved Viewed']],
  ['CME Credits', ['My CME Dashboard', 'CME Certificates', 'Credits By Year', 'Credit History', 'Requirements']],
  ['Profile', ['Profile', 'Account Information', 'My Activity', 'Communication Preferences', 'Payment Method', 'Sign Out']],
]

const metrics = [
  ['68%', 'Increase in content discovery'],
  ['42%', 'Increase in course completions'],
  ['33%', 'Increase in average session duration'],
  ['57%', 'Increase in saves to playlist'],
  ['4.6', 'User satisfaction score, out of 5'],
  ['39%', 'Increase in resource downloads'],
]

// A smooth line through the five moods: the thread again
function moodPath() {
  const pts = journey.map((j, i) => [(i + 0.5) * 200, 10 + j.mood * 100])
  let d = `M0 ${pts[0][1]} L${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length; i += 1) {
    const [x0, y0] = pts[i - 1]
    const [x1, y1] = pts[i]
    const mx = (x0 + x1) / 2
    d += ` C${mx} ${y0} ${mx} ${y1} ${x1} ${y1}`
  }
  return `${d} L1000 ${pts[pts.length - 1][1]}`
}

function StageHead({ id, n, title, children }) {
  return (
    <header className="cs-stage__head">
      <p className="cs-stage__n">Stage {n} of 6</p>
      <h2 id={`${id}-title`}>{title}</h2>
      <p className="cs-stage__intro">{children}</p>
    </header>
  )
}

export default function OakstoneCase({ project }) {
  return (
    <CaseShell slug="oakstone">
      <section className="cs-hero" aria-labelledby="cs-title">
        <p className="cs-kicker"><a href="/#work">Selected work</a><span aria-hidden="true">/</span>Oakstone CME · Healthcare · Web & mobile</p>
        <h1 id="cs-title">{project.title}</h1>
        <p className="cs-hero__intro">{project.intro}</p>
        <Shot slot="oakstone" className="cs-hero__shot" eager />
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
        <h2 id="about-title">About the Oakstone CME</h2>
        <p className="cs-about__lead">
          Oakstone CMEInfo Insider is a <em>digital learning platform</em> designed for physicians, specialists, residents, and healthcare professionals to access accredited Continuing Medical Education (CME) content.
        </p>
        <div className="cs-about__more">
          <p>The platform provides video lectures, board reviews, journal summaries, clinical updates, quizzes, and playlists, enabling users to earn CME credits anytime, anywhere.</p>
          <p>The objective was to modernize the experience across web and mobile while making educational content easier to discover, consume, and manage.</p>
        </div>
      </section>

      <section className="cs-challenge" aria-labelledby="challenge-title">
        <div className="cs-challenge__head">
          <h2 id="challenge-title">The challenge</h2>
          <p>Healthcare professionals needed a faster, simpler way to discover relevant CME content and manage their learning journey across web and mobile.</p>
        </div>
        <ol className="cs-challenge__list">
          {challenges.map(([title, body]) => (
            <li key={title}><h3>{title}</h3><p>{body}</p></li>
          ))}
        </ol>
      </section>

      <section className="cs-goals" aria-labelledby="goals-title">
        <div className="cs-goals__head">
          <h2 id="goals-title">Business goals</h2>
          <p>Our redesign is aligned with key business objectives to deliver measurable value for users and the organization.</p>
        </div>
        <dl className="cs-goals__list">
          {goals.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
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
        <StageHead id="understand" n={1} title="Understand">
          Before designing anything, I began by understanding the business goals, user needs, and existing pain through research and stakeholder collaboration.
        </StageHead>
        <div className="cs-understand">
          <div>
            <h3 className="cs-sub">Stakeholder interview questions</h3>
            <ol className="cs-questions">
              {questions.map((q) => <li key={q}>{q}</li>)}
            </ol>
          </div>
          <div>
            <h3 className="cs-sub">Deliverables</h3>
            <ol className="cs-deliverables">
              {['Product understanding', 'Business goals', 'Success metrics', 'Project scope'].map((d) => <li key={d}>{d}</li>)}
            </ol>
          </div>
        </div>
      </section>

      {/* 2 Identify */}
      <section className="cs-stage cs-stage--alt" id="identify" aria-labelledby="identify-title">
        <StageHead id="identify" n={2} title="Identify">
          I analyzed research findings to identify key user segments, map their journey, and uncover pain points and opportunities that shape meaningful design solutions.
        </StageHead>

        <div className="cs-research">
          <div>
            <h3 className="cs-sub">UX research</h3>
            <p className="cs-research__lead">We conducted user interviews with <em>15 physicians</em> across various specialties to uncover their pain points and learning habits.</p>
            <ul className="cs-tags">
              {['Competitive Analysis', 'Existing Product Review', 'Analytics Review', 'Customer Support Feedback'].map((m) => <li key={m}>{m}</li>)}
            </ul>
          </div>
          <dl className="cs-insights3">
            <div><dt>Key user insights</dt><dd>Users need a simpler way to discover relevant content quickly and stay updated with what matters most.</dd></div>
            <div><dt>Key pain points</dt><dd>Complex navigation, inconsistent experience, and lack of progress visibility create friction.</dd></div>
            <div><dt>Key opportunities</dt><dd>Personalized content, intuitive navigation, and progress tracking can drive engagement.</dd></div>
          </dl>
        </div>

        <article className="cs-persona" aria-labelledby="persona-title">
          <div className="cs-persona__who">
            <h3 className="cs-sub" id="persona-title">User persona</h3>
            <p className="cs-persona__name">Sarah Thompson</p>
            <p className="cs-persona__role">Family Medicine Physician</p>
            <dl className="cs-persona__facts">
              <div><dt>Age</dt><dd>35</dd></div>
              <div><dt>Experience</dt><dd>12+ years</dd></div>
              <div><dt>Location</dt><dd>Boston, MA</dd></div>
              <div><dt>Primary devices</dt><dd>Desktop · Mobile</dd></div>
            </dl>
          </div>
          <blockquote className="cs-persona__quote">
            <p>“I need quick access to the right content at the right time so I can stay current and provide better care.”</p>
          </blockquote>
          <div className="cs-persona__lists">
            <div>
              <h4>Goals</h4>
              <ul>
                <li>Stay current with medical research and guidelines</li>
                <li>Earn CME credits efficiently</li>
                <li>Find relevant, trustworthy content quickly</li>
                <li>Fit continuing education into a busy schedule</li>
              </ul>
            </div>
            <div>
              <h4>Frustrations</h4>
              <ul>
                <li>Takes too long to find relevant content</li>
                <li>Too much content makes selection difficult</li>
                <li>Inconsistent experience across devices</li>
                <li>Limited visibility into CME progress</li>
              </ul>
            </div>
          </div>
        </article>

        <div className="cs-journey" aria-labelledby="journey-title">
          <h3 className="cs-sub" id="journey-title">User journey map</h3>
          <p className="cs-journey__hint">Swipe to see all five steps</p>
          <div className="cs-journey__scroll" tabIndex={0} role="region" aria-label="User journey map, scrollable">
            <table className="cs-journey__table">
              <thead>
                <tr><td />{journey.map((j, i) => <th scope="col" key={j.step}>{i + 1}. {j.step}</th>)}</tr>
              </thead>
              <tbody>
                <tr><th scope="row">User actions</th>{journey.map((j) => <td key={j.step}>{j.action}</td>)}</tr>
                <tr className="cs-journey__mood">
                  <th scope="row">Emotions</th>
                  <td colSpan={5}>
                    <div className="cs-mood">
                      <svg viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d={moodPath()} /></svg>
                      <ol>
                        {journey.map((j) => (
                          <li key={j.step} style={{ '--y': `${((10 + j.mood * 100) / 120) * 100}%` }}>
                            <span className="cs-mood__dot" aria-hidden="true" />
                            <span className="cs-mood__label">{j.feeling}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </td>
                </tr>
                <tr><th scope="row">Pain points</th>{journey.map((j) => <td key={j.step}>{j.pain}</td>)}</tr>
                <tr className="cs-journey__chance"><th scope="row">Opportunities</th>{journey.map((j) => <td key={j.step}>{j.chance}</td>)}</tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3 Define */}
      <section className="cs-stage" id="define" aria-labelledby="define-title">
        <StageHead id="define" n={3} title="Define">
          With the problems identified, I shaped the information architecture around what users need to find, learn, and manage effortlessly.
        </StageHead>
        <div className="cs-sitemap" aria-label="Oakstone information architecture">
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
        <p className="cs-purpose"><span>Purpose</span> The information architecture is designed to help healthcare professionals quickly discover relevant CME content, continue learning, and track their progress with ease.</p>
      </section>

      {/* 4 Ideate */}
      <section className="cs-stage cs-stage--alt" id="ideate" aria-labelledby="ideate-title">
        <StageHead id="ideate" n={4} title="Ideate">
          Based on user insights, I explored multiple solutions through low-fidelity wireframes to address key pain points and improve the overall learning experience.
        </StageHead>
        <div className="cs-reels">
          <Reel kind="desktop" src="/oakstone-wireframe-stage.webp" alt="Low-fidelity desktop web-app wireframes for Oakstone CME" caption="Low-fidelity wireframes · Web app (desktop)" />
          <div className="cs-reels__phones">
            <Reel kind="phone" src="/oakstone-wireframes-a.webp" alt="Low-fidelity Oakstone mobile and tablet wireframes" caption="Mobile" />
            <Reel kind="phone" src="/oakstone-wireframes-b.webp" alt="Additional Oakstone course and video wireframes" caption="Courses and video" />
            <Reel kind="phone" src="/oakstone-wireframes-c.webp" alt="Additional Oakstone app wireframes" caption="App" />
          </div>
        </div>
      </section>

      {/* 5 Design */}
      <section className="cs-stage" id="design" aria-labelledby="design-title">
        <StageHead id="design" n={5} title="Design">
          I applied the visual language, components, and interactions to bring the experience to life.
        </StageHead>
        <div className="cs-reels">
          <Reel kind="desktop" src="/oakstone-final-design-stage.webp" alt="High-fidelity desktop Oakstone CME web-app screens" caption="High-fidelity design · Web app (desktop)" />
          <div className="cs-reels__phones">
            <Reel kind="phone" src="/oakstone-final-screens-a.webp" alt="Oakstone mobile experience screens" caption="Web app (mobile)" />
            <Reel kind="phone" src="/oakstone-final-screens-b.webp" alt="Oakstone mobile course and video screens" caption="Mobile app" />
            <Reel kind="phone" src="/oakstone-final-screens-c.webp" alt="Oakstone mobile learning and profile screens" caption="Playlist and player" />
          </div>
        </div>
        <div className="cs-outcome">
          <h3>Key outcome from design</h3>
          <ul>
            <li>Clear visual hierarchy improves content discovery.</li>
            <li>Consistent components enable faster development and scalability.</li>
            <li>Clean layouts and micro interactions enhance user engagement.</li>
            <li>Accessible design ensures inclusive and seamless learning for all.</li>
          </ul>
        </div>
      </section>

      {/* 6 Analyze */}
      <section className="cs-stage cs-stage--alt" id="analyze" aria-labelledby="analyze-title">
        <StageHead id="analyze" n={6} title="Analyze">
          I measured success through data, user feedback, and usability testing to refine the experience and drive continuous improvement.
        </StageHead>
        <h3 className="cs-sub">Success metrics</h3>
        <dl className="cs-metrics">
          {metrics.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value === '4.6' ? <>4.6<small>/5</small></> : value}</dd></div>
          ))}
        </dl>
        <h3 className="cs-sub cs-learned__title">Key insights</h3>
        <div className="cs-learned">
          <div>
            <h3>What’s working well</h3>
            <ul>
              <li>Data and user feedback highlighted what’s working well and areas to improve.</li>
              <li>Resume learning feature is widely used and appreciated.</li>
              <li>Playlists and saved content organization improved engagement.</li>
              <li>Clean UI and consistent patterns enhanced overall usability.</li>
            </ul>
          </div>
          <div>
            <h3>Areas to improve</h3>
            <ul>
              <li>Some users want more filters in search and browse.</li>
              <li>Downloads management can be more intuitive.</li>
              <li>A few users expect offline video playback.</li>
              <li>More customization options for playlists.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cs-ai" aria-labelledby="ai-title">
        <h2 id="ai-title">AI-augmented process</h2>
        <p className="cs-ai__lead">Throughout this project, I utilized AI tools to accelerate my workflow and enhance creativity.</p>
        <dl>
          <div><dt>Research clustering</dt><dd>Used LLMs to quickly synthesize qualitative themes from user interview transcripts.</dd></div>
          <div><dt>Ideation</dt><dd>Generated diverse “How Might We” (HMW) questions to brainstorm solutions for complex navigation.</dd></div>
          <div><dt>Copywriting</dt><dd>Drafted clear, concise microcopy and initial case study outlines.</dd></div>
        </dl>
      </section>
    </CaseShell>
  )
}
