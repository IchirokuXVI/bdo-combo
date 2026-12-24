/** One tick of "Equipment and buffs" (mock 98). */
export type BuffTick = {
  id: string
  /** Such as "Simple Cron Meal". */
  label: string
  /** What it gives, such as "AP +30, Critical hit damage +5%". */
  gives: string
  ticked: boolean
  /** What it adds to the damage per second, such as "+16.5%". Left out: nothing is shown. */
  adds?: string
}

export type BuffTickGroup = {
  id: string
  /** Such as "Meal". */
  title: string
  /** After the title, such as "One at a time". The page takes the other ticks away, not this part. */
  rule?: string
  ticks: readonly BuffTick[]
}

export type BuffTicksProps = {
  groups: readonly BuffTickGroup[]
  /** Called for the tick the user changed. They are tick boxes, so one can always be cleared. */
  onTick: (id: string, ticked: boolean) => void
  /** "Untick all". */
  onUntickAll: () => void
  /** A line under the groups, such as why a consumable's levels change nothing. */
  note?: string
}
