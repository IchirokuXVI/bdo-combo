import { useState } from 'react'
import { Button } from '../Button/Button.tsx'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { StableLabel } from '../StableLabel/StableLabel.tsx'
import { TextField } from '../TextField/TextField.tsx'
import styles from './WrongFolderDialog.module.scss'

export type WrongFolderDialogProps = {
  /** The name of the folder the user chose. */
  chosen: string
  /** Whether it is one of the folders inside the right one, such as UserCache. */
  inside: boolean
  /** Opens the browser's folder window again. */
  onChooseAgain: () => void
  onClose: () => void
}

const PATH = '%USERPROFILE%\\Documents\\Black Desert'
const copyLabels = ['Copy path', 'Copied', 'Not copied'] as const

/** Says which folder was chosen, why it is wrong, and how to find the right one (mock 40). */
export function WrongFolderDialog({
  chosen,
  inside,
  onChooseAgain,
  onClose,
}: WrongFolderDialogProps) {
  const [label, setLabel] = useState<(typeof copyLabels)[number]>('Copy path')
  return (
    <Dialog
      title="Choose the Black Desert folder"
      action="Choose again"
      onAction={onChooseAgain}
      onClose={onClose}
    >
      <Message kind="problem" title={`You chose ${chosen}.`}>
        {inside
          ? 'That folder is inside the right one. Go up one level and choose Black Desert.'
          : "It is not the game's folder, because it has no UserCache folder in it. Choose Black Desert, inside Documents."}
      </Message>
      <div className={styles.path}>
        {/* A field, so the path can be selected; what is typed is not kept. */}
        <TextField label="If you cannot find it" value={PATH} onChange={() => {}} />
        <Button
          kind="other"
          onClick={() =>
            navigator.clipboard.writeText(PATH).then(
              () => setLabel('Copied'),
              () => setLabel('Not copied'),
            )
          }
        >
          <StableLabel options={copyLabels} value={label} />
        </Button>
      </div>
      <ol className={styles.steps}>
        <li>Copy the path.</li>
        <li>
          Press Choose again. In the window that opens, click the address bar, paste the path and
          press Enter.
        </li>
        <li>Press Select folder.</li>
      </ol>
    </Dialog>
  )
}
