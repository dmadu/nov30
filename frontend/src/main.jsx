import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Global stylesheet MUST be imported first: it declares the CSS cascade layer
// order (theme, base, mui, components, utilities) before any other styles.
import './styles/index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
