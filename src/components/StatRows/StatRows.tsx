import { useId } from 'react'
import styles from './StatRows.module.scss'

/** One stat of "Your stats" (mocks 183 and 184). */
export type StatRow = {
  id: string
  /** Such as "Total AP". */
  label: string
  /** Quiet text under the label, such as "Without the level above". */
  note?: string
  /** Shown after the field, such as "%". */
  unit?: string
  /** What the user typed; empty shows `empty` in grey. */
  typed: string
  /** What it is with nothing typed, as the field shows it while empty, such as "51.5". */
  empty: string
  /** "Added", such as "+103" or "0"; "0" is drawn quiet. Left out for a group with no such column. */
  added?: string
  /** "Used", such as "2,213" or "63%". */
  used: string
}

/** Rows under one title: none for the first group, then "Special attacks", "Share of hits that are special attacks". */
export type StatGroup = { title?: string; rows: readonly StatRow[] }

export type StatRowsProps = {
  /** The name of a group with no title, for screen readers, such as "Your stats". */
  label: string
  groups: readonly StatGroup[]
  /** Called with the row's id and the text as typed, unchanged. */
  onChange: (id: string, typed: string) => void
}

/**
 * The stats of Parameters in groups of rows (mocks 103 and 183 to 185): what the
 * user typed under "Yours", then what the ticks and levels add and the value
 * used. An empty field shows what it is with nothing typed, in grey. Each group is a table
 * to a screen reader. It shows what it is given and works nothing out. Use a
 * `TextField` for one field with its label on top, and a `FactTable` for rows
 * the user cannot change.
 */
export function StatRows({ label, groups, onChange }: StatRowsProps) {
  const id = useId()
  return (
    <div>
      {groups.map((group, index) => {
        const groupId = `${id}${index}`
        const yoursId = `${groupId}yours`
        const hasAdded = group.rows.some((row) => row.added !== undefined)
        return (
          <div key={group.title ?? ''} className={styles.group}>
            {group.title && (
              <h4 id={groupId} className={styles.title}>
                {group.title}
              </h4>
            )}
            <div
              role="table"
              aria-label={group.title ? undefined : label}
              aria-labelledby={group.title ? groupId : undefined}
            >
              <div role="row" className={styles.head}>
                <span role="columnheader">
                  <span className={styles.readerOnly}>Stat</span>
                </span>
                <span role="columnheader" id={yoursId}>
                  Yours
                </span>
                {hasAdded && (
                  <span role="columnheader" className={styles.end}>
                    Added
                  </span>
                )}
                <span role="columnheader" className={styles.last}>
                  Used
                </span>
              </div>
              {group.rows.map((row) => {
                const fieldId = `${groupId}${row.id}`
                const nameId = `${fieldId}name`
                const noteId = `${fieldId}note`
                return (
                  <div key={row.id} role="row" className={styles.row}>
                    <div role="rowheader" className={styles.name}>
                      <label htmlFor={fieldId} className={styles.text}>
                        <span id={nameId} className={styles.label}>
                          {row.label}
                        </span>
                        {row.note && (
                          <span id={noteId} className={styles.note}>
                            {row.note}
                          </span>
                        )}
                      </label>
                    </div>
                    <span role="cell" className={styles.yours}>
                      <input
                        id={fieldId}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        className={styles.box}
                        placeholder={row.empty}
                        value={row.typed}
                        aria-labelledby={`${nameId} ${yoursId}`}
                        aria-describedby={row.note ? noteId : undefined}
                        onChange={(event) => onChange(row.id, event.target.value)}
                      />
                      {row.unit && (
                        <span className={styles.unit} aria-hidden="true">
                          {row.unit}
                        </span>
                      )}
                    </span>
                    {hasAdded && (
                      <span
                        role="cell"
                        className={row.added === '0' ? `${styles.added} ${styles.none}` : styles.added}
                      >
                        <span className={styles.cellLabel} aria-hidden="true">
                          Added
                        </span>
                        {row.added}
                      </span>
                    )}
                    <span role="cell" className={styles.last}>
                      <span className={styles.cellLabel} aria-hidden="true">
                        Used
                      </span>
                      <span className={styles.used}>{row.used}</span>
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
