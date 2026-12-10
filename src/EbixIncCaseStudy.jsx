import BackToHome from './BackToHome'
import OtherWorks from './OtherWorks'
// Shared case-study shell (tokens, 1132px column, background zones) — same as EbixCash.
import './ebixcash/ebixcash.css'
import './ebixinc/ebixinc.css'
import IncHero from './ebixinc/IncHero'
import IncRole from './ebixinc/IncRole'
import IncBusiness from './ebixinc/IncBusiness'
import IncDiscover from './ebixinc/IncDiscover'
import IncArchitecture from './ebixinc/IncArchitecture'
import IncStrategy from './ebixinc/IncStrategy'
import IncHomepage from './ebixinc/IncHomepage'
import IncResponsive from './ebixinc/IncResponsive'
import IncAi from './ebixinc/IncAi'
import IncTakeaway from './ebixinc/IncTakeaway'

// Ebix Inc case study — built from Figma frame "EbixInc" (node 595:30154).
// Each section lives in src/ebixinc/; this file sets the page order and the
// background zones from the Figma frame: #f8fafc hero, white, a full-width
// #f8fafc band for "Discover" (y=2912–3896), then white. Sections are 100px apart.
function EbixIncCaseStudy() {
  return (
    <>
      <BackToHome />
      <main className="ebix-case-page inc-case-page" id="top">
        <IncHero />

        <div className="ebix-zone inc-zone">
          <IncRole />
          <IncBusiness />
        </div>

        <div className="ebix-zone inc-zone inc-zone--band">
          <IncDiscover />
        </div>

        <div className="ebix-zone inc-zone">
          <IncArchitecture />
          <IncStrategy />
          <IncHomepage />
          <IncResponsive />
          <IncAi />
          <IncTakeaway />
          <OtherWorks current="ebix" />
        </div>
      </main>
    </>
  )
}

export default EbixIncCaseStudy
