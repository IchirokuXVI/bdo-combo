import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import styles from './ConnectFolderDialog.module.scss'

export type ConnectFolderDialogProps = {
  /** The browser's folder window did not open, or the folder could not be read. */
  failed?: boolean
  /** Opens the browser's folder window. */
  onChoose: () => void
  onClose: () => void
}

/**
 * Explains the copy in the game's folder before the browser's folder window
 * opens: what the user gets, what the app writes and where, and what it reads
 * (mock 39).
 */
export function ConnectFolderDialog({ failed, onChoose, onClose }: ConnectFolderDialogProps) {
  return (
    <Dialog
      title="Keep a copy in the game's folder"
      action="Choose folder"
      onAction={onChoose}
      onClose={onClose}
    >
      <dl className={styles.parts}>
        <div className={styles.part}>
          <dt>What you get</dt>
          <dd>
            Your Library comes back if the browser's data is cleared. Chrome, Edge and Opera on this
            PC can share it. You can say which of your characters use each item.
          </dd>
        </div>
        <div className={styles.part}>
          <dt>What the app writes</dt>
          <dd>
            Your saved items and backups, in a new folder of its own:
            <span className={styles.path}>Documents\Black Desert\bdo-combo-data</span>
            A game file only when you apply a layout, after it kept a copy of that file there.
            Nothing else.
          </dd>
        </div>
        <div className={styles.part}>
          <dt>What it reads</dt>
          <dd>
            Your list of characters and their face pictures. Connecting changes no game file, and
            nothing leaves this PC.
          </dd>
        </div>
      </dl>
      <p className={styles.choose}>
        Choose <strong>Black Desert</strong>, inside Documents. The browser then asks if this site
        may edit files there.
      </p>
      {failed && (
        <Message kind="problem" title="The folder could not be opened.">
          Try again. If it keeps failing, check that the browser lets this site open folders.
        </Message>
      )}
    </Dialog>
  )
}
