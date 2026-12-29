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
  /** How many one of it stands for, to show: a level of 3 ions. Left out: 1. */
  worth?: number
  /** For one there can be more of: "ions". */
  units?: string
  /** Why a skill does less while it is up: "Carver: Typhoon is on cooldown". Left out: that it is up. */
  when_up?: string
  /** What gives it, in place of the names of the skills. */
  given_by?: string
  /**
   * It may never run out: a combo with a skill that takes the last of it is not valid. `spare`: how much of it
   * the generator and the suggestions always leave. One state of a class at most (decision 0085).
   */
  never_empty?: { spare: number }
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
  /** What to say of a skill that only this form has. Left out: that only the form has it. */
  only?: string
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

/** A skill whose use starts other skills' cooldowns again: the last arrow of a skill that loads several. */
export type Restarts = { skill: number; of: readonly number[]; why: string; source?: string }

/** Skills that give a state, when they are used or once a hit has landed. */
export type GiveData = Asks & {
  state: string
  skills: readonly number[]
  /** Left out: 1. A list, with `each-hit` only: that of each hit in playing order, the last one for any more. */
  amount?: number | readonly number[]
  /** Left out: when it is used. `each-hit`: `amount` for every hit that lands. */
  on?: 'hit' | 'each-hit'
  /** The starts of the skill that give it. Left out: every one. */
  starts?: readonly string[]
  /** Only while no version of the skill counts: the plain skill gives it, the stronger one does not. */
  plain?: true
}

/**
 * Skills that take so much of a state with every use, from its start. `needed`: with less they cannot come out; a
 * number: with less than that, when they ask for more than they take.
 */
export type CostData = { state: string; skills: readonly number[]; amount: number; needed?: true | number }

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
  /** They are lost when one of these skills comes straight after: it takes away what would land them. */
  not_into?: readonly number[]
  /** The skill whose tooltip gives `percent`. */
  tooltip?: number
}

/** Damage lines of a skill whose critical hit bonus is not the skill's: the tooltip gives that to its other hits only. */
export type OwnCrit = Sourced & {
  /** The lines, by the damage of one hit. */
  percents: readonly number[]
  /** Their critical hit bonus, 0 to 1. */
  crit: number
  tooltip?: number
}

/** A stronger version of the skill's own hits: always on, or in the starts that some skills lead into. */
export type Stronger = Sourced & { by: number; starts?: readonly string[] }

/** States of which only so many can be up: one more ends the oldest. */
export type StateGroup = { states: readonly string[]; most: number; why: string }

/** Something these skills do that is not counted, for a user to read in Checks. */
export type LeftOut = { skills: readonly number[]; what: string; why: string }

/**
 * A skill that is learned in place of another, before the fight, and that changes others, or is the form a
 * combo starts in (decision 0066). Its lists count only when it is learned.
 */
export type Learned = {
  skill: number
  /** What it does, for a user who chooses: "Changes 2 skills: damage +10%". */
  line: string
  why: string
  source?: string
  /** The form a combo starts in with it. */
  form?: string
  /** A buff that these skills then give on a hit. */
  gives?: { skills: readonly number[]; seconds: number; gives: Readonly<Record<string, number>> }
  stronger?: readonly Stronger[]
  versions?: readonly Version[]
}

/** How the Timeline shows what a class builds up. */
export type Shown = {
  /** What the rows are about: "A jutsu lasts 30 s, or until a skill uses it up." */
  about: string
  /** The name of the row of the forms: "Ammo". Left out: "Form". */
  forms?: string
}

export type ClassMechanics = {
  learned?: readonly Learned[]
  shown?: Shown
  added?: readonly Addition[]
  stronger?: readonly Stronger[]
  crits?: readonly OwnCrit[]
  states?: readonly StateData[]
  groups?: readonly StateGroup[]
  gives?: readonly GiveData[]
  costs?: readonly CostData[]
  versions?: readonly Version[]
  forms?: readonly FormData[]
  in_form?: readonly InForm[]
  to_form?: readonly ToForm[]
  shortens?: readonly Shortens[]
  restarts?: readonly Restarts[]
  left_out?: readonly LeftOut[]
}

// docs/research/damage/class-mechanics.json
export const CLASS_MECHANICS = mechanicsFile.specs as unknown as Readonly<Record<string, ClassMechanics>>

/** A class and spec by its folder, or its lists as they are with what is learned. */
type Of = string | ClassMechanics | undefined
const listsOf = (of: Of) => (typeof of === 'string' ? CLASS_MECHANICS[of] : of)

/** Whether a learned skill changes the damage, or only the form a combo starts in or nothing that counts. */
export const countsWhenLearned = ({ gives, stronger, versions }: Learned) =>
  gives !== undefined || stronger !== undefined || versions !== undefined

/** The lists with these skills learned. */
export function withLearned(
  mechanics: ClassMechanics | undefined,
  skills: readonly string[],
): ClassMechanics | undefined {
  const learned = (mechanics?.learned ?? []).filter(({ skill }) => skills.includes(String(skill)))
  if (!mechanics || learned.length === 0) return mechanics
  const form = learned.find((one) => one.form !== undefined)?.form
  return {
    ...mechanics,
    stronger: [...(mechanics.stronger ?? []), ...learned.flatMap(({ stronger = [] }) => stronger)],
    versions: [...(mechanics.versions ?? []), ...learned.flatMap(({ versions = [] }) => versions)],
    ...(form !== undefined && {
      forms: mechanics.forms?.map((one) => (one.id === form ? { ...one, start: true as const } : one)),
    }),
  }
}

/** What is always added to one use of a skill of this class and spec. */
export function additionsOf(of: Of, skill: string): readonly Addition[] {
  return (listsOf(of)?.added ?? []).filter(
    (one) => String(one.skill) === skill && !one.with && !one.without && !one.on_cooldown,
  )
}

/** The stronger version of the skill's own hits, if it has one: always on, or only in some starts. */
export function strongerOf(of: Of, skill: string): Stronger | undefined {
  return (listsOf(of)?.stronger ?? []).find((one) => String(one.skill) === skill)
}

/** Whether something that only some starts of a skill have counts for this one. */
export const inStart = ({ starts }: { starts?: readonly string[] }, start: string | undefined) =>
  !starts || (start !== undefined && starts.includes(start))

/** How many times as much each own hit of the skill does, in this start. */
export function strengthOf(of: Of, skill: string, start?: string) {
  const stronger = strongerOf(of, skill)
  return stronger && inStart(stronger, start) ? stronger.by : 1
}

/** What the combo's skills do that is not counted (research-data-files.md, `left_out`). */
export const leftOutOf = (folder: string, skills: readonly string[]): readonly LeftOut[] =>
  (CLASS_MECHANICS[folder]?.left_out ?? []).filter((one) => one.skills.some((skill) => skills.includes(String(skill))))

/** How many of `hits` added hits have landed after `landed` of the skill's own `of`: they are spread over them. */
export const landedOf = (hits: number, landed: number, of: number) =>
  of === 0 ? hits : Math.floor((hits * landed) / of)
