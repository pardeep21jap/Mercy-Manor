// Runs after `vite build` and the SSR build of src/entry-prerender.jsx.
// Pre-renders every URL in public/sitemap.xml (plus EXTRA_ROUTES) to dist/<route>.html.
// The home page is written to dist/home.html so dist/index.html stays the empty app shell.
// Unknown URLs get dist/404.html with a real 404 status (set up in the server's .htaccess).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

// '/404' matches no route, so it renders the Not Found page into dist/404.html.
// The server's .htaccess sends unknown URLs to dist/404.php, which returns that page with a 404 status.
const EXTRA_ROUTES = ['/thanks', '/404']

// Pages with their own social share image (public/og/<name>.jpg, 1200x630).
// Every other page uses the site-wide public/og-image.jpg set in index.html.
const SHARE_IMAGES = {
  '/dementia-care': 'A Mercy Manor caregiver helping an older man at home, with the words Patient, loving dementia care at home',
  '/companion-care': 'A Mercy Manor caregiver brushing a senior woman’s hair, with the words A friendly face, every visit',
  '/escorting-care': 'A Mercy Manor caregiver pushing a smiling senior in a wheelchair, with the words A steady hand, every step of the way',
  '/homemaking': 'A Mercy Manor caregiver folding laundry in a bedroom, with the words Comfort starts with a cared-for home',
  '/mealprep': 'A chef preparing fresh meals for seniors, with the words Nutritious meals, made with care',
  '/nursing-care': 'A Mercy Manor nurse checking a senior woman’s blood pressure at home, with the words Skilled nursing, right at home',
  '/senior-foot-care': 'A Mercy Manor caregiver providing gentle foot care, with the words Gentle foot care, right at home',
  '/counselling': 'A client talking with a counsellor who takes notes, with the words Support for your emotional well-being',
}
const SITE = 'https://www.mercymanor.ca'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf-8')
const routes = [
  ...[...sitemap.matchAll(/<loc>https?:\/\/[^/<]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]),
  ...EXTRA_ROUTES,
]

// The app reads `window` in a few places at import time (analytics, widgets); give it a stub.
globalThis.window ??= undefined

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-prerender.js')).href)
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8')

const metaContent = (tags, name) =>
  (tags.match(new RegExp(`<meta[^>]*name="${name}"[^>]*content="([^"]*)"`)) || [])[1]
const setMeta = (html, key, keyAttr, value) =>
  html.replace(new RegExp(`(<meta ${keyAttr}="${key}" content=")[^"]*(")`), `$1${value}$2`)

// Collapse multi-line <meta> tags so the replacements below can match them.
const baseTemplate = template.replace(
  /<meta\s+([^>]*?)\s*\/?>/gs,
  (_tag, attrs) => `<meta ${attrs.replace(/\s+/g, ' ')} />`,
)

let failed = 0
for (const url of routes) {
  let result
  try {
    result = render(url)
  } catch (err) {
    failed++
    console.error(`FAILED ${url}: ${err.message}`)
    continue
  }
  const { html, head, css } = result
  const titleText = head.title.replace(/<[^>]+>/g, '')
  const description = metaContent(head.meta, 'description')
  const canonical = (head.link.match(/rel="canonical"[^>]*href="([^"]*)"/) || [])[1]

  let page = baseTemplate
  // Page-specific title, description, canonical and JSON-LD replace the site-wide defaults.
  if (titleText) page = page.replace(/<title>[\s\S]*?<\/title>/, '')
  page = page.replace(
    '</head>',
    `    ${head.title}\n    ${head.meta}\n    ${head.link}\n    ${head.script}\n    <style>${css}</style>\n  </head>`,
  )
  // Social sharing tags: describe this page instead of the home page.
  if (titleText) {
    page = setMeta(page, 'og:title', 'property', titleText)
    page = setMeta(page, 'twitter:title', 'name', titleText)
  }
  if (description) {
    page = setMeta(page, 'og:description', 'property', description)
    page = setMeta(page, 'twitter:description', 'name', description)
  }
  if (canonical) page = setMeta(page, 'og:url', 'property', canonical)
  if (SHARE_IMAGES[url]) {
    const image = `${SITE}/og/${url.slice(1)}.jpg`
    if (!fs.existsSync(path.join(distDir, 'og', `${url.slice(1)}.jpg`))) {
      throw new Error(`Missing share image public/og/${url.slice(1)}.jpg for ${url}`)
    }
    page = setMeta(page, 'og:image', 'property', image)
    page = setMeta(page, 'og:image:secure_url', 'property', image)
    page = setMeta(page, 'twitter:image', 'name', image)
    page = setMeta(page, 'og:image:alt', 'property', SHARE_IMAGES[url])
  }

  page = page.replace('<div id="root"></div>', `<div id="root">${html}</div>`)

  const name = url === '/' ? 'home' : url.replace(/^\/|\/$/g, '')
  fs.writeFileSync(path.join(distDir, `${name}.html`), page)
  console.log(`prerendered ${url} -> dist/${name}.html`)
}

fs.rmSync(ssrDir, { recursive: true, force: true })
if (failed) {
  console.error(`${failed} route(s) failed to pre-render`)
  process.exit(1)
}
