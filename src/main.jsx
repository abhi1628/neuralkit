import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './ThemeContext'
import './index.css'
import App from './App.jsx'

// Pages under /learn (and privacy, contact) arrive with their full text already in the HTML,
// written at build time by scripts/prerender.js so search engines and the AdSense reviewer can
// read it. That HTML is plain markup, not React's, so we REPLACE it with createRoot rather than
// "hydrating" it (hydration would always mismatch and log errors).
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
)
