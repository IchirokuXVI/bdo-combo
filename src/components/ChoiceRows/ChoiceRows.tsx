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
export function ChoiceRows({ label, options, value, onChange }: ChoiceRowsProps) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} className={styles.rows}>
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
}
