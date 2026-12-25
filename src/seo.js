// Titles, descriptions and share images for every page.
// Used in the browser (document.title) and at build time (vite.config.js writes them into the HTML).
export const SITE = 'https://portfolio-propel-ui.vercel.app'

export const pages = [
  {
    path: '/',
    title: 'Prawin Jha — Product Design Lead',
    description: 'Portfolio of Prawin Jha, Product Design Lead at Zinnia. Six case studies across healthcare, mental health, fintech, enterprise and education.',
    image: '/og/home.jpg',
  },
  {
    path: '/projects/oakstone',
    title: 'Oakstone CME — Prawin Jha',
    description: 'Case study: redesigning a medical learning platform so physicians can find, watch and track CME courses across web, iOS and Android.',
    image: '/og/oakstone.jpg',
  },
  {
    path: '/projects/freedom',
    title: 'Freedom — Prawin Jha',
    description: 'Case study: a mobile counselling app that connects people with licensed counsellors through chat, audio and video.',
    image: '/og/freedom.jpg',
  },
  {
    path: '/projects/ebixcash',
    title: 'EbixCash — Prawin Jha',
    description: 'Case study: bringing payments, travel, insurance and financial services together in one EbixCash website and app.',
    image: '/og/ebixcash.jpg',
  },
  {
    path: '/projects/ebix',
    title: 'Ebix — Prawin Jha',
    description: 'Case study: redesigning Ebix.com to explain a global technology company and help visitors find the right solution.',
    image: '/og/ebix.jpg',
  },
  {
    path: '/projects/eds',
    title: 'Ebix Experience Design System — Prawin Jha',
    description: 'Case study: a shared design system for Ebix products, from design tokens to enterprise components, patterns and governance.',
    image: '/og/eds.jpg',
  },
  {
    path: '/projects/propelui',
    title: 'PropelUI — Prawin Jha',
    description: 'Case study: one website for a design academy and a UX practice, with a clear path for learners and for product teams.',
    image: '/og/propelui.jpg',
  },
]

export const NOT_FOUND_TITLE = 'Page not found — Prawin Jha'
