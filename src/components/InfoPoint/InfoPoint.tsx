import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { useId, useState, type ReactNode } from 'react'
import { Popover } from '../Popover/Popover.tsx'
import styles from './InfoPoint.module.scss'

export type InfoPointProps = {
  /** What it tells about, for screen readers, such as "About ALT combinations". */
  label: string
  /** The first line of the details, in bold. */
  title: string
  /** The other lines: whole sentences, one fact each. */
  lines: readonly string[]
  /** What it explains, left of the icon, such as a `Toggle`. */
  children: ReactNode
  /**
   * `warning`: a warning icon close to a value that has a problem, such as the
   * attack speed on a `Card`. It takes no height of its own, and its details
   * open under the closest positioned parent, as wide as that at most.
   */
  kind?: 'info' | 'warning'
}

/**
 * An info icon right of a setting, with a `Popover` of details under both:
 * for what is too long for the setting's own line. The pointer, the focus or
 * a tap opens it; Escape closes it. Keep what everyone must know before
 * choosing out of it, in the setting's text or in a `Message`.
 */
export function InfoPoint({ label, title, lines, children, kind = 'info' }: InfoPointProps) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const Icon = kind === 'warning' ? WarningIcon : InfoIcon

  return (
    <div className={`${styles.place} ${kind === 'warning' ? styles.warning : ''}`}>
      {children}
      <div
        // A finger has no "over": a tap gives the focus instead.
        onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== 'Escape' || !open) return
          // Closes the details only, not the dialog it is in.
          event.preventDefault()
          setOpen(false)
        }}
      >
        <button
          type="button"
          className={styles.button}
          aria-label={label}
          aria-describedby={id}
          onClick={(event) => {
            // Safari does not focus a pressed button, and the blur closes it.
            event.currentTarget.focus()
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setOpen(false)}
        >
          <Icon className={styles.icon} weight="bold" aria-hidden />
        </button>
        {/* Always there, so a screen reader has the text when the focus arrives. */}
        <div className={styles.details} hidden={!open}>
          <Popover id={id} title={title} lines={lines} sentences />
        </div>
      </div>
    </div>
  )
}
