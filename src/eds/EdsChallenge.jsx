import './EdsChallenge.css'

const A = '/eds/'

// Figma "The Challenge" (956:64831) — problem cards (956:64839).
const problems = [
  { icon: 'challenge-git-compare-arrows.svg', label: 'Inconsistent experiences' },
  { icon: 'challenge-copy.svg', label: 'Duplicate design effort' },
  { icon: 'challenge-file-x-corner.svg', label: 'No shared standards' },
  { icon: 'challenge-folder-network.svg', label: 'Hard to scale across domains' },
]

function EdsChallenge() {
  return (
    <section className="ebix-section eds-challenge" aria-labelledby="eds-challenge-title">
      <div className="eds-challenge__copy">
        <h2 className="eds-challenge__title" id="eds-challenge-title">The Challenge</h2>
        <div className="eds-challenge__text">
          <p className="eds-challenge__lead">Inconsistent experiences across Ebix products</p>
          <p>
            Products teams worked across different patterns, duplicated design effort, and lacked shared standards. This made it harder to deliver consistent experiences and scale across business domains.
          </p>
        </div>
      </div>

      <ul className="eds-challenge__cards">
        {problems.map(({ icon, label }) => (
          <li className="eds-challenge__card" key={label}>
            <img src={`${A}${icon}`} alt="" width={100} height={100} />
            <h3>{label}</h3>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EdsChallenge
