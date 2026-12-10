import BackToHome from './BackToHome'
import OtherWorks from './OtherWorks'
import './ebixcash/ebixcash.css'
import EbixHero from './ebixcash/EbixHero'
import EbixAbout from './ebixcash/EbixAbout'
import EbixChallenge from './ebixcash/EbixChallenge'
import EbixGoals from './ebixcash/EbixGoals'
import EbixDesignProcess from './ebixcash/EbixDesignProcess'
import EbixUnderstand from './ebixcash/EbixUnderstand'
import EbixEngage from './ebixcash/EbixEngage'
import EbixDiscover from './ebixcash/EbixDiscover'
import EbixDefine from './ebixcash/EbixDefine'
import EbixDesignValidate from './ebixcash/EbixDesignValidate'
import EbixRefine from './ebixcash/EbixRefine'
import EbixTakeaway from './ebixcash/EbixTakeaway'

// EbixCash case study — built from Figma frame "EbixCash" (node 279:1047).
// Each section lives in src/ebixcash/; this file only sets the page order and
// the background zones (white → #f8fafc band → white) from the Figma frame.
function EbixCashCaseStudy() {
  return (
    <>
      <BackToHome />
      <main className="ebix-case-page" id="top">
        <EbixHero />

        <div className="ebix-zone ebix-zone--intro">
          <EbixAbout />
          <EbixChallenge />
          <EbixGoals />
        </div>

        <div className="ebix-zone ebix-zone--band">
          <EbixDesignProcess />
          <EbixUnderstand />
          <EbixEngage />
          <EbixDiscover />
          <EbixDefine />
          <EbixDesignValidate />
          <EbixRefine />
        </div>

        <div className="ebix-zone ebix-zone--outro">
          <EbixTakeaway />
          <OtherWorks current="ebixcash" />
        </div>
      </main>
    </>
  )
}

export default EbixCashCaseStudy
