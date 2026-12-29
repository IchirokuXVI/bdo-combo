// The parameters of the combo builder (decisions 0058 and 0059;
// dps-method.md, "Parameters"): what the user set, what the method uses of
// it, and the add-ons of skills. The values are in
// docs/research/damage/parameters.json and addon-skills.json.
import {
  ADD_ONS,
  CLASS_BUFF_TICK,
  DEFAULT_ALWAYS_ON,
  DEFAULT_TICKS,
  hasRage,
  PARAMETERS,
  RAGE_TICK,
  ticksGive,
  toUnits,
  UNITS,
  type ParameterZone,
} from './parameterTicks.ts'
import { countedPassives, withOneSpeed } from './classPassives.ts'
import { BUFFS, type Gives } from './skillData.ts'
import type { Skills } from './skillNumbers.ts'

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
 * the class's always-on passives, the level and the ticks. As in the game's
 * stats window, all special attack damage is in the critical, back, down and
 * air damage (0084, point 7). Not in it, because the method adds them itself
 * and counts them as buffs: Black Spirit's Rage, the class buff, and the
 * add-ons, always-on ones too.
 */
export type Stats = {
  /** Total AP against monsters, consumables in it; the extra AP of a draught against the monster's type too. */
  ap: number
  critRate: number
  /** `2.795` is 279.5%. */
  critDamage: number
  /** The class's passives, the level and the ticks: `0.4` is 40%. */
  attackSpeed: number
  /** Own back, down and air attack damage. */
  backDamage: number
  downDamage: number
  airDamage: number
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
   * skill numbers as text in the app. A part of a skill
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
  /** Class and spec folder → `Prime:` and `Succession:` skills left with no tier: number and name. */
  no_tier: Readonly<Record<string, readonly { no: number; name: string }[]>>
}

// From here on: from what the user set to what the method and the page use.

/** How many rows "Skill add-ons" has (0059, point 1). */
export const ADD_ON_ROWS = 6

/**
 * The zones a monster can be picked from: those of parameters.json with an
 * AP Cap over 1,000, the three Dark Energy Floodlands as one.
 */
export const ZONES: readonly ParameterZone[] = (() => {
  const zones = new Map<string, ParameterZone>()
  for (const zone of PARAMETERS.zones) {
    if (zone.cap <= 1000) continue
    const name = zone.name.replace(/^\(.+\) (?=Dark Energy Floodlands$)/, '')
    if (!zones.has(name)) zones.set(name, { ...zone, name })
  }
  return [...zones.values()]
})()

/** The zone used while the user has chosen no monster (0058, point 7). */
export const TYPICAL_ZONE = 'Hermesia Castle'

/**
 * What an empty field uses (0058, point 7): AP in points, the others in
 * percents. The shares of hits are those the method had before: 75% from
 * behind.
 */
export const TYPICAL: Readonly<Record<keyof TypedStats, number>> = {
  ap: 2117,
  critRate: 45,
  critDamage: 233.5,
  attackSpeed: 0,
  backDamage: 0,
  downDamage: 0,
  airDamage: 0,
  specialDamage: 0,
  backShare: 75,
  downShare: 0,
  airShare: 0,
}

/** A typed AP under this gives "Check your AP." (0058, point 1). */
const LOW_AP = 700

/** The parameters of a first visit (0058, points 4, 7 and 13). */
export function defaultParameters(): Parameters {
  return {
    typed: {
      ap: '',
      critRate: '',
      critDamage: '',
      attackSpeed: '',
      backDamage: '',
      downDamage: '',
      airDamage: '',
      specialDamage: '',
      backShare: '',
      downShare: '',
      airShare: '',
    },
    attackSpeedLevel: 5,
    critRateLevel: 5,
    ticks: DEFAULT_TICKS,
    alwaysOn: DEFAULT_ALWAYS_ON,
    addOns: {},
  }
}

/** "Untick all": clears Equipment and buffs only, not "Always on". */
export const untickAll = (parameters: Parameters): Parameters => ({ ...parameters, ticks: [] })

/**
 * The number in a field, or none when it is empty or cannot be read: the
 * typical value is then used, and the text stays as typed. Read: `2110`,
 * `2,110`, `249.5`, `249,5`, each with spaces or a `%` at its end.
 */
export function typedNumber(text: string): number | undefined {
  const plain = text.replace(/\s/g, '').replace(/%$/, '')
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(plain)) return Number(plain.replaceAll(',', ''))
  if (/^\d+([.,]\d+)?$/.test(plain)) return Number(plain.replace(',', '.'))
  return undefined
}

/** The zone the user picked, when the files still have it. */
export function zoneOf(parameters: Parameters): ParameterZone | undefined {
  const { monster } = parameters
  return monster && 'zone' in monster
    ? ZONES.find((zone) => zone.name === monster.zone)
    : undefined
}

/** The custom monster DP the user typed, if any. */
function customDp(parameters: Parameters): number | undefined {
  const { monster } = parameters
  return monster && 'dp' in monster && Number.isFinite(monster.dp) && monster.dp > 0
    ? monster.dp
    : undefined
}

function typicalZone(): ParameterZone {
  const zone = ZONES.find((one) => one.name === TYPICAL_ZONE)
  if (!zone) throw new Error(`parameters.json has no zone ${TYPICAL_ZONE}`)
  return zone
}

/** Every stat in whole units: AP in points, the others in `UNITS` of a share. */
type Counted = Record<keyof TypedStats, { yours: number; typical: boolean; added: number }>

const level = (shares: readonly number[], chosen: number) =>
  toUnits(shares[chosen] ?? shares[shares.length - 1])

function count(parameters: Parameters): Counted {
  const dp = customDp(parameters)
  // With a custom DP a draught against one type of monster always counts;
  // with no monster, the typical zone is the monster (0058, points 6 and 7).
  const monsterType =
    dp === undefined ? (zoneOf(parameters) ?? typicalZone()).monster_type : undefined
  const ticks = ticksGive(parameters.ticks, monsterType)
  const added: Record<keyof TypedStats, number> = {
    ap: ticks.ap,
    critRate: ticks.critRate + level(PARAMETERS.levels.crit_rate, parameters.critRateLevel),
    critDamage: ticks.critDamage,
    attackSpeed:
      ticks.attackSpeed + level(PARAMETERS.levels.attack_speed, parameters.attackSpeedLevel),
    backDamage: ticks.backDamage,
    downDamage: ticks.downDamage,
    airDamage: ticks.airDamage,
    specialDamage: ticks.specialDamage,
    backShare: 0,
    downShare: 0,
    airShare: 0,
  }
  const counted = {} as Counted
  for (const stat of Object.keys(TYPICAL) as (keyof TypedStats)[]) {
    const typed = typedNumber(parameters.typed[stat])
    const value = typed ?? TYPICAL[stat]
    counted[stat] = {
      // A percent is a hundredth of a share.
      yours: stat === 'ap' ? value : toUnits(value / 100),
      typical: typed === undefined,
      added: added[stat],
    }
  }
  return counted
}

/** Back counts first, then down, then air, up to 100% together. */
function shares(counted: Counted) {
  const back = Math.min(counted.backShare.yours, UNITS)
  const down = Math.min(counted.downShare.yours, UNITS - back)
  const air = Math.min(counted.airShare.yours, UNITS - back - down)
  return { backShare: back, downShare: down, airShare: air }
}

/** The monster a combo is scored against: the zone, the custom DP, or the typical zone. */
export function monsterOf(parameters: Parameters): Monster {
  const dp = customDp(parameters)
  if (dp !== undefined) return { reduction: dp }
  const { reduction, cap, over_cap } = zoneOf(parameters) ?? typicalZone()
  return { reduction, cap, over_cap }
}

/** The total AP, with what is ticked, and the monster: the two stats no class changes. */
export function apAndMonster(parameters: Parameters): Pick<Stats, 'ap' | 'monster'> {
  const { ap } = count(parameters)
  return { ap: ap.yours + ap.added, monster: monsterOf(parameters) }
}

/**
 * What the method uses for a class and spec folder: typed, or typical, plus
 * the class's always-on passives (0060, point 6), the level and the ticks
 * (0058, point 2).
 */
export function statsOf(parameters: Parameters, folder: string): Stats {
  const counted = count(parameters)
  const { always } = countedPassives(folder)
  const passive = (key: string) => toUnits(always[key] ?? 0)
  const units = (stat: keyof TypedStats) => counted[stat].yours + counted[stat].added
  // 0053, point 1: critical damage has all special attack damage in it too.
  const special = units('specialDamage') + passive('special_damage')
  const hits = shares(counted)
  return {
    ...apAndMonster(parameters),
    critRate: (units('critRate') + passive('crit_rate')) / UNITS,
    critDamage: (units('critDamage') + passive('crit_damage') + special) / UNITS,
    attackSpeed: (units('attackSpeed') + passive('attack_speed')) / UNITS,
    backDamage: (units('backDamage') + passive('back_damage') + special) / UNITS,
    downDamage: (units('downDamage') + passive('down_damage') + special) / UNITS,
    airDamage: (units('airDamage') + passive('air_damage') + special) / UNITS,
    backShare: hits.backShare / UNITS,
    downShare: hits.downShare / UNITS,
    airShare: hits.airShare / UNITS,
  }
}

/** Whether the user gave both the AP and the monster: damage is shown only then (0058, point 11). */
export const gaveApAndMonster = (parameters: Parameters): boolean =>
  typedNumber(parameters.typed.ap) !== undefined &&
  (zoneOf(parameters) !== undefined || customDp(parameters) !== undefined)

/** "Check your AP.": the typed AP, when it is under 700 (0058, point 1). */
export function lowAp(parameters: Parameters): number | undefined {
  const ap = typedNumber(parameters.typed.ap)
  return ap !== undefined && ap < LOW_AP ? ap : undefined
}

/** Whether Black Spirit's Rage counts: it is ticked, and the class has it (0058, point 13). */
export const usesRage = (parameters: Parameters, folder: string) =>
  hasRage(folder) && parameters.ticks.includes(RAGE_TICK)

/** Whether the class buff counts: it is ticked, and one is known for the class. */
export const usesClassBuff = (parameters: Parameters, folder: string) =>
  folder in BUFFS.class_buffs && parameters.ticks.includes(CLASS_BUFF_TICK)

/** The add-ons ticked as "Always on", each once, as the method takes them (0059, point 7). */
export function alwaysOnAddOns(parameters: Parameters): { kind: AddOnKind; gives: Gives }[] {
  return ADD_ONS.filter(({ kind }) => parameters.alwaysOn.includes(kind)).map(
    ({ kind, gives }) => ({ kind, gives }),
  )
}

/** The six rows of a class and spec folder; a row not set yet is empty. */
export function addOnRows(parameters: Parameters, folder: string): readonly AddOnSlot[] {
  const rows = parameters.addOns[folder] ?? []
  return Array.from({ length: ADD_ON_ROWS }, (_, row) => rows[row] ?? { addOns: [] })
}

/**
 * Names the steps of a skill that takes add-ons, for `skillAddOns`. With
 * the `skills` of a combos.json: the codes whose `no` is one of its skill
 * numbers, a code with no `no` that has its name (Ankle Cutter), and their
 * parts (`BH1`, of `BH`). For a class with none: its numbers as text.
 */
export function stepNames(skills: Skills): (skill: AddOnSkill) => readonly string[] {
  const codes = Object.keys(skills)
  if (codes.length === 0) return (skill) => skill.skills.map(String)
  return (skill) => {
    const whole = codes.filter((code) => {
      const { no, name, of } = skills[code]
      if (of !== undefined) return false
      return no === undefined ? name === skill.name : skill.skills.includes(no)
    })
    const parts = codes.filter((code) => whole.includes(skills[code].of ?? ''))
    return [...whole, ...parts]
  }
}

/**
 * The add-ons of the rows of one class and spec, as the method takes them.
 * A row with no skill, with a skill that is gone from the file, or with a
 * skill no step is named after, gives nothing.
 */
export function skillAddOns(
  rows: readonly AddOnSlot[],
  file: AddOnSkillsFile,
  folder: string,
  stepsOf: (skill: AddOnSkill) => readonly string[],
): SkillAddOn[] {
  const known = file.classes[folder] ?? []
  return rows.flatMap((row) => {
    const skill = known.find((one) => one.no === row.skill)
    if (!skill) return []
    const steps = [...new Set(stepsOf(skill))]
    if (steps.length === 0) return []
    return ADD_ONS.filter(({ kind }) => row.addOns.includes(kind)).map(
      ({ kind, gives, seconds }) => ({
        kind,
        skills: steps,
        gives,
        seconds: seconds[skill.tier - 1],
      }),
    )
  })
}

/** A row of "Your stats": AP in points, the others in percents (`260.5` is 260.5%). */
export type StatRow = {
  stat: keyof TypedStats
  /** What the user typed, or the typical value. */
  yours: number
  /** Whether `yours` is the typical value: the field is empty or cannot be read. */
  typical: boolean
  added: number
  used: number
}

export type StatRows = {
  /** In the order of screen 98; the three shares of hits last, with nothing added. */
  rows: readonly StatRow[]
}

/**
 * "Yours", "Added" and "Used" of every stat. For attack speed, "Added" also
 * has what is up for the whole combo (0058, point 12): the class's own
 * passives (`classAttackSpeed`, a share: 0.13 for Succession Ninja), Black
 * Spirit's Rage, the class buff and an always-on add-on. It is the attack
 * speed to compare with the speeds a combo works at. For the other stats
 * those buffs are not in "Used": the method counts them as buffs.
 */
export function statRows(
  parameters: Parameters,
  of: { folder: string; classAttackSpeed: number },
): StatRows {
  const counted = count(parameters)
  const hits = shares(counted)
  const buffs =
    toUnits(of.classAttackSpeed) +
    (usesRage(parameters, of.folder) ? toUnits(withOneSpeed(BUFFS.rage.gives).attack_speed ?? 0) : 0) +
    (usesClassBuff(parameters, of.folder)
      ? toUnits(withOneSpeed(BUFFS.class_buffs[of.folder].gives).attack_speed ?? 0)
      : 0) +
    alwaysOnAddOns(parameters).reduce((sum, { gives }) => sum + toUnits(gives.attack_speed ?? 0), 0)
  const percent = (units: number) => units / (UNITS / 100)
  const rows = (Object.keys(TYPICAL) as (keyof TypedStats)[]).map((stat): StatRow => {
    const { yours, typical, added } = counted[stat]
    if (stat === 'ap') return { stat, yours, typical, added, used: yours + added }
    if (stat === 'backShare' || stat === 'downShare' || stat === 'airShare') {
      return { stat, yours: percent(yours), typical, added: 0, used: percent(hits[stat]) }
    }
    const all = added + (stat === 'attackSpeed' ? buffs : 0)
    return { stat, yours: percent(yours), typical, added: percent(all), used: percent(yours + all) }
  })
  return { rows }
}
