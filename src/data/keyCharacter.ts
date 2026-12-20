// The character whose keys the key picker shows: the last one selected, kept
// in this browser only (decision 0037, point 5).
import { useState } from 'react'

/** Local storage: the character's number; no entry for "No character". Not a record. */
const KEY = 'bdo-combo:key-character'

function readChosen(): string {
  try {
    return localStorage.getItem(KEY) ?? ''
  } catch {
    return ''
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

/** The number of the selected character, `''` for none, and how to select another. */
export function useKeyCharacter() {
  const [chosen, setChosen] = useState(readChosen)
  return {
    chosen,
    onChoose: (number: string) => {
      keepChosen(number)
      setChosen(number)
    },
  }
}
