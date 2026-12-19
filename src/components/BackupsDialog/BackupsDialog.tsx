import { useRef, type ReactNode } from 'react'
import { Button } from '../Button/Button.tsx'
import { Message } from '../Message/Message.tsx'
import { WideDialog } from '../WideDialog/WideDialog.tsx'
import styles from './BackupsDialog.module.scss'

export type EarlierVersion = {
  id: string
  /** "19 December 2026, 14:32". */
  at: string
  /** "Start of the day" or "Replaced versions". */
  kind: string
  /** How many combos, layouts and characters it holds; 0 when it holds only links. */
  items: number
}

/** `other`: not a file of this app. `newer`: made by a newer version of it. */
export type ImportRefusal = 'other' | 'newer'

export type BackupsDialogProps = {
  /**
   * The versions in the game's folder, newest first. `reading`, `failed`, or
   * `no folder` when it is not connected.
   */
  versions: readonly EarlierVersion[] | 'reading' | 'failed' | 'no folder'
  /** Why the file chosen last was not imported. */
  refused?: ImportRefusal
  /** The button that connects the folder, when this browser can. */
  connect?: ReactNode
  onExport: () => void
  onImport: (file: File) => void
  onRestore: (version: EarlierVersion) => void
  onClose: () => void
}

const REFUSED: Record<ImportRefusal, string> = {
  other: 'It was not exported by this app. Your Library has not changed.',
  newer:
    'A newer version of the app made it. Reload this page, then import it again. Your Library has not changed.',
}

const itemCount = (items: number) =>
  items === 0 ? 'only links' : `${items} item${items === 1 ? '' : 's'}`

function Versions({
  versions,
  connect,
  onRestore,
}: Pick<BackupsDialogProps, 'versions' | 'connect' | 'onRestore'>) {
  if (versions === 'reading') return <p className={styles.text}>Reading the earlier versions.</p>
  if (versions === 'failed') {
    return (
      <Message kind="problem" title="The earlier versions could not be read.">
        Check that the game's folder is still there, then open Backups again.
      </Message>
    )
  }
  if (versions === 'no folder') {
    return (
      <>
        <p className={`${styles.text} ${styles.phoneOnly}`}>
          None. The app keeps earlier versions in the game's folder, which a phone cannot reach.
          Export a file to keep a copy.
        </p>
        <div className={styles.notPhone}>
          <p className={styles.text}>
            {connect
              ? "None. The app keeps earlier versions in the game's folder, which is not connected."
              : "None. The app keeps earlier versions in the game's folder, which this browser cannot open. Export a file to keep a copy."}
          </p>
          {connect}
        </div>
      </>
    )
  }
  return (
    <>
      <p className={styles.text}>
        {versions.length === 0 && 'None yet. '}Kept in the game's folder: your Library before the
        first change of each day, and versions that were replaced. The newest 10 of each kind stay.
      </p>
      <ul className={styles.list}>
        {versions.map((version) => (
          <li key={version.id} className={styles.version}>
            <div>
              <div>{version.at}</div>
              <div className={styles.note}>
                {version.kind}, {itemCount(version.items)}
              </div>
            </div>
            <Button
              kind="other"
              aria-label={`Restore ${version.at}, ${version.kind}`}
              onClick={() => onRestore(version)}
            >
              Restore
            </Button>
          </li>
        ))}
      </ul>
    </>
  )
}

/**
 * Backups (mocks 46, 49 and 51): exports everything to a file, imports one,
 * and lists the earlier versions kept in the game's folder. Import and
 * Restore change nothing yet: the page asks first, with a `ChangesDialog`.
 */
export function BackupsDialog({
  versions,
  refused,
  connect,
  onExport,
  onImport,
  onRestore,
  onClose,
}: BackupsDialogProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <WideDialog title="Backups" onClose={onClose}>
      <div className={styles.parts}>
        <section className={styles.file}>
          <h3 className={styles.heading}>A file you keep</h3>
          <p className={styles.text}>
            One file with everything you saved and your characters. Keep it on another disk, or use
            it to move to another PC or browser.
          </p>
          <div className={styles.buttons}>
            <Button kind="other" onClick={onExport}>
              Export everything
            </Button>
            <Button kind="other" onClick={() => input.current!.click()}>
              Import a file
            </Button>
            <input
              ref={input}
              type="file"
              accept=".json,application/json"
              hidden
              aria-label="File to import"
              onChange={(event) => {
                const file = event.target.files?.[0]
                // Empty again, so the same file can be chosen twice.
                event.target.value = ''
                if (file) onImport(file)
              }}
            />
          </div>
          {refused && (
            <Message kind="problem" title="That file was not imported.">
              {REFUSED[refused]}
            </Message>
          )}
        </section>
        <section className={styles.versions}>
          <h3 className={styles.heading}>Earlier versions</h3>
          <Versions versions={versions} connect={connect} onRestore={onRestore} />
        </section>
      </div>
    </WideDialog>
  )
}
