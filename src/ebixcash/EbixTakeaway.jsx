import './EbixTakeaway.css'

// The Final Takeaway (Figma 412:124357).
function EbixTakeaway() {
  return (
    <section className="ebix-section ebix-takeaway" aria-labelledby="ebix-takeaway-title">
      <h2 className="ebix-takeaway__title" id="ebix-takeaway-title">The Final Takeaway</h2>
      <div className="ebix-takeaway__body">
        <p className="ebix-takeaway__text">
          EbixCash was more than a platform consolidation exercise. It was an exercise in understanding{' '}
          <strong>how different businesses, services and user needs could coexist within one meaningful ecosystem</strong>.
        </p>
        <blockquote className="ebix-takeaway__quote">
          <p>The biggest design challenge wasn’t creating more screens — it was creating one experience that could make many businesses feel like one.</p>
        </blockquote>
      </div>
    </section>
  )
}

export default EbixTakeaway
