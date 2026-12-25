import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { useId, type ReactNode } from 'react'
import styles from './Disclosure.module.scss'

export type DisclosureProps = {
  /** The name of what opens, such as "Timeline". */
  title: string
  /** What is in it, in a few words, beside the title. */
  note: string
  open: boolean
  /** Called with the new state when the user presses the row. */
  onChange: (open: boolean) => void
  /** Drawn only while it is open. */
  children: ReactNode
}

/**
 * A row that opens a large part of a page under it, closed until the user
 * wants it, such as the timeline of the combo builder. Use `Tabs` for views
 * that take each other's place, and a `Toggle` for a setting.
 */
export function Disclosure({ title, note, open, onChange, children }: DisclosureProps) {
  const id = useId()
  const Caret = open ? CaretUpIcon : CaretDownIcon
  return (
    <section className={styles.disclosure} aria-labelledby={`${id}title`}>
      <h2 className={styles.heading}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={open ? `${id}content` : undefined}
          className={styles.row}
          onClick={() => onChange(!open)}
        >
          <Caret className={styles.caret} weight="bold" aria-hidden />
          <span id={`${id}title`} className={styles.title}>
            {title}
          </span>{' '}
          <span className={styles.note}>
            {note}
          </span>
        </button>
      </h2>
      {open && (
        <div id={`${id}content`} className={styles.content}>
          {children}
        </div>
      )}
    </section>
  )
}
