// The passives of each class and spec that change a skill's percent
// (docs/research/damage/class-passives.json; research-data-files.md,
// "class-passives.json"), read where the file is, and what the DPS method
// counts of them (decision 0060, points 6 to 10). No value of the file is
// typed here.
import passivesFile from '../../docs/research/damage/class-passives.json'
import type { Gives } from './skillData.ts'

/** One level of a passive that lasts a time. */
export type PassiveLevel = { gives: Gives; seconds: number }

/** A passive, as the file has it. */
export type ClassPassive = {
  /** The number and name of its last rank. */
  skill: number
  name: string
  ranks: number
  /** What all its ranks give together, at the most. */
  gives: Gives
  /** `true`: always on. `false`: for a time. */
  always: boolean
  /** How long it lasts, at the highest level. With `always: false`. */
  seconds?: number
  /** When uses of its skills stack: each level, lowest first. */
  levels?: readonly PassiveLevel[]
  /** Skill number → how many levels a use climbs (1 with no `levels`). */
  by?: Readonly<Record<string, number>>
  /** Only a use that uses up some of this state sets it off (`states` of class-mechanics.json). */
  spends?: string
  /** It is up, at its highest level, when a combo begins. */
  start?: boolean
  /** `false`: no figure counts it; `note` says why. */
  counted?: boolean
  when?: string
  note?: string
}

export type ClassPassivesFile = {
  checked: string
  region: string
  patch: string
  /** Class and spec folder (`ninja-succession`) → its passives. */
  specs: Readonly<Record<string, readonly ClassPassive[]>>
}

// docs/research/damage/class-passives.json
export const CLASS_PASSIVES = passivesFile as unknown as ClassPassivesFile

/** How a passive that lasts a time is named among what is up: `passive:5053`, then `:` and its level. */
export const PASSIVE = 'passive:'

/** A passive that skills set off for a time, as the method counts it (0060, points 7 and 8). */
export type TimedPassive = {
  /** `passive:5053`. Level n, from 1, is up as `passive:5053:n`. */
  code: string
  name: string
  /** Skill → how many levels a use of it climbs. */
  by: Readonly<Record<string, number>>
  /** Only a use that uses up some of this state sets it off. */
  spends?: string
  /** It is up when a combo begins. */
  start?: boolean
  /** Lowest first. One level for a passive that does not stack. */
  levels: readonly PassiveLevel[]
}

/** What the method counts of the passives of one class and spec. */
export type CountedPassives = {
  /**
   * The always-on ones, each value added up over the passives (0060, point
   * 6). Casting speed is in `attack_speed` and never beside it.
   */
  always: Gives
  timed: readonly TimedPassive[]
}

/** No float error left in a sum of shares: 0.1 + 0.03 is 0.13. */
const exact = (share: number) => Math.round(share * 1e9) / 1e9

/**
 * What a passive, a level or a buff gives, with its speed as one value:
 * casting speed is worth the same as attack speed (0060, point 3; owner,
 * 2026-12-24: no class has one source of each), and one that gives both
 * counts once (point 7), so the higher of the two, not their sum.
 */
export function withOneSpeed(gives: Gives): Gives {
  const { attack_speed: attack = 0, casting_speed: casting = 0, ...others } = gives
  const speed = Math.max(attack, casting)
  return speed > 0 ? { ...others, attack_speed: speed } : others
}

const NONE: CountedPassives = { always: {}, timed: [] }

/**
 * The passives of a class and spec that count. One with `counted: false`
 * gives nothing (0060, point 10); so does one for a time that no skill sets
 * off. None for a folder the file does not have.
 */
export function countedPassives(
  folder: string | undefined,
  file: ClassPassivesFile = CLASS_PASSIVES,
): CountedPassives {
  const passives = folder === undefined ? undefined : file.specs[folder]
  if (!passives) return NONE
  const always: Record<string, number> = {}
  const timed: TimedPassive[] = []
  for (const passive of passives) {
    if (passive.counted === false) continue
    if (passive.always) {
      for (const [key, value] of Object.entries(withOneSpeed(passive.gives))) {
        always[key] = exact((always[key] ?? 0) + value)
      }
    } else if (passive.by) {
      const levels = passive.levels ?? [{ gives: passive.gives, seconds: passive.seconds ?? 0 }]
      timed.push({
        code: PASSIVE + passive.skill,
        name: passive.name,
        by: passive.by,
        ...(passive.spends !== undefined && { spends: passive.spends }),
        ...(passive.start && { start: true }),
        levels: levels.map(({ gives, seconds }) => ({ gives: withOneSpeed(gives), seconds })),
      })
    }
  }
  return { always, timed }
}
