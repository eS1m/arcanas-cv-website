import { useEffect, useState } from 'react'
import '../css/deck-switcher.css'
import p3logo from '../assets/img/p3logo.png'
import p4logo from '../assets/img/p4logo.png'
import p5logo from '../assets/img/p5logo.png'
import { switchToDeck } from '../utils/deckNavigation.js'

const decks = [
  { id: 'p5', name: 'Persona 5', logo: p5logo },
  { id: 'p4', name: 'Persona 4', logo: p4logo },
  { id: 'p3', name: 'Persona 3', logo: p3logo },
]

function DeckSwitcher({ currentDeck }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <button className="choose-arcana switch-deck-button" onClick={() => setIsOpen(true)}>
        Switch Deck
      </button>
      {isOpen && (
        <div className="arcana-modal-backdrop" onClick={() => setIsOpen(false)}>
          <section
            className="arcana-modal deck-switch-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="deck-switch-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="arcana-modal-header">
              <h2 id="deck-switch-title">Switch Deck</h2>
              <button
                className="close-modal"
                aria-label="Close deck selection"
                onClick={() => setIsOpen(false)}
              >
                &times;
              </button>
            </div>
            <div className="deck-switch-options">
              {decks.map((deck) => {
                const isCurrentDeck = deck.id === currentDeck
                const isUnavailable = deck.id === 'p4'
                const status = isCurrentDeck ? 'Current deck' : isUnavailable ? 'Coming soon' : ''

                return (
                  <button
                    className="deck-switch-option"
                    key={deck.id}
                    disabled={isCurrentDeck || isUnavailable}
                    aria-label={status ? `${deck.name}, ${status}` : deck.name}
                    onClick={() => switchToDeck(deck.id)}
                  >
                    <img src={deck.logo} alt="" />
                    {status && <span>{status}</span>}
                  </button>
                )
              })}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default DeckSwitcher
