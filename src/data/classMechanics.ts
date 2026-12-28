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

/**
 * What must be up for a version, an addition or a gift to count (decision 0081). All left out: always,
 * off cooldown.
 */
export type Asks = {
  /** States, each with the least there must be of it; or a form that is on, with 1. */
  with?: Readonly<Record<string, number>>
  /** States of which none may be up. */
  without?: readonly string[]
  /** `only`: when the skill is used on cooldown. `either`: then too. Left out: only off cooldown. */
  on_cooldown?: 'no' | 'only' | 'either'
}

/** What a class builds up: a mark, a counter, or something with a time. */
export type StateData = {
  id: string
  /** For a user to read: "Ghost". */
  name: string
  why: string
  /** How long it lasts from the last time it was given. Left out: it never runs out. */
  seconds?: number
  /** The most there can be of it. Left out: 1. */
  most?: number
  /** How much there is at the first step of a combo. Left out: none. */
  start?: number
  /** It is up while the class buff is, and only then. */
  class_buff?: boolean
  /** A wait ends it. */
  wait_ends?: boolean
}

/**
 * One of the forms of a class, of which exactly one is on: Hexeblood and Dragonblood, two kinds of ammunition.
 * A combo starts in the one its skills ask for, or in the one with `start`.
 */
export type FormData = {
  id: string
  /** For a user to read: "Dragonblood". */
  name: string
  why: string
  /** Every combo starts in it. */
  start?: true
}

/** Skills that only come out in one of these forms. */
export type InForm = { forms: readonly string[]; skills: readonly number[] }

/** Skills that lead into a form from any other. `form` left out: into the next one of the list. */
export type ToForm = { form?: string; skills: readonly number[] }

/** A skill that brings the end of other skills' cooldowns nearer. */
export type Shortens = {
  skill: number
  of: readonly number[]
  seconds: number
  /** Only for the skill it comes straight after. */
  right_after?: true
  why: string
  source?: string
}

/** Skills that give a state, when they are used or once a hit has landed. */
export type GiveData = Asks & {
  state: string
  skills: readonly number[]
  /** Left out: 1. */
  amount?: number
  /** Left out: when it is used. */
  on?: 'hit'
}

/** Other damage of a skill's own hits while something is up. The first of a skill that fits counts. */
export type Version = Sourced &
  Asks & {
    /** The damage of each attack, in playing order. A start with fewer attacks has the last ones. */
    percents?: readonly number[]
    /** Or: how many times as much each does. */
    by?: number
    /** The skill's own critical hit bonus in it, 0 to 1. Left out: the usual one. */
    crit?: number
    /** It never lands a critical hit. */
    no_crit?: boolean
    /** What it uses up once a hit has landed. */
    takes?: Readonly<Record<string, number>>
    /** The skill whose tooltip gives `percents`. */
    tooltip?: number
    /** The starts of the skill that have it. Left out: every one. */
    starts?: readonly string[]
  }

/** Hits that land together with the skill's own. */
export type Addition = Sourced & Asks & {
  /** What they use up. */
  takes?: Readonly<Record<string, number>>
  /** Their own critical hit bonus, 0 to 1. Left out: the skill's. */
  crit?: number
  /** The damage of one of them, final. */
  percent: number
  hits: number
  /** The starts of the skill that bring them. Left out: every one. */
  starts?: readonly string[]
  /** They come when the skill is left before its first own hit, and only then: a cloud that goes on alone. */
  left_early?: true
  /** The skill whose tooltip gives `percent`. */
  tooltip?: number
}

/** A stronger version of the skill's own hits: always on, or in the starts that some skills lead into. */
export type Stronger = Sourced & { by: number; starts?: readonly string[] }

/** States of which only so many can be up: one more ends the oldest. */
export type StateGroup = { states: readonly string[]; most: number; why: string }

/** Something these skills do that is not counted, for a user to read in Checks. */
export type LeftOut = { skills: readonly number[]; what: string; why: string }

export type ClassMechanics = {
  added?: readonly Addition[]
  stronger?: readonly Stronger[]
  states?: readonly StateData[]
  groups?: readonly StateGroup[]
  gives?: readonly GiveData[]
  versions?: readonly Version[]
  forms?: readonly FormData[]
  in_form?: readonly InForm[]
  to_form?: readonly ToForm[]
  shortens?: readonly Shortens[]
  left_out?: readonly LeftOut[]
}

// docs/research/damage/class-mechanics.json
export const CLASS_MECHANICS = mechanicsFile.specs as unknown as Readonly<Record<string, ClassMechanics>>

/** What is always added to one use of a skill of this class and spec. */
export function additionsOf(folder: string, skill: string): readonly Addition[] {
  return (CLASS_MECHANICS[folder]?.added ?? []).filter(
    (one) => String(one.skill) === skill && !one.with && !one.without && !one.on_cooldown,
  )
}

/** The stronger version of the skill's own hits, if it has one: always on, or only in some starts. */
export function strongerOf(folder: string, skill: string): Stronger | undefined {
  return (CLASS_MECHANICS[folder]?.stronger ?? []).find((one) => String(one.skill) === skill)
}

/** Whether something that only some starts of a skill have counts for this one. */
export const inStart = ({ starts }: { starts?: readonly string[] }, start: string | undefined) =>
  !starts || (start !== undefined && starts.includes(start))

/** How many times as much each own hit of the skill does, in this start. */
export function strengthOf(folder: string, skill: string, start?: string) {
  const stronger = strongerOf(folder, skill)
  return stronger && inStart(stronger, start) ? stronger.by : 1
}

/** What the combo's skills do that is not counted (research-data-files.md, `left_out`). */
export const leftOutOf = (folder: string, skills: readonly string[]): readonly LeftOut[] =>
  (CLASS_MECHANICS[folder]?.left_out ?? []).filter((one) => one.skills.some((skill) => skills.includes(String(skill))))

/** How many of `hits` added hits have landed after `landed` of the skill's own `of`: they are spread over them. */
export const landedOf = (hits: number, landed: number, of: number) =>
  of === 0 ? hits : Math.floor((hits * landed) / of)
