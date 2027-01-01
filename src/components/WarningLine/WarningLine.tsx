import { WarningIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import styles from './WarningLine.module.scss'

export type WarningLineProps = {
  /** What is wrong, in a few words: "Not shown on the layout". */
  children: ReactNode
}

/**
 * A small warning in a line of text, for a state the user may have missed but
 * that stops nothing (screens 218 to 220). It takes the size and the colour of
 * the text it is in. For a problem that needs an explanation or a button use
 * a `Message`.
 */
export function WarningLine({ children }: WarningLineProps) {
  return (
    <span className={styles.line}>
      <WarningIcon className={styles.icon} weight="bold" aria-hidden />
      <span>{children}</span>
    </span>
  )
}
