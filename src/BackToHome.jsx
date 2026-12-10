import { ArrowLeft } from 'lucide-react'
import './BackToHome.css'

// Sticky "Back to home" link shared by the case study pages.
// Render it outside the page's <main> so `position: sticky` follows the window scroll.
function BackToHome() {
  return (
    <div className="back-to-home">
      <a className="back-to-home__link" href="/">
        <ArrowLeft aria-hidden="true" />
        <span>Back to home</span>
      </a>
    </div>
  )
}

export default BackToHome
