import { useId } from 'react'
import styles from './SelectField.module.scss'

export type SelectOption = { value: string; label: string }

export type SelectFieldProps = {
  /** The field's name, shown above it, such as "Class". */
  label: string
  options: readonly SelectOption[]
  /** The value of the chosen option. */
  value: string
  /** Called with the value of the option the user chooses. */
  onChange: (value: string) => void
}

/**
 * A labelled field with a list of options, one of them chosen, such as the
 * Class filter on Browse. Its width follows the longest option, so choosing
 * another one moves nothing. Use a `ListSwitch` for two lists, and a
 * `Toggle` for on and off.
 */
export function SelectField({ label, options, value, onChange }: SelectFieldProps) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <select
        id={id}
        className={styles.select}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
