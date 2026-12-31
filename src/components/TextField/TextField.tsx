import { useId } from 'react'
import styles from './TextField.module.scss'

export type TextFieldProps = {
  /** The field's name, shown above it, such as "Name (optional)". */
  label: string
  value: string
  /** Left out only with `readOnly`. */
  onChange?: (value: string) => void
  /** A line under the box, such as what happens when it is left empty. */
  help?: string
  /** The most characters it takes. */
  maxLength?: number
  /** Called when the user leaves the box, for a field that saves itself. */
  onBlur?: () => void
  /** What a number in it counts, at the end of the box, such as "s". */
  unit?: string
  /** The label is for screen readers only: the row of fields it is in has a heading. */
  labelHidden?: boolean
  /** Not available: dashed, and it shows its value. */
  disabled?: boolean
  /** Only to read and copy, such as a link: a press selects all of it. */
  readOnly?: boolean
}

/**
 * A labelled box for one line of text, such as the name of a saved combo. Use
 * a `SelectField` to pick from a list.
 */
export function TextField({
  label,
  value,
  onChange,
  help,
  maxLength,
  onBlur,
  unit,
  labelHidden = false,
  disabled = false,
  readOnly = false,
}: TextFieldProps) {
  const id = useId()
  const helpId = `${id}help`
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={labelHidden ? styles.readerOnly : styles.label}>
        {label}
      </label>
      <span className={styles.line}>
        <input
          id={id}
          type="text"
          autoComplete="off"
          className={unit ? `${styles.box} ${styles.withUnit}` : styles.box}
          value={value}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          onClick={readOnly ? (event) => event.currentTarget.select() : undefined}
          aria-describedby={help ? helpId : undefined}
          onChange={(event) => onChange?.(event.target.value)}
          onBlur={onBlur}
        />
        {unit && (
          <span className={styles.unit} aria-hidden="true">
            {unit}
          </span>
        )}
      </span>
      {help && (
        <span id={helpId} className={styles.help}>
          {help}
        </span>
      )}
    </div>
  )
}
