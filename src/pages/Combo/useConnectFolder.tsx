import { useState, type ReactNode } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ConnectFolderDialog } from '../../components/ConnectFolderDialog/ConnectFolderDialog.tsx'
import { WrongFolderDialog } from '../../components/WrongFolderDialog/WrongFolderDialog.tsx'
import type { ChooseResult, FolderState } from '../../data/gameFolder.ts'

/** The game's folder, as a dialog of the page connects it. */
export type PageFolder = {
  folder: FolderState['kind']
  /** Opens the browser's folder window. */
  onChooseFolder: () => Promise<ChooseResult>
  /** Asks for access again, or tries the copy again. */
  onConnectAgain: () => void
}

const connectLabels: Partial<Record<FolderState['kind'], string>> = {
  off: 'Connect folder',
  ask: 'Allow access',
  failed: 'Try again',
}

type Connecting = { failed?: boolean } | { wrong: string; inside: boolean }

/**
 * Connecting the game's folder from a dialog that reads it. `button`: Connect
 * folder, Allow access or Try again; none when the folder is connected or
 * this browser cannot open folders. `dialog`: what to show in place of the
 * dialog while the user connects. Connect folder explains first, as in the
 * Library, and Cancel comes back.
 */
export function useConnectFolder({ folder, onChooseFolder, onConnectAgain }: PageFolder): {
  button?: ReactNode
  dialog?: ReactNode
} {
  const [connecting, setConnecting] = useState<Connecting>()

  async function choose() {
    const result = await onChooseFolder()
    if (result.kind === 'connected') setConnecting(undefined)
    else if (result.kind === 'wrong') setConnecting({ wrong: result.name, inside: result.inside })
    else if (result.kind === 'failed') setConnecting({ failed: true })
  }

  const label = connectLabels[folder]
  const button = label && (
    <Button
      kind="other"
      // Connect folder explains first; the other two go on at once.
      onClick={() => (folder === 'off' ? setConnecting({}) : onConnectAgain())}
    >
      {label}
    </Button>
  )
  if (!connecting) return { button }
  if ('wrong' in connecting) {
    return {
      button,
      dialog: (
        <WrongFolderDialog
          chosen={connecting.wrong}
          inside={connecting.inside}
          onChooseAgain={() => void choose()}
          onClose={() => setConnecting(undefined)}
        />
      ),
    }
  }
  return {
    button,
    dialog: (
      <ConnectFolderDialog
        failed={connecting.failed}
        onChoose={() => void choose()}
        onClose={() => setConnecting(undefined)}
      />
    ),
  }
}
