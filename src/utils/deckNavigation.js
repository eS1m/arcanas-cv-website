export const selectedArcanasStorageKey = 'arcanas-cv-website:selected-arcanas'

export function switchToDeck(deckId) {
  try {
    window.localStorage.removeItem(selectedArcanasStorageKey)
  } catch (error) {
    console.error('Unable to clear saved Arcanas before switching decks.', error)
    return
  }

  const nextUrl = new URL(window.location.href)
  nextUrl.searchParams.set('deck', deckId)
  window.location.assign(nextUrl.href)
}
