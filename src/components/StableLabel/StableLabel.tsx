import styles from './StableLabel.module.scss'

export type StableLabelProps = {
  /** Every text it can show. */
  options: readonly string[]
  /** The one shown now. */
  value: string
}

/**
 * The text of a `Button` whose label changes, such as "Save" to "Saved": as
 * wide as its longest one, so the button keeps its width (design standard,
 * rule 2).
 */
export function StableLabel({ options, value }: StableLabelProps) {
  return (
    <span className={styles.label}>
      {options.map((option) => (
        <span
          key={option}
          className={option === value ? styles.text : `${styles.text} ${styles.hidden}`}
          aria-hidden={option !== value}
        >
          {option}
        </span>
      ))}
    </span>
  )
}
