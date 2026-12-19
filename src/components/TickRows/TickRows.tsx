import styles from './TickRows.module.scss'

export type TickOption = { id: string; label: string }

export type TickRowsProps = {
  /** What is asked, such as "Which characters will use it?". */
  question: string
  options: readonly TickOption[]
  /** The ids of the ticked options. */
  ticked: readonly string[]
  onChange: (ticked: string[]) => void
  /** A line under the rows, such as why some options are not listed. */
  help?: string
}

/**
 * A question with one outlined row and a tick box per option; any number of
 * them can be ticked, also none (decision 0034). Use a `SelectField` to pick
 * one of a list, and a `Toggle` for one thing that is on or off.
 */
export function TickRows({ question, options, ticked, onChange, help }: TickRowsProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.question}>{question}</legend>
      <div className={styles.rows}>
        {options.map((option) => (
          <label key={option.id} className={styles.row}>
            <input
              type="checkbox"
              className={styles.box}
              checked={ticked.includes(option.id)}
              onChange={(event) =>
                onChange(
                  event.target.checked
                    ? [...ticked, option.id]
                    : ticked.filter((id) => id !== option.id),
                )
              }
            />
            <span className={styles.label}>{option.label}</span>
          </label>
        ))}
      </div>
      {help && <p className={styles.help}>{help}</p>}
    </fieldset>
  )
}
