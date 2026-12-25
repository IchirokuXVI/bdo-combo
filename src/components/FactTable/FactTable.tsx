import type { ReactNode } from 'react'
import styles from './FactTable.module.scss'

export type FactColumn = {
  id: string
  label: string
  /** The share of the width, in percent. */
  width: number
  /** `number`: large figures, `end`: also at the right of the column. */
  look?: 'number' | 'end'
  /** The label is for screen readers only, as of the names of a comparison. */
  labelHidden?: boolean
}

export type FactTableProps = {
  /** What the table holds, for screen readers. */
  label: string
  /** The first one names the row. */
  columns: readonly FactColumn[]
  rows: readonly {
    id: string
    cells: Readonly<Record<string, ReactNode>>
    /** Highlighted, as the skills of the timeline group that is pressed (mock 140). */
    marked?: boolean
  }[]
  /** On a phone: `list`, each row a list of labels and values (mock 97), or `table`, for few narrow columns. */
  phone: 'list' | 'table'
}

/**
 * Facts in rows and columns: the hits, the pieces and the buffs of a skill,
 * and what we changed. On a phone each row can become a list of labels and
 * values. The steps of a combo are a `StepTable`, the cancels a `CancelList`.
 */
export function FactTable({ label, columns, rows, phone }: FactTableProps) {
  const [first, ...others] = columns
  const look = (column: FactColumn) =>
    column.look === undefined ? '' : column.look === 'end' ? styles.end : styles.number
  // The roles are written out: on a phone the list takes them from the table's own parts.
  return (
    <table role="table" aria-label={label} className={`${styles.table} ${styles[phone]}`}>
      <colgroup>
        {columns.map(({ id, width }) => (
          <col key={id} style={{ width: `${width}%` }} />
        ))}
      </colgroup>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th key={column.id} role="columnheader" scope="col" className={look(column)}>
              <span className={column.labelHidden ? styles.readerOnly : undefined}>
                {column.label}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map(({ id, cells, marked }) => (
          <tr key={id} role="row" data-marked={marked || undefined}>
            <th role="rowheader" scope="row" className={look(first)} data-label={first.label}>
              {cells[first.id]}
            </th>
            {others.map((column) => (
              <td key={column.id} role="cell" className={look(column)} data-label={column.label}>
                <div>{cells[column.id]}</div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
