import './IncTakeaway.css'

// The Final Takeaway (Figma frame 595:31575).
function IncTakeaway() {
  return (
    <section className="ebix-section inc-takeaway" aria-labelledby="inc-takeaway-title">
      <h2 className="inc-takeaway__title" id="inc-takeaway-title">The Final Takeaway</h2>
      <div className="inc-takeaway__body">
        <h3 className="inc-takeaway__lead">Designing for complexity taught me to simplify with purpose.</h3>
        <p className="inc-takeaway__text">
          EBIX challenged me to look beyond individual pages and design a connected experience across a complex enterprise ecosystem.
        </p>
        {/* Quote 595:31580 */}
        <blockquote className="inc-takeaway__quote">
          <p>The biggest takeaway — Good UX doesn’t remove complexity — it makes complexity easier to understand, navigate and act on.</p>
        </blockquote>
      </div>
    </section>
  )
}

export default IncTakeaway
