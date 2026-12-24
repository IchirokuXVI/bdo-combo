import type { ReactNode } from 'react'

/** A skill that takes add-ons, for the list of a row. */
export type AddOnSkillOption = {
  /** The planner's skill number. */
  no: number
  name: string
  tier: 1 | 2 | 3
  /** A `SkillIcon`, shown in the field and in the list. */
  icon?: ReactNode
  /** In the group "In this combo", else "Not in this combo". */
  inCombo: boolean
}

/** An add-on that can be picked, such as "Critical hit damage +5%". */
export type AddOnOption = {
  kind: string
  label: string
  /** How long it is up on a skill of tier 1, 2 and 3: shown as ", 7 s" for the row's skill. */
  seconds: readonly [number, number, number]
}

/** One of the six rows: a skill and up to two different add-ons (decision 0059, point 1). */
export type AddOnRow = {
  skill?: number
  /** Kinds, at most two; the first field shows the first. */
  addOns: readonly string[]
  /**
   * What the row adds to the damage per second, such as "+2.4%". Left out:
   * nothing is shown. The row says "Not in this combo" by itself when its
   * skill is not `inCombo`.
   */
  adds?: string
}

export type AddOnRowsProps = {
  /** Six rows. */
  rows: readonly AddOnRow[]
  skills: readonly AddOnSkillOption[]
  addOns: readonly AddOnOption[]
  /** Called with the row's place, from 0, and the row as it is after the change. */
  onChange: (index: number, row: AddOnRow) => void
  /** "Always on": one tick for each add-on, with what it adds. */
  alwaysOn: readonly { kind: string; label: string; ticked: boolean; adds?: string }[]
  onAlwaysOn: (kind: string, ticked: boolean) => void
}
