import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import PersonaMenu from './pages/personamenu.jsx'
// import Persona5 from './pages/persona5.jsx'
import Persona3 from './pages/persona3.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Persona3 />
  </StrictMode>,
)
