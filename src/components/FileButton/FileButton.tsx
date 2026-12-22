import { useRef } from 'react'
import { Button } from '../Button/Button.tsx'
import { Message } from '../Message/Message.tsx'
import styles from './FileButton.module.scss'

export type FileButtonProps = {
  /** What to choose: "Choose your gamevariable.xml". */
  label: string
  /** Where the user finds that file on their disk. */
  where: string
  /** The file chosen last: its name, and its size in bytes. */
  chosen?: { name: string; size: number }
  /** Why the chosen file cannot be used. */
  problem?: string
  onPick: (file: File) => void
}

/**
 * A button that asks for one of the user's own settings files, read in the
 * browser: it shows the chosen file's name and size, where to find the file,
 * and why a chosen file cannot be used. For the ways that work without the
 * game's folder (decision 0033, point 5). With the folder connected the app
 * finds the file itself: then no such button.
 */
export function FileButton({ label, where, chosen, problem, onPick }: FileButtonProps) {
  const input = useRef<HTMLInputElement>(null)
  return (
    <div className={styles.part}>
      <div className={styles.chosen}>
        <Button kind="other" onClick={() => input.current!.click()}>
          {label}
        </Button>
        <input
          ref={input}
          type="file"
          accept=".xml,text/xml"
          hidden
          aria-label={label}
          onChange={(event) => {
            const file = event.target.files?.[0]
            // Empty again, so the same file can be chosen twice.
            event.target.value = ''
            if (file) onPick(file)
          }}
        />
        {chosen && (
          <span className={styles.fileName}>
            {chosen.name}, {Math.max(1, Math.round(chosen.size / 1024))} KB
          </span>
        )}
      </div>
      <p className={styles.note}>{where}</p>
      {problem && (
        <Message kind="problem" title="This file cannot be used.">
          {problem}
        </Message>
      )}
    </div>
  )
}
