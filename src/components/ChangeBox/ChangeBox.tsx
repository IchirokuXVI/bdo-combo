import type { ReactNode } from 'react'
import { ChangedMark } from '../ChangedMark/ChangedMark.tsx'
import styles from './ChangeBox.module.scss'

export type ChangeBoxProps = {
  /** "Changed by us: damage", "Left out by us", "Added by us: cooldown", "From a class sheet: Spirit Arrows". */
  title: string
  /** Why, in a sentence or two. */
  children: ReactNode
  /** Both values and the source. `strong`: our value. */
  facts: readonly { label: string; value: ReactNode; strong?: boolean }[]
}

/**
 * The details of something we corrected by hand, under the figures of a
 * skill (mocks 91 and 92): what, why, both values and the source. The list
 * of all of them is a `FactTable` on "Other sources".
 */
export function ChangeBox({ title, children, facts }: ChangeBoxProps) {
  return (
    <div className={styles.box}>
      <strong className={styles.title}>
        <ChangedMark>{title}</ChangedMark>
      </strong>
      <p className={styles.why}>{children}</p>
      <dl className={styles.facts}>
        {facts.map(({ label, value, strong }) => (
          <div key={label} className={styles.fact}>
            <dt className={styles.label}>{label}</dt>
            <dd className={strong ? `${styles.value} ${styles.strong}` : styles.value}>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
