// The parameters of the combo builder (decisions 0058, 0059 and 0084;
// dps-method.md, "Parameters"): what the user set, what the method uses of
// it, and the add-ons of skills. The values are in
// docs/research/damage/parameters.json and addon-skills.json.
import {
  ADD_ONS,
  CLASS_BUFF_TICK,
  DEFAULT_ALWAYS_ON,
  DEFAULT_TICKS,
  hasRage,
  MADE_STATS,
  PARAMETERS,
  RAGE_TICK,
  statUnits,
  sumUnits,
  ticksGive,
  toUnits,
  UNITS,
  type MadeStat,
  type ParameterZone,
} from './parameterTicks.ts'
import { countedPassives } from './classPassives.ts'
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

/**
 * The stats the user types, as text, as the game's stats window has them with
 * no buff on. An empty one is worked out from the class passives and what is
 * ticked, or has the value of `TYPICAL` (0084, point 6).
 */
export type TypedStats = {
  /** Total AP against monsters, with gear and crystals, before consumables. */
  ap: string
  /** Percents, without the level: `15` is 15%. */
  critRate: string
  /** The extra damage, without the 200% of every critical hit: `51.5`. */
  critDamage: string
  attackSpeed: string
  backDamage: string
  downDamage: string
  airDamage: string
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
 * What the method uses, as shares (`0.63` is 63%): typed, or the class's
 * always-on passives and the gear ticked, plus the level and the ticks that
 * come on top. As in the game's stats window, all special attack damage is in
 * the critical, back, down and air damage (0084, point 7). Not in it, because the method adds them itself
 * and counts them as buffs: Black Spirit's Rage, the class buff, and the
 * add-ons, always-on ones too.
 */
export type Stats = {
  /** Total AP against monsters, consumables in it; the extra AP of a draught against the monster's type too. */
  ap: number
  critRate: number
  /** With the 200% of every critical hit: `2.745` is 274.5%. */
  critDamage: number
  /** `0.4` is 40%. */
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

// Whose stats: the user's, or still those of a first visit (0094).

/** The parameters that count for a combo of a class and spec folder: all of them, with the add-ons of that folder only. */
export function statsFor(parameters: Parameters, folder: string): Parameters {
  const rows = parameters.addOns[folder]
  return { ...parameters, addOns: rows ? { [folder]: rows } : {} }
}

/** What counts of the parameters, as text: `2,220` as `2220`, ticks in any order, no row that gives nothing. */
function countedText({ typed, monster, ticks, alwaysOn, addOns, ...levels }: Parameters): string {
  const inOrder = (values: readonly string[]) => [...values].sort()
  const rows = Object.entries(addOns).map(([folder, slots]) => [
    folder,
    inOrder(
      slots.flatMap(({ skill, addOns: kinds }) =>
        skill === undefined || kinds.length === 0 ? [] : [JSON.stringify([skill, inOrder(kinds)])],
      ),
    ),
  ])
  return JSON.stringify([
    (Object.keys(defaultParameters().typed) as (keyof TypedStats)[]).map(
      (stat) => typedNumber(typed[stat]) ?? null,
    ),
    [levels.attackSpeedLevel, levels.critRateLevel],
    monster ?? null,
    inOrder(ticks),
    inOrder(alwaysOn),
    rows.filter(([, slots]) => slots.length > 0).sort(([a], [b]) => (a < b ? -1 : 1)),
  ])
}

/** Whether two sets of stats count the same, however they were typed. */
export const sameStats = (a: Parameters, b: Parameters): boolean => countedText(a) === countedText(b)

/**
 * Whether the user has set stats for a class and spec folder: they are not
 * those of a first visit (0094, point 8). Until then no figure is called
 * theirs, and nothing warns about their attack speed (point 12).
 */
export const hasSetStats = (parameters: Parameters, folder: string): boolean =>
  !sameStats(statsFor(parameters, folder), defaultParameters())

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
    const id = name === zone.name ? zone.id : 'dark-energy-floodlands'
    if (!zones.has(name)) zones.set(name, { ...zone, id, name })
  }
  return [...zones.values()]
})()

/** The zone used while the user has chosen no monster (0058, point 7). */
export const TYPICAL_ZONE = 'Hermesia Castle'

/** What every critical hit does before any extra damage: 200% (sources.md, S48). */
const CRITICAL_HIT = 2 * UNITS

/**
 * What an empty field uses where no passive or gear gives it (0084, point 6):
 * AP in points, the shares of hits in percents.
 */
export const TYPICAL = { ap: 2117, backShare: 75, downShare: 0, airShare: 0 } as const satisfies Partial<
  Record<keyof TypedStats, number>
>

/** A typed AP under this gives "Check your AP." (0058, point 1). */
const LOW_AP = 700

/** The parameters of a first visit (0058, points 4 and 13; 0084). */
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
 * The number in a field, or none when it is empty or cannot be read: it
 * then counts as empty, and the text stays as typed. Read: `2110`,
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

/** A stat in whole units: AP in points, the others in `UNITS` of a share. */
type Counted = {
  /** What it is with nothing typed. */
  empty: number
  /** Typed, or `empty`. */
  yours: number
  /** What comes on top of both. */
  added: number
}

const level = (shares: readonly number[], chosen: number) =>
  toUnits(shares[chosen] ?? shares[shares.length - 1])

/** What is typed in a field of percents, in `UNITS`. A percent is a hundredth of a share. */
function typedUnits(parameters: Parameters, stat: keyof TypedStats): number | undefined {
  const typed = typedNumber(parameters.typed[stat])
  return typed === undefined ? undefined : toUnits(typed / 100)
}

function ticksOf(parameters: Parameters) {
  // With a custom DP a draught against one type of monster always counts;
  // with no monster, the typical zone is the monster (0058, points 6 and 7).
  const monsterType =
    customDp(parameters) === undefined
      ? (zoneOf(parameters) ?? typicalZone()).monster_type
      : undefined
  return ticksGive(parameters.ticks, monsterType)
}

function countAp(parameters: Parameters): Counted {
  const empty = TYPICAL.ap
  return { empty, yours: typedNumber(parameters.typed.ap) ?? empty, added: ticksOf(parameters).ap }
}

/**
 * The stats that passives, gear and buffs make up, for a class and spec
 * folder (0084, point 6): the passives and what is ticked in the game's
 * window count only in an empty stat.
 */
function count(parameters: Parameters, folder: string): Record<MadeStat, Counted> {
  const { inWindow, onTop } = ticksOf(parameters)
  const passives = statUnits(countedPassives(folder).always)
  const levels: Partial<Record<MadeStat, number>> = {
    critRate: level(PARAMETERS.levels.crit_rate, parameters.critRateLevel),
    attackSpeed: level(PARAMETERS.levels.attack_speed, parameters.attackSpeedLevel),
  }
  const counted = {} as Record<MadeStat, Counted>
  for (const stat of MADE_STATS) {
    const empty = passives[stat] + inWindow[stat]
    counted[stat] = {
      empty,
      yours: typedUnits(parameters, stat) ?? empty,
      added: onTop[stat] + (levels[stat] ?? 0),
    }
  }
  return counted
}

const SHARES = ['backShare', 'downShare', 'airShare'] as const

/** Back counts first, then down, then air, up to 100% together. */
function shares(parameters: Parameters): Record<(typeof SHARES)[number], { yours: number; used: number }> {
  let left = UNITS
  const [back, down, air] = SHARES.map((stat) => {
    const yours = typedUnits(parameters, stat) ?? toUnits(TYPICAL[stat] / 100)
    const used = Math.min(yours, left)
    left -= used
    return { yours, used }
  })
  return { backShare: back, downShare: down, airShare: air }
}

/** Whether every one of these stats is typed; `false` for none. A typed `0` is typed. */
export const allTyped = (parameters: Parameters, gives: Gives): boolean => {
  const units = statUnits(gives)
  const stats = MADE_STATS.filter((stat) => units[stat] !== 0)
  return stats.length > 0 && stats.every((stat) => typedUnits(parameters, stat) !== undefined)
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
  const ap = countAp(parameters)
  return { ap: ap.yours + ap.added, monster: monsterOf(parameters) }
}

/**
 * What the method uses for a class and spec folder: typed, or the class's
 * always-on passives and the gear ticked, plus the level and the ticks that
 * come on top (0084, point 6).
 */
export function statsOf(parameters: Parameters, folder: string): Stats {
  const counted = count(parameters, folder)
  const used = (stat: MadeStat) => counted[stat].yours + counted[stat].added
  const hits = shares(parameters)
  return {
    ...apAndMonster(parameters),
    critRate: used('critRate') / UNITS,
    critDamage: (CRITICAL_HIT + used('critDamage')) / UNITS,
    attackSpeed: used('attackSpeed') / UNITS,
    backDamage: used('backDamage') / UNITS,
    downDamage: used('downDamage') / UNITS,
    airDamage: used('airDamage') / UNITS,
    backShare: hits.backShare.used / UNITS,
    downShare: hits.downShare.used / UNITS,
    airShare: hits.airShare.used / UNITS,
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

/** A row of "Your stats": AP in points, the others in percents (`74.5` is 74.5%). */
export type StatRow = {
  stat: keyof TypedStats
  /** What it is with nothing typed: the field shows it in grey. */
  empty: number
  /** What the user typed, or `empty`. */
  yours: number
  added: number
  used: number
}

/**
 * "Yours", "Added" and "Used" of every stat, in the order of screen 183; the
 * three shares of hits last, with nothing added. For critical hit rate and
 * attack speed, "Added" also has what is always on: Black Spirit's Rage, the
 * class buff and the always-on add-ons (0084, point 8; 0058, point 12). That
 * is in no `Stats`: the method counts it as buffs. The attack speed is the
 * one to compare with the speeds a combo works at.
 */
export function statRows(parameters: Parameters, folder: string): readonly StatRow[] {
  const always = sumUnits([
    ...(usesRage(parameters, folder) ? [BUFFS.rage.gives] : []),
    ...(usesClassBuff(parameters, folder) ? [BUFFS.class_buffs[folder].gives] : []),
    ...alwaysOnAddOns(parameters).map(({ gives }) => gives),
  ])
  const counted = count(parameters, folder)
  const hits = shares(parameters)
  const percent = (units: number) => units / (UNITS / 100)
  const ap = countAp(parameters)
  return [
    { stat: 'ap', ...ap, used: ap.yours + ap.added },
    ...MADE_STATS.map((stat): StatRow => {
      const { empty, yours, added } = counted[stat]
      const all = added + (stat === 'critRate' || stat === 'attackSpeed' ? always[stat] : 0)
      return {
        stat,
        empty: percent(empty),
        yours: percent(yours),
        added: percent(all),
        used: percent(yours + all),
      }
    }),
    ...SHARES.map((stat): StatRow => ({
      stat,
      empty: TYPICAL[stat],
      yours: percent(hits[stat].yours),
      added: 0,
      used: percent(hits[stat].used),
    })),
  ]
}
