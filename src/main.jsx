import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SIAApp from './SIAApp'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SIAApp />
  </StrictMode>
)
