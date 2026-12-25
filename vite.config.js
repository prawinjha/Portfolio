import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { NOT_FOUND_TITLE, SITE, pages } from './src/seo.js'

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Swap a tag in index.html, and stop the build if it is no longer there
function swap(html, pattern, tag) {
  if (!pattern.test(html)) throw new Error(`page-meta: ${pattern} not found in index.html`)
  return html.replace(pattern, () => tag)
}

function withMeta(html, { title, description, tags }) {
  const out = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>\n    ${tags.join('\n    ')}`)
  return description ? swap(out, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`) : out
}

const shareTags = ({ path, title, description, image }) => [
  `<link rel="canonical" href="${SITE}${path}" />`,
  `<meta property="og:type" content="website" />`,
  `<meta property="og:site_name" content="Prawin Jha" />`,
  `<meta property="og:title" content="${esc(title)}" />`,
  `<meta property="og:description" content="${esc(description)}" />`,
  `<meta property="og:url" content="${SITE}${path}" />`,
  `<meta property="og:image" content="${SITE}${image}" />`,
  `<meta property="og:image:width" content="1200" />`,
  `<meta property="og:image:height" content="630" />`,
  `<meta name="twitter:card" content="summary_large_image" />`,
]

// Link previews don't run JavaScript, so each page gets its own HTML file with its own tags.
// Also writes 404.html, sitemap.xml and robots.txt.
function pageMeta() {
  let outDir
  return {
    name: 'page-meta',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      const base = readFileSync(join(outDir, 'index.html'), 'utf8')
      const write = (file, text) => {
        mkdirSync(dirname(join(outDir, file)), { recursive: true })
        writeFileSync(join(outDir, file), text)
      }
      pages.forEach((page) => write(join(page.path, 'index.html'), withMeta(base, { ...page, tags: shareTags(page) })))
      write('404.html', withMeta(base, { title: NOT_FOUND_TITLE, tags: ['<meta name="robots" content="noindex" />'] }))
      write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
      write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), pageMeta()],
})
