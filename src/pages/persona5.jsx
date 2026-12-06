import '../css/persona5.css'
import { useEffect, useState } from 'react'
import DeckSwitcher from '../components/DeckSwitcher.jsx'
import { selectedArcanasStorageKey } from '../utils/deckNavigation.js'
import ChariotCard from '../assets/img/arcanas5/Chariot.png'
import DeathCard from '../assets/img/arcanas5/Death.png'
import DevilCard from '../assets/img/arcanas5/Devil.png'
import EmpressCard from '../assets/img/arcanas5/Empress.png'
import EmperorCard from '../assets/img/arcanas5/Emperor.png'
import FoolCard from '../assets/img/arcanas5/Fool.png'
import FortuneCard from '../assets/img/arcanas5/Fortune.png'
import HangedManCard from '../assets/img/arcanas5/Hanged Man.png'
import HermitCard from '../assets/img/arcanas5/Hermit.png'
import HierophantCard from '../assets/img/arcanas5/Hierophant.png'
import JudgementCard from '../assets/img/arcanas5/Judgement.png'
import JusticeCard from '../assets/img/arcanas5/Justice.png'
import LoversCard from '../assets/img/arcanas5/Lovers.png'
import MagicianCard from '../assets/img/arcanas5/Magician.png'
import MoonCard from '../assets/img/arcanas5/Moon.png'
import PriestessCard from '../assets/img/arcanas5/Priestess.png'
import StarCard from '../assets/img/arcanas5/Star.png'
import StrengthCard from '../assets/img/arcanas5/Strength.png'
import SunCard from '../assets/img/arcanas5/Sun.png'
import TemperanceCard from '../assets/img/arcanas5/Temperance.png'
import TowerCard from '../assets/img/arcanas5/Tower.png'
import FaithCard from '../assets/img/arcanas5/Faith.png'

const arcanas = [
  { name: 'Chariot', number: 7, image: ChariotCard },
  { name: 'Death', number: 13, image: DeathCard },
  { name: 'Devil', number: 15, image: DevilCard },
  { name: 'Empress', number: 3, image: EmpressCard },
  { name: 'Emperor', number: 4, image: EmperorCard },
  { name: 'Fool', number: 0, image: FoolCard },
  { name: 'Fortune', number: 10, image: FortuneCard },
  { name: 'Hanged Man', number: 12, image: HangedManCard },
  { name: 'Hermit', number: 9, image: HermitCard },
  { name: 'Hierophant', number: 5, image: HierophantCard },
  { name: 'Judgement', number: 20, image: JudgementCard },
  { name: 'Justice', number: 8, image: JusticeCard },
  { name: 'Lovers', number: 6, image: LoversCard },
  { name: 'Magician', number: 1, image: MagicianCard },
  { name: 'Moon', number: 18, image: MoonCard },
  { name: 'Priestess', number: 2, image: PriestessCard },
  { name: 'Star', number: 17, image: StarCard },
  { name: 'Strength', number: 11, image: StrengthCard },
  { name: 'Sun', number: 19, image: SunCard },
  { name: 'Temperance', number: 14, image: TemperanceCard },
  { name: 'Tower', number: 16, image: TowerCard },
  { name: 'Faith', number: 0, image: FaithCard },
]

const arcanaNumerals = [
  '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
]

function loadSavedArcanas() {
  let serializedArcanas
  try {
    serializedArcanas = window.localStorage.getItem(selectedArcanasStorageKey)
  } catch (error) {
    console.error('Unable to read saved Arcanas from local storage.', error)
    return []
  }

  if (serializedArcanas === null) return []

  let savedArcanas
  try {
    savedArcanas = JSON.parse(serializedArcanas)
  } catch (error) {
    console.error('Saved Arcanas contain invalid JSON.', error)
    return []
  }

  if (!Array.isArray(savedArcanas)) {
    console.error('Saved Arcanas must be stored as an array.')
    return []
  }

  const restoredArcanas = []
  const restoredNames = new Set()

  for (const savedArcana of savedArcanas) {
    const arcana = savedArcana && typeof savedArcana.name === 'string'
      ? arcanas.find((availableArcana) => availableArcana.name === savedArcana.name)
      : undefined

    if (
      !arcana ||
      !Number.isInteger(savedArcana.count) ||
      savedArcana.count < 1 ||
      savedArcana.count > 3 ||
      restoredNames.has(savedArcana.name)
    ) {
      console.warn('Skipping an invalid saved Arcana entry.', savedArcana)
      continue
    }

    restoredArcanas.push({ ...arcana, count: savedArcana.count })
    restoredNames.add(arcana.name)
  }

  return restoredArcanas
}

function Persona5() {
  const [selectedArcanas, setSelectedArcanas] = useState(loadSavedArcanas)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [arcanaSearch, setArcanaSearch] = useState('')

  useEffect(() => {
    const savedArcanas = selectedArcanas.map(({ name, count }) => ({ name, count }))

    try {
      window.localStorage.setItem(selectedArcanasStorageKey, JSON.stringify(savedArcanas))
    } catch (error) {
      console.error('Unable to save Arcanas to local storage.', error)
    }
  }, [selectedArcanas])

  useEffect(() => {
    if (!isModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsModalOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  const openArcanaModal = () => {
    setArcanaSearch('')
    setIsModalOpen(true)
  }

  const addArcana = (arcana) => {
    setSelectedArcanas((currentArcanas) => [...currentArcanas, { ...arcana, count: 1 }])
    setIsModalOpen(false)
  }

  const changeArcanaCount = (arcanaName, change) => {
    setSelectedArcanas((currentArcanas) =>
      currentArcanas.map((arcana) =>
        arcana.name === arcanaName
          ? { ...arcana, count: Math.min(3, Math.max(1, arcana.count + change)) }
          : arcana,
      ),
    )
  }

  const removeArcana = (arcanaName) => {
    setSelectedArcanas((currentArcanas) =>
      currentArcanas.filter((arcana) => arcana.name !== arcanaName),
    )
  }

  const clearArcanas = () => setSelectedArcanas([])

  const sortedSelectedArcanas = [...selectedArcanas].sort(
    (firstArcana, secondArcana) => firstArcana.number - secondArcana.number,
  )

  const availableArcanas = arcanas
    .filter(
      (arcana) =>
        !selectedArcanas.some((selected) => selected.name === arcana.name) &&
        arcana.name.toLowerCase().includes(arcanaSearch.trim().toLowerCase()),
    )
    .sort((firstArcana, secondArcana) => firstArcana.number - secondArcana.number)

  return (
    <>
      <div className="container">
        <div className={selectedArcanas.length >= 8 ? 'board board-with-many-arcanas' : 'board'}>
          {selectedArcanas.length === 0 ? (
            <div className="no-arcana-popup">
              <h2>No Arcana Selected</h2>
              <button className="choose-arcana" onClick={openArcanaModal}>
                + Add Arcana
              </button>
            </div>
          ) : (
            <div
              className="arcana-card-grid"
              style={{
                '--arcana-columns': selectedArcanas.length,
                '--arcana-control-scale': 1 + Math.max(0, 8 - selectedArcanas.length) * 0.15,
                '--arcana-control-inset': `${8 + Math.min(selectedArcanas.length - 1, 7) * 0.35}%`,
                '--arcana-name-size': `${1.5 + Math.max(0, 8 - selectedArcanas.length) * 0.15}rem`,
                '--arcana-card-radius': `${Math.max(8, 26 - Math.max(0, selectedArcanas.length - 3) * 4)}px`,
              }}
            >
              {sortedSelectedArcanas.map((arcana) => (
                <div className="arcana-card-container" key={arcana.name}>
                  <div className={`arcana-card-visual${arcana.count === 3 ? ' arcana-at-max-count' : ''}`}>
                    <img src={arcana.image} alt={arcana.name} className="arcana-card" />
                    <button
                      className="remove-arcana"
                      aria-label={`Remove ${arcana.name} from the board`}
                      onClick={() => removeArcana(arcana.name)}
                    >
                      &times;
                    </button>
                    <span className="arcana-count" aria-live="polite">{arcana.count}</span>
                    <div className="arcana-count-controls">
                      <button
                        className="arcana-count-button"
                        aria-label={`Decrease ${arcana.name} count`}
                        disabled={arcana.count === 1}
                        onClick={() => changeArcanaCount(arcana.name, -1)}
                      >
                        −
                      </button>
                      <button
                        className="arcana-count-button"
                        aria-label={`Increase ${arcana.name} count`}
                        disabled={arcana.count === 3}
                        onClick={() => changeArcanaCount(arcana.name, 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <p className="arcana-name">{arcana.name}</p>
                  <div
                    className={`arcana-mobile-card${arcana.count === 3 ? ' arcana-mobile-card-max-count' : ''}`}
                  >
                    <span className={`arcana-mobile-number${arcana.name === 'Faith' ? ' arcana-mobile-number-faith' : ''}`}>
                      {arcana.name === 'Faith' ? '☆' : arcanaNumerals[arcana.number]}
                    </span>
                    <div className="arcana-mobile-details">
                      <div className="arcana-mobile-title">
                        <span>{arcana.name}</span>
                        <button
                          className="arcana-mobile-remove"
                          aria-label={`Remove ${arcana.name} from the board`}
                          onClick={() => removeArcana(arcana.name)}
                        >
                          &times;
                        </button>
                      </div>
                      <div className="arcana-mobile-controls">
                        <button
                          className="arcana-mobile-control"
                          aria-label={`Decrease ${arcana.name} count`}
                          disabled={arcana.count === 1}
                          onClick={() => changeArcanaCount(arcana.name, -1)}
                        >
                          −
                        </button>
                        <span className="arcana-mobile-count" aria-live="polite">
                          {arcana.count}
                        </span>
                        <button
                          className="arcana-mobile-control"
                          aria-label={`Increase ${arcana.name} count`}
                          disabled={arcana.count === 3}
                          onClick={() => changeArcanaCount(arcana.name, 1)}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="board-control-bar">
        <DeckSwitcher currentDeck="p5" />
        {selectedArcanas.length > 0 && (
          <div className="arcana-board-actions">
            <button className="choose-arcana" onClick={clearArcanas}>
              Clear Arcanas
            </button>
            <button className="choose-arcana" onClick={openArcanaModal}>
              + Add Arcana
            </button>
          </div>
        )}
      </div>
      {isModalOpen && (
        <div className="arcana-modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <section
            className="arcana-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arcana-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="arcana-modal-header">
              <h2 id="arcana-modal-title">Choose an Arcana</h2>
              <button
                className="close-modal"
                aria-label="Close arcana selection"
                onClick={() => setIsModalOpen(false)}
              >
                &times;
              </button>
            </div>
            <input
              className="arcana-search"
              type="search"
              aria-label="Filter Arcanas by name"
              placeholder="Search Arcanas..."
              value={arcanaSearch}
              onChange={(event) => setArcanaSearch(event.target.value)}
            />
            <div className="arcana-options">
              {availableArcanas.length > 0 ? (
                availableArcanas.map((arcana) => (
                  <button
                    className="arcana-option"
                    key={arcana.name}
                    onClick={() => addArcana(arcana)}
                  >
                    <img src={arcana.image} alt="" />
                    <span>{arcana.name}</span>
                  </button>
                ))
              ) : (
                <p className="arcana-search-empty">No matching Arcanas found.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default Persona5