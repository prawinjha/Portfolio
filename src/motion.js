import { useEffect } from 'react'

// Elements that fade/slide in when scrolled into view.
// [selector, variant, stagger (ms) between siblings matched by the same selector]
const REVEAL_TARGETS = [
  // Home
  ['.figma-section-heading', 'up', 0],
  ['.figma-project', 'up', 0],
  ['.figma-process-card', 'up', 90],
  ['.figma-about__profile', 'left', 0],
  ['.figma-about__bio', 'up', 0],
  ['.figma-about__tool-group', 'up', 70],
  ['.figma-about__skill-group', 'right', 90],
  ['.figma-contact__art', 'zoom', 0],
  ['.figma-contact__copy', 'up', 120],
  // Case study: Oakstone
  ['.oakstone-hero-copy > *', 'up', 100],
  ['.oakstone-device-art', 'zoom', 0],
  ['.oakstone-overview', 'up', 0],
  ['.oakstone-about', 'up', 0],
  ['.oakstone-challenge-copy', 'up', 0],
  ['.oakstone-problem-card', 'up', 80],
  ['.oakstone-goals-copy', 'up', 0],
  ['.oakstone-goal-card', 'up', 80],
  ['.oakstone-feature-art', 'zoom', 0],
  ['.oakstone-process-step', 'up', 70],
  ['.oakstone-stage-intro', 'up', 0],
  ['.oakstone-research-intro', 'up', 0],
  ['.oakstone-research-panel', 'up', 90],
  ['.oakstone-insight-card', 'up', 90],
  ['.oakstone-persona', 'up', 0],
  ['.oakstone-journey', 'up', 0],
  ['.oakstone-sitemap-home', 'zoom', 0],
  ['.oakstone-sitemap-columns', 'up', 0],
  ['.oakstone-purpose', 'up', 0],
  ['.oakstone-screen-gallery img', 'up', 90],
  ['.oakstone-stage-image', 'fade', 0],
  ['.oakstone-outcome > *', 'up', 80],
  ['.oakstone-metrics-grid > *', 'zoom', 80],
  ['.oakstone-insights-grid > :not(.oakstone-insights-divider)', 'up', 90],
  ['.oakstone-ai-process', 'up', 0],
  // Case study: Freedom
  ['.freedom-hero-copy > *', 'up', 100],
  ['.freedom-hero-art', 'zoom', 0],
  ['.freedom-service', 'up', 70],
  ['.freedom-section-heading', 'up', 0],
  ['.freedom-about-art', 'left', 0],
  ['.freedom-role-detail', 'up', 70],
  ['.freedom-mission', 'up', 0],
  ['.freedom-business-panel', 'up', 0],
  ['.freedom-stakeholder-card', 'up', 80],
  ['.freedom-challenge-card', 'up', 80],
  ['.freedom-discover-art', 'left', 0],
  ['.freedom-research-card', 'right', 80],
  ['.freedom-persona-card', 'up', 100],
  ['.freedom-journey-scroll', 'up', 0],
  ['.freedom-journey-goal', 'up', 0],
  ['.freedom-ia-scroll', 'up', 0],
  ['.freedom-ideate-intro img', 'zoom', 0],
  ['.freedom-approach-card', 'up', 80],
  ['.freedom-feature-card', 'up', 70],
  ['.freedom-wireframe', 'up', 80],
  ['.freedom-screen-card', 'up', 80],
  ['.freedom-core-offering-column', 'up', 90],
  ['.freedom-principle', 'up', 70],
  ['.freedom-handoff-deliverables', 'left', 0],
  ['.freedom-handoff-process li', 'right', 80],
  ['.freedom-delivered-card', 'up', 60],
  ['.freedom-metric-card', 'up', 90],
  ['.freedom-improvement-intro', 'up', 0],
  ['.freedom-improvement-card', 'up', 80],
  ['.freedom-final-story', 'zoom', 0],
  ['.freedom-ai-intro', 'up', 0],
  ['.freedom-ai-card', 'up', 80],
  // Case study: EDS
  ['.eds-hero__copy > *', 'up', 100],
  ['.eds-hero__visual', 'zoom', 0],
  ['.eds-hero__role-item', 'up', 70],
  ['.eds-zone h2', 'up', 0],
  ['.eds-challenge__card', 'up', 80],
  ['.eds-principles__card', 'up', 80],
  ['.eds-arch__domain', 'up', 60],
  ['.eds-arch__stack', 'up', 0],
  ['.eds-tokens__card', 'up', 120],
  ['.eds-comp__card', 'up', 90],
  ['.eds-comp__pattern', 'up', 60],
  ['.eds-governance__step', 'up', 80],
  ['.eds-domains__tile', 'up', 60],
  // Other Works row (shared by every case study)
  ['.other-works__card', 'up', 90],
  // Case study: EbixCash
  ['.ebix-hero__copy > *', 'up', 100],
  ['.ebix-hero-art', 'zoom', 0],
  ['.ebix-hero__role-item', 'up', 70],
  ['.ebix-zone h2', 'up', 0],
  ['.ebix-about__card', 'up', 0],
  ['.ebix-challenge__diagram', 'up', 0],
  ['.ebix-challenge__key', 'up', 80],
  ['.ebix-goals__art', 'zoom', 0],
  ['.ebix-goals__item', 'up', 80],
  ['.ebix-process__approach', 'right', 0],
  ['.ebix-process__step', 'up', 70],
  ['.ebix-understand__card', 'up', 80],
  ['.ebix-understand__matrix-scroll', 'up', 0],
  ['.ebix-engage__step', 'up', 80],
  ['.ebix-engage__logos', 'up', 0],
  ['.ebix-discover__persona', 'up', 90],
  ['.ebix-discover__scroll', 'up', 0],
  ['.ebix-define__intent', 'right', 0],
  ['.ebix-define__step', 'up', 70],
  ['.ebix-define-map__scroll', 'up', 0],
  ['.ebix-validate__step', 'up', 70],
  ['.ebix-validate__web-col', 'up', 120],
  ['.ebix-validate__screen-col', 'up', 70],
  ['.ebix-validate__insights', 'up', 0],
  ['.ebix-refine__item', 'up', 60],
  ['.ebix-takeaway__quote', 'zoom', 0],
  // Case study: Ebix Inc
  ['.inc-hero__copy > *', 'up', 100],
  ['.inc-hero__visual', 'zoom', 0],
  ['.inc-hero__about', 'up', 0],
  ['.inc-zone h2', 'up', 0],
  ['.inc-role__item', 'up', 60],
  ['.inc-role__card', 'up', 90],
  ['.inc-business__stats', 'up', 0],
  ['.inc-business__eco-item', 'up', 60],
  ['.inc-discover__art', 'left', 0],
  ['.inc-discover__card', 'up', 80],
  ['.inc-ia__scroll', 'up', 0],
  ['.inc-strategy__card', 'up', 90],
  ['.inc-homepage__callout', 'fade', 120],
  ['.inc-homepage__screen', 'fade', 0],
  ['.inc-responsive__devices', 'zoom', 0],
  ['.inc-responsive__feature', 'up', 70],
  ['.inc-responsive__shot-col', 'up', 80],
  ['.inc-ai__card', 'up', 80],
  ['.inc-takeaway__quote', 'zoom', 0],
  // Generic case study template (other projects)
  ['.case-switcher', 'fade', 0],
  ['.project-overview .overview-heading', 'up', 0],
  ['.overview-list > div', 'up', 60],
  ['.story-heading', 'up', 0],
  ['.story-card', 'up', 80],
  ['.process-steps li', 'up', 70],
  ['.outcome-grid > div', 'zoom', 90],
  ['.story-image', 'zoom', 0],
  ['.other-work-section .section-heading', 'up', 0],
  ['.related-card', 'up', 90],
]

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Animate "68%" / "40+" style numbers up from zero.
function countUp(el) {
  const match = el.textContent.match(/^(\D*)(\d+)(\D*)$/)
  if (!match || el.dataset.counted) return
  el.dataset.counted = 'true'
  const [, prefix, digits, suffix] = match
  const target = Number(digits)
  const duration = 1400
  const start = performance.now()
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - (1 - t) ** 4
    el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`
    if (t < 1) requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
}

export function useMotion(routeKey) {
  useEffect(() => {
    const root = document.documentElement
    const reduced = prefersReducedMotion()
    root.classList.add('motion-ready')
    if (reduced) root.classList.add('motion-reduced')

    // Scroll progress + header state
    const onScroll = () => {
      const max = root.scrollHeight - window.innerHeight
      root.style.setProperty('--scroll-progress', max > 0 ? String(window.scrollY / max) : '0')
      root.classList.toggle('is-scrolled', window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const counters = document.querySelectorAll('.case-metrics strong, .outcome-grid strong')

    if (reduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'))
      return () => window.removeEventListener('scroll', onScroll)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // Tall elements (long screen galleries) reveal once 200px is on screen
          const enoughVisible = entry.intersectionRatio >= 0.15 || entry.intersectionRect.height >= 200
          // Also reveal anything already scrolled past (fast flings, anchor jumps)
          const scrolledPast = entry.boundingClientRect.top < 0
          if (!(entry.isIntersecting && enoughVisible) && !scrolledPast) return
          entry.target.classList.add('is-visible')
          entry.target.querySelectorAll('.case-metrics strong, .outcome-grid strong').forEach(countUp)
          if (entry.target.matches('.case-metrics strong, .outcome-grid strong')) countUp(entry.target)
          observer.unobserve(entry.target)
        })
      },
      { threshold: Array.from({ length: 16 }, (_, i) => i / 100), rootMargin: '0px 0px -8% 0px' },
    )

    REVEAL_TARGETS.forEach(([selector, variant, stagger]) => {
      document.querySelectorAll(selector).forEach((el) => {
        const siblings = el.parentElement
          ? [...el.parentElement.children].filter((child) => child.matches(selector))
          : [el]
        el.dataset.reveal = variant
        el.style.setProperty('--reveal-delay', `${siblings.indexOf(el) * stagger}ms`)
        observer.observe(el)
      })
    })
    counters.forEach((el) => observer.observe(el))

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [routeKey])
}
