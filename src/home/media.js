// Every image on the home page lives here.
// To replace one: put the file in /public/images/ and set `src` (e.g. '/images/portrait.jpg').
// While `src` is null the page shows a labelled placeholder in the right proportions.
// `frame` shows the whole image on a soft tint (`bg`) instead of cropping it:
//   'shot' for website screenshots, 'phone' for a single app screen.
export const media = {
  portrait: { src: '/prawin-profile.webp', alt: 'Portrait of Prawin Jha', ratio: '4 / 5', label: 'Portrait · 4:5 · 1600 × 2000' },

  oakstone: { src: '/images/work/oakstone.webp', frame: 'shot', bg: '#fbeee4', alt: 'Oakstone CME home page with featured courses and the playlist player', ratio: '4 / 3', label: 'Oakstone · 4:3 · 1600 × 1200' },
  freedom: { src: '/images/work/freedom.webp', frame: 'phone', bg: 'linear-gradient(160deg, #cdeadf, #ddd3f1)', alt: 'Freedom app screen asking what the user needs help with: educational, relationship, people, mental health, workplace or lifestyle', ratio: '4 / 3', label: 'Freedom · 4:3 · 1600 × 1200' },
  ebixcash: { src: '/images/work/ebixcash.webp', frame: 'shot', bg: '#efe9fa', alt: 'EbixCash home page with the prepaid card banner, highlights and about section', ratio: '4 / 3', label: 'EbixCash · 4:3 · 1600 × 1200' },
  ebix: { src: '/images/work/ebix.webp', frame: 'shot', bg: '#e8f0fe', alt: 'Ebix.com home page: Building intelligent marketplaces for a connected business world, with Ebix at a glance figures', ratio: '4 / 3', label: 'Ebix · 4:3 · 1600 × 1200' },
  eds: { src: '/images/work/eds.webp', frame: 'shot', bg: '#fdf1ec', alt: 'Ebix Experience Design System overview with foundations, components and sample alert, date picker, controls and stepper', ratio: '4 / 3', label: 'Ebix EDS · 4:3 · 1600 × 1200' },
  propelui: { src: '/images/work/propelui.webp', frame: 'shot', bg: '#fbeaf1', alt: 'PropelUI home page: Learn UI/UX and product design from a practising design-system lead, with a classroom illustration and the next batch', ratio: '4 / 3', label: 'PropelUI · 4:3 · 1600 × 1200' },

  featured: { src: '/images/work/eds-featured.webp', frame: 'shot', bg: '#fdf1ec', alt: 'Ebix Experience Design System overview: foundations, components, enterprise and domain layers, with sample alert, date picker, controls and stepper', ratio: '3 / 2', label: 'Featured case · 3:2 · 2400 × 1600' },
}
