import { useState } from 'react'
import { Dialog } from '../Dialog/Dialog.tsx'
import { Message } from '../Message/Message.tsx'
import { NotSavedMessage, type NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { TickRows } from '../TickRows/TickRows.tsx'
import styles from './ChangesDialog.module.scss'

/** The names of the combos, layouts and characters, by what happens to them. */
export type Changes = {
  added: readonly string[]
  replaced: readonly string[]
  unchanged: readonly string[]
  /** How many entries could not be read. */
  unreadable: number
}

/** `no copy`: what would be replaced could not be kept in the game's folder. */
export type BringBackRefusal = NotSavedReason | 'no copy'

export type ChangesDialogProps = {
  task: 'restore' | 'import'
  /** Which version, or the name of the file. */
  details: string
  changes: Changes
  /** Whether the game's folder is connected, so it keeps what is replaced. */
  folder: boolean
  /** Does it, and returns why it could not. The dialog closes when it could. */
  onAgree: (options: { download: boolean }) => Promise<BringBackRefusal | undefined>
  onClose: () => void
}

const versions = (count: number) => (count === 1 ? 'version' : 'versions')

/**
 * Asks before a file is imported or an earlier version restored, with what is
 * added, replaced and not changed (mocks 47 and 48). Without the game's
 * folder it offers to download what is replaced.
 */
export function ChangesDialog({
  task,
  details,
  changes,
  folder,
  onAgree,
  onClose,
}: ChangesDialogProps) {
  const [download, setDownload] = useState(true)
  const [working, setWorking] = useState(false)
  const [reason, setReason] = useState<BringBackRefusal>()
  const { added, replaced, unchanged, unreadable } = changes
  const count = replaced.length
  const rows = [
    { what: 'added', names: added },
    { what: 'replaced', names: replaced },
    { what: 'not changed', names: unchanged },
  ].filter(({ names }) => names.length > 0)

  async function agree() {
    if (working) return
    setWorking(true)
    const refused = await onAgree({ download: !folder && count > 0 && download })
    setWorking(false)
    setReason(refused)
    if (!refused) onClose()
  }

  return (
    <Dialog
      title={task === 'restore' ? 'Restore this version?' : 'Import this file?'}
      details={details}
      action={task === 'restore' ? 'Restore' : 'Import'}
      onAction={() => void agree()}
      onClose={onClose}
    >
      {rows.length > 0 ? (
        <ul className={styles.list}>
          {rows.map(({ what, names }) => (
            <li key={what} className={styles.row}>
              <span className={styles.number}>{names.length}</span>
              <div>
                <div className={styles.what}>{what}</div>
                <div className={styles.names}>{names.join(', ')}</div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.note}>It holds no combos, layouts or characters.</p>
      )}
      {unreadable > 0 && (
        <Message
          kind="information"
          title={`${unreadable} ${unreadable === 1 ? 'entry' : 'entries'} in it could not be read.`}
        >
          The rest can be used.
        </Message>
      )}
      {count > 0 &&
        (folder ? (
          <p className={styles.note}>
            The {count} {versions(count)} it replaces {count === 1 ? 'is' : 'are'} kept in Backups.
          </p>
        ) : (
          <TickRows
            question="Keep what is replaced?"
            options={[
              { id: 'download', label: `Download the ${count} replaced ${versions(count)} first` },
            ]}
            ticked={download ? ['download'] : []}
            onChange={(ticked) => setDownload(ticked.length > 0)}
            help="The game's folder is not connected, so the app cannot keep them for you."
          />
        ))}
      {reason === 'no copy' ? (
        <Message kind="problem" title="Nothing was changed.">
          What would be replaced could not be kept in the game's folder. Download it instead, or try
          again.
        </Message>
      ) : (
        reason && <NotSavedMessage reason={reason} />
      )}
    </Dialog>
  )
}
