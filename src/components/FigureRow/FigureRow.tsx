import { PencilSimpleIcon } from '@phosphor-icons/react'
import styles from './FigureRow.module.scss'

export type FigureRowProps = {
  figures: readonly {
    label: string
    value: string
    /** The main number, larger: at most one, the first. */
    main?: boolean
    /** For a value we changed, what was read automatically: "7,080%", "no value". */
    read?: string
  }[]
}

/**
 * The figures of a skill in one row, each number over its label (mocks 88
 * and 91); two a row on a phone. A value we changed has the pencil and what
 * was read under it. The figures of a combo are `ComboFigures`.
 */
export function FigureRow({ figures }: FigureRowProps) {
  return (
    <dl className={styles.figures}>
      {figures.map(({ label, value, main, read }) => (
        <div key={label} className={styles.figure}>
          <dt className={styles.label}>{label}</dt>
          <dd className={styles.number}>
            <span className={main ? styles.main : styles.value}>{value}</span>
            {read !== undefined && (
              <PencilSimpleIcon className={styles.pencil} weight="bold" aria-hidden />
            )}
          </dd>
          {read !== undefined && <dd className={styles.read}>Read automatically: {read}</dd>}
        </div>
      ))}
    </dl>
  )
}
