import styles from './Toggle.module.scss'

export type ToggleProps = {
  /** What the toggle turns on, right of it, such as "Loops only". */
  label: string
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
export function Toggle({ label, checked, onChange, unavailable }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={unavailable}
      className={styles.toggle}
      onClick={() => onChange(!checked)}
    >
      <span aria-hidden="true" className={styles.track}>
        <span className={styles.knob} />
      </span>
      <span>{label}</span>
    </button>
  )
}
