import type { KnownCharacter } from '../../data/characterGroups.ts'
import { useFromFolder } from '../../data/fromFolder.ts'
import type { PageKeyCharacters } from './ConnectedKeyDialog.tsx'

/**
 * The characters of the game's folder, read while a dialog is open, each with
 * what the app knows of it. `listed` says how far the reading is.
 */
export function useFolderCharacters(characters: PageKeyCharacters) {
  const listed = useFromFolder(characters.folder, characters.readCharacters)
  const known: readonly KnownCharacter[] =
    typeof listed === 'string'
      ? []
      : listed.map(
          (one) =>
            // Until the page has what was just read, what its skills tell.
            characters.known.find(
              ({ account, number }) => account === one.account && number === one.number,
            ) ?? one,
        )
  const state: 'read' | 'reading' | 'failed' | 'no folder' =
    typeof listed === 'string' ? listed : 'read'
  return { listed: state, known }
}
