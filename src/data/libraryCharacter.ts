// The character whose skills the Library shows on the layouts from the game:
// the last one chosen, kept in this browser only (decision 0054, point 7).
import { useState } from 'react'

/** Local storage: the character's number; no entry for "No character". Not a record. */
const KEY = 'bdo-combo:library-character'

function readChosen(): string | undefined {
  try {
    return localStorage.getItem(KEY) ?? undefined
  } catch {
    return undefined
  }
}

function keepChosen(number: string) {
  try {
    if (number === '') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, number)
  } catch {
    // Storage turned off: the choice lasts until the page is closed.
  }
}

/** The number chosen last, `''` for "No character", none when nothing was; and how to choose. */
export function useLibraryCharacter() {
  const [chosen, setChosen] = useState(readChosen)
  return {
    chosen,
    onChoose: (number: string) => {
      keepChosen(number)
      setChosen(number)
    },
  }
}
