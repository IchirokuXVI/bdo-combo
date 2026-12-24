import { useId } from 'react'
import styles from './LevelPicker.module.scss'

export type LevelPickerProps = {
  /** Such as "Attack speed level". */
  label: string
  /** What the chosen level gives, such as "Adds 20%". */
  note: string
  /** 0 to `max`. */
  value: number
  onChange: (level: number) => void
  /** The highest level. Defaults to 5. */
  max?: number
}

/**
 * A level from 0 to a small highest one, always one of them chosen, with what
 * it gives under its name: the attack speed and critical hit rate levels of
 * Parameters (mocks 98, 101 and 103). It looks like a `ListSwitch` and is a
 * group of radio buttons: the arrow keys move and choose. Use a `ListSwitch`
 * to choose which list a page shows, a `Stepper` for a number changed in
 * steps, a `Slider` for a wide range, and `ChoiceRows` for options that need
 * explaining.
 */
export function LevelPicker({ label, note, value, onChange, max = 5 }: LevelPickerProps) {
  const id = useId()
  const labelId = `${id}label`
  const noteId = `${id}note`
  const levels = Array.from({ length: max + 1 }, (_, level) => level)
  return (
    <div className={styles.row}>
      <span className={styles.text}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        <span id={noteId} className={styles.note} aria-live="polite">
          {note}
        </span>
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={noteId}
        className={styles.levels}
      >
        {levels.map((level) => (
          <label key={level} className={styles.level}>
            <input
              type="radio"
              name={id}
              className={styles.radio}
              checked={level === value}
              onChange={() => onChange(level)}
            />
            {level}
          </label>
        ))}
      </div>
    </div>
  )
}
