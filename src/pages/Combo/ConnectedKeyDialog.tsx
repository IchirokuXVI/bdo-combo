import { useEffect, useRef, useState } from 'react'
import { KeyDialog, type KeyDialogProps } from '../../components/KeyDialog/KeyDialog.tsx'
import { characterGroups, type KnownCharacter } from '../../data/characterGroups.ts'
import type { FoundClass } from '../../data/characterClass.ts'
import type { KeysRead } from '../../data/importKeys.ts'
import type { CharacterKey } from '../../data/quickSlotKeys.ts'
import { useConnectFolder, type PageFolder } from '../../components/ConnectFolderDialog/useConnectFolder.tsx'
import { useFolderCharacters } from './useFolderCharacters.ts'

/** A character of the game's folder: the account and the number it is known by there. */
type Listed = { account: string; number: string }

/** The characters of the game's folder, for the key picker and Import my keybinds. */
export type PageKeyCharacters = PageFolder & {
  /** Every character of the folder, in the game's order, with what its skills tell. */
  readCharacters: () => Promise<readonly (Listed & FoundClass)[]>
  /** The keys one character uses for anything but its quick slots. */
  readKeys: (character: Listed) => Promise<readonly CharacterKey[]>
  /** The keys of one character's quick slots, or why its file cannot be used. */
  readSlotKeys: (character: Listed) => Promise<KeysRead>
  /** The same, from a settings file the user picked. Read in the browser. */
  readFileKeys: (file: File) => Promise<KeysRead>
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  /**
   * Every character the app knows, with the name the user gave it and the
   * class and spec that count: the user's, else those found (decision 0038).
   */
  known: readonly KnownCharacter[]
  /** The number of the one selected last, kept in this browser; `''` for none. */
  chosen: string
  onChoose: (number: string) => void
}

/** The keys of the selected character, read again when another one is selected. */
function useKeys(
  character: Listed | undefined,
  read: PageKeyCharacters['readKeys'],
): readonly CharacterKey[] | 'reading' | 'failed' | undefined {
  const [found, setFound] = useState<{ number: string; keys: readonly CharacterKey[] | 'failed' }>()
  const readNow = useRef(read)
  useEffect(() => {
    readNow.current = read
  })
  const account = character?.account
  const number = character?.number
  useEffect(() => {
    if (account === undefined || number === undefined) return
    let closed = false
    const show = (keys: readonly CharacterKey[] | 'failed') => {
      if (!closed) setFound({ number, keys })
    }
    readNow.current({ account, number }).then(show, () => show('failed'))
    return () => {
      closed = true
    }
  }, [account, number])
  if (!character) return undefined
  return found?.number === character.number ? found.keys : 'reading'
}

/**
 * The `KeyDialog` with the characters of the game's folder, read while it is
 * open. Connecting the folder from it explains first, as in the Library, and
 * comes back to it.
 */
export function ConnectedKeyDialog({
  characters,
  layout,
  ...dialog
}: Omit<KeyDialogProps, 'character'> & {
  characters: PageKeyCharacters
  /** The class and spec of the layout: its characters come first. */
  layout: { class: string; spec: string }
}) {
  const { listed, known } = useFolderCharacters(characters)
  const connect = useConnectFolder(characters)
  const selected = known.find(({ number }) => number === characters.chosen)
  const keys = useKeys(selected, characters.readKeys)

  if (connect.dialog) return connect.dialog
  return (
    <KeyDialog
      {...dialog}
      character={{
        groups: listed === 'read' ? characterGroups(known, layout) : listed,
        chosen: characters.chosen,
        onChoose: characters.onChoose,
        keys,
        readFace: characters.readFace,
        connect: connect.button,
      }}
    />
  )
}
