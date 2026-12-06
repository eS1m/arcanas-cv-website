import '../css/personamenu.css'
import p3logo from '../assets/img/p3logo.png'
import p4logo from '../assets/img/p4logo.png'
import p5logo from '../assets/img/p5logo.png'
import { switchToDeck } from '../utils/deckNavigation.js'

function personamenu() {
  const handleDeckClick = (event, deck) => {
    event.preventDefault()
    switchToDeck(deck)
  }

  return (
    <>
      <div className="container">
        <div className="menu">
          <h1>CHOOSE A DECK</h1>
          <div className="menu-options">
            <a href="?deck=p3" className="menu-option" onClick={(event) => handleDeckClick(event, 'p3')}>
              <img src={p3logo} alt="Persona 3" className="p3" />
            </a>
            <button
              className="menu-option menu-option-disabled"
              type="button"
              disabled
              aria-label="Persona 4, coming soon"
            >
              <img src={p4logo} alt="" className="p4" />
              <span>Coming soon</span>
            </button>
            <a href="?deck=p5" className="menu-option" onClick={(event) => handleDeckClick(event, 'p5')}>
              <img src={p5logo} alt="Persona 5" className="p5" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}

export default personamenu
