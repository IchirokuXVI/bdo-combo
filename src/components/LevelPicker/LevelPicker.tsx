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
