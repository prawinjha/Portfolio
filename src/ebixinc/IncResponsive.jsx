import './IncResponsive.css'

const A = '/ebixinc/'

// Figma 670:46854 "Group 10519" — the three device renders share one 4000×3000
// canvas size; positions are kept as percentages of the 1128×609 stage (670:46859).
const DEVICES = [
  { key: 'laptop', src: 'responsive-laptop.webp', w: 1888, h: 1416 }, // 670:46855 ZenBook Duo 14
  { key: 'tablet', src: 'responsive-tablet.webp', w: 1038, h: 778 }, // 670:46856 Galaxy Tab S8 Ultra
  { key: 'phone', src: 'responsive-phone.webp', w: 974, h: 730 }, // 670:46857 iPhone 15
]

// Figma 670:46947 "Frame 10950" — 3 + 2 centred feature cards.
const FEATURES = [
  { icon: 'responsive-maximize.svg', title: 'Fluid Layouts', text: 'Content reflows intelligently to fit any screen size.' },
  { icon: 'responsive-component.svg', title: 'Adaptive Components', text: 'Components resize, stack or collapse for optimal usability.' },
  { icon: 'responsive-type.svg', title: 'Readable Typography', text: 'Font sizes and line heights adjust for effortless reading.' },
  { icon: 'responsive-pointer.svg', title: 'Touch Optimized', text: 'Larger tap targets and touch friendly interactions for mobile users.' },
  { icon: 'responsive-gauge.svg', title: 'Performance First', text: 'Optimized images, assets and code for fast, reliable experiences.' },
]

// Figma 673:47008 "Frame 10951" — 4 columns of full-page screenshots (original
// 4096px-tall exports, served at 720px wide). h = height at 720 wide.
const SHOT_COLUMNS = [
  [{ id: 241, h: 2720 }], // 673:47009
  [{ id: 240, h: 2088 }, { id: 242, h: 2295 }], // 673:47010
  [{ id: 239, h: 1622 }, { id: 244, h: 1845 }], // 673:47013
  [{ id: 243, h: 2331 }, { id: 238, h: 1482 }], // 673:47016
]

function IncResponsive() {
  return (
    <section className="ebix-section inc-responsive" aria-labelledby="inc-responsive-title">
      {/* 663:46467 — heading + device mockup */}
      <div className="inc-responsive__intro">
        <header className="inc-responsive__header">
          <h2 id="inc-responsive-title" className="inc-responsive__title">
            Responsive Design
          </h2>
          <p className="inc-responsive__lead">
            A responsive design system that adapts seamlessly across devices — ensuring clarity, consistency
            and performance everywhere.
          </p>
        </header>

        <div className="inc-responsive__devices">
          {DEVICES.map((d) => (
            <img
              key={d.key}
              className={`inc-responsive__device inc-responsive__device--${d.key}`}
              src={A + d.src}
              width={d.w}
              height={d.h}
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
          <span className="inc-responsive__sr">
            The Ebix website shown on a laptop, a tablet and a phone.
          </span>
        </div>
      </div>

      {/* 670:46947 — feature cards */}
      <ul className="inc-responsive__features">
        {FEATURES.map((f) => (
          <li key={f.title} className="inc-responsive__feature">
            <img className="inc-responsive__icon" src={A + f.icon} width="80" height="80" alt="" />
            <div className="inc-responsive__copy">
              <h3 className="inc-responsive__feature-title">{f.title}</h3>
              <p className="inc-responsive__feature-text">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* 673:47008 — full-page screenshots */}
      <div className="inc-responsive__shots">
        {SHOT_COLUMNS.map((col, i) => (
          <div key={i} className="inc-responsive__shot-col">
            {col.map((s) => (
              <img
                key={s.id}
                className="inc-responsive__shot"
                src={`${A}responsive-shot-${s.id}.jpg`}
                width="720"
                height={s.h}
                style={{ aspectRatio: `720 / ${s.h}` }}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default IncResponsive
