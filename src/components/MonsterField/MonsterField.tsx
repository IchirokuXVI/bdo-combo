/** A grind zone as the list shows it (mocks 99 and 100). */
export type MonsterZone = {
  name: string
  /** As shown: "Edania", "Human", "Demihuman", "Kamasylvia" or "Normal". */
  monsterType: string
  /** Shown as "Monster DP". */
  dp: number
  /** Shown as "AP Cap". */
  cap: number
}

/** A zone by its name, a custom monster DP, or nothing chosen. */
export type MonsterValue = { zone: string } | { dp: number } | undefined

export type MonsterFieldProps = {
  /** Every zone that can be chosen, in the order of the list. */
  zones: readonly MonsterZone[]
  value: MonsterValue
  onChange: (value: MonsterValue) => void
  /**
   * The line under the field (mock 102): "238 AP gets through." and "The
   * next 37 AP count in full, then 5%."; `problem` for "Too weak for this
   * monster." and "Check your AP.".
   */
  line?: { what: string; detail: string; problem?: boolean }
}
