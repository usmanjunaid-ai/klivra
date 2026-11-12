// Runs after `vite build`. Turns the single-page build into real per-page HTML files
// (dist/services/index.html, dist/work/<slug>/index.html, ...) with their own title, description
// and social tags, so every page can be opened directly, shared and indexed on any static host.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ALL_PATHS, SITE, metaFor } from '../src/lib/site.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function render(path) {
  const { title, description } = metaFor(path)
  const url = SITE.url ? SITE.url + (path === '/' ? '/' : path) : ''
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
  if (SITE.url) {
    html = html
      .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")\/og-image\.png(")/g, `$1${SITE.url}/og-image.png$2`)
      .replace('</head>', `    <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n  </head>`)
  }
  return html
}

for (const path of ALL_PATHS) {
  if (path === '/') {
    writeFileSync(join(dist, 'index.html'), render('/'))
    continue
  }
  const dir = join(dist, path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), render(path))
}

// Unknown URLs: static hosts such as GitHub Pages and Netlify serve 404.html, and the app shows its 404 page.
writeFileSync(join(dist, '404.html'), template.replace(/<title>.*?<\/title>/s, '<title>Page not found | Klivra Studio</title>'))

if (SITE.url) {
  const urls = ALL_PATHS.map((p) => `  <url><loc>${SITE.url}${p === '/' ? '/' : p}</loc></url>`).join('\n')
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`)
}

console.log(`Prerendered ${ALL_PATHS.length} pages${SITE.url ? ' with canonical URLs and sitemap.xml' : ' (set SITE.url in src/lib/site.js to add canonical URLs and a sitemap)'}.`)
