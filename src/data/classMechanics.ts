// What a class's mechanic adds to a skill and no rule of the engine can work
// out (docs/research/damage/class-mechanics.json; research-data-files.md,
// "class-mechanics.json"), read where the file is. No value of the file is
// typed here, and no class is named (decision 0065, point 2).
import mechanicsFile from '../../docs/research/damage/class-mechanics.json'

type Sourced = {
  skill: number
  /** Whose attack it is, or what makes the skill stronger: "Heuklang". */
  what: string
  /** For a user to read. */
  why: string
  /** The link of a class sheet, where a value is only there (decision 0076). */
  source?: string
}

/** Hits that land together with the skill's own. */
export type Addition = Sourced & {
  /** The damage of one of them, final. */
  percent: number
  hits: number
  /** The starts of the skill that bring them. Left out: every one. */
  starts?: readonly string[]
  /** The skill whose tooltip gives `percent`. */
  tooltip?: number
}

/** A stronger version of the skill's own hits that is always on. */
export type Stronger = Sourced & { by: number }

export type ClassMechanics = {
  added?: readonly Addition[]
  stronger?: readonly Stronger[]
}

// docs/research/damage/class-mechanics.json
export const CLASS_MECHANICS = mechanicsFile.specs as Readonly<Record<string, ClassMechanics>>

/** What is added to one use of a skill of this class and spec. */
export function additionsOf(folder: string, skill: string): readonly Addition[] {
  return (CLASS_MECHANICS[folder]?.added ?? []).filter((one) => String(one.skill) === skill)
}

/** The stronger version of the skill's own hits that counts, if it has one. */
export function strongerOf(folder: string, skill: string): Stronger | undefined {
  return (CLASS_MECHANICS[folder]?.stronger ?? []).find((one) => String(one.skill) === skill)
}

/** How many times as much each own hit of the skill does. */
export const strengthOf = (folder: string, skill: string) => strongerOf(folder, skill)?.by ?? 1

/** How many of `hits` added hits have landed after `landed` of the skill's own `of`: they are spread over them. */
export const landedOf = (hits: number, landed: number, of: number) =>
  of === 0 ? hits : Math.floor((hits * landed) / of)
