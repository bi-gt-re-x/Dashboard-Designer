import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './app/App.jsx'
import './styles/globals.css'
import './styles/components.css'
import './styles/widgets.css'
import './styles/editor.css'
import './styles/pages.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
