import { Fragment } from 'react'
import './EbixDesignValidate.css'

const A = '/ebixcash/'

// No prototype link exists in the Figma file (no interactions / hyperlinks on
// 390:3332 or 390:3348), so both buttons fall back to the Figma file URL.
// Replace these with the real prototype links when available.
const WEB_PROTOTYPE_URL = 'https://www.figma.com/design/Q9lTbH8eYAgtAWurmRFcGE/Portfolio'
const MOBILE_PROTOTYPE_URL = 'https://www.figma.com/design/Q9lTbH8eYAgtAWurmRFcGE/Portfolio'

// "Our Design Approach" steps (376:2931). Title lines follow Figma's breaks.
const steps = [
  { icon: 'validate-step-pencil-ruler.svg', title: ['Low-fidelity Exploration'], text: 'Explored multiple layouts and flows to solve key user journeys.' },
  { icon: 'validate-step-pen-tool.svg', title: ['Hight-fidelity', 'Design'], text: 'Crafted clean, modern interfaces aligned to the EbixCash design system.' },
  { icon: 'validate-step-monitor-smartphone.svg', title: ['Responsive Experience'], text: 'Consistent experience across web, tablet and mobile.' },
  { icon: 'validate-step-mouse-pointer-click.svg', title: ['Interactive Prototype'], text: 'Built interactive prototype for key flows and micro-interactions.' },
  { icon: 'validate-step-user-round-check.svg', title: ['Usability', 'Validation'], text: 'Validated with users to refine flows, content and usability.' },
]

// Web wireframe columns (390:3331). width/height = intrinsic file size.
const webColumns = [
  {
    title: 'Low-Fidelity Wireframes',
    images: [
      { src: 'validate-lofi-1.jpg', width: 905, height: 1737, alt: 'Low-fidelity wireframe of the EbixCash home page' },
      { src: 'validate-lofi-2.jpg', width: 862, height: 1824, alt: 'Low-fidelity wireframe of an EbixCash inner page' },
    ],
  },
  {
    title: 'Hi-Fidelity Wireframes (Web)',
    images: [
      { src: 'validate-web-home.jpg', width: 1101, height: 1733, alt: 'Hi-fidelity design of the EbixCash home page' },
      { src: 'validate-web-business.jpg', width: 1101, height: 2423, alt: 'Hi-fidelity design of the EbixCash for Business page' },
    ],
  },
]

// Mobile screens (386:3303): four columns, the last two are stacks of two.
const mobileColumns = [
  [{ src: 'validate-mobile-181.jpg', width: 536, height: 1862, alt: 'EbixCash app home screen' }],
  [{ src: 'validate-mobile-184.jpg', width: 536, height: 2253, alt: 'EbixCash app profile and QR screen' }],
  [
    { src: 'validate-mobile-186.jpg', width: 536, height: 1221, alt: 'Recharge and bill payment screen' },
    { src: 'validate-mobile-188.jpg', width: 535, height: 1129, alt: 'Online forex store screen' },
  ],
  [
    { src: 'validate-mobile-185.jpg', width: 535, height: 1129, alt: 'Add money to wallet screen' },
    { src: 'validate-mobile-189.jpg', width: 535, height: 1129, alt: 'Card verification code screen' },
  ],
]

// Validation Insights stats (392:3514).
const insights = [
  { icon: 'validate-insight-circle-check.svg', value: '80%', text: 'Users found services easy to discover' },
  { icon: 'validate-insight-face.svg', value: '85%', text: 'Users found the experience clear & intuitive' },
  { icon: 'validate-insight-clock.svg', value: '72%', text: 'Users completed key tasks faster than before' },
  { icon: 'validate-insight-heart.svg', value: 'Higher trust', text: 'Improved confidence in brand & platform' },
]

// Dotted connector arrow between steps (Figma "Connector line", 23.5 × 8).
function StepArrow() {
  return (
    <svg className="ebix-validate__arrow" width="24" height="8" viewBox="0 0 24 8" aria-hidden="true">
      <line x1="0" y1="4" x2="17" y2="4" stroke="#4b5563" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M17 0.5 L23.5 4 L17 7.5 Z" fill="#4b5563" />
    </svg>
  )
}

function Shot({ src, width, height, alt }) {
  return (
    <img
      className="ebix-validate__shot"
      src={`${A}${src}`}
      width={width}
      height={height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  )
}

function PrototypeButton({ href, icon, label }) {
  return (
    <a className="ebix-validate__cta" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      <img src={`${A}${icon}`} alt="" width={24} height={24} />
      <span>View Prototype</span>
    </a>
  )
}

function EbixDesignValidate() {
  return (
    <section className="ebix-section ebix-section--ruled ebix-validate" aria-labelledby="ebix-validate-title">
      {/* 279:1334 */}
      <h2 className="ebix-validate__title" id="ebix-validate-title">05 — Design &amp; Validate</h2>
      {/* 279:1336 */}
      <p className="ebix-validate__intro">
        Designed, prototyped and validated the unified EbixCash experience across web and mobile to ensure usability, consistency and trust.
      </p>

      {/* 376:2928 Our Design Approach */}
      <div className="ebix-validate__approach">
        <h3 className="ebix-validate__subtitle">Our Design Approach</h3>
        <ol className="ebix-validate__steps">
          {steps.map(({ icon, title, text }, index) => (
            <li className="ebix-validate__step" key={icon}>
              <img src={`${A}${icon}`} alt="" width={100} height={100} />
              <div className="ebix-validate__step-copy">
                <h4>
                  {title.map((line, i) => (
                    <Fragment key={line}>
                      {i > 0 && <br />}
                      {line}
                    </Fragment>
                  ))}
                </h4>
                <p>{text}</p>
              </div>
              {index < steps.length - 1 && <StepArrow />}
            </li>
          ))}
        </ol>
      </div>

      {/* 382:3026 Web wireframes + prototype button */}
      <div className="ebix-validate__block">
        <div className="ebix-validate__web">
          {webColumns.map(({ title, images }) => (
            <div className="ebix-validate__web-col" key={title}>
              <h3 className="ebix-validate__label">{title}</h3>
              {images.map((image) => <Shot key={image.src} {...image} />)}
            </div>
          ))}
        </div>
        <PrototypeButton href={WEB_PROTOTYPE_URL} icon="validate-icon-globe-check.svg" label="View web prototype (opens in a new tab)" />
      </div>

      {/* 392:3552 Mobile screens, prototype button, validation insights */}
      <div className="ebix-validate__block">
        <div className="ebix-validate__mobile">
          <h3 className="ebix-validate__label">Hi-Fidelity Wireframes (Mobile Application)</h3>
          <div className="ebix-validate__screens">
            {mobileColumns.map((column) => (
              <div className="ebix-validate__screen-col" key={column[0].src}>
                {column.map((image) => <Shot key={image.src} {...image} />)}
              </div>
            ))}
          </div>
        </div>
        <PrototypeButton href={MOBILE_PROTOTYPE_URL} icon="validate-icon-smartphone.svg" label="View mobile app prototype (opens in a new tab)" />

        <div className="ebix-validate__insights">
          <div className="ebix-validate__insights-label">
            <img src={`${A}validate-insight-lightbulb.svg`} alt="" width={60} height={60} />
            <h3>Validation Insights</h3>
          </div>
          <ul className="ebix-validate__stats">
            {insights.map(({ icon, value, text }) => (
              <li className="ebix-validate__stat" key={value}>
                <img src={`${A}${icon}`} alt="" width={40} height={40} />
                <div>
                  <p className="ebix-validate__stat-value">{value}</p>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default EbixDesignValidate
