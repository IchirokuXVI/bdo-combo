import { useId } from 'react'
import styles from './Slider.module.scss'

export type SliderProps = {
  /** The name, left of the track, such as "Attack speed". */
  label: string
  value: number
  min: number
  max: number
  step: number
  /** The value as it is shown and read: "+20%". */
  text: string
  onChange: (value: number) => void
}

/**
 * A number on a track, with its value beside it, such as the attack speed on
 * the Skills page. Use a `Stepper` for a number changed in a few steps. The
 * position in a combo is part of the `PlayBar`.
 */
export function Slider({ label, value, min, max, step, text, onChange }: SliderProps) {
  const id = useId()
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        type="range"
        className={styles.track}
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <span aria-hidden="true" className={styles.value}>
        {text}
      </span>
    </div>
  )
}
