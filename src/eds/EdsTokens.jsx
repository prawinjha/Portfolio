import './EdsTokens.css'

const A = '/eds/'

// Token cards — Figma 956:65015 (Primitive) and 956:65028 (Semantic).
const tokenCards = [
  {
    id: 'primitive',
    icon: 'tokens-component.svg',
    title: 'Primitive tokens',
    count: '173 variables',
    label: 'Raw values',
    rows: [{ name: 'primitive/color/brand/blue/900', swatch: '#013fe4' }],
  },
  {
    id: 'semantic',
    icon: 'tokens-eye.svg',
    title: 'Semantic tokens',
    count: '241 variables',
    label: 'Design intent',
    rows: [
      { name: 'color/text/primary', swatch: '#1d2844' },
      { name: 'color/action/primary/default', swatch: '#fe661b', hex: '#FD5D18' },
      { name: 'color/action/secondary/default', swatch: '#1777fd', hex: '#2D80F9' },
    ],
  },
]

function TokenCard({ id, icon, title, count, label, rows }) {
  return (
    <article className={`eds-tokens__card eds-tokens__card--${id}`}>
      <header className="eds-tokens__card-head">
        <img src={`${A}${icon}`} alt="" width={60} height={60} />
        <span className="eds-tokens__divider" aria-hidden="true" />
        <div className="eds-tokens__card-titles">
          <h3>{title}</h3>
          <p>{count}</p>
        </div>
      </header>
      <div className="eds-tokens__card-body">
        <p className="eds-tokens__label">{label}</p>
        <ul className="eds-tokens__rows">
          {rows.map(({ name, swatch, hex }) => (
            <li className="eds-tokens__row" key={name}>
              <span className="eds-tokens__swatch" style={{ background: swatch }} aria-hidden="true" />
              <span className="eds-tokens__name">
                {/* allow wrapping after each "/" on narrow screens */}
                {name.split('/').map((part, i, parts) => (
                  <span key={i}>
                    {part}
                    {i < parts.length - 1 && (
                      <>
                        /<wbr />
                      </>
                    )}
                  </span>
                ))}
              </span>
              {hex && <span className="eds-tokens__hex">{hex}</span>}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

// Design Tokens & Foundations — Figma frame 956:65007 (content 956:65010).
function EdsTokens() {
  return (
    <section className="ebix-section eds-tokens" aria-labelledby="eds-tokens-title">
      <div className="eds-tokens__intro">
        <h2 className="eds-tokens__title" id="eds-tokens-title">Design Tokens &amp; Foundations</h2>
        <p className="eds-tokens__text">From raw values to clear, reusable design intent.</p>
      </div>

      <div className="eds-tokens__cards">
        {tokenCards.map((card) => (
          <TokenCard key={card.id} {...card} />
        ))}
        <img className="eds-tokens__arrow" src={`${A}tokens-arrow.svg`} alt="" width={22.5} height={16} />
      </div>

      <p className="eds-tokens__text">Raw values stay isolated. Semantic aliases express product meaning.</p>
    </section>
  )
}

export default EdsTokens
