import BackToHome from './BackToHome'
import OtherWorks from './OtherWorks'
// Shared case-study shell (tokens, 1132px column, background zones).
import './ebixcash/ebixcash.css'
import './eds/eds.css'
import EdsHero from './eds/EdsHero'
import EdsOverview from './eds/EdsOverview'
import EdsChallenge from './eds/EdsChallenge'
import EdsPrinciples from './eds/EdsPrinciples'
import EdsArchitecture from './eds/EdsArchitecture'
import EdsTokens from './eds/EdsTokens'
import EdsComponents from './eds/EdsComponents'
import EdsGovernance from './eds/EdsGovernance'
import EdsDomains from './eds/EdsDomains'
import EdsFoundation from './eds/EdsFoundation'

// EDS case study — built from Figma frame "EDS - Case Study" (node 956:64777).
// Each section lives in src/eds/; this file sets the order and background zones.
function EdsCaseStudy() {
  return (
    <>
      <BackToHome />
      <main className="ebix-case-page eds-case-page" id="top">
        <EdsHero />

        <div className="ebix-zone eds-zone">
          <EdsOverview />
          <EdsChallenge />
          <EdsPrinciples />
          <EdsArchitecture />
        </div>

        <div className="ebix-zone eds-zone eds-zone--band">
          <EdsTokens />
        </div>

        <div className="ebix-zone eds-zone eds-zone--last">
          <EdsComponents />
          <EdsGovernance />
          <EdsDomains />
          <EdsFoundation />
          <OtherWorks current="eds" />
        </div>
      </main>
    </>
  )
}

export default EdsCaseStudy
