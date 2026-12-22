import { useId } from 'react'
import styles from './ChoiceRows.module.scss'

export type Choice = {
  id: string
  label: string
  /** A quiet line under the label. */
  help?: string
  /** Shown, but cannot be chosen yet. */
  unavailable?: boolean
}

export type ChoiceRowsProps = {
  /** What is chosen, for screen readers, such as "Screenshot". */
  label: string
  /** Shows the label above the rows, as the question they answer. */
  shown?: boolean
  /** The rows side by side where there is room, for short labels such as "Preset 1". */
  beside?: boolean
  options: readonly Choice[]
  /** The id of the chosen option. */
  value: string
  onChange: (id: string) => void
}

/**
 * One outlined row with a radio button per option, for a choice of one whose
 * options need explaining (design standard, "Choice row"). Use a
 * `SelectField` for a list of plain names, and `TickRows` to pick any number.
 */
export function ChoiceRows({ label, shown, beside, options, value, onChange }: ChoiceRowsProps) {
  const id = useId()
  const rows = (
    <div
      role="radiogroup"
      aria-label={label}
      className={beside ? `${styles.rows} ${styles.beside}` : styles.rows}
    >
      {options.map((option) => (
        <label
          key={option.id}
          className={`${styles.row} ${option.unavailable ? styles.unavailable : ''}`}
        >
          <input
            type="radio"
            name={id}
            className={styles.radio}
            checked={option.id === value}
            disabled={option.unavailable}
            onChange={() => onChange(option.id)}
          />
          <span className={styles.text}>
            <span>{option.label}</span>
            {option.help && <span className={styles.help}>{option.help}</span>}
          </span>
        </label>
      ))}
    </div>
  )
  if (!shown) return rows
  return (
    <div className={styles.group}>
      <span className={styles.question} aria-hidden="true">
        {label}
      </span>
      {rows}
    </div>
  )
}
