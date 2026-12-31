import { useState } from 'react'
import { useFromFolder } from '../../data/fromFolder.ts'
import { nameOrClass, type Character } from '../../data/knownCharacters.ts'
import type { CharacterValues } from '../CharacterCard/CharacterCard.tsx'
import { useConnectFolder, type PageFolder } from '../ConnectFolderDialog/useConnectFolder.tsx'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { RemoveDialog } from '../RemoveDialog/RemoveDialog.tsx'
import {
  CharactersDialog,
  type FoundCharacter,
  type ListedCharacter,
} from './CharactersDialog.tsx'

export type ConnectedCharactersProps = PageFolder & {
  readCharacters: () => Promise<readonly FoundCharacter[]>
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  /**
   * Every character the app knows: those of the folder read last and those
   * with a record.
   */
  characters: readonly Character[]
  /** The names of the saved items a character is on, by its id. */
  itemsOf: (id: string) => readonly string[]
  /** Every class of the game. */
  classes: readonly string[]
  /** Each returns why the change could not be saved. */
  onSave: (character: ListedCharacter, values: CharacterValues) => NotSavedReason | undefined
  onRemove: (character: Character) => NotSavedReason | undefined
  onClose: () => void
}

/** What removing a character does to its items (mock 45). */
function takenOff(names: readonly string[]): string {
  if (names.length === 0) return 'It is on no saved item.'
  const list = new Intl.ListFormat('en-GB').format(names)
  return names.length === 1
    ? `It is taken off 1 saved item: ${list}. It stays in the Library.`
    : `It is taken off ${names.length} saved items: ${list}. ${names.length === 2 ? 'Both' : 'All'} stay in the Library.`
}

/**
 * Characters with the folder's state, and the dialogs it opens: connecting
 * the game's folder, and the question before a character is removed. Each
 * takes its place, and closing it brings Characters back. The app opens it
 * from the navbar, over any page.
 */
export function ConnectedCharacters({
  folder,
  onChooseFolder,
  onConnectAgain,
  readCharacters,
  readFace,
  characters,
  itemsOf,
  classes,
  onSave,
  onRemove,
  onClose,
}: ConnectedCharactersProps) {
  const listed = useFromFolder(folder, readCharacters)
  const connect = useConnectFolder({ folder, onChooseFolder, onConnectAgain })
  const [removing, setRemoving] = useState<Character>()

  if (connect.dialog) return connect.dialog
  if (removing) {
    return (
      <RemoveDialog
        name={nameOrClass(removing)}
        stays={takenOff(itemsOf(removing.id))}
        onRemove={() => onRemove(removing)}
        onClose={() => setRemoving(undefined)}
      />
    )
  }
  return (
    <CharactersDialog
      listed={listed}
      readFace={readFace}
      named={characters
        .filter(({ saved }) => saved)
        .map(({ id, account, number, name, set }) => ({
          id,
          account,
          number,
          name,
          ...set,
          items: itemsOf(id).length,
        }))}
      classes={classes}
      connect={connect.button}
      onSave={onSave}
      onRemove={({ id }) => setRemoving(characters.find((one) => one.id === id))}
      onClose={onClose}
    />
  )
}
