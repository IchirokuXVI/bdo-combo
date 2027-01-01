import styles from './StableLabel.module.scss'

export type StableLabelProps = {
  /** Every text it can show. */
  options: readonly string[]
  /** The one shown now. */
  value: string
  /** Sentences that wrap, not a label: from the left, as tall as the tallest one. */
  text?: boolean
}

/**
 * The text of a `Button` whose label changes, such as "Save" to "Saved": as
 * wide as its longest one, so the button keeps its width (design standard,
 * rule 2). With `text`, the same for a message whose sentences change: what is
 * under it stays in its place.
 */
export function StableLabel({ options, value, text = false }: StableLabelProps) {
  return (
    <span className={text ? `${styles.label} ${styles.sentences}` : styles.label}>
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
