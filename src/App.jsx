import { lazy, Suspense } from 'react'

const Persona3 = lazy(() => import('./pages/persona3.jsx'))
const Persona5 = lazy(() => import('./pages/persona5.jsx'))
const PersonaMenu = lazy(() => import('./pages/personamenu.jsx'))

function App() {
  const selectedDeck = new URLSearchParams(window.location.search).get('deck')

  return (
    <Suspense fallback={null}>
      {selectedDeck === 'p5' ? (
        <Persona5 />
      ) : selectedDeck === 'p3' ? (
        <Persona3 />
      ) : (
        <PersonaMenu />
      )}
    </Suspense>
  )
}

export default App
