import { useEffect, useRef, useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ConnectFolderDialog } from '../../components/ConnectFolderDialog/ConnectFolderDialog.tsx'
import { KeyDialog, type KeyDialogProps } from '../../components/KeyDialog/KeyDialog.tsx'
import { WrongFolderDialog } from '../../components/WrongFolderDialog/WrongFolderDialog.tsx'
import { characterGroups, type KnownCharacter } from '../../data/characterGroups.ts'
import { useFromFolder } from '../../data/fromFolder.ts'
import type { ChooseResult, FolderState } from '../../data/gameFolder.ts'
import type { CharacterKey } from '../../data/quickSlotKeys.ts'

/** A character of the game's folder: the account and the number it is known by there. */
type Listed = { account: string; number: string }

/** The characters of the game's folder, for the keys in use of the key picker. */
export type PageKeyCharacters = {
  folder: FolderState['kind']
  /** Opens the browser's folder window. */
  onChooseFolder: () => Promise<ChooseResult>
  /** Asks for access again, or tries the copy again. */
  onConnectAgain: () => void
  /** Every character of the folder, in the game's order. */
  readCharacters: () => Promise<readonly Listed[]>
  /** The keys one character uses for anything but its quick slots. */
  readKeys: (character: Listed) => Promise<readonly CharacterKey[]>
  readFace: (number: string) => Promise<ImageBitmap | undefined>
  /** Those the user gave a name and a class, in Characters. */
  named: readonly (Listed & { name: string; class: string })[]
  /** The number of the one selected last, kept in this browser; `''` for none. */
  chosen: string
  onChoose: (number: string) => void
}

const connectLabels: Partial<Record<FolderState['kind'], string>> = {
  off: 'Connect folder',
  ask: 'Allow access',
  failed: 'Try again',
}

type Connecting = { failed?: boolean } | { wrong: string; inside: boolean }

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
  const listed = useFromFolder(characters.folder, characters.readCharacters)
  const [connecting, setConnecting] = useState<Connecting>()
  const known: readonly KnownCharacter[] =
    typeof listed === 'string'
      ? []
      : listed.map(({ account, number }) => {
          const named = characters.named.find(
            (one) => one.account === account && one.number === number,
          )
          return { account, number, name: named?.name, classes: named ? [named.class] : [] }
        })
  const selected = known.find(({ number }) => number === characters.chosen)
  const keys = useKeys(selected, characters.readKeys)

  async function choose() {
    const result = await characters.onChooseFolder()
    if (result.kind === 'connected') setConnecting(undefined)
    else if (result.kind === 'wrong') setConnecting({ wrong: result.name, inside: result.inside })
    else if (result.kind === 'failed') setConnecting({ failed: true })
  }

  if (connecting && 'wrong' in connecting) {
    return (
      <WrongFolderDialog
        chosen={connecting.wrong}
        inside={connecting.inside}
        onChooseAgain={() => void choose()}
        onClose={() => setConnecting(undefined)}
      />
    )
  }
  if (connecting) {
    return (
      <ConnectFolderDialog
        failed={connecting.failed}
        onChoose={() => void choose()}
        onClose={() => setConnecting(undefined)}
      />
    )
  }
  const connectLabel = connectLabels[characters.folder]
  return (
    <KeyDialog
      {...dialog}
      character={{
        groups: typeof listed === 'string' ? listed : characterGroups(known, layout),
        chosen: characters.chosen,
        onChoose: characters.onChoose,
        keys,
        readFace: characters.readFace,
        connect: connectLabel && (
          <Button
            kind="other"
            // Connect folder explains first; the other two go on at once.
            onClick={() =>
              characters.folder === 'off' ? setConnecting({}) : characters.onConnectAgain()
            }
          >
            {connectLabel}
          </Button>
        ),
      }}
    />
  )
}
