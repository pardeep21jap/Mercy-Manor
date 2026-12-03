import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// Local copy of the Apache rewrite rules for pre-rendered pages, so `npm run preview`
// serves each page like the live server: "/" -> dist/home.html, "/about-us" -> dist/about-us.html,
// and any other URL -> dist/404.html (the Not Found page).
const prerenderPreview = {
  name: 'prerender-preview',
  configurePreviewServer(server) {
    const distDir = path.resolve(server.config.root, server.config.build.outDir)
    server.middlewares.use((req, _res, next) => {
      const [pathname, query] = req.url.split('?')
      const name = pathname === '/' ? 'home' : pathname.replace(/^\/|\/$/g, '')
      if (!name.includes('.')) {
        // Pre-rendered page if one exists, otherwise the Not Found page (like the live server).
        const file = fs.existsSync(path.join(distDir, `${name}.html`)) ? name : '404'
        req.url = `/${file}.html${query ? `?${query}` : ''}`
      }
      next()
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderPreview],
  // Bundle packages into the build-time pre-render (fixes CommonJS default-export imports).
  ssr: { noExternal: true },
})
