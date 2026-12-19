import { MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { useId } from 'react'
import styles from './Stepper.module.scss'

export type StepperProps = {
  /** What it sets, shown above it, such as "Rows". */
  label: string
  /** What the buttons do, for screen readers, such as "space between rows". */
  what: string
  /** A percentage. */
  value: number
  onChange: (value: number) => void
  /** Default 0. */
  min?: number
  /** Default 100. */
  max?: number
  /** Default 5. */
  step?: number
}

/**
 * A percentage changed in fixed steps, with minus and plus buttons, such as
 * the Rows and Columns spacing of a layout (0% to 100% in steps of 5%).
 * A button stops working at its limit. Use a `SelectField` to pick from a
 * few named values.
 */
export function Stepper({
  label,
  what,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 5,
}: StepperProps) {
  const labelId = useId()
  return (
    <div role="group" aria-labelledby={labelId} className={styles.stepper}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <span className={styles.box}>
        <button
          type="button"
          className={styles.button}
          aria-label={`Less ${what}`}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - step))}
        >
          <MinusIcon weight="bold" />
        </button>
        <output className={styles.value} aria-live="polite">
          {value}%
        </output>
        <button
          type="button"
          className={styles.button}
          aria-label={`More ${what}`}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + step))}
        >
          <PlusIcon weight="bold" />
        </button>
      </span>
    </div>
  )
}
