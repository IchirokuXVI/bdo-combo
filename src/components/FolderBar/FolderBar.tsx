import {
  FolderDashedIcon,
  FolderIcon,
  FolderLockIcon,
  FolderOpenIcon,
  WarningIcon,
} from '@phosphor-icons/react'
import type { ComponentType } from 'react'
import { Button } from '../Button/Button.tsx'
import styles from './FolderBar.module.scss'

export type FolderBarState =
  /** The app has just opened and is comparing the two sides. */
  | { kind: 'checking' }
  /** This browser cannot open folders. */
  | { kind: 'none' }
  /** Not connected. */
  | { kind: 'off' }
  /** Connected before; the browser wants a press before it gives access again. */
  | { kind: 'ask'; lastCopy?: string }
  /** `lastCopy` is written out, as "today at 14:32". */
  | { kind: 'connected'; lastCopy?: string }
  /** `browserRefused`: the browser had no room for what is in the folder. */
  | { kind: 'failed'; lastCopy?: string; browserRefused?: boolean }

export type FolderBarProps = {
  state: FolderBarState
  /** Called by Connect folder, Allow access and Try again. */
  onConnect: () => void
  /** Called by Export everything, where the browser cannot open folders. */
  onExport: () => void
}

const lastCopyText = (lastCopy: string | undefined) => (lastCopy ? ` Last copy ${lastCopy}.` : '')

type Look = {
  Icon: ComponentType<{ className?: string; 'aria-hidden'?: boolean }>
  title: string
  note: string
  action?: string
  /** The user has to do something: a light outline. */
  needed?: boolean
}

function lookOf(state: FolderBarState): Look {
  switch (state.kind) {
    case 'checking':
      return {
        Icon: FolderIcon,
        title: "Checking the game's folder",
        note: 'Your Library can be used meanwhile.',
      }
    case 'none':
      return {
        Icon: FolderDashedIcon,
        title: "This browser cannot copy to the game's folder",
        note: 'Firefox and Safari do not allow it. Export a file to keep a copy, or open the app in Chrome, Edge or Opera.',
        action: 'Export everything',
      }
    case 'off':
      return {
        Icon: FolderIcon,
        title: 'Saved in this browser only',
        note: "Clearing the browser's data would delete your Library. A copy in the game's folder keeps it.",
        action: 'Connect folder',
      }
    case 'ask':
      return {
        Icon: FolderLockIcon,
        title: 'The browser needs your permission again',
        note: `Until you allow it, changes are saved in this browser only.${lastCopyText(state.lastCopy)}`,
        action: 'Allow access',
        needed: true,
      }
    case 'connected':
      return {
        Icon: FolderOpenIcon,
        title: "Copied to the game's folder",
        note: `Documents\\Black Desert\\bdo-combo-data.${lastCopyText(state.lastCopy)}`,
      }
    case 'failed':
      return {
        Icon: WarningIcon,
        title: 'The last copy failed',
        note: state.browserRefused
          ? "The browser has no room for what is in the game's folder. Nothing in the folder is lost. Remove a saved item, then try again."
          : 'Your changes are saved in this browser, and the app tries again at the next one. Check that the disk is not full and that the folder is still there.',
        action: 'Try again',
        needed: true,
      }
  }
}

/**
 * The state of the copy in the game's folder, at the top of the Library
 * (mock 42), with at most one button. Shown all the time, except on a phone.
 * For something that happened once, use a `Message`.
 */
export function FolderBar({ state, onConnect, onExport }: FolderBarProps) {
  const { Icon, title, note, action, needed } = lookOf(state)
  return (
    <section
      aria-label="The game's folder"
      className={needed ? `${styles.bar} ${styles.needed}` : styles.bar}
    >
      <Icon className={styles.symbol} aria-hidden />
      <div className={styles.text} role="status">
        <div className={styles.state}>{title}</div>
        <div className={styles.note}>{note}</div>
      </div>
      {action && (
        <div className={styles.action}>
          <Button kind="other" onClick={state.kind === 'none' ? onExport : onConnect}>
            {action}
          </Button>
        </div>
      )}
    </section>
  )
}
