// Build-time entry used only by scripts/prerender.mjs (never shipped to the browser).
// Renders each route of the real app to static HTML so crawlers and social apps get the
// page's own title, meta tags, headings and text without running JavaScript.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import { config, dom } from '@fortawesome/fontawesome-svg-core'
import { AppShell } from './App.jsx'
import './responsive.css'

// Font Awesome normally injects its CSS at runtime; on the server we inline it instead.
config.autoAddCss = false

export function render(url) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  )
  const helmet = Helmet.renderStatic()
  return {
    html,
    head: {
      title: helmet.title.toString(),
      meta: helmet.meta.toString(),
      link: helmet.link.toString(),
      script: helmet.script.toString(),
    },
    css: dom.css(),
  }
}
