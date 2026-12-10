import './EdsPrinciples.css'

const A = '/eds/'

// Figma "Vision & Design Principles" (956:64934) — tinted principle cards (956:64941).
const principles = [
  { icon: 'principles-component.svg', title: 'Consistency', text: 'Shared patterns across products', tint: '#f3f0fd' },
  { icon: 'principles-eye.svg', title: 'Clarity', text: 'Simple, purposeful interfaces', tint: '#e7f3fd' },
  { icon: 'principles-square-letter-a.svg', title: 'Accessibility', text: 'Inclusive by default', tint: '#e6f7f3' },
  { icon: 'principles-layers.svg', title: 'Scalability', text: 'Flexible for every domain', tint: '#f0ecfd' },
]

function EdsPrinciples() {
  return (
    <section className="ebix-section eds-principles" aria-labelledby="eds-principles-title">
      <div className="eds-principles__copy">
        <h2 className="eds-principles__title" id="eds-principles-title">Vision &amp; Design Principles</h2>
        <p>
          A scalable design foundation that enables cohesive, accessible and high-quality experiences across all Ebix products.
        </p>
      </div>

      <ul className="eds-principles__cards">
        {principles.map(({ icon, title, text, tint }) => (
          <li className="eds-principles__card" key={title} style={{ background: tint }}>
            <img src={`${A}${icon}`} alt="" width={60} height={60} />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EdsPrinciples
