// Which keyboard the key picker draws: the user's choice, kept in this
// browser, and what the browser tells of the real one (Chrome and Edge).
import { useEffect, useState } from 'react'
import type { KeyboardChoice, TypedCharacters } from './keyboard.ts'

/** Local storage; no entry for Automatic. Not a record: neither export nor the folder has it. */
const KEY = 'bdo-combo:keyboard'

/** Not in TypeScript's own types: only some browsers have it. */
type WithKeyboard = Navigator & {
  keyboard?: { getLayoutMap?: () => Promise<TypedCharacters> }
}

function readChoice(): KeyboardChoice {
  try {
    const kept = localStorage.getItem(KEY)
    return kept === 'qwerty' || kept === 'azerty' || kept === 'qwertz' ? kept : 'automatic'
  } catch {
    return 'automatic'
  }
}

function keepChoice(choice: KeyboardChoice) {
  try {
    if (choice === 'automatic') localStorage.removeItem(KEY)
    else localStorage.setItem(KEY, choice)
  } catch {
    // Storage turned off: the choice lasts until the page is closed.
  }
}

async function typedCharacters(): Promise<TypedCharacters | undefined> {
  try {
    const typed = await (navigator as WithKeyboard).keyboard?.getLayoutMap?.()
    // Empty, or of an alphabet the game has no keys for: as if not told.
    const hasLetters = typed && [...typed.values()].some((character) => /^[a-z]$/i.test(character))
    return hasLetters ? typed : undefined
  } catch {
    // Not allowed, such as inside a frame.
    return undefined
  }
}

export function useKeyboard() {
  const [choice, setChoice] = useState(readChoice)
  const [found, setFound] = useState<TypedCharacters>()
  useEffect(() => {
    let gone = false
    // Asked again with the focus: the user can switch keyboards in Windows.
    const ask = async () => {
      const typed = await typedCharacters()
      if (!gone) setFound(typed)
    }
    void ask()
    window.addEventListener('focus', ask)
    return () => {
      gone = true
      window.removeEventListener('focus', ask)
    }
  }, [])
  return {
    choice,
    found,
    onChange: (next: KeyboardChoice) => {
      keepChoice(next)
      setChoice(next)
    },
  }
}
