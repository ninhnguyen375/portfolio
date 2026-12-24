// Render each language to static HTML so pages are readable before JavaScript loads.
// Set SITE_URL (for example https://name.pages.dev) to add language links for search engines.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const pages = {
  vi: { file: 'dist/index.html', path: '/' },
  en: { file: 'dist/en/index.html', path: '/en/' },
}
const site = process.env.SITE_URL?.replace(/\/$/, '')
const alternates = site
  ? Object.entries(pages)
      .map(([lang, { path }]) => `<link rel="alternate" hreflang="${lang}" href="${site}${path}" />`)
      .join('\n    ')
  : ''

for (const [lang, { file }] of Object.entries(pages)) {
  const template = await readFile(file, 'utf8')
  if (!template.includes('<!--app-->')) throw new Error(`Missing app placeholder in ${file}`)
  const html = template
    .replace('<!--app-->', () => render(lang))
    .replace('</head>', () => `${alternates}\n  </head>`)
  await writeFile(file, html)
}
await rm('dist-ssr', { recursive: true })
