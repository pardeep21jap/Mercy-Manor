// Tells search engines that use IndexNow (Bing, Yandex, Seznam, Naver...) which pages changed,
// so they re-crawl them quickly. Run it AFTER uploading a new build to the live site.
//
//   npm run indexnow                      -> submits every URL in public/sitemap.xml
//   npm run indexnow -- /counselling /    -> submits only the listed paths (or full URLs)
//
// The key file public/<key>.txt must be live at https://www.mercymanor.ca/<key>.txt,
// otherwise IndexNow rejects the request with 403.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const HOST = 'www.mercymanor.ca'
const SITE = `https://${HOST}`
const KEY = '600a5ed7584f6174e139008860ff670d'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

const args = process.argv.slice(2)
let urls
if (args.length) {
  urls = args.map((a) => (a.startsWith('http') ? a : SITE + (a.startsWith('/') ? a : `/${a}`)))
} else {
  const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf-8')
  urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urls }),
})

const meaning = {
  200: 'OK - URLs submitted',
  202: 'Accepted - URLs received; the key is being validated',
  400: 'Bad request - invalid format',
  403: `Key not valid - is ${SITE}/${KEY}.txt uploaded and reachable?`,
  422: 'URLs do not belong to the host, or the key does not match',
  429: 'Too many requests - try again later',
}
console.log(`Submitted ${urls.length} URL(s): HTTP ${res.status} ${meaning[res.status] ?? res.statusText}`)
if (res.status >= 300) process.exit(1)
