import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './ThemeContext'
import { preloadForPath } from './lazyPages'
import './index.css'
import App from './App.jsx'

// Pages arrive with their full text already in the HTML, written at build time by
// scripts/prerender.js so search engines and the AdSense reviewer can read them. That HTML is
// plain markup, not React's, so we REPLACE it with createRoot rather than "hydrating" it.
//
// Pages are code-split (see lazyPages.jsx). We load the code for THIS page first and only then
// render, so the prerendered text stays on screen until the live page is ready (no blank flash).
function start() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </BrowserRouter>
    </StrictMode>
  )
}

preloadForPath(window.location.pathname).then(start, start)
