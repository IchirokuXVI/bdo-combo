import type { ReactNode } from 'react'
import type { BuilderOptions, ScoredClass } from '../../data/comboFigures.ts'
import type { ComboInput, MethodData } from '../../data/dpsMethod.ts'
import type { Parameters } from '../../data/parameters.ts'

/** The combo in the builder, for what each tick and add-on adds to its damage a second. */
export type TabCombo = {
  input: ComboInput
  data: MethodData
  /** "Buff damage bonus", the effects already up and those set as always on, as the Combo tab has them. */
  extra?: BuilderOptions
}

export type ParametersTabProps = {
  /** What the user set. The page keeps it: stories pass it from outside, never from the browser's storage. */
  parameters: Parameters
  /** Called with the parameters as they are after each change. */
  onChange: (parameters: Parameters) => void
  /**
   * The class and spec of the combo in the builder: it gives the class buff
   * its name, the passives and the skills with add-ons (plan default 3).
   */
  of: ScoredClass
  /**
   * The combo in the builder. None for an empty builder, or a class with no
   * figures: what each tick and add-on adds is then left empty, not +0.0%.
   */
  combo?: TabCombo
  /** A `SkillIcon` for a skill that takes add-ons, by the planner's skill number; none when the app has no icon. */
  icon?: (no: number) => ReactNode
}

/**
 * The Parameters tab of the combo builder (mocks 98 to 103): the monster,
 * the user's stats, the class passives, skill add-ons, and equipment and
 * buffs. One set for every combo; the panel with the figures is the page's.
 */
export function ParametersTab(_props: ParametersTabProps) {
  return null
}
