import { Button } from '../Button/Button.tsx'
import styles from './ListSwitch.module.scss'

export type ListSwitchOption = { id: string; label: string }

export type ListSwitchProps = {
  /** What the switch chooses, for screen readers, such as "Show". */
  label: string
  /** The two or three lists, in order. */
  options:
    | readonly [ListSwitchOption, ListSwitchOption]
    | readonly [ListSwitchOption, ListSwitchOption, ListSwitchOption]
  /** The id of the chosen list. */
  value: string
  /** Called with the id of the list the user chooses. */
  onChange: (id: string) => void
}

/**
 * Two or three buttons in one outline that choose which list a page shows,
 * such as Combos or Layouts on Browse, and All as well in the Library. The chosen one is a pressed `Button`.
 * Use `Tabs` to switch between views of one thing, and a `SelectField` for
 * more choices.
 */
export function ListSwitch({ label, options, value, onChange }: ListSwitchProps) {
  return (
    <div role="group" aria-label={label} className={styles.switch}>
      {options.map((option) => (
        <Button
          key={option.id}
          kind="other"
          pressed={option.id === value}
          onClick={() => {
            if (option.id !== value) onChange(option.id)
          }}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
