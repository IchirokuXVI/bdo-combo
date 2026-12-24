import { PencilSimpleIcon } from '@phosphor-icons/react'
import type { ReactNode } from 'react'
import styles from './ChangedMark.module.scss'

export type ChangedMarkProps = {
  /** "Changed", "Left out", "Added", or what was read automatically: never empty. */
  children: ReactNode
}

/**
 * The pencil of a value or a skill we corrected by hand, always with words:
 * before the line of a skill in `SkillList`, and as the title of a
 * `ChangeBox`. A changed number of a skill is marked by `FigureRow`.
 */
export function ChangedMark({ children }: ChangedMarkProps) {
  return (
    <span className={styles.mark}>
      <PencilSimpleIcon className={styles.pencil} weight="bold" aria-hidden />
      <span>{children}</span>
    </span>
  )
}
