import { CaseShell, Reel, Shot, StageRail } from './CaseParts'
import './PropelCase.css'

// PropelUI (propelui.in) case study. Facts, copy samples and colours come from the live site.

const A = '/propelui/'
const SITE = 'https://www.propelui.in/'

const goals = [
  ['Send each visitor the right way', 'Learners and product teams need different things, so the site asks who you are early.'],
  ['Make the first step free', 'A demo class for learners and a UX teardown for teams come before any payment.'],
  ['Answer the money question', 'Course fees and starting prices for consulting are on the page, not behind a call.'],
  ['Stay honest', 'Limits, sample work and career support are described as they are.'],
]

const stages = [
  { id: 'structure', label: 'Structure' },
  { id: 'homepage', label: 'Home page' },
  { id: 'academy', label: 'Academy' },
  { id: 'consulting', label: 'Consulting' },
  { id: 'phone', label: 'Phone' },
]

const paths = [
  {
    who: 'Learners',
    line: 'Become a job-ready product designer',
    steps: [
      ['Who they are', 'Graduates, career switchers, and designers or developers moving into product roles'],
      ['What they compare', 'Curriculum, batch timings, fees and student work'],
      ['Free first step', 'A 60-minute demo class, in the studio or online'],
      ['What follows', 'A 16-week program with at most 5 students'],
    ],
  },
  {
    who: 'Product teams',
    line: 'Fix your product’s UX or build a design system that scales',
    steps: [
      ['Who they are', 'Startups, SaaS and fintech teams, and enterprises'],
      ['What they compare', 'Scope, deliverables, timeline and price'],
      ['Free first step', 'A 15-minute video teardown of their product'],
      ['What follows', 'A UX audit, a design system or a monthly design partner'],
    ],
  },
]

const sitemap = [
  ['Academy', ['Product Design Program', 'Design Systems Pro', 'Weekend workshops', 'Student work']],
  ['Consulting', ['UX audits', 'Design systems', 'Team training', 'Example case studies']],
  ['About', ['Founder’s story', 'How I teach', 'Student reviews', 'Contact']],
  ['First steps', ['Free demo class', 'Free UX teardown', 'WhatsApp chat']],
]

const homeNotes = [
  ['One headline, one offer', 'The first line says what you learn and who teaches it.'],
  ['Proof beside the button', 'Google rating, student count and batch size sit next to the main action.'],
  ['Two doors', 'Learners and businesses each get a card with their own next step.'],
  ['The next batch, always visible', 'The start date sits in the top bar and beside the headline.'],
]

const academyNotes = [
  ['Key facts first', 'Fee, start date, schedule, batch size and duration share one card at the top.'],
  ['Every module makes something', 'The 10-module syllabus names what students produce in each one.'],
  ['Batches as a table', 'Mode, timings, start date and seats can be compared line by line.'],
]

const consultingNotes = [
  ['Three packages', 'An audit, a design system setup and a monthly retainer, each with its starting price.'],
  ['A clear place to start', 'The UX audit is marked as the best first step for a new client.'],
  ['Four steps to handover', 'Free teardown, fixed quote, weekly check-ins, then handover and training.'],
]

const copy = [
  ['Fixed-price UX audits, delivered in 10 days', 'Fixed-price UX audits in 10 days'],
  ['Design systems in Figma, from tokens to documentation', 'Design systems in Figma, tokens to docs'],
  ['Every module ends in work you can show. You leave with 3 case studies, not just a certificate.', 'Every module ends in work you can show.'],
]

const colours = [
  ['Brand', '#d83276', 'Buttons and highlights'],
  ['Brand text', '#af2860', 'Small pink labels, darker so they stay readable'],
  ['Blush', '#efd5e2', 'The featured card in a group'],
  ['Soft', '#f8f4f7', 'Alternate section background'],
  ['Ink', '#24222a', 'Headings and body text'],
  ['WhatsApp', '#248721', 'Chat actions only'],
]

const honest = [
  ['No placement promise', '“We don’t promise 100% placement. We help you earn it.”'],
  ['Samples are labelled', 'Student projects and consulting stories are marked as examples, not client work.'],
  ['Prices are explained', 'Consulting prices are shown as starting points, with a fixed quote agreed in writing.'],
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

function Notes({ items }) {
  return (
    <dl className="pu-notes">
      {items.map(([title, body]) => (
        <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
      ))}
    </dl>
  )
}

export default function PropelCase({ project }) {
  return (
    <CaseShell slug="propelui">
      <section className="cs-hero" aria-labelledby="cs-title">
        <p className="cs-kicker"><a href="/#work">Selected work</a><span aria-hidden="true">/</span>PropelUI · Education · Website</p>
        <h1 id="cs-title">{project.title}</h1>
        <p className="cs-hero__intro">{project.intro}</p>
        <a className="pu-visit" href={SITE} target="_blank" rel="noreferrer">Visit propelui.in</a>
        <Shot slot="propelui" className="cs-hero__shot" eager />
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
        <h2 id="about-title">Why I started PropelUI</h2>
        <p className="cs-about__lead">
          I kept meeting talented beginners who knew the tools but not <em>how real design work happens</em>. PropelUI is my answer to that gap.
        </p>
        <div className="cs-about__more">
          <p>It is a small product design academy in East Delhi, also live online. The same practice helps product teams with UX audits, design systems and training.</p>
        </div>
      </section>

      <section className="pu-fork" aria-labelledby="fork-title">
        <div className="cs-goals__head">
          <h2 id="fork-title">One site, two audiences</h2>
          <p>Someone choosing a career and someone fixing a product arrive with different questions. Each gets a separate path, and both paths begin with something free.</p>
        </div>
        <div className="pu-fork__paths">
          {paths.map((p) => (
            <article key={p.who}>
              <span className="pu-fork__dot" aria-hidden="true" />
              <h3>{p.who}</h3>
              <p className="pu-fork__promise">{p.line}</p>
              <dl>
                {p.steps.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className="cs-goals pu-goals" aria-labelledby="goals-title">
        <div className="cs-goals__head">
          <h2 id="goals-title">What the site has to do</h2>
        </div>
        <dl className="cs-goals__list">
          {goals.map(([title, body]) => (
            <div key={title}><dt>{title}</dt><dd>{body}</dd></div>
          ))}
        </dl>
      </section>

      <StageRail stages={stages} />

      <section className="cs-stage" id="structure" aria-labelledby="structure-title">
        <StageHead id="structure" n={1} title="Structure">
          Four links in the main menu. Everything else sits under the audience it serves.
        </StageHead>
        <div className="cs-sitemap" role="group" aria-label="PropelUI sitemap">
          <p className="cs-sitemap__root"><span>PropelUI</span></p>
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

      <section className="cs-stage cs-stage--alt" id="homepage" aria-labelledby="homepage-title">
        <StageHead id="homepage" n={2} title="Home page">
          It explains the offer, shows the proof and then lets each visitor pick a path.
        </StageHead>
        <div className="pu-screen">
          <Notes items={homeNotes} />
          <Reel src={`${A}home.webp`} alt="PropelUI home page, full length" caption="Home page" />
        </div>
      </section>

      <section className="cs-stage" id="academy" aria-labelledby="academy-title">
        <StageHead id="academy" n={3} title="Academy">
          A course is a big decision. This page puts the facts people compare in one place.
        </StageHead>
        <div className="pu-screen pu-screen--flip">
          <Notes items={academyNotes} />
          <Reel src={`${A}academy.webp`} alt="Product Design Program page with fees, syllabus, batches and questions" caption="Product Design Program" />
        </div>
      </section>

      <section className="cs-stage cs-stage--alt" id="consulting" aria-labelledby="consulting-title">
        <StageHead id="consulting" n={4} title="Consulting">
          Product teams see what they get, how long it takes and where the price starts.
        </StageHead>
        <div className="pu-screen">
          <Notes items={consultingNotes} />
          <Reel src={`${A}consulting.webp`} alt="PropelUI consulting page with packages, process and example projects" caption="Consulting" />
        </div>
      </section>

      <section className="cs-stage" id="phone" aria-labelledby="phone-title">
        <StageHead id="phone" n={5} title="Phone">
          On a phone the layout stacks and the words get shorter too.
        </StageHead>
        <div className="cs-reels__phones" tabIndex={0} role="region" aria-label="Phone screens, scrollable">
          <Reel kind="phone" src={`${A}phone-home.webp`} alt="PropelUI home page on a phone" caption="Home page" />
          <Reel kind="phone" src={`${A}phone-book-a-demo.webp`} alt="Demo class booking in five numbered steps on a phone" caption="Book a demo class" />
          <Reel kind="phone" src={`${A}phone-free-ux-teardown.webp`} alt="Free UX teardown request form on a phone" caption="Request a teardown" />
        </div>
        <table className="pu-copy">
          <caption>Same message, fewer words</caption>
          <thead><tr><th scope="col">On desktop</th><th scope="col">On a phone</th></tr></thead>
          <tbody>
            {copy.map(([long, short]) => <tr key={short}><td>{long}</td><td>{short}</td></tr>)}
          </tbody>
        </table>
      </section>

      <section className="pu-look" aria-labelledby="look-title">
        <div className="cs-goals__head">
          <h2 id="look-title">Visual language</h2>
          <p>One strong pink, soft neutrals and Poppins throughout. Green is kept for WhatsApp, so a chat button is never mistaken for a booking.</p>
        </div>
        <ul className="pu-swatches">
          {colours.map(([name, hex, use]) => (
            <li key={hex}>
              <span className="pu-swatches__chip" style={{ background: hex }} aria-hidden="true" />
              <h3>{name}</h3>
              <p className="pu-swatches__hex">{hex}</p>
              <p>{use}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="cs-challenge" aria-labelledby="honest-title">
        <div className="cs-challenge__head">
          <h2 id="honest-title">Trust in plain words</h2>
          <p>Training is a crowded market with big promises. The site says what PropelUI does, and what it doesn’t.</p>
        </div>
        <ul className="cs-challenge__list">
          {honest.map(([title, body]) => <li key={title}><h3>{title}</h3><p>{body}</p></li>)}
        </ul>
      </section>

      <section className="cs-goals" aria-labelledby="numbers-title">
        <div className="cs-goals__head">
          <h2 id="numbers-title">PropelUI today</h2>
          <p>These are the academy’s own numbers, as shown on the site in December 2026.</p>
        </div>
        <dl className="cs-metrics">
          <div><dt>Students trained</dt><dd>200+</dd></div>
          <div><dt>Google rating, from 36 reviews</dt><dd>5.0</dd></div>
          <div><dt>Students at most in a batch</dt><dd>5</dd></div>
        </dl>
        <a className="pu-visit" href={SITE} target="_blank" rel="noreferrer">Visit propelui.in</a>
      </section>
    </CaseShell>
  )
}
