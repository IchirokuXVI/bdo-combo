import {
  ImportKeysDialog,
  type ImportKeysDialogProps,
} from '../../components/ImportKeysDialog/ImportKeysDialog.tsx'
import { characterGroups } from '../../data/characterGroups.ts'
import type { PageKeyCharacters } from './ConnectedKeyDialog.tsx'
import { useConnectFolder } from './useConnectFolder.tsx'
import { useFolderCharacters } from './useFolderCharacters.ts'

/**
 * The `ImportKeysDialog` with the game's folder: its characters while it is
 * connected, else the file the user picks. Connecting the folder from it
 * explains first, as in the Library, over this dialog: what the user chose
 * here, such as a file, is still there after Cancel. It only reads.
 */
export function ConnectedImportDialog({
  characters,
  layout,
  ...dialog
}: Omit<ImportKeysDialogProps, 'from'> & {
  characters: PageKeyCharacters
  /** The class and spec of the layout: its characters come first. */
  layout: { class: string; spec: string }
}) {
  const { listed, known } = useFolderCharacters(characters)
  const connect = useConnectFolder(characters)
  return (
    <>
      <ImportKeysDialog
        {...dialog}
        from={
          listed === 'no folder'
            ? { by: 'file', onRead: characters.readFileKeys, connect: connect.button }
            : {
                by: 'folder',
                groups: listed === 'read' ? characterGroups(known, layout) : listed,
                // The character whose keys the key picker showed last, while the folder has it.
                start: characters.chosen || undefined,
                onRead: characters.readSlotKeys,
                readFace: characters.readFace,
              }
        }
      />
      {connect.dialog}
    </>
  )
}
