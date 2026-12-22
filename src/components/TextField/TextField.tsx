import { useId } from 'react'
import styles from './TextField.module.scss'

export type TextFieldProps = {
  /** The field's name, shown above it, such as "Name (optional)". */
  label: string
  value: string
  onChange: (value: string) => void
  /** A line under the box, such as what happens when it is left empty. */
  help?: string
  /** The most characters it takes. */
  maxLength?: number
  /** Called when the user leaves the box, for a field that saves itself. */
  onBlur?: () => void
}

/**
 * A labelled box for one line of text, such as the name of a saved combo. Use
 * a `SelectField` to pick from a list.
 */
export function TextField({ label, value, onChange, help, maxLength, onBlur }: TextFieldProps) {
  const id = useId()
  const helpId = `${id}help`
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        className={styles.box}
        value={value}
        maxLength={maxLength}
        aria-describedby={help ? helpId : undefined}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      {help && (
        <span id={helpId} className={styles.help}>
          {help}
        </span>
      )}
    </div>
  )
}
