import './EdsComponents.css'

const A = '/eds/'


// Input states row — Figma 956:65070 (Default, Hover, Focus, Disabled).
const inputStates = ['default', 'hover', 'focus', 'disabled']

// Select / Single menu — Figma I956:65078;1380:2822.
const selectOptions = [
  { label: 'Option 1', state: 'default' },
  { label: 'Option 2', state: 'hover' },
  { label: 'Option 3', state: 'focus' },
  { label: 'Option 4', state: 'selected' },
]

// Pattern cards — Figma 956:65079 ("Form Paterns" spelled as in Figma).
const patterns = [
  { icon: 'components-list-checks.svg', w: 48, h: 48, label: 'Form Paterns' },
  { icon: 'components-table-properties.svg', w: 48, h: 48, label: 'Data Tables' },
  { icon: 'components-panels-top-left.svg', w: 48, h: 48, label: 'Cards' },
  { icon: 'components-navigation.svg', w: 46, h: 46, label: 'Navigation' },
  { icon: 'components-message-square-text.svg', w: 48, h: 45.9918, label: 'Feedback' },
]

// Buttons card — Figma 956:65059. Static illustration, not real buttons.
function ButtonsDemo() {
  return (
    <div className="eds-comp__demo eds-comp__buttons" aria-hidden="true">
      <span className="eds-comp__btn eds-comp__btn--primary">Primary</span>
      <span className="eds-comp__btn eds-comp__btn--secondary">Secondary</span>
      <span className="eds-comp__btn eds-comp__btn--tertiary">Tertiary</span>
    </div>
  )
}

// Input card — Figma 956:65065: text field + state swatches.
function InputDemo() {
  return (
    <div className="eds-comp__demo eds-comp__input" aria-hidden="true">
      <div className="eds-comp__textfield">
        <span className="eds-comp__field-label">Label</span>
        <span className="eds-comp__field">Enter text</span>
      </div>
      <p className="eds-comp__states-label">States</p>
      <div className="eds-comp__states">
        {inputStates.map((state) => (
          <span className={`eds-comp__field eds-comp__field--${state}`} key={state} />
        ))}
      </div>
    </div>
  )
}

// Select card — Figma 956:65075: open Select / Single with its menu.
function SelectDemo() {
  return (
    <div className="eds-comp__demo eds-comp__select" aria-hidden="true">
      <span className="eds-comp__trigger">
        <span>Select an option</span>
        <img src={`${A}components-chevron.svg`} alt="" width={20} height={20} />
      </span>
      <span className="eds-comp__menu">
        {selectOptions.map(({ label, state }) => (
          <span className={`eds-comp__option eds-comp__option--${state}`} key={label}>
            <span>{label}</span>
            {state === 'selected' && <img src={`${A}components-check.svg`} alt="" width={16} height={16} />}
          </span>
        ))}
      </span>
    </div>
  )
}

const demoCards = [
  { title: 'Buttons', Demo: ButtonsDemo, label: 'Primary, secondary and tertiary buttons' },
  { title: 'Input', Demo: InputDemo, label: 'Text field with default, hover, focus and disabled states' },
  { title: 'Input', Demo: SelectDemo, label: 'Open single select with default, hover, focused and selected options' },
]

// Components & Patterns — Figma frame 956:65051.
function EdsComponents() {
  return (
    <section className="ebix-section eds-comp" aria-labelledby="eds-comp-title">
      <div className="eds-comp__intro">
        <h2 className="eds-comp__title" id="eds-comp-title">Components &amp; Patterns</h2>
        <p className="eds-comp__text">A growing library of accessible, reusable components and enterprise patterns.</p>
      </div>

      <div className="eds-comp__body">
        <ul className="eds-comp__cards">
          {demoCards.map(({ title, Demo, label }) => (
            <li className="eds-comp__card" key={label}>
              <h3 className="eds-comp__card-title">{title}</h3>
              <span className="eds-comp__sr">{label}</span>
              <Demo />
            </li>
          ))}
        </ul>

        <ul className="eds-comp__patterns">
          {patterns.map(({ icon, w, h, label }) => (
            <li className="eds-comp__pattern" key={label}>
              <img src={`${A}${icon}`} alt="" width={w} height={h} />
              <h3>{label}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default EdsComponents
