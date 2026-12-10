import './OtherWorks.css'

const FR = '/ebixcash/'

// Freedom card mockup (Figma group 595:30007): a tablet-style phone and an
// iPhone, clipped by the 339×226 mask rectangle. Built from the Figma device parts.
function FreedomMockup() {
  return (
    <span className="other-works-fr" aria-hidden="true">
      <span className="other-works-fr__phone">
        <img className="other-works-fr__rect5" src={`${FR}other-fr-rect5.svg`} alt="" />
        <img className="other-works-fr__rect4" src={`${FR}other-fr-rect4.svg`} alt="" />
        <img className="other-works-fr__rect8" src={`${FR}other-fr-rect8.svg`} alt="" />
        <span className="other-works-fr__screen" />
        <span className="other-works-fr__logo">
          <img className="other-works-fr__logo1" src={`${FR}other-fr-logo1.svg`} alt="" />
          <img className="other-works-fr__logo2" src={`${FR}other-fr-logo2.svg`} alt="" />
          <img className="other-works-fr__logo3" src={`${FR}other-fr-logo3.svg`} alt="" />
        </span>
        <img className="other-works-fr__e1" src={`${FR}other-fr-ellipse1.svg`} alt="" />
        <img className="other-works-fr__e2" src={`${FR}other-fr-ellipse2.svg`} alt="" />
        <img className="other-works-fr__e3" src={`${FR}other-fr-ellipse3.svg`} alt="" />
        <span className="other-works-fr__btn other-works-fr__btn--a" />
        <span className="other-works-fr__btn other-works-fr__btn--b" />
        <span className="other-works-fr__notch" />
      </span>
      <span className="other-works-fr__iphone">
        <span className="other-works-fr__device" />
        <span className="other-works-fr__iscreen">
          <img src={`${FR}other-fr-iphone-screen.png`} alt="" />
        </span>
        <img className="other-works-fr__outline" src={`${FR}other-fr-notch.svg`} alt="" />
      </span>
    </span>
  )
}

// All case studies, in home-page order. Each page lists the other four.
// Thumbnails are the Figma "Other Works" mockups; EDS uses the home-page graphic.
const works = [
  { slug: 'oakstone', title: 'Oakstone CME', image: '/freedom/other-oakstone.png' },
  { slug: 'freedom', title: 'Freedom' },
  { slug: 'ebixcash', title: 'EbixCash', image: '/freedom/other-ebixcash.png' },
  { slug: 'ebix', title: 'Ebix Inc', image: '/freedom/other-ebix.png' },
  { slug: 'eds', title: 'EDS', image: '/eds/other-eds.png' },
]

/**
 * "Other Works" row shared by every case study page: four cards in one row.
 * `className` adds the host page's own section/positioning classes.
 */
function OtherWorks({ current, className = '' }) {
  const items = works.filter((work) => work.slug !== current)
  return (
    <section className={`other-works ${className}`.trim()} aria-labelledby="other-works-title">
      <h2 className="other-works__title" id="other-works-title">Other Works</h2>
      <div className="other-works__grid">
        {items.map(({ slug, title, image }) => (
          <a className={`other-works__card other-works__card--${slug}`} href={`/projects/${slug}`} key={slug} aria-label={`${title} — view case study`}>
            <span className="other-works__media">
              {image
                ? <img src={image} alt="" width="337" height={slug === 'eds' ? 168.5 : 197} loading="lazy" decoding="async" />
                : <FreedomMockup />}
            </span>
            <span className="other-works__name">{title}</span>
            <span className="other-works__link">
              view case study
              <img className="other-works__arrow" src={`${FR}other-arrow.svg`} alt="" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}

export default OtherWorks
