import type { ReactNode } from 'react'
import styles from './Popover.module.scss'

export type PopoverProps = {
  /** Drawn left of the text, such as a `SkillIcon`. */
  icon?: ReactNode
  /** The first line, in bold, such as the skill's name. */
  title: string
  /** The other lines, such as "96,721% damage" and "Takes 1.23 s". */
  lines: readonly string[]
  /** For `aria-describedby` on what it describes. */
  id?: string
}

/**
 * The light box with the details of what the pointer or the keys are on,
 * such as a bar of the damage chart. Its parent places it. Use a `Menu`
 * for options to choose from.
 */
export function Popover({ icon, title, lines, id }: PopoverProps) {
  return (
    <div id={id} role="tooltip" className={styles.popover}>
      {icon}
      <div className={styles.text}>
        <strong className={styles.title}>{title}</strong>
        {lines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </div>
  )
}
