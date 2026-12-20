import { useId } from 'react'
import styles from './Toggle.module.scss'

export type ToggleProps = {
  /** What the toggle turns on, right of it, such as "Loops only". */
  label: string
  /** A line under the label, for a setting that needs a warning. */
  help?: string
  checked: boolean
  /** Called with the new state when the user presses it. */
  onChange: (checked: boolean) => void
  /** Shown but cannot be pressed yet: dashed track and quiet text. */
  unavailable?: boolean
}

/**
 * The design standard's toggle switch: turns one setting on or off, such as
 * Loops only on Browse. A switch to assistive tech. Use a pressed `Button`
 * for a button that stays on, and a tick box only to pick from a list.
 */
export function Toggle({ label, help, checked, onChange, unavailable }: ToggleProps) {
  const id = useId()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={`${id}label`}
      aria-describedby={help && `${id}help`}
      disabled={unavailable}
      className={styles.toggle}
      onClick={() => onChange(!checked)}
    >
      <span aria-hidden="true" className={styles.track}>
        <span className={styles.knob} />
      </span>
      <span className={styles.text}>
        <span id={`${id}label`}>{label}</span>
        {help && (
          <span id={`${id}help`} className={styles.help}>
            {help}
          </span>
        )}
      </span>
    </button>
  )
}
