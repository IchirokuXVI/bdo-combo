import type { ReactNode } from 'react'
import { className } from '../../data/classLine.ts'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
import { SelectField } from '../SelectField/SelectField.tsx'
import styles from './ClassField.module.scss'

export type ClassFieldProps = {
  /** The class and spec the page shows. */
  value: ClassSpec
  /** Called only when the user chooses another one. */
  onChange: (of: ClassSpec) => void
  /** A quiet line at the right of the field, under it on a phone: what the page holds. */
  note?: ReactNode
}

const OPTIONS = CLASS_SPECS.map((of) => ({
  value: className(of),
  label: className(of),
  picture: <ClassIcon class={of.class} />,
}))

/**
 * The class and spec a whole page is about, for the `fields` of its
 * `PageHeader`: on Browse, Saved, the combo builder and Skills, always in the
 * same place. A page shows one class at a time, so there is no "All classes".
 * For a class asked in a dialog use `SelectField`.
 */
export function ClassField({ value, onChange, note }: ClassFieldProps) {
  return (
    <div className={styles.row}>
      <div className={styles.field}>
        <SelectField
          label="Class"
          beside
          fill
          search="Search classes"
          pictures
          options={OPTIONS}
          value={className(value)}
          onChange={(chosen) => {
            const next = CLASS_SPECS.find((one) => className(one) === chosen)
            if (next && chosen !== className(value)) onChange(next)
          }}
        />
      </div>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  )
}
