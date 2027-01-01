import type { ReactNode } from 'react'
import { className } from '../../data/classLine.ts'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import styles from './ClassField.module.scss'

export type ClassFieldProps = {
  /** A quiet line at the right of the field, under it on a phone: what the page holds. */
  note?: ReactNode
} & (
  | {
      /** Whether "All classes" can be chosen, as in the Library. */
      all?: false
      /** The class and spec the page shows. With `all`, none for all classes. */
      value: ClassSpec
      /** Called only when the user chooses another one. With `all`, with none for all classes. */
      onChange: (of: ClassSpec) => void
    }
  | { all: true; value: ClassSpec | undefined; onChange: (of: ClassSpec | undefined) => void }
)

const OPTIONS = CLASS_SPECS.map((of) => ({
  value: className(of),
  label: className(of),
  picture: <ClassIcon class={of.class} />,
}))

const ALL = { value: '', label: 'All classes' }

/**
 * The class and spec a whole page is about, for the `fields` of its
 * `PageHeader`: on Browse, Saved, the combo builder and Skills, always in the
 * same place. Only the Library offers "All classes" (decision 0096).
 * For a class asked in a dialog use `SelectField`.
 */
export function ClassField(props: ClassFieldProps) {
  const { value, note } = props
  const shown = value ? className(value) : ALL.value
  return (
    <div className={styles.row}>
      <div className={styles.field}>
        <SelectField
          label="Class"
          beside
          fill
          search="Search classes"
          pictures
          options={props.all ? [ALL, ...OPTIONS] : OPTIONS}
          value={shown}
          onChange={(chosen) => {
            if (chosen === shown) return
            const next = CLASS_SPECS.find((one) => className(one) === chosen)
            if (next) props.onChange(next)
            else if (props.all) props.onChange(undefined)
          }}
        />
      </div>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  )
}
