// The parameters of the combo builder (decisions 0058 and 0059;
// dps-method.md, "Parameters"): what the user set, what the method uses of
// it, and the add-ons of skills. The values are in
// docs/research/damage/parameters.json and addon-skills.json.
import type { Gives } from './skillData.ts'

/**
 * One of the seven add-ons of parameters.json (`addons`), named by the one
 * value it gives that changes damage (0059, point 3).
 */
export type AddOnKind =
  | 'monster_dp'
  | 'attack_speed'
  | 'crit_rate'
  | 'crit_damage'
  | 'back_damage'
  | 'down_damage'
  | 'air_damage'

/** One row of "Skill add-ons": a skill and up to two different add-ons (0059, point 1). */
export type AddOnSlot = {
  /** The planner's skill number: `no` of addon-skills.json. None while no skill is picked. */
  skill?: number
  addOns: readonly AddOnKind[]
}

/** The stats the user types, as text: empty uses the typical value (0058, points 1, 2 and 7). */
export type TypedStats = {
  /** Total AP against monsters, with gear and crystals, before consumables. */
  ap: string
  /** Percents, without the level and without what is ticked: `45` is 45%. */
  critRate: string
  critDamage: string
  attackSpeed: string
  backDamage: string
  downDamage: string
  airDamage: string
  specialDamage: string
  /** The share of hits that are back, down and air attacks, percents. */
  backShare: string
  downShare: string
  airShare: string
}

/** What the user set in Parameters: one set for every combo, kept in the browser (0058, point 10). */
export type Parameters = {
  typed: TypedStats
  /** 0 to 5 (0058, point 4). */
  attackSpeedLevel: number
  critRateLevel: number
  /** A zone of parameters.json by its name, a custom monster DP, or neither (0058, point 3). */
  monster?: { zone: string } | { dp: number }
  /** The ids of what is ticked in "Equipment and buffs" (parameterTicks.ts), Black Spirit's Rage and the class buff too. */
  ticks: readonly string[]
  /** The add-ons ticked as "Always on" (0059, point 7). */
  alwaysOn: readonly AddOnKind[]
  /** The six rows of "Skill add-ons", by class and spec folder (`ninja-succession`). */
  addOns: Readonly<Record<string, readonly AddOnSlot[]>>
}

/** The monster a combo is scored against. A custom DP has no cap: all AP over it counts. */
export type Monster = {
  /** What the monster takes off the AP: a zone's `reduction`, or the custom DP. */
  reduction: number
  cap?: number
  /** The share of the AP over the cap that counts. With `cap`. */
  over_cap?: number
}

/**
 * What the method uses, as shares (`0.63` is 63%): typed, or typical, plus
 * the level and the ticks. Not in it, because the method adds them itself
 * and counts them as buffs: the class's own attack speed passives, Black
 * Spirit's Rage, the class buff, and the add-ons, always-on ones too.
 */
export type Stats = {
  /** Total AP against monsters, consumables in it; the extra AP of a draught against the monster's type too. */
  ap: number
  critRate: number
  /** `2.605` is 260.5%. Without `specialDamage`, which the method adds (0053, point 1). */
  critDamage: number
  /** The level and the ticks: `0.27` is 27%. */
  attackSpeed: number
  /** Own back, down and air attack damage, each without `specialDamage`. */
  backDamage: number
  downDamage: number
  airDamage: number
  /** All special attack damage: counts in critical damage and in back, down and air damage. */
  specialDamage: number
  /** The share of hits from behind, on a downed and on an airborne monster; together at most 1. */
  backShare: number
  downShare: number
  airShare: number
  monster: Monster
}

/**
 * An add-on of a skill as the method takes it: resolved from an
 * `AddOnSlot` for one class and spec.
 */
export type SkillAddOn = {
  kind: AddOnKind
  /**
   * The steps that give it, as the combo names them: skill codes (`SS`), or
   * skill numbers as text for a class with no combos.json. A part of a skill
   * (`BH1`) has the add-ons of its skill.
   */
  skills: readonly string[]
  /** What it gives; `monster_dp` is negative. */
  gives: Gives
  /** How long it is up, by the tier of the skill. */
  seconds: number
}

/** A skill that takes add-ons, in docs/research/damage/addon-skills.json. */
export type AddOnSkill = {
  /** The planner's skill number: the one `addon_tiers` of parameters.json has. */
  no: number
  /** The app's skill numbers it stands for: `no` of combos.json or of skill-classes.json. */
  skills: readonly number[]
  name: string
  tier: 1 | 2 | 3
}

/** docs/research/damage/addon-skills.json. */
export type AddOnSkillsFile = {
  checked: string
  region: string
  patch: string
  source: string
  /** Class and spec folder (`ninja-succession`) → its skills that take add-ons. */
  classes: Readonly<Record<string, readonly AddOnSkill[]>>
  /** Class and spec folder → `Prime:` skills left with no tier: number and name. */
  no_tier: Readonly<Record<string, readonly { no: number; name: string }[]>>
}
