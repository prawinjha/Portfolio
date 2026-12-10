import './EbixAbout.css'

// "About the EbixCash" purple card — Figma 279:1120.
function EbixAbout() {
  return (
    <section className="ebix-section ebix-about" aria-labelledby="ebix-about-title">
      <div className="ebix-about__card">
        <h2 className="ebix-about__title" id="ebix-about-title">About the EbixCash</h2>
        <p className="ebix-about__text">
          EbixCash is a diverse <strong>financial and technology ecosystem</strong> bringing payments, travel, insurance,
          financial technology and consumer services together through a connected physical and digital network. I worked on
          simplifying this diverse portfolio into a cohesive experience across web and mobile.
        </p>
      </div>
    </section>
  )
}

export default EbixAbout
