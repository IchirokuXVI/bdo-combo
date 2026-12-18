import type { ReactNode } from 'react'
import styles from './Card.module.scss'

export type CardNumber = {
  /** The number as shown, such as "104,670" or "9.62 s". */
  value: string
  /** What it counts, such as "DPS (%/s)" or "Skills". */
  label: string
}

export type CardProps = {
  /** The combo's or layout's name. Cut with dots when too long. */
  name: string
  /** The line under the name, such as "Ninja, Succession. Combo with 1 layout". */
  details: string
  /** A `LayoutMiniature`. */
  picture: ReactNode
  /** The numbers at the bottom, in order. */
  numbers: readonly CardNumber[]
  /** The card's buttons, right of the numbers, such as Save. */
  actions?: ReactNode
}

/**
 * One combo or layout in a list, as on Browse: its layout miniature, name,
 * class line, numbers and buttons. The numbers come from outside, so combo
 * and layout cards use the same part. It opens nothing yet.
 */
export function Card({ name, details, picture, numbers, actions }: CardProps) {
  return (
    <article className={styles.card}>
      {picture}
      <div className={styles.body}>
        <div>
          <h2 className={styles.name}>{name}</h2>
          <p className={styles.details}>{details}</p>
        </div>
        <div className={styles.bottom}>
          <dl className={styles.numbers}>
            {numbers.map((number) => (
              <div key={number.label} className={styles.number}>
                <dt className={styles.numberLabel}>{number.label}</dt>
                <dd className={styles.numberValue}>{number.value}</dd>
              </div>
            ))}
          </dl>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>
      </div>
    </article>
  )
}
