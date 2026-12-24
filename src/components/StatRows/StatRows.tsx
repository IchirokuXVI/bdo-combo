/** One stat of "Your stats" (mocks 98 and 101). */
export type StatRow = {
  id: string
  /** Such as "Total AP". */
  label: string
  /** Quiet text under the label, such as "Without the level above". */
  note?: string
  /** Shown after the field, such as "%". */
  unit?: string
  /** What the user typed; empty shows `typical` in grey. */
  typed: string
  /** The typical value, as the field shows it while empty, such as "2,117". */
  typical: string
  /** "Added", such as "+103" or "0". Left out for a group with no such column. */
  added?: string
  /** "Used", such as "2,213" or "63%". */
  used: string
}

/** Rows under one title: none for the first group, then "Special attacks", "Share of hits that are special attacks". */
export type StatGroup = { title?: string; rows: readonly StatRow[] }

export type StatRowsProps = {
  groups: readonly StatGroup[]
  /** Called with the row's id and the text as typed, unchanged. */
  onChange: (id: string, typed: string) => void
}
