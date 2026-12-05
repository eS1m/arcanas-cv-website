import '../css/personamenu.css'
import p3logo from '../assets/img/p3logo.png'
import p4logo from '../assets/img/p4logo.png'
import p5logo from '../assets/img/p5logo.png'

function personamenu() {


  return (
    <>
      <div className="container">
        <div className="menu">
          <h1>CHOOSE A DECK</h1>
          <div className="menu-options">
            <a href="/p3menu" className="menu-option">
              <img src={p3logo} alt="Persona 3" className="p3"/>
            </a>
            <a href="/p4menu" className="menu-option">
              <img src={p4logo} alt="Persona 4" className="p4"/>
            </a>
            <a href="/p5menu" className="menu-option">
              <img src={p5logo} alt="Persona 5" className="p5"/>
            </a> 
          </div>
        </div>
      </div>
    </>
  )
}

export default personamenu
