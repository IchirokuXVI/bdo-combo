// What the app found the last time it read the characters of the game's
// folder (decision 0038, point 7). Kept on this computer only: it is not a
// record, so neither the export nor the folder has it.
import { useMemo, useSyncExternalStore } from 'react'
import { knownCharacters, type FoundCharacter } from './knownCharacters.ts'
import { recall, remember } from './remembered.ts'
import type { SavedRecord } from './savedRecords.ts'

/** Its name in the browser's `remembered` store. */
const NAME = 'characters'

let found: readonly FoundCharacter[] = []
/** Set once the folder was read: what the browser remembers is older. */
let read = false
const listeners = new Set<() => void>()

function show(next: readonly FoundCharacter[]) {
  found = next
  for (const listener of listeners) listener()
}

/** Called once, when the app opens. */
export async function startFound() {
  const before = await recall<readonly FoundCharacter[]>(NAME)
  if (before && !read) show(before)
}

/** Replaces the last result: it is worked out again each time the folder is read. */
export function keepFound(next: readonly FoundCharacter[]) {
  read = true
  show(next)
  void remember(NAME, next)
}

export const lastFound = () => found

/** Every character the app knows, drawn again when the folder is read or a record changes. */
export function useCharacters(records: readonly SavedRecord[]) {
  const last = useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => found,
  )
  return useMemo(() => knownCharacters(records, last), [records, last])
}
