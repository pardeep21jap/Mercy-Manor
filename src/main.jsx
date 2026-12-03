import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import './responsive.css'

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// Pre-rendered pages are files like /about-us.html; if one is opened by that name,
// show the clean address so the router matches /about-us.
const { pathname, search, hash } = window.location
if (pathname.endsWith('.html')) {
  const clean = pathname === '/home.html' || pathname === '/index.html' ? '/' : pathname.slice(0, -5)
  window.history.replaceState(null, '', clean + search + hash)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
