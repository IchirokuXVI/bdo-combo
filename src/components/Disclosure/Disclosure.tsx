import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { useId, type ReactNode } from 'react'
import styles from './Disclosure.module.scss'

export type DisclosureProps = {
  /** The name of what opens, such as "Timeline". */
  title: string
  /** What is in it, in a few words, beside the title. None: only the title. */
  note?: string
  open: boolean
  /** Called with the new state when the user presses the row. */
  onChange: (open: boolean) => void
  /** Settings of what opens, right of the row, such as a `SelectField`. */
  controls?: ReactNode
  /** No line above it: for a part of its own on the page, not the last one of a panel. */
  plain?: boolean
  /** Drawn only while it is open. */
  children: ReactNode
}

/**
 * A row that opens a large part of a page under it, closed until the user
 * wants it, such as the timeline of the combo builder. Use `Tabs` for views
 * that take each other's place, and a `Toggle` for a setting.
 */
export function Disclosure({
  title,
  note,
  open,
  onChange,
  controls,
  plain = false,
  children,
}: DisclosureProps) {
  const id = useId()
  const Caret = open ? CaretUpIcon : CaretDownIcon
  return (
    <section
      className={`${styles.disclosure} ${plain ? styles.plain : ''}`}
      aria-labelledby={`${id}title`}
    >
      <div className={styles.head}>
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
            </span>
            {note !== undefined && (
              <>
                {' '}
                <span className={styles.note}>{note}</span>
              </>
            )}
          </button>
        </h2>
        {controls}
      </div>
      {open && (
        <div id={`${id}content`} className={styles.content}>
          {children}
        </div>
      )}
    </section>
  )
}
