// The DPS method of specs/dps-method.md: a combo's damage, duration and DPS,
// the figures of each step, where the combo breaks and why, and how long
// each effect goes without being renewed, worked out from the skill data
// file (decision 0031) and the buff and zone files (decisions 0053 and 0055). Plain functions, no screen: every page takes its
// figures from here and adds no formula of its own.
//
// The times, hits, cooldowns, links and buffs of a class and spec come
// through one interface, `MethodSource`, with two sources: the footage data
// of skills.json (`footageSource`, here) and the game's files
// (`gameSource` in gameMethod.ts; dps-method.md, "A class from the game's
// files").
//
// Which steps count: dps-method.md, "What is shown when data is missing"
// and "Where a combo breaks" (decision 0039). A step with no time is left
// out of every check and every time, as if it were not in the combo.
//
// Not built here (out of scope, see the spec): the on-cooldown damage of a
// skill, the first 10 s of a loop, a displayed AP in place of the total.
import { isState, ON_COOLDOWN, type ClassStates, type StateNow } from './classStates.ts'
import type { ClassMechanics } from './classMechanics.ts'
import { countedPassives, PASSIVE, withOneSpeed, type TimedPassive } from './classPassives.ts'
import type { AddOnKind, Monster, SkillAddOn, Stats } from './parameters.ts'
import type { Weapon } from './gameSkills.ts'
import type { ComboKind, SkillCode } from './researchData.ts'
import { parseSeq, type Way } from './seq.ts'
import { BUFFS, ZONES } from './skillData.ts'
import type {
  BuffsFile,
  Effect,
  Gives,
  SkillDataFile,
  SkillEntry,
  Zone,
  ZonesFile,
} from './skillData.ts'

/** dps-method.md, Constants. */
export const CRIT_DAMAGE = 2.795
/** dps-method.md, Constants: `crit_rate`, unless the user enters theirs. */
export const CRIT_RATE = 0.63
/** dps-method.md, Constants: the share of the hits that come from behind. */
export const BACK_SHARE = 0.75
/** dps-method.md, Constants: the player's own back attack damage. */
export const BACK_OWN = 0.1
/** dps-method.md, Attack speed: level 5 and what is always on. */
export const ATTACK_SPEED = 0.4
/** dps-method.md, Constants: the attack speed our times belong to. */
export const ATTACK_SPEED_OF_TIMES = 0.55
/** dps-method.md, Constants: frames per second. */
export const FRAME_RATE = 60
/** dps-method.md, Window: the most passes a loop is repeated for its steady state. */
const PASSES = 50
/** The buffs of a use whose attacks the data does not tell apart: none that it gains from itself. */
const NO_OWN = { withUse: [] as string[], withFirst: [] as string[], withHits: new Set<string>() }
/** Seconds compared as the research scripts compare them. */
const EPSILON = 1e-9
/**
 * dps-method.md, "What can start a combo": the seconds that go by before a
 * skill that begins only out of a step, a run, a jump, a dodge or a guard, when
 * no skill leads into it. The owner's number (2026-12-28), not measured.
 */
export const MOVE_WAIT = 20 / FRAME_RATE
/**
 * The class and spec the footage data is of: the only one with a skills.json
 * (decision 0049, point 2). Its passives are read from class-passives.json.
 */
const FOOTAGE_FOLDER = 'ninja-succession'
/** How an add-on that is up is named among the buffs that are up: `addon:attack_speed`. */
const ADD_ON = 'addon:'
/**
 * A sum of shares without the error of adding them: 0.13 + 0.2 + 0.17 is
 * 0.5000000000000001, and a combo that works up to 50% must work at it.
 */
export const exact = (share: number) => Math.round(share * 1e9) / 1e9

/** A buff or debuff that skills apply, as the method needs it. */
export type SourceEffect = Pick<Effect, 'code' | 'name' | 'seconds' | 'gives'>

/** A moment of a use at which attacks land. */
export type Blow = {
  /** When, in 60ths of a second at an attack speed. */
  at: (attackSpeed: number) => number
  /** The part of the use's `base` that lands then. */
  base: number
  /** The same part of `under`, for a use that has it. */
  under?: (up: ReadonlySet<string>) => readonly { base: number; crit: number }[]
  /** The codes of the effects these attacks give. */
  gives: readonly string[]
}

/** One use of a skill: how it ends, and what it has done by then. */
export type Use = {
  /** Its time in 60ths of a second at an attack speed (0.4 is +40%). */
  frames: (attackSpeed: number) => number
  /** Footage only: its time in the timings spec, at `ATTACK_SPEED_OF_TIMES`. */
  best?: number
  /** The sum of `tooltip percent × hit count` over the hits it lands. */
  base: number
  /**
   * The same with what the class has built up, for a skill that it changes: the damage in parts, each
   * with its own critical hit bonus. None: always `base`.
   */
  under?: (up: ReadonlySet<string>) => readonly { base: number; crit: number }[]
  /** The start of the skill it is, for one that has `under`: some versions are only in some starts. */
  start?: string
  /** The codes of the effects it applies. */
  applies: readonly string[]
  /** Those of them that start with the use, with no hit needed: every hit of it gains from them. */
  fromStart?: ReadonlySet<string>
  /**
   * Those that its hits give, with when the first and the last of these hits land, in 60ths of a second at an
   * attack speed. One that is in neither list is taken as given with the use, as the data does not say when.
   */
  given?: ReadonlyMap<string, { first: (attackSpeed: number) => number; last: (attackSpeed: number) => number }>
  /** The moments its attacks land, in order. None: the data does not say what each of them does. */
  blows?: () => readonly Blow[]
  /**
   * When its first hit lands, in 60ths of a second at an attack speed: its
   * add-ons start there (decision 0070, point 1). 0 where the data does not
   * say when. None: it lands no hit, and gives no add-on.
   */
  firstHit?: (attackSpeed: number) => number
  /**
   * The hits it lands, each with when, in 60ths of a second at an attack
   * speed, and how many the skill has. None: the data does not say when they
   * land, or it has none.
   */
  hits?: { times: (attackSpeed: number) => readonly number[]; of: number }
  /** What the next skill begins from (the game's files: the name of its start). */
  into?: string
  /**
   * `false`: it has attacks and none of them has landed where it ends, so it
   * sets off no passive (decision 0060, point 7). Left out: one has landed,
   * or it has none.
   */
  landed?: boolean
  /** How many of the skill's own hits have landed. Left out where the data does not say. */
  landings?: number
  /** The weapon it leaves in hand; `back`: the one it was used with. Left out: the class and spec has one weapon. */
  ends?: Weapon | 'back'
  /** The link into the next skill was not seen in footage. */
  unseen?: boolean
  /** The game's files: every way into the next skill needs a condition that could not be judged. */
  unsure?: boolean
}

/** How one skill follows another. */
export type Link = {
  /** The next skill is a Flow of this one. */
  flow: boolean
  /** The share of the skill's animation that the next one cuts off, 0 to 1; 0 when a hit is lost. */
  saves: number
}

/**
 * Where the method takes the times, hits, cooldowns, links and buffs of a
 * class and spec from. `from` is what the use before led into (`into`);
 * none for the first skill of a combo and after a wait.
 */
export type MethodSource = {
  /**
   * The attack speed with no buff up: 0.4 is +40%. Used when no `stats` are
   * given. The class's always-on passives are in it.
   */
  attackSpeed: number
  /**
   * The class's always-on passives of critical rate: 0.2 is +20%. Added to
   * the critical rate when no `stats` are given: `stats` have them in.
   */
  critPassives: number
  /**
   * The class's passives that its skills set off for a time (decision 0060,
   * points 7 and 8). They count as buffs of those skills and are in no list
   * of `effects`: no page shows them beside the skills' buffs.
   */
  timedPassives: readonly TimedPassive[]
  /** Whether every time is an estimate from the game's files. */
  estimated: boolean
  /** The effects of skills the method counts: all of them, or those these skills apply. No passive. */
  effects: (skills: readonly string[]) => readonly SourceEffect[]
  /** Whether the skill has a time (dps-method.md, "What is shown when data is missing"). */
  hasTime: (skill: string) => boolean
  /** `base` of the skill played in full; none for a skill with no entry. */
  base: (skill: string) => number | undefined
  /**
   * The skill's own Critical Hit Rate bonus, 0 to 1, for each share of its damage. One share of 1,
   * but for a skill with a bonus on some of its hits only.
   */
  crits: (skill: string) => readonly { share: number; bonus: number }[]
  /** Which typed AP buff counts for it, besides All AP: one type, `every` for all three, or none. */
  apType: (skill: string) => SkillEntry['type'] | 'every' | undefined
  /** The skill a cooldown is kept for: the skill it is a part of, or itself. */
  whole: (skill: string) => string
  /** Seconds; none when it is not known. */
  cooldown: (skill: string) => number | undefined
  /** The entry rules of `skill` after `before`; `afterWait`: a wait comes between them. */
  entryBreak: (
    skill: string,
    before: string,
    afterWait: boolean,
  ) => Omit<ComboBreak, 'step'> | undefined
  /**
   * How the skill begins when no skill leads into it (dps-method.md, "What
   * can start a combo"): `moving` only out of a step, a run, a jump or a
   * dodge, `after` only out of another skill. None: from standing. `weapon`:
   * the one in hand; left out, or one it cannot begin with: whichever it can.
   */
  begins: (skill: string, weapon?: Weapon) => 'moving' | 'after' | undefined
  /** The weapons of a class and spec that has skills of two (decision 0090); none for one weapon. */
  weapons?: {
    /** The weapon a combo has in hand when it begins with this skill. */
    first: (skill: string) => Weapon
    /** The weapon the skill needs, when it can begin with one but not with this one. */
    needed: (skill: string, weapon: Weapon) => Weapon | undefined
    /** What it begins from with this weapon in hand when no skill leads into it, as `from`; none: as with no weapon. */
    start: (skill: string, weapon: Weapon) => string | undefined
  }
  /** Whether `skill`, played to its end, still leads into `next`. */
  openAtEnd: (skill: string, from: string | undefined, next: string) => boolean
  /** Skills of which one must have been used before this one, however long ago. */
  needs: (skill: string) => readonly string[]
  /**
   * The skills with the same keys as `next` that the game looks at first
   * when `skill` goes on ("Skills that share their keys"). `skill` left out:
   * from standing, with this `weapon` in hand.
   */
  behind: (
    skill: string | undefined,
    from: string | undefined,
    next: string,
    weapon?: Weapon,
  ) => readonly string[]
  /** Whether the skill comes out while it is on cooldown. */
  usableOnCooldown: (skill: string) => boolean
  /** Whether the skill, begun from `from`, leads into a second use of itself at its full damage. */
  again: (skill: string, from: string | undefined) => boolean
  /** What the class builds up and uses up; none when nothing. `classBuff`: its toggle is on. */
  states: (classBuff: boolean) => ClassStates | undefined
  /** The values behind `states`, with what is learned; none when the class has none. */
  mechanics?: ClassMechanics
  /** Whether a style of the generator and the suggestions leaves the skill out. */
  leftOut: (skill: string, style: string) => boolean
  /** What these skills do that no figure counts, for a user to read. */
  notCounted: (skills: readonly string[]) => readonly { what: string; why: string }[]
  /**
   * The use cut short by `next`; none when `next` cannot follow. `hits`: it
   * is left once it has landed that many (decision 0067). Left out, or a
   * number `next` does not allow: it lands every hit it can before `next`.
   * `way`: played that way, and no other, for these hits; none: the quicker one.
   */
  before: (skill: string, from: string | undefined, next: string, hits?: number, way?: Way) => Use | undefined
  /**
   * The other numbers of hits, 0 included, that `skill` can land before `next`: left early, or
   * played the other way, its key held or not. `own`: without those of the other way.
   */
  leaves: (
    skill: string,
    from: string | undefined,
    next: string,
    own?: boolean,
  ) => readonly number[]
  /** The way `before` takes for a number of `leaves`, for a step to keep; none for a skill with one way. */
  wayOf: (skill: string, from: string | undefined, next: string, hits: number) => Way | undefined
  /** Whether the skill, played this way, can land so many hits before `next`. */
  allows: (skill: string, from: string | undefined, next: string, hits: number, way: Way) => boolean
  /** The use played in full before a wait; none when it cannot. */
  inFull: (skill: string, from: string | undefined) => Use | undefined
  /** The use as the last skill of a combo; none when it cannot be. */
  atEnd: (skill: string, from: string | undefined) => Use | undefined
  /** The time a skill shows in the builder's lists, 60ths of a second. */
  listFrames: (skill: string) => number | undefined
  /** The same for a skill of a string, before the string's next skill. */
  listFramesBefore: (skill: string, next: string) => number | undefined
  /** The frames `skill` loses when `next` cuts it short, against its usual time; none when it loses none. */
  shorterBefore: (skill: string, next: string) => number | undefined
  /**
   * How `next` follows `skill`, for the style "Flow sequences" (decision
   * 0064, point 4). Only for a pair that `before` allows. `hits` and `way`: as there.
   */
  link: (skill: string, from: string | undefined, next: string, hits?: number, way?: Way) => Link
  /** The usual input, when the source has one. */
  input: (skill: string) => string | undefined
  /** The skills of which a character can learn only one, two or more in each choice (decision 0066). */
  choices: readonly (readonly string[])[]
}

/** The data of one class and spec, with the buff and zone data. */
export type MethodData = {
  source: MethodSource
  /** What Black Spirit's Rage gives. None for a class and spec with no such toggle. */
  rage?: Gives
  /** What the class buff gives. None when the class and spec has no known one. */
  classBuff?: Gives
  zones: ZonesFile
  /** The learned skills it counts: those that change others, or the form a combo starts in. */
  learned?: readonly string[]
  /**
   * The skills of a choice that change others, while none is learned: the better one for a combo counts
   * (`scoreWith`). This data counts neither.
   */
  open?: readonly string[]
  /** The same data with these learned too. */
  learn?: (skills: readonly string[]) => MethodData
}

/**
 * The skill data of a class and spec, with the parts of skills from its
 * combos.json. `folder` (`ninja-succession`) names the class and spec in
 * buffs.json: without it the two toggles give nothing.
 */
export function methodData(
  skillData: SkillDataFile,
  codes: Readonly<Record<string, SkillCode>>,
  folder?: string,
  buffs: BuffsFile = BUFFS,
  zones: ZonesFile = ZONES,
): MethodData {
  const parts: Record<string, string> = {}
  for (const [code, entry] of Object.entries(codes)) {
    if (entry.of !== undefined) parts[code] = entry.of
  }
  return sourceData(footageSource(skillData, parts, folder), folder, buffs, zones)
}

/** A source with the buff and zone data: what `scoreCombo` works with. */
export function sourceData(
  source: MethodSource,
  folder?: string,
  buffs: BuffsFile = BUFFS,
  zones: ZonesFile = ZONES,
): MethodData {
  const known = folder !== undefined
  return {
    source,
    rage: known && !buffs.rage.except?.includes(folder) ? buffs.rage.gives : undefined,
    classBuff: known ? buffs.class_buffs[folder]?.gives : undefined,
    zones,
  }
}

export type ComboInput = {
  /** Skill codes separated by spaces; `~X` is a wait before X, `X:1` is X left after 1 hit (seq.ts). */
  seq: string
  kind: ComboKind
  /** `source` in combos.json. With `built`, it decides whether timings are on. */
  source?: string
  /** The user's own steps, from the combo builder. */
  built?: true
}

export type MethodOptions = {
  /**
   * "Buff damage bonus"; default on. Off: no buff gives damage, and the
   * damage is the plain sum of the skills. Attack speed still shortens them.
   */
  bonus?: boolean
  /** Effects already up at the start: effect code (`AS`) → seconds left. Not used for a loop. */
  effectsUp?: Readonly<Record<string, number>>
  /** Effect codes set as up for the whole combo, in a loop too, even when no skill applies them. */
  alwaysOn?: readonly string[]
  /** Black Spirit's Rage, up for every step; default off. */
  rage?: boolean
  /** The class buff, up for every step; default off. */
  classBuff?: boolean
  /** The player's total AP against monsters. Filled in by decision 0053, point 4, when left out. */
  totalAp?: number
  /** The id of a zone of zones.json. Filled in the same way; an id the file does not have counts as left out. */
  zone?: string
  /** The player's critical rate, 0 to 1. Default `CRIT_RATE`. */
  critRate?: number
  /** Default: on for a combo of our own (`timingsByDefault`). */
  timings?: boolean
  /**
   * The user's stats (dps-method.md, "Parameters"; decisions 0058 and 0059).
   * Left out: the constants of this file, `playerOf` and the source's attack
   * speed. Given: `totalAp`, `zone` and `critRate` are ignored, and the
   * result has no `player`.
   */
  stats?: Stats
  /** The add-ons of skills (decision 0059). They start with the first hit of their skill (decision 0070). */
  addOns?: readonly SkillAddOn[]
  /** The add-ons ticked as always on: up for the whole combo, each counted once (0059, point 7). */
  alwaysOnAddOns?: readonly { kind: AddOnKind; gives: Gives }[]
  /**
   * The attack speed of "Used", a whole percent from 0 to 100 (0058, point
   * 12). It stands for everything but what the combo's skills give: their
   * buffs, and their attack speed add-on when it is not always on.
   */
  usedAttackSpeed?: number
}

/**
 * The player a result is worked out for. `yours`: total AP and zone were
 * entered. `typical`: nothing was. `partly`: anything between.
 */
export type Player = { totalAp: number; zone: string; stats: 'yours' | 'partly' | 'typical' }

/**
 * Why a combo breaks at a step (dps-method.md, "Where a combo breaks").
 * `entry-wait`: it needs a given skill just before it and comes after a
 * wait.
 */
export type BreakKind =
  | 'first'
  | 'entry'
  | 'entry-wait'
  | 'exit'
  | 'wait'
  | 'last'
  | 'cooldown'
  | 'form'
  | 'empty'

export type ComboBreak = {
  /** The step, counted from 1. At a loop's restart: the first step. */
  step: number
  kind: BreakKind
  skill: string
  /** The skill before it, for `entry`, `exit` and `wait`. */
  before?: string
  /** Seconds until it is ready, for `cooldown`. */
  ready?: number
  /** The name of the state it runs out of, for `empty`. */
  state?: string
  /** For `empty`: how much of it the skill needs to come out. Left out: it takes the last of it. */
  needed?: number
  /** The name of the form it needs, for `form`: at a loop's restart, the one the loop must end in. */
  form?: string
}

/**
 * A step that is counted, but that the game may not let come out (dps-method.md,
 * "What can start a combo" and "Skills that share their keys"). `first` and
 * `after-wait`: it begins only out of another skill. `needs`: none of the
 * skills it needs is used before it. `keys`: `by` has the same keys and comes
 * out in its place. `weapon`: it cannot begin with the weapon in hand (decision 0090).
 */
export type ComboWarning = {
  /** The step, counted from 1. */
  step: number
  kind: 'first' | 'after-wait' | 'needs' | 'keys' | 'weapon'
  skill: string
  /** The skill before it, for `keys`. None: from standing. */
  before?: string
  /** For `keys`: the skill that comes out. For `needs`: one it needs. */
  by?: string
  /** For `weapon`: the one it needs. */
  weapon?: Weapon
}

/**
 * `counted`: timed and before the break. `not-counted`: from the break on
 * (grey). `no-timings`: a step with no time, never grey.
 */
export type StepState = 'counted' | 'not-counted' | 'no-timings'

/**
 * A buff of the combo's skills at one step: an effect code (`AS`), an
 * add-on (`addon:attack_speed`), or a level of a passive (`passive:5053:1`).
 */
export type StepBuff = {
  code: string
  /** Seconds it still lasts: from the start of the step, or from `after`. None: always on. */
  seconds?: number
  /** A buff that a hit of the step gives: the seconds until the first such hit, which starts it. */
  after?: number
  /** The seconds from that hit to the last one that gives it, from which `seconds` count again. */
  renewed?: number
}

/** What the class has built up at a step (decision 0081). */
export type StepBuilt = {
  /** The codes of the states and the form that are up when it starts, and `ON_COOLDOWN`. */
  up: ReadonlySet<string>
  /** The states when it starts, and once it has used some up and given some. */
  before: readonly StateNow[]
  after: readonly StateNow[]
  /** The codes after it: the form it leads into. */
  ended: ReadonlySet<string>
}

/** What a use does to a cooldown, its own or that of another skill. With neither `sooner` nor `byOther`: it starts it. */
export type CooldownChange = {
  /** The skill the cooldown is of: the whole one, for a part. */
  skill: string
  /** The seconds it takes off. Before the skill's first use in a loop, they count for the pass before. */
  sooner?: number
  /** Another skill's use starts it: until the last of those, it has not started. */
  byOther?: true
}

export type StepResult = {
  /** What it does to cooldowns. Counted steps only. A use on cooldown does not start its own. */
  cooldowns?: readonly CooldownChange[]
  /** Counted steps of a class that builds something up, or that has other damage on cooldown. */
  built?: StepBuilt
  skill: string
  /** With timings on. */
  state?: StepState
  /** Seconds waited before this step (at a loop's first step with a time: the wait back to the start). */
  wait?: number
  /** `start_s`. Counted steps only. */
  start?: number
  /** The attack speed the use runs at: 0.55 is +55%. Counted steps only. */
  attackSpeed?: number
  /** The time of the use in the timings spec, at `ATTACK_SPEED_OF_TIMES`. Footage only. */
  bestFrames?: number
  /** `frames`: 60ths of a second, at the use's attack speed. */
  frames?: number
  /** `time_s`. */
  seconds?: number
  /**
   * Seconds the use takes played in full, as the last skill of a combo
   * ("Which time a use takes"). Steps with a time that have one.
   */
  full?: number
  /**
   * Seconds a step that is not counted would take where it stands: before
   * the next step with a time, or in full. None when it has no such time.
   */
  wouldTake?: number
  /** What the buffs add to its damage: `damage / skill_damage − 1` (0.163 is +16.3%). Counted steps only. */
  gain?: number
  /** When each hit it lands does so, seconds from its start, and how many the skill has. Where the data says it. */
  hits?: { times: readonly number[]; of: number }
  /** The start it plays: that the use before led into or, with two weapons, that of the one in hand. None: the usual one from standing. Counted steps only. */
  from?: string
  /** The weapon in hand when it starts; none for a class and spec with one. */
  weapon?: Weapon
  damage?: number
  /** Of the combo's damage, 0 to 1. */
  share?: number
  /** Skill `%/s`. When the combo has a DPS. */
  dps?: number
  /** Combo `%/s` so far, up to the end of this step. When the combo has a DPS. */
  comboDps?: number
  /** The buffs that are up when it starts, which it gains from. Counted steps only. */
  up?: readonly StepBuff[]
  /** The codes of the buffs it gives that were not up, and that hits of its own gain from. Counted steps only. */
  own?: readonly string[]
  /** The buffs it applies or renews: from its start, or from the hit that gives them. Counted steps only. */
  applies?: readonly StepBuff[]
}

/** How long an effect goes without being renewed (app-screens.md, "Loops and buffs"). */
export type EffectCheck = {
  code: string
  /** The longest time without renewing it, seconds. None when it is never applied nor up. */
  longest?: number
  /** At most the effect's length, or set as always on. */
  ok: boolean
  /** Set as always on. */
  always?: true
}

export type ComboResult = {
  steps: StepResult[]
  /** Total damage, `%`. With timings off, the plain sum (no buff). */
  damage?: number
  /** Seconds. */
  duration?: number
  /** `%/s`. */
  dps?: number
  /** Whether timings are on: checks, starts and what the buffs give. */
  timed: boolean
  /** The first step that fails, with timings on. */
  break?: ComboBreak
  /** Counted steps the game may not let come out, at most one for each step. With timings on. */
  warnings: ComboWarning[]
  /** Steps counted for the figures. */
  counted: number
  /** Steps with no time, with timings on. */
  untimed: number
  /** Links between counted steps that were not seen in footage. */
  unseen: number
  /** Pairs of counted steps that are "not sure" in the game's files (decision 0048, point 4). */
  unsure: number
  /** For a loop: why it cannot restart. Its figures are then those of one pass. */
  loopProblem?: ComboBreak
  /** One for each effect of the skill data, when a step is counted. */
  effects: EffectCheck[]
  /** The total AP and zone the gains of AP and monster DP are worked out with. With timings on. */
  player?: Player
  /**
   * The total AP is not above the zone's reduction: "too weak for this
   * zone" (decision 0053, point 5). AP and monster DP buffs then count for
   * nothing.
   */
  tooWeak?: true
  /**
   * Damage a second in hit points: `dps` with the user's net AP and special
   * attack damage (0058, points 11 and 17). With `stats`, and not `tooWeak`.
   */
  damagePerSecond?: number
  /** The damage of the pass in hit points, from `damage` in the same way. */
  passDamage?: number
  /**
   * For a loop in its steady state: its first pass, which starts with
   * nothing up and has no wait to start again (0059, point 8).
   */
  firstPass?: {
    dps: number
    duration: number
    damage: number
    damagePerSecond?: number
    passDamage?: number
  }
}

/**
 * Timings are on only for a combo of our own: one from the combo builder, or
 * whose source starts with `computed` or `user` (dps-method.md, "What is shown when data is missing").
 */
export function timingsByDefault({ built, source = '' }: Pick<ComboInput, 'built' | 'source'>): boolean {
  return built === true || source.startsWith('computed') || source.startsWith('user')
}

/**
 * What the method takes of the passives of a class and spec, for a source:
 * those for a time, and the always-on ones of critical rate (decision 0060,
 * point 6). The other always-on ones count only in `Stats`: the constants
 * of a score with no stats are totals already. None for no folder, and for
 * one the data does not have.
 */
export function passivesOf(
  folder: string | undefined,
): Pick<MethodSource, 'critPassives' | 'timedPassives'> {
  const { always, timed } = countedPassives(folder)
  return { critPassives: always.crit_rate ?? 0, timedPassives: timed }
}

/** `base`: the sum of `tooltip percent × hit count`. */
const baseOf = (hits: readonly (readonly [number, number])[]) =>
  hits.reduce((sum, [percent, count]) => sum + percent * count, 0)

/** `skill_damage` of a `base`: with the expected crit. */
function critical(base: number, critBonus: number, critRate: number, critDamage: number): number {
  const p = Math.max(0, Math.min(1, critBonus + critRate))
  return base * (1 + (critDamage - 1) * p)
}

/** The same for a whole skill, each share of its damage with its own bonus. */
const criticalOf = (base: number, crits: ReturnType<MethodSource['crits']>, critRate: number, critDamage: number) =>
  crits.reduce((sum, { share, bonus }) => sum + critical(base * share, bonus, critRate, critDamage), 0)

/** `skill_damage` of one use: tooltip percentages with the expected crit. */
export function skillDamage(
  entry: SkillEntry,
  critRate: number = CRIT_RATE,
  critDamage: number = CRIT_DAMAGE,
): number {
  return critical(baseOf(entry.hits), entry.crit_bonus, critRate, critDamage)
}

/** `frames`: a time of the timings spec at another attack speed (0.4 is +40%). */
export function framesAt(entry: SkillEntry, bestFrames: number, attackSpeed: number): number {
  const fixed = entry.fixed ?? 0
  return fixed + ((bestFrames - fixed) * (1 + ATTACK_SPEED_OF_TIMES)) / (1 + attackSpeed)
}

/**
 * `net AP`: what is left of a total AP against a monster or in a zone.
 * `shred` is what debuffs take off the monster's reduction. A monster with
 * no cap has none: all AP over its DP counts (0058, point 3).
 */
function netAp(total: number, zone: Monster, shred = 0): number {
  if (zone.cap === undefined) return total - (zone.reduction - shred)
  const over = Math.max(0, total - zone.cap)
  // 0.05: the share over the cap of decision 0053, point 1, when the monster names none.
  return Math.min(total, zone.cap) + (zone.over_cap ?? 0.05) * over - (zone.reduction - shred)
}

/** The recommended total AP of a zone; with none, its cap − 30. */
const recommendedAp = (zone: Zone) => zone.recommended_ap ?? zone.cap - 30

/**
 * The total AP and zone a combo is worked out with, each missing one filled
 * in on its own (decision 0053, point 4).
 */
export function playerOf(
  zones: ZonesFile,
  options: Pick<MethodOptions, 'totalAp' | 'zone' | 'critRate'> = {},
): Omit<Player, 'zone'> & { zone: Zone } {
  const entered = zones.zones.find((zone) => zone.id === options.zone)
  const ap = options.totalAp
  if (entered && ap !== undefined) return { totalAp: ap, zone: entered, stats: 'yours' }
  if (entered) return { totalAp: recommendedAp(entered), zone: entered, stats: 'partly' }
  if (ap !== undefined) {
    // The zone whose recommended total is closest; the AP used is that total.
    const closest = zones.zones.reduce((best, zone) =>
      Math.abs(recommendedAp(zone) - ap) < Math.abs(recommendedAp(best) - ap) ? zone : best,
    )
    return { totalAp: recommendedAp(closest), zone: closest, stats: 'partly' }
  }
  const usual = zones.zones.find((zone) => zone.id === zones.default) ?? zones.zones[0]
  return {
    totalAp: recommendedAp(usual),
    zone: usual,
    stats: options.critRate === undefined ? 'typical' : 'partly',
  }
}

/**
 * Whether a skill has a time: one before some follower, in full, or at the
 * end (dps-method.md, "What is shown when data is missing").
 */
export function hasTime(data: SkillDataFile, code: string): boolean {
  const entry = data.skills[code]
  if (!entry) return false
  return (
    entry.frames != null ||
    entry.whole !== undefined ||
    entry.end !== undefined ||
    data.times.some((pair) => pair.skill === code)
  )
}

/** Best frames of a skill cut short by `next`, or before anything else. */
export function framesBefore(data: SkillDataFile, skill: string, next: string): number | undefined {
  const pair = data.times.find((t) => t.skill === skill && t.next === next)
  return pair?.frames ?? data.skills[skill]?.frames ?? undefined
}

/** Best frames of a skill played in full, before a wait. */
function framesInFull(entry: SkillEntry): number | undefined {
  return entry.whole ?? entry.frames ?? undefined
}

/** Best frames of a skill as the last of a combo. */
function framesAtEnd(entry: SkillEntry): number | undefined {
  return entry.whole ?? entry.end ?? entry.frames ?? undefined
}

/** Whether the link from `a` to `b` was seen in footage. */
function seen(data: SkillDataFile, a: string, b: string): boolean {
  return data.pairs.strong.includes(`${a} ${b}`) || data.pairs.any_after.includes(a)
}

/**
 * The footage data of a skills.json as a source (dps-method.md, "Which time
 * a use takes" and "Where a combo breaks"). `parts`: skill code → the skill
 * it is a part of (`of` in combos.json). `folder`: the class and spec whose
 * passives count.
 */
export function footageSource(
  skillData: SkillDataFile,
  parts: Readonly<Record<string, string>> = {},
  folder: string = FOOTAGE_FOLDER,
): MethodSource {
  const skills = skillData.skills
  const ending = (skill: string, best: number | undefined, next?: string): Use | undefined => {
    const entry = skills[skill]
    if (!entry || best === undefined) return undefined
    const base = baseOf(entry.hits)
    return {
      best,
      frames: (attackSpeed) => framesAt(entry, best, attackSpeed),
      base,
      // The footage does not say when the hits land.
      firstHit: base > 0 ? () => 0 : undefined,
      applies: skillData.effects.filter(({ by }) => by.includes(skill)).map(({ code }) => code),
      unseen: next !== undefined && !seen(skillData, skill, next),
    }
  }
  /** The time of a single skill in the lists, best frames. */
  const listFrames = (skill: string) => {
    const entry = skills[skill]
    if (!entry || !hasTime(skillData, skill)) return undefined
    if (entry.frames != null) return entry.frames
    const pairs = skillData.times.filter((pair) => pair.skill === skill).map((pair) => pair.frames)
    return pairs.length > 0 ? Math.min(...pairs) : (entry.whole ?? entry.end)
  }
  return {
    // 0060, point 6: the 0.40 of the footage already has the class's
    // always-on attack speed in it, so that is not added again.
    attackSpeed: ATTACK_SPEED,
    ...passivesOf(folder),
    estimated: false,
    effects: () => skillData.effects,
    hasTime: (skill) => hasTime(skillData, skill),
    base: (skill) => skills[skill] && baseOf(skills[skill].hits),
    crits: (skill) => [{ share: 1, bonus: skills[skill]?.crit_bonus ?? 0 }],
    apType: (skill) => skills[skill]?.type,
    whole: (skill) => parts[skill] ?? skill,
    cooldown: (skill) => skills[parts[skill] ?? skill]?.cooldown ?? undefined,
    entryBreak: (skill, before, afterWait) => {
      const entry = skills[skill]
      const after = entry?.after
      if (after === undefined) return undefined
      if (after.length === 0) return { kind: 'first', skill }
      if (afterWait) return entry?.after_wait ? undefined : { kind: 'entry-wait', skill }
      const named = after.includes(before) || after.includes(parts[before] ?? before)
      return named ? undefined : { kind: 'entry', skill, before }
    },
    openAtEnd: () => false,
    // The entry rules above say it all.
    begins: () => undefined,
    needs: () => [],
    behind: () => [],
    usableOnCooldown: () => false,
    again: () => false,
    states: () => undefined,
    leftOut: () => false,
    notCounted: () => [],
    // The footage does not say when the hits land.
    leaves: () => [],
    wayOf: () => undefined,
    allows: () => false,
    before: (skill, _from, next) => ending(skill, framesBefore(skillData, skill, next), next),
    inFull: (skill) => ending(skill, skills[skill] && framesInFull(skills[skill])),
    atEnd: (skill) => ending(skill, skills[skill] && framesAtEnd(skills[skill])),
    listFrames,
    listFramesBefore: (skill, next) => framesBefore(skillData, skill, next),
    shorterBefore: (skill, next) => {
      const usual = skills[skill]?.frames
      const pair = skillData.times.find((t) => t.skill === skill && t.next === next)
      return usual == null || !pair || pair.frames >= usual ? undefined : usual - pair.frames
    },
    link: (skill, _from, next) => {
      const after = skills[next]?.after ?? []
      const usual = skills[skill]?.frames
      const pair = skillData.times.find((t) => t.skill === skill && t.next === next)
      return {
        flow: after.includes(skill) || after.includes(parts[skill] ?? skill),
        saves: usual && pair ? Math.max(0, 1 - pair.frames / usual) : 0,
      }
    },
    input: (skill) => skills[skill]?.input,
    // The one class of this kind has one skill of each choice in its file.
    choices: [],
  }
}

/**
 * A combo's figures, as dps-method.md works them out. `comesOut`: which
 * skills can take the keys of another one, for `warnings`; left out, those
 * of the combo.
 */
export function scoreCombo(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions = {},
  comesOut?: (skill: string) => boolean,
): ComboResult {
  return score(combo, data, options, undefined, comesOut).result
}

/**
 * Whether what a buff gives can be worth something: not when it is only down
 * or air attack damage and none of the hits are such attacks (decision 0070,
 * point 2).
 */
const worth = (gives: Gives, stats: Stats | undefined) =>
  Object.keys(gives).some(
    (key) =>
      (key !== 'down_damage' || (stats?.downShare ?? 0) > 0) &&
      (key !== 'air_damage' || (stats?.airShare ?? 0) > 0),
  )

/**
 * The effects of these skills that count with these options: every list of
 * buffs takes them from here. One that can be worth nothing is left out.
 */
export const effectsOf = (
  source: MethodSource,
  skills: readonly string[],
  options: MethodOptions = {},
): readonly SourceEffect[] =>
  source.effects(skills).filter(({ gives }) => worth(gives, options.stats))

/**
 * The toggles that are on: Black Spirit's Rage and the class buff. Their
 * casting speed counts as attack speed, once (0060, points 3 and 7).
 */
const togglesOf = (data: MethodData, options: MethodOptions): Gives[] =>
  [
    ...(options.rage && data.rage ? [data.rage] : []),
    ...(options.classBuff && data.classBuff ? [data.classBuff] : []),
  ].map(withOneSpeed)

/**
 * The attack speed of "Used" for these options, a whole percent: the stats'
 * (the class's always-on passives, level and ticks), Black Spirit's Rage and the class
 * buff when on, and an always-on attack speed add-on. What the combo's
 * skills give is not in it (0058, points 12 and 14).
 */
export function usedAttackSpeed(data: MethodData, options: MethodOptions = {}): number {
  if (options.usedAttackSpeed !== undefined) return options.usedAttackSpeed
  const own = options.stats?.attackSpeed ?? data.source.attackSpeed
  const toggles = togglesOf(data, options).reduce((sum, gives) => sum + (gives.attack_speed ?? 0), 0)
  const addOn = options.alwaysOnAddOns?.find(({ kind }) => kind === 'attack_speed')
  return Math.round((own + toggles + (addOn?.gives.attack_speed ?? 0)) * 100)
}

/** A score, with what is up when each step starts: none for a step that is not counted. */
type Scored = { result: ComboResult; ups: (ReadonlySet<string> | undefined)[] }

/** Whether a scored combo has no break, and a loop can restart. */
const works = ({ result }: Scored) =>
  result.timed && result.counted > 0 && !result.break && !result.loopProblem

/**
 * The buffs of the combo's skills, their add-ons and the passives they set off too, that are up at a step
 * of `fast` and not at the same step of `slow`: the first such step, from 1.
 */
function firstRunOut(fast: Scored, slow: Scored): { buff: string; step: number } | undefined {
  for (const [i, up] of fast.ups.entries()) {
    const other = slow.ups[i]
    if (!up || !other) continue
    for (const code of up) {
      if (other.has(code) || isState(code)) continue
      // An add-on by its kind; a passive without its level, `passive:5053`.
      const buff = code.startsWith(ADD_ON)
        ? code.slice(ADD_ON.length)
        : code.startsWith(PASSIVE)
          ? code.slice(0, code.lastIndexOf(':'))
          : code
      return { buff, step: i + 1 }
    }
  }
  return undefined
}

/**
 * The attack speeds of "Used" a combo works at, whole percents (0058, point
 * 12). `highest`: the highest at which every skill is ready when the combo
 * gets to it, and a loop can restart. `lowest`: the lowest such that from it
 * up to `highest` nothing breaks and every buff of the combo's skills is up
 * at each step where it is up at `highest`; none when that goes down to 0.
 * None at all when no speed works, or with timings off. Every percent is
 * tried: a slower speed does not always work.
 */
export function attackSpeeds(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions = {},
): { highest: number; lowest?: number } | undefined {
  if (!(options.timings ?? timingsByDefault(combo))) return undefined
  const at = (percent: number) => score(combo, data, { ...options, usedAttackSpeed: percent })
  let highest = 100
  let fast = at(highest)
  while (!works(fast)) {
    if (highest === 0) return undefined
    highest -= 1
    fast = at(highest)
  }
  let lowest = highest
  while (lowest > 0) {
    const slower = at(lowest - 1)
    if (!works(slower) || firstRunOut(fast, slower)) return { highest, lowest }
    lowest -= 1
  }
  return { highest }
}

/**
 * At the options' own attack speed, the first step (from 1) where a buff of
 * the combo's skills that is up at `highest` percent is not up, and which:
 * an effect code, the kind of an add-on, or a passive (`passive:5053`). For
 * "Too slow for this combo."
 */
export function runsOut(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions,
  highest: number,
): { buff: string; step: number } | undefined {
  const fast = score(combo, data, { ...options, usedAttackSpeed: highest })
  return firstRunOut(fast, score(combo, data, options))
}

/** A use as the use after it needs it: what it is, when it starts, how fast, and what it began from. */
export type Begun = {
  skill: string
  start: number
  /** The attack speed it runs at. */
  speed: number
  /** What the use before led into. */
  from?: string
  /** The hits it lands before the next skill, when it is left early (decision 0067). */
  hits?: number
  /** Which way it is played for these hits, when the step says so. */
  way?: Way
  /** What was up when it started. */
  up?: ReadonlySet<string>
  /** The weapon in hand when it started; none for a class and spec with one. */
  weapon?: Weapon
}

/** How a step follows the use before it. */
export type Follows = {
  /** How the use before ends. None for the first step. */
  use?: Use
  start: number
  /** Seconds waited, over the use before played in full. */
  wait: number
  from?: string
  /** The weapon in hand when it starts. */
  weapon?: Weapon
  /** It is used on cooldown, which it does not start again. */
  again?: true
}

/** What is asked of a step that is counted: could the game give another skill, or none? */
export type Asked = {
  skill: string
  start: number
  /** The use before it. None: it is the first. */
  prev?: Pick<Begun, 'skill' | 'from'>
  /** A wait is written between them. */
  wait: boolean
  /** Seconds waited between them, written or not. */
  waited: number
  /** The weapon in hand when it starts. */
  weapon?: Weapon
}

/** The weapon in hand after a use that began with `weapon`. */
export const weaponAfter = (use: Use | undefined, weapon: Weapon | undefined): Weapon | undefined =>
  weapon && use?.ends && use.ends !== 'back' ? use.ends : weapon

/** The rules of the method for one player and these effects. */
export type Rules = ReturnType<typeof rulesOf>

/**
 * The rules every score is made with, for one source, player and set of
 * options: what buffs give, what a use does, what is up, and how one step
 * follows another. `scoreCombo` takes its figures from here, and so does a
 * combo that is worked out one skill at a time (growingCombo.ts), so there is
 * one method. `effects`: the effects of the skills that can be in the combo,
 * from `effectsOf`.
 */
export function rulesOf(
  data: MethodData,
  options: MethodOptions,
  effects: readonly SourceEffect[],
) {
  const bonusOn = options.bonus ?? true
  const stats = options.stats
  const { source } = data
  const states = source.states(options.classBuff ?? false)
  // 0060, point 6: the class's always-on passives are the player's own. The
  // stats have them in, and all special attack damage in the critical damage.
  const critRate = stats ? stats.critRate : (options.critRate ?? CRIT_RATE) + source.critPassives
  const critDamage = stats ? stats.critDamage : CRIT_DAMAGE

  // With no stats: the player of decision 0053, point 4.
  const player = stats ? undefined : playerOf(data.zones, options)
  const ownAp = stats ? stats.ap : player!.totalAp
  const monster: Monster = stats ? stats.monster : player!.zone
  // 0053, point 5: with an AP not above the reduction there is no damage in hit points either.
  const weak = ownAp <= monster.reduction
  const tooWeak = bonusOn && weak
  const always = new Set(options.alwaysOn ?? [])
  const toggles = togglesOf(data, options)
  // Add-ons (decision 0059). One that is up is in the set of what is up as
  // `addon:<kind>`, so each kind counts once: always on, or from a skill.
  const skillAddOns = (options.addOns ?? []).filter(({ gives }) => worth(gives, stats))
  const alwaysOnAddOns = (options.alwaysOnAddOns ?? []).filter(({ gives }) => worth(gives, stats))
  const alwaysAddOns = new Set(alwaysOnAddOns.map(({ kind }) => ADD_ON + kind))
  const addOnGives = new Map<string, Gives>()
  for (const { kind, gives } of [...alwaysOnAddOns, ...skillAddOns]) {
    if (!addOnGives.has(ADD_ON + kind)) addOnGives.set(ADD_ON + kind, gives)
  }
  // 0060, points 7 and 8: each level of a passive that the class's skills
  // set off is a buff of those skills, up under its own code. They are kept
  // apart from `effects`, which the pages list.
  const timedPassives = source.timedPassives.filter(({ levels }) =>
    levels.some(({ gives }) => worth(gives, stats)),
  )
  const passiveLevels = timedPassives.map((passive) =>
    passive.levels.map((level, n) => ({ ...level, code: `${passive.code}:${n + 1}` })),
  )
  const levels = passiveLevels.flat()
  const lengths = new Map([...effects, ...levels].map(({ code, seconds }) => [code, seconds]))
  /**
   * One value of the highest of the skills' buffs that are up. A passive
   * that is up beside a buff of a skill that gives the same does not add to
   * it: the higher counts (0060, point 7).
   */
  const ofSkills = (up: ReadonlySet<string>, key: string) => {
    let highest = 0
    for (const effect of effects) {
      if (up.has(effect.code)) highest = Math.max(highest, effect.gives[key] ?? 0)
    }
    for (const level of levels) {
      if (up.has(level.code)) highest = Math.max(highest, level.gives[key] ?? 0)
    }
    return highest
  }
  /** One value of the add-ons that are up; `skillsOnly` leaves out the always-on ones. */
  const ofAddOns = (up: ReadonlySet<string>, key: string, skillsOnly = false) => {
    let sum = 0
    for (const [code, gives] of addOnGives) {
      if (up.has(code) && !(skillsOnly && alwaysAddOns.has(code))) sum += gives[key] ?? 0
    }
    return sum
  }
  /**
   * One value of every buff that is up: the highest of the skills' buffs,
   * plus each toggle's, plus the add-on's (0053, point 2; 0059, point 5).
   * Not for attack speed: see `speedOf`.
   */
  const given = (up: ReadonlySet<string>, key: string) =>
    toggles.reduce((sum, toggle) => sum + (toggle[key] ?? 0), ofSkills(up, key)) + ofAddOns(up, key)
  /** One value below 0 of the skills' buffs and the passives that are up: the one that lowers the most. */
  const lowestOf = (up: ReadonlySet<string>, key: string) => {
    let lowest = 0
    for (const one of [...effects, ...levels]) {
      if (up.has(one.code)) lowest = Math.min(lowest, one.gives[key] ?? 0)
    }
    return lowest
  }
  /**
   * How far the buffs that are up lower the monster's damage reduction: a
   * skill's and an add-on's add up, and so do the reduction of all damage and
   * that of magic damage, which only classes of magic damage lower (0086).
   */
  const shredOf = (up: ReadonlySet<string>) => {
    const ofBuffs = lowestOf(up, 'monster_dp') + lowestOf(up, 'monster_magic_dp')
    return -(toggles.reduce((sum, toggle) => sum + (toggle.monster_dp ?? 0), ofBuffs) + ofAddOns(up, 'monster_dp'))
  }
  // 0072: the attack speed of the class buff and of a skill's buff do not add
  // up, the higher counts. The class buff is up for every step, so a skill's
  // buff gives only what it has over it.
  const ofClassBuff = options.classBuff && data.classBuff ? withOneSpeed(data.classBuff) : {}
  const speedOfSkills = (up: ReadonlySet<string>) =>
    Math.max(0, ofSkills(up, 'attack_speed') - (ofClassBuff.attack_speed ?? 0))
  const speedOf = (up: ReadonlySet<string>) => {
    // 0058, points 12 and 14: "Used" has the toggles and an always-on add-on
    // in it; what the combo's skills give comes on top.
    if (options.usedAttackSpeed !== undefined) {
      return exact(
        options.usedAttackSpeed / 100 + speedOfSkills(up) + ofAddOns(up, 'attack_speed', true),
      )
    }
    const own = stats ? stats.attackSpeed : source.attackSpeed
    const ofToggles = toggles.reduce((sum, toggle) => sum + (toggle.attack_speed ?? 0), 0)
    return exact(own + ofToggles + speedOfSkills(up) + ofAddOns(up, 'attack_speed'))
  }
  /**
   * `special` of 0053, point 1, with the buffs that are up, or with none:
   * back and down attacks do 1.5 times, air attacks 2 times, plus the own
   * bonus and the buffs. A buff of all special
   * attack damage is in each of the three (0070, point 2).
   */
  const special = (up?: ReadonlySet<string>) => {
    const every = up ? given(up, 'special_damage') : 0
    const buff = (key: string) => (up ? given(up, key) + every : 0)
    if (!stats) return 1 + BACK_SHARE * (0.5 + BACK_OWN + buff('back_damage'))
    return (
      1 +
      stats.backShare * (0.5 + stats.backDamage + buff('back_damage')) +
      stats.downShare * (0.5 + stats.downDamage + buff('down_damage')) +
      stats.airShare * (1 + stats.airDamage + buff('air_damage'))
    )
  }
  const toSeconds = (use: Use, speed: number) => use.frames(speed) / FRAME_RATE
  /** The damage of a use with its critical hits: in parts, for a skill that a state changes. */
  const withCrits = (skill: string, use: Pick<Use, 'base' | 'under'>, up: ReadonlySet<string>, rate: number, damage: number) =>
    use.under
      ? use.under(up).reduce((sum, { base, crit }) => sum + critical(base, crit, rate, damage), 0)
      : criticalOf(use.base, source.crits(skill), rate, damage)
  /** `skill_damage` of one use with no buff. */
  const plainOf = (skill: string, use: Use, up: ReadonlySet<string>) =>
    withCrits(skill, use, up, critRate, critDamage)
  /** The damage of a use, or of a part of it, with these buffs up. `now`: what was up when the use started. */
  const buffed = (
    skill: string,
    use: Pick<Use, 'base' | 'under'>,
    now: ReadonlySet<string>,
    up: ReadonlySet<string> = now,
  ) => {
    const withCrit = withCrits(
      skill,
      use,
      now,
      critRate + given(up, 'crit_rate'),
      critDamage + given(up, 'crit_damage') + given(up, 'special_damage'),
    )
    const type = source.apType(skill)
    const typed =
      type === 'every'
        ? given(up, 'melee_ap') + given(up, 'ranged_ap') + given(up, 'magic_ap')
        : type
          ? given(up, `${type}_ap`)
          : 0
    const ap = given(up, 'all_ap') + typed
    const apGain = tooWeak ? 1 : netAp(ownAp + ap, monster, shredOf(up)) / netAp(ownAp, monster)
    // The user's own AP and special attack damage are only in the gains'
    // denominators: they stay out of `%/s`.
    return withCrit * apGain * (special(up) / special())
  }
  /** The codes of the buffs that change damage, and not only attack speed. */
  const raising = new Set(
    [...effects, ...levels, ...[...addOnGives].map(([code, gives]) => ({ code, gives }))].flatMap(({ code, gives }) =>
      Object.keys(gives).some((key) => key !== 'attack_speed' && key !== 'casting_speed') ? [code] : [],
    ),
  )
  /** Whether what a passive gives is a debuff on the enemy: that needs a hit, the others start with the use. */
  const needsHit = (gives: Gives) => (gives.monster_dp ?? 0) < 0 || (gives.monster_magic_dp ?? 0) < 0
  /** The level a use of the skill climbs to, from the highest one that is up; none when it does not set the passive off. */
  const climbsTo = (
    n: number,
    skill: string,
    use: Use,
    taken: () => ReadonlySet<string> | undefined,
    isUp: (level: { code: string; seconds: number }) => boolean,
  ) => {
    const passive = timedPassives[n]
    const climbs = passive.by[skill] ?? passive.by[keyOf(skill)]
    if (climbs === undefined || use.landed === false) return undefined
    if (passive.spends !== undefined && !taken()?.has(passive.spends)) return undefined
    const codes = passiveLevels[n]
    return codes[Math.min(codes.length, codes.findLastIndex(isUp) + 1 + climbs) - 1]
  }
  /**
   * The buffs a use gives that were not up when it started: with the use, by its hits (`Blow.gives`), or by the
   * first hit that lands. Only those that change damage. `without`: as in `apply`.
   */
  const ownBuffs = (skill: string, use: Use, up: ReadonlySet<string>, without?: string) => {
    const withUse: string[] = []
    const withFirst: string[] = []
    const withHits = new Set<string>()
    const counts = (code: string) => code !== without && raising.has(code) && !up.has(code)
    if (!up.has(ON_COOLDOWN)) {
      for (const code of use.applies) {
        if (!counts(code)) continue
        if (use.fromStart?.has(code)) withUse.push(code)
        else if (use.given?.has(code)) withHits.add(code)
      }
    }
    for (const [n, passive] of timedPassives.entries()) {
      if (without?.startsWith(`${passive.code}:`)) continue
      const level = climbsTo(
        n,
        skill,
        use,
        () => {
          const now = new Map([...up].filter(isState).map((code) => [code, 0]))
          return states?.use(now, { skill, at: 0, up, landed: use.landed, hits: use.landings, start: use.start })
        },
        ({ code }) => up.has(code),
      )
      if (level && counts(level.code)) (needsHit(level.gives) ? withFirst : withUse).push(level.code)
    }
    for (const { kind, skills } of use.firstHit ? skillAddOns : []) {
      if (counts(ADD_ON + kind) && (skills.includes(skill) || skills.includes(keyOf(skill)))) withFirst.push(ADD_ON + kind)
    }
    return { withUse, withFirst, withHits }
  }
  /**
   * The damage of a use whose own buffs count for the hits that land after them: a hit does not gain from what it
   * gives itself. What is up when the use starts holds for all of it. `gained`: the codes of its own buffs that
   * a hit gained from.
   */
  const damageWithOwn = (skill: string, use: Use, up: ReadonlySet<string>, without?: string) => {
    const gained = new Set<string>()
    if (!bonusOn) return { damage: plainOf(skill, use, up), gained }
    const { withUse, withFirst, withHits } = use.blows ? ownBuffs(skill, use, up, without) : NO_OWN
    if (withUse.length + withFirst.length + withHits.size === 0) return { damage: buffed(skill, use, up), gained }
    const speed = speedOf(up)
    /** When each of them was last given, and how long it lasts. */
    const since = new Map(withUse.map((code) => [code, 0]))
    const sets = new Map<string, ReadonlySet<string>>()
    let damage = 0
    for (const [n, blow] of use.blows!().entries()) {
      const at = blow.at(speed) / FRAME_RATE
      const now = [...since].flatMap(([code, from]) =>
        at - from < (lengths.get(code) ?? addOnSeconds(code, skill)) - EPSILON ? [code] : [],
      )
      const key = now.join(' ')
      let then = sets.get(key)
      if (!then) sets.set(key, (then = now.length > 0 ? new Set([...up, ...now]) : up))
      if (blow.base > 0) for (const code of now) gained.add(code)
      damage += buffed(skill, blow, up, then)
      for (const code of blow.gives) if (withHits.has(code)) since.set(code, at)
      if (n === 0) for (const code of withFirst) since.set(code, at)
    }
    return { damage, gained }
  }
  /** How long an add-on of the skill lasts. */
  const addOnSeconds = (code: string, skill: string) =>
    skillAddOns.find(({ kind, skills }) => ADD_ON + kind === code && (skills.includes(skill) || skills.includes(keyOf(skill))))
      ?.seconds ?? 0
  /** `damage` of one use, with the buffs that are up when it starts and, for its later hits, those it gives itself. */
  const damageOf = (skill: string, use: Use, up: ReadonlySet<string>, without?: string) =>
    damageWithOwn(skill, use, up, without).damage

  const keyOf = source.whole
  const cooldownOf = source.cooldown
  /** What a combo begins with: the states of the class and the passives that are up at the start. */
  const begin = (started: Map<string, number>) => {
    states?.begin(started)
    for (const [n, { start }] of timedPassives.entries()) {
      if (start) started.set(passiveLevels[n].at(-1)!.code, 0)
    }
  }
  /** The effects up at `at`, given when each last started. */
  const upAt = (started: ReadonlyMap<string, number>, at: number) => {
    const up = new Set<string>()
    for (const effect of effects) {
      const since = started.get(effect.code)
      if (always.has(effect.code)) up.add(effect.code)
      else if (since !== undefined && at - since < effect.seconds - EPSILON) up.add(effect.code)
    }
    for (const level of levels) {
      const since = started.get(level.code)
      if (since !== undefined && at - since < level.seconds - EPSILON) up.add(level.code)
    }
    states?.addUp(started, at, up)
    for (const code of alwaysAddOns) up.add(code)
    // For an add-on, `started` holds when it ends: each use gives its own seconds.
    for (const { kind } of skillAddOns) {
      const until = started.get(ADD_ON + kind)
      if (until !== undefined && at < until - EPSILON) up.add(ADD_ON + kind)
    }
    return up
  }

  /**
   * A use applies its effects from the start of its skill, but those that its
   * hits give: each of these hits starts them again, so they last from the
   * last one. A passive the skill sets off starts with the use, if an attack
   * of it lands or it has none (0060, point 7), and a debuff with the first
   * hit. The add-ons of the skill start when its first hit lands, and not at
   * all with no hit (0070, point 1): a part of a skill counts as its skill,
   * and the same add-on from a later use renews the time (0059, point 5).
   * `without`: the code of a buff this use does not give.
   */
  const apply = (
    started: Map<string, number>,
    { skill, start: at, speed, up }: Begun,
    use: Use,
    without?: string,
  ) => {
    /** The codes it applies or renews. */
    const applied = new Set<string>()
    const taken = states?.use(started, { skill, at, up, landed: use.landed, hits: use.landings, start: use.start })
    // The buffs of a skill are "nullified during cooldown".
    for (const code of up?.has(ON_COOLDOWN) ? [] : use.applies) {
      if (code === without || !lengths.has(code)) continue
      started.set(code, at + (use.given?.get(code)?.last(speed) ?? 0) / FRAME_RATE)
      applied.add(code)
    }
    for (const [n, passive] of timedPassives.entries()) {
      if (without?.startsWith(`${passive.code}:`)) continue
      // 0060, point 8: it climbs from the highest level still up, each level
      // with its own length; at the highest a use only renews it. `started`
      // holds one level of a passive, the one last reached.
      const level = climbsTo(n, skill, use, () => taken, ({ code, seconds }) => {
        const since = started.get(code)
        return since !== undefined && at - since < seconds - EPSILON
      })
      if (!level) continue
      for (const { code } of passiveLevels[n]) started.delete(code)
      started.set(level.code, at + (needsHit(level.gives) ? (use.firstHit?.(speed) ?? 0) / FRAME_RATE : 0))
      applied.add(level.code)
    }
    if (use.firstHit) {
      for (const addOn of skillAddOns) {
        const code = ADD_ON + addOn.kind
        if (code === without) continue
        if (addOn.skills.includes(skill) || addOn.skills.includes(keyOf(skill))) {
          started.set(code, at + use.firstHit(speed) / FRAME_RATE + addOn.seconds)
          applied.add(code)
        }
      }
    }
    return applied
  }
  /** These buffs, with the seconds each still lasts at `at`. */
  const buffsAt = (
    started: ReadonlyMap<string, number>,
    at: number,
    codes: ReadonlySet<string>,
  ): StepBuff[] =>
    [...codes].flatMap((code) => {
      if (always.has(code) || alwaysAddOns.has(code)) return [{ code }]
      const since = started.get(code)
      // For an add-on, `started` holds when it ends.
      const length = code.startsWith(ADD_ON) ? 0 : lengths.get(code)
      if (since === undefined || length === undefined) return []
      return [{ code, seconds: exact(since + length - at) }]
    })
  /** The weapon a skill needs when it cannot begin with the one in hand. */
  const neededBy = (skill: string, weapon: Weapon | undefined) =>
    weapon && source.weapons?.needed(skill, weapon)
  /**
   * How a use ends before `skill`, and the least wait between the two: some,
   * when `skill` begins out of a step or a run and the use before does not
   * lead into it. That only with a weapon it can begin with, unless a wait is
   * written. No use: it cannot follow.
   */
  const leading = (
    prev: Pick<Begun, 'skill' | 'from' | 'hits' | 'way' | 'weapon'>,
    skill: string,
    wait: boolean,
  ): { use?: Use; least: number } => {
    const direct = wait ? undefined : source.before(prev.skill, prev.from, skill, prev.hits, prev.way)
    if (direct) return { use: direct, least: 0 }
    const use = source.inFull(prev.skill, prev.from)
    const weapon = weaponAfter(use, prev.weapon)
    const moving = source.begins(skill, weapon) === 'moving'
    if (!wait && !(moving && neededBy(skill, weapon) === undefined)) return { least: 0 }
    return { use, least: moving ? MOVE_WAIT : 0 }
  }
  /**
   * Why the game may not let a step come out that `follow` allows. `lastUse`:
   * when each skill was last used before it. `comesOut`: whether a skill can
   * take the keys of another one at all.
   */
  const doubtOf = (
    lastUse: ReadonlyMap<string, number>,
    { skill, start, prev, wait, waited, weapon }: Asked,
    comesOut: (skill: string) => boolean,
  ): Omit<ComboWarning, 'step'> | undefined => {
    // A written wait of 0 s only lets the use before it play in full.
    const follows =
      waited <= EPSILON && (!wait || (prev && source.openAtEnd(prev.skill, prev.from, skill)))
    const direct = follows ? prev : undefined
    if (!direct) {
      if (source.begins(skill, weapon) === 'after') return { kind: prev ? 'after-wait' : 'first', skill }
      const needed = neededBy(skill, weapon)
      if (needed) return { kind: 'weapon', skill, weapon: needed }
    }
    const needs = source.needs(skill)
    if (needs.length > 0 && !needs.some((one) => lastUse.has(keyOf(one)))) {
      return { kind: 'needs', skill, by: needs[0] }
    }
    const by = source.behind(direct?.skill, direct?.from, skill, weapon).find((one) => {
      if (!comesOut(one)) return false
      const last = lastUse.get(keyOf(one))
      const cooldown = cooldownOf(one)
      if (last === undefined || cooldown === undefined || source.usableOnCooldown(one)) return true
      return start - last >= cooldown - EPSILON
    })
    return by === undefined
      ? undefined
      : { kind: 'keys', skill, ...(direct && { before: direct.skill }), by }
  }
  /**
   * How a step follows the use before it, or why it cannot: the entry and
   * exit rules, the wait, and the cooldown. `lastUse`: when each skill was
   * last used. `upAfter`: what is up when the step starts, after the use before
   * it and a wait or none. `held`: the weapon in hand before the first step; none:
   * the one that step begins with. Nothing is changed.
   */
  const follow = (
    lastUse: ReadonlyMap<string, number>,
    prev: Begun | undefined,
    step: { skill: string; wait: boolean },
    first?: string,
    upAfter?: (use: Use | undefined, start: number, waited: boolean) => ReadonlySet<string>,
    held?: Weapon,
  ): { broken: Omit<ComboBreak, 'step'> } | Follows => {
    const { skill } = step
    const afterWait = prev !== undefined && step.wait
    const rule = prev && source.entryBreak(skill, prev.skill, afterWait)
    if (rule) return { broken: rule }
    let start = 0
    let from = first
    let use: Use | undefined
    let wait = 0
    if (prev) {
      const led = leading(prev, skill, afterWait)
      use = led.use
      if (use === undefined) {
        return { broken: { kind: afterWait ? 'wait' : 'exit', skill, before: prev.skill } }
      }
      wait = led.least
      start = prev.start + toSeconds(use, prev.speed) + wait
      from = use.into
    }
    const weapon = prev ? weaponAfter(use, prev.weapon) : (held ?? source.weapons?.first(skill))
    // Nothing leads into it: it plays the start of the weapon in hand.
    if (weapon) from ??= source.weapons?.start(skill, weapon)
    const form = states && upAfter && states.refused(skill, upAfter(use, start, wait > EPSILON))
    if (form) return { broken: { kind: 'form', skill, form } }
    const state = states && upAfter && states.empties(skill, upAfter(use, start, wait > EPSILON))
    if (state) {
      const needed = states.needed(skill)
      return { broken: { kind: 'empty', skill, state, ...(needed !== undefined && { needed }) } }
    }
    const cooldown = cooldownOf(skill)
    const last = lastUse.get(keyOf(skill))
    if (last !== undefined && cooldown !== undefined) {
      if (states && upAfter && start - last < cooldown - EPSILON) {
        const again = states.onCooldown(skill, upAfter(use, start, wait > EPSILON), from)
        // After a written wait it is ready again, unless it does as much on cooldown.
        if (again && (again === 'either' || !afterWait)) return { use, start, wait, from, weapon, again: true }
      }
      if (afterWait) {
        const more = Math.max(0, cooldown - (start - last))
        wait += more
        start += more
      } else if (
        start - last < cooldown - EPSILON &&
        !(prev?.skill === skill && source.again(skill, prev.from))
      ) {
        return { broken: { kind: 'cooldown', skill, ready: cooldown - (start - last) } }
      }
    }
    return { use, start, wait, from, weapon }
  }

  // Damage in hit points (0058, points 11 and 17): the user's net AP and
  // special attack damage with no buff, which `%/s` leaves out.
  const perPercent = stats && !weak ? (netAp(ownAp, monster) * special()) / 100 : undefined
  const inHitPoints = (percent: number | undefined) =>
    perPercent === undefined || percent === undefined ? undefined : percent * perPercent

  return {
    states,
    begin,
    critRate,
    critDamage,
    player,
    tooWeak,
    always,
    speedOf,
    toSeconds,
    plainOf,
    damageOf,
    damageWithOwn,
    /** Whether the code is of a passive that starts with the first hit of the skill that sets it off. */
    startsWithHit: (code: string) => levels.some((level) => level.code === code && needsHit(level.gives)),
    keyOf,
    cooldownOf,
    upAt,
    apply,
    buffsAt,
    leading,
    follow,
    doubtOf,
    /** A damage in `%` as hit points; none without `stats`, or too weak. */
    inHitPoints,
  }
}

/** One buff of one use: the place of the step, from 0, and the code of the buff (`StepBuff`). */
type BuffOfUse = { step: number; code: string }

/**
 * What a use adds with one of its buffs (decision 0070, points 4 and 5): the
 * combo with that buff of that use, less the same combo without it. The
 * buffs of its other uses stay, so a buff renewed early counts only from the
 * moment the old one would have ended. For attack speed `dps` says it: the
 * damage stays and the time changes, by `seconds`. None when the two cannot be compared,
 * as they do not break or start again alike, or with no figures.
 */
export function buffAdds(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions,
  of: BuffOfUse,
): { damage: number; dps: number; seconds: number } | undefined {
  const { result: given } = score(combo, data, options)
  const { result: without } = score(combo, data, options, of)
  if (given.counted !== without.counted || !given.loopProblem !== !without.loopProblem) return undefined
  if (given.damage === undefined || without.damage === undefined) return undefined
  if (given.dps === undefined || without.dps === undefined) return undefined
  return {
    damage: given.damage - without.damage,
    dps: given.dps - without.dps,
    seconds: (given.duration ?? 0) - (without.duration ?? 0),
  }
}

/** `without`: a buff that its use does not give, for `buffAdds`. `comesOut`: as in `scoreCombo`. */
function score(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions,
  without?: BuffOfUse,
  comesOut?: (skill: string) => boolean,
): Scored {
  const { source } = data
  const sequence = parseSeq(combo.seq)
  const effects = effectsOf(source, sequence.map(({ skill }) => skill), options)
  const rules = rulesOf(data, options, effects)
  const { states, begin, always, speedOf, toSeconds, plainOf, keyOf, cooldownOf, upAt, buffsAt } = rules
  const timingsOn = options.timings ?? timingsByDefault(combo)

  if (!timingsOn) {
    // The plain sum of every step with damage, with no buff.
    const plain = sequence.map((step) => {
      const base = source.base(step.skill)
      return base === undefined
        ? undefined
        : criticalOf(base, source.crits(step.skill), rules.critRate, rules.critDamage)
    })
    const damage = plain.some((value) => value !== undefined)
      ? plain.reduce<number>((sum, value) => sum + (value ?? 0), 0)
      : undefined
    const steps = sequence.map((step, i): StepResult => {
      const value = plain[i]
      return value === undefined || !damage
        ? { skill: step.skill }
        : { skill: step.skill, damage: value, share: value / damage }
    })
    const result: ComboResult = {
      steps,
      damage,
      timed: false,
      warnings: [],
      counted: sequence.length,
      untimed: 0,
      unseen: 0,
      unsure: 0,
      effects: [],
    }
    return { result, ups: [] }
  }

  const loop = combo.kind === 'loop'

  const timedAt = sequence.flatMap((step, i) => (source.hasTime(step.skill) ? [i] : []))

  // One pass over the timed steps in counted seconds: checks, starts,
  // waits, and what is up when each step starts. `started` holds when each
  // effect last started, and is brought up to date.
  type Walked = {
    i: number
    start: number
    wait: number
    up: ReadonlySet<string>
    speed: number
    /** What the use before led into. */
    from?: string
    /** The weapon in hand when it starts. */
    weapon?: Weapon
    /** How the use ends: set once the step after it is known. */
    use?: Use
    cooldowns: readonly CooldownChange[]
  }
  type Pass = {
    walked: Walked[]
    broken?: ComboBreak
    lastUse: Map<string, number>
    /** By when, from the start of the pass, each cooldown must be over: its first use, later by what is taken off before it. */
    firstUse: Map<string, number>
  }
  /** The step applies its buffs, but the one left out for `buffAdds`. */
  const apply = (started: Map<string, number>, w: Walked, use: Use) =>
    rules.apply(
      started,
      { ...w, skill: sequence[w.i].skill },
      use,
      without?.step === w.i ? without.code : undefined,
    )
  const walk = (started: Map<string, number>, first?: string, held?: Weapon): Pass => {
    const walked: Walked[] = []
    const lastUse = new Map<string, number>()
    const firstUse = new Map<string, number>()
    /** What a skill takes off the cooldown of one that this pass has not used yet: it counts for the pass before. */
    const early = new Map<string, number>()
    for (const [j, i] of timedAt.entries()) {
      const prev = walked[j - 1]
      const begun = prev && {
        ...prev,
        skill: sequence[prev.i].skill,
        hits: sequence[prev.i].hits,
        way: sequence[prev.i].way,
      }
      const next = rules.follow(lastUse, begun, sequence[i], first, (use, start, waited) => {
        const then = new Map(started)
        if (use) apply(then, prev, use)
        if (waited) states?.wait(then)
        return upAt(then, start)
      }, held)
      if ('broken' in next) {
        return { walked, broken: { step: i + 1, ...next.broken }, lastUse, firstUse }
      }
      const { use, start, wait, from, weapon, again } = next
      if (use) {
        prev.use = use
        apply(started, prev, use)
      }
      if (wait > EPSILON) states?.wait(started)
      const key = keyOf(sequence[i].skill)
      // What its own buffs give its later hits is in its damage: they are
      // applied once the step after it is known.
      const up = upAt(started, start)
      const cooldowns: CooldownChange[] = []
      if (again) up.add(ON_COOLDOWN)
      else {
        lastUse.set(key, start)
        cooldowns.push({ skill: key })
      }
      const direct = wait > EPSILON || !prev ? undefined : sequence[prev.i].skill
      for (const [skill, seconds] of states?.shortens(sequence[i].skill, direct) ?? []) {
        const used = lastUse.get(keyOf(skill))
        cooldowns.push({ skill: keyOf(skill), ...(seconds === undefined ? { byOther: true } : { sooner: seconds }) })
        if (seconds === undefined) {
          if (used !== undefined) lastUse.set(keyOf(skill), start)
        } else if (used !== undefined) lastUse.set(keyOf(skill), used - seconds)
        else early.set(keyOf(skill), (early.get(keyOf(skill)) ?? 0) + seconds)
      }
      // One that does as much on cooldown need not be ready again in the next pass of a loop.
      const free = again || states?.onCooldown(sequence[i].skill, up) === 'either'
      if (!free && !firstUse.has(key)) firstUse.set(key, start + (early.get(key) ?? 0))
      walked.push({ i, start, wait, up, speed: speedOf(up), from, weapon, cooldowns })
    }
    return { walked, lastUse, firstUse }
  }

  // How a pass of a loop ends: the last skill must be allowed before the
  // first, and the pass must last until every skill is ready again.
  type Restart = { problem?: ComboBreak; structural?: true; end?: number; wait: number; use?: Use }
  const restartOf = ({ walked, lastUse, firstUse }: Pass): Restart => {
    const first = walked[0]
    const last = walked[walked.length - 1]
    const firstStep = sequence[first.i]
    const lastSkill = sequence[last.i].skill
    const rule = source.entryBreak(firstStep.skill, lastSkill, firstStep.wait)
    const { use, least } = rules.leading(
      { skill: lastSkill, from: last.from, weapon: last.weapon, hits: sequence[last.i].hits, way: sequence[last.i].way },
      firstStep.skill,
      firstStep.wait,
    )
    if (rule) return { problem: { step: first.i + 1, ...rule }, structural: true, wait: 0 }
    if (use === undefined) {
      const problem: ComboBreak = {
        step: first.i + 1,
        kind: firstStep.wait ? 'wait' : 'exit',
        skill: firstStep.skill,
        before: lastSkill,
      }
      return { problem, structural: true, wait: 0 }
    }
    const end = last.start + toSeconds(use, last.speed) + least
    if (states) {
      const ended = new Map(started)
      apply(ended, last, use)
      const form = states.notClosed(ended.keys())
      if (form) {
        const problem: ComboBreak = { step: first.i + 1, kind: 'form', skill: firstStep.skill, form }
        return { problem, structural: true, wait: 0 }
      }
    }
    let needed = 0
    let late: string | undefined
    for (const [key, used] of lastUse) {
      const cooldown = cooldownOf(key)
      const first = firstUse.get(key)
      if (cooldown === undefined || first === undefined) continue
      const until = used + cooldown - first
      if (until > needed) {
        needed = until
        late = key
      }
    }
    if (firstStep.wait) {
      const wait = Math.max(0, needed - end)
      return { end: end + wait, wait: least + wait, use }
    }
    if (end < needed - EPSILON) {
      const skill = sequence[walked.find(({ i }) => keyOf(sequence[i].skill) === late)!.i].skill
      const problem: ComboBreak = { step: first.i + 1, kind: 'cooldown', skill, ready: needed - end }
      return { problem, end, wait: least, use }
    }
    return { end, wait: least, use }
  }

  // What is up at the start: nothing for a loop, whose passes start with
  // what the pass before left.
  const initial = new Map<string, number>()
  begin(initial)
  if (!loop) {
    for (const effect of effects) {
      const left = options.effectsUp?.[effect.code]
      if (left !== undefined && left > 0) initial.set(effect.code, left - effect.seconds)
    }
  }
  const started = new Map(initial)
  const cold = walk(started)
  let run = cold
  /** When each effect last started before `run`. */
  let before: ReadonlyMap<string, number> = initial
  const broken = cold.broken
  let loopProblem: ComboBreak | undefined
  let restartWait = 0
  let loopEnd: number | undefined
  if (loop && !broken && cold.walked.length > 0) {
    // The steady state: passes are repeated until starts and buffs no
    // longer change. A loop with a problem keeps the figures of one pass.
    let pass = cold
    let from: ReadonlyMap<string, number> = initial
    let old: Pass | undefined
    let oldEnd = 0
    for (let n = 1; ; n++) {
      const restart = restartOf(pass)
      if (restart.end === undefined) {
        loopProblem = restart.problem
        break
      }
      const now = pass
      const same =
        old !== undefined &&
        Math.abs(restart.end - oldEnd) < EPSILON &&
        old.walked.every((w, k) => {
          const other = now.walked[k]
          return (
            Math.abs(w.start - other.start) < EPSILON &&
            w.weapon === other.weapon &&
            w.up.size === other.up.size &&
            [...w.up].every((code) => other.up.has(code))
          )
        })
      if (same || n === PASSES) {
        if (restart.problem) loopProblem = restart.problem
        else {
          run = pass
          before = from
          restartWait = restart.wait
          loopEnd = restart.end
          pass.walked[pass.walked.length - 1].use = restart.use
        }
        break
      }
      old = pass
      oldEnd = restart.end
      // The last skill of the pass applies its effects too, and its way
      // out says what the first skill of the next pass begins from.
      const lastWalked = pass.walked[pass.walked.length - 1]
      if (restart.use) apply(started, lastWalked, restart.use)
      if (restart.wait > EPSILON) states?.wait(started)
      for (const [code, at] of started) started.set(code, at - restart.end)
      from = new Map(started)
      pass = walk(
        started,
        sequence[pass.walked[0].i].wait ? undefined : restart.use?.into,
        weaponAfter(restart.use, lastWalked.weapon),
      )
      if (pass.broken) {
        // A later pass starts with more buffs up, so it is faster and
        // reaches a skill before it is ready.
        loopProblem = pass.broken
        break
      }
    }
  }
  const walked = run.walked

  // The steps counted end where the combo breaks; the last one plays in
  // full, so one that cannot moves the end back.
  let lastBreak = broken
  let count = walked.length
  if (loopEnd === undefined) {
    while (count > 0) {
      const last = walked[count - 1]
      const use = source.atEnd(sequence[last.i].skill, last.from)
      if (use !== undefined) {
        last.use = use
        break
      }
      lastBreak ??= { step: last.i + 1, kind: 'last', skill: sequence[last.i].skill }
      count -= 1
    }
  }
  const counted = walked.slice(0, count)
  const lastCounted = counted[counted.length - 1]
  const secondsOf = (w: Walked) => toSeconds(w.use as Use, w.speed)
  const duration = loopEnd ?? (lastCounted ? lastCounted.start + secondsOf(lastCounted) : 0)

  // When each effect was renewed by a counted step, and what is up at the
  // end of the counted steps.
  const renewals = new Map<string, { first: number; last: number }[]>(effects.map((e) => [e.code, []]))
  const atEnd = new Map(before)
  const stepBuffs: Pick<StepResult, 'up' | 'applies' | 'built'>[] = []
  for (const w of counted) {
    const { start, up, use } = w
    if (w.wait > EPSILON) states?.wait(atEnd)
    const upNow = buffsAt(atEnd, start, up)
    const built = states && { up: new Set([...up].filter(isState)), before: states.now(atEnd, start) }
    for (const effect of effects) {
      if (!use?.applies.includes(effect.code)) continue
      const given = use.given?.get(effect.code)
      renewals.get(effect.code)!.push({
        first: start + (given?.first(w.speed) ?? 0) / FRAME_RATE,
        last: start + (given?.last(w.speed) ?? 0) / FRAME_RATE,
      })
    }
    // Its effects, its add-ons and the passives it sets off.
    const applied = use ? apply(atEnd, w, use) : new Set<string>()
    const firstHit = (use?.firstHit?.(w.speed) ?? 0) / FRAME_RATE
    const applies = buffsAt(atEnd, start, applied).map((buff) => {
      const given = use?.given?.get(buff.code)
      const byFirst = buff.code.startsWith(ADD_ON) || rules.startsWithHit(buff.code)
      if (buff.seconds === undefined || (!given && !byFirst)) return buff
      const after = given ? given.first(w.speed) / FRAME_RATE : firstHit
      const last = given ? given.last(w.speed) / FRAME_RATE : firstHit
      return {
        ...buff,
        seconds: exact(buff.seconds - last),
        after,
        ...(last - after > EPSILON && { renewed: last - after }),
      }
    })
    stepBuffs.push({
      up: upNow,
      applies,
      ...(built && { built: { ...built, after: states.now(atEnd, start), ended: new Set([...atEnd.keys()].filter(isState)) } }),
    })
  }
  const endSpeed = speedOf(upAt(atEnd, duration))

  const effectChecks = effects.map((effect): EffectCheck => {
    const times = renewals.get(effect.code)!
    const left = !loop ? options.effectsUp?.[effect.code] : undefined
    const up = left !== undefined && left > 0
    const set = always.has(effect.code) ? { always: true as const } : {}
    if (times.length === 0 && !up) return { code: effect.code, ok: 'always' in set, ...set }
    let longest = 0
    if (loopEnd !== undefined) {
      longest = times[0].first + duration - times[times.length - 1].last
    } else {
      let from = up ? (left as number) - effect.seconds : 0
      for (const { first, last } of times) {
        longest = Math.max(longest, first - from)
        from = last
      }
      longest = Math.max(longest, duration - from)
    }
    for (const [n, { first }] of times.entries()) {
      if (n > 0) longest = Math.max(longest, first - times[n - 1].last)
    }
    const ok = 'always' in set || longest <= effect.seconds + EPSILON
    return { code: effect.code, longest, ok, ...set }
  })

  // Each counted use holds how it ends: cut short by the next counted
  // step, by the loop's first one, or played in full.
  const unseen = counted.filter(({ use }) => use?.unseen).length
  const unsure = counted.filter(({ use }) => use?.unsure).length

  const done = counted.map(({ i, up, use }) =>
    rules.damageWithOwn(sequence[i].skill, use as Use, up, without?.step === i ? without.code : undefined),
  )
  const damages = done.map(({ damage }) => damage)
  const hasFigures = counted.length > 0
  const damage = hasFigures ? damages.reduce((sum, value) => sum + value, 0) : undefined
  const dps = damage !== undefined && duration > 0 ? damage / duration : undefined

  const { inHitPoints } = rules

  // Steps that are counted, but that the game may not let come out: in the
  // first pass of a loop, which starts from nothing, and in one that repeats.
  const usedSkills = new Set(sequence.map(({ skill }) => skill))
  const takesKeys = comesOut ?? ((skill: string) => usedSkills.has(skill))
  const warnings = new Map<number, ComboWarning>()
  const warnOf = (pass: readonly Walked[], repeats: boolean) => {
    // When each skill was last used: in the pass before, for one that repeats.
    const lastUse = new Map<string, number>()
    if (repeats) for (const { i, start } of pass) lastUse.set(keyOf(sequence[i].skill), start - duration)
    for (const [n, w] of pass.entries()) {
      const { skill, wait } = sequence[w.i]
      const before = pass[n - 1] ?? (repeats ? pass[pass.length - 1] : undefined)
      const waited = n > 0 ? w.wait : repeats ? restartWait : 0
      const doubt = rules.doubtOf(
        lastUse,
        {
          skill,
          start: w.start,
          prev: before && { skill: sequence[before.i].skill, from: before.from },
          wait: before !== undefined && wait,
          waited,
          weapon: w.weapon,
        },
        takesKeys,
      )
      // A loop whose last skill leads into its first begins like that: only its first pass has no skill before it.
      const leads = loopEnd !== undefined && n === 0 && !repeats && doubt?.kind === 'first'
      if (doubt && !leads && !warnings.has(w.i)) warnings.set(w.i, { step: w.i + 1, ...doubt })
      lastUse.set(keyOf(skill), w.start)
    }
  }
  if (loopEnd !== undefined) warnOf(cold.walked, false)
  warnOf(counted, loopEnd !== undefined)

  // The first pass of a loop (0059, point 8): nothing is up when it starts,
  // and it has no wait to start again. It is the same steps scored as a
  // combo that does not loop, so its last skill ends as a combo's does.
  let firstPass: ComboResult['firstPass']
  if (loopEnd !== undefined) {
    const { result: once } = score({ ...combo, kind: 'combo' }, data, {
      ...options,
      effectsUp: undefined,
    })
    if (once.dps !== undefined && once.duration !== undefined && once.damage !== undefined) {
      firstPass = {
        dps: once.dps,
        duration: once.duration,
        damage: once.damage,
        ...(once.damagePerSecond !== undefined && { damagePerSecond: once.damagePerSecond }),
        ...(once.passDamage !== undefined && { passDamage: once.passDamage }),
      }
    }
  }

  const byIndex = new Map(counted.map((w, n) => [w.i, n]))
  const timed = new Set(timedAt)
  let sofar = 0
  const steps = sequence.map((step, i): StepResult => {
    const n = byIndex.get(i)
    if (!timed.has(i)) return { skill: step.skill, state: 'no-timings' }
    if (n === undefined) {
      // A step that is not counted has no start: it is timed at the attack
      // speed the counted steps end with.
      const inFull = source.atEnd(step.skill, undefined)
      const next = sequence.slice(i + 1).find((later) => source.hasTime(later.skill))
      const taken =
        next === undefined
          ? inFull
          : next.wait
            ? source.inFull(step.skill, undefined)
            : source.before(step.skill, undefined, next.skill, step.hits, step.way)
      return {
        skill: step.skill,
        state: 'not-counted',
        full: inFull === undefined ? undefined : toSeconds(inFull, endSpeed),
        wouldTake: taken === undefined ? undefined : toSeconds(taken, endSpeed),
      }
    }
    const w = counted[n]
    const use = w.use as Use
    const inFull = source.atEnd(step.skill, w.from)
    const seconds = secondsOf(w)
    const plain = plainOf(step.skill, use, w.up)
    const result: StepResult = {
      skill: step.skill,
      state: 'counted',
      wait: n === 0 && loopEnd !== undefined ? restartWait : w.wait,
      start: w.start,
      cooldowns: w.cooldowns,
      attackSpeed: w.speed,
      bestFrames: use.best,
      frames: use.frames(w.speed),
      seconds,
      full: inFull === undefined ? undefined : toSeconds(inFull, w.speed),
      gain: plain > 0 ? damages[n] / plain - 1 : 0,
      ...(use.hits && {
        hits: { times: use.hits.times(w.speed).map((time) => time / FRAME_RATE), of: use.hits.of },
      }),
      ...(w.from !== undefined && { from: w.from }),
      ...(w.weapon && { weapon: w.weapon }),
      damage: damages[n],
      share: damage ? damages[n] / damage : undefined,
      ...(done[n].gained.size > 0 && { own: [...done[n].gained] }),
      ...stepBuffs[n],
    }
    sofar += damages[n]
    if (dps !== undefined) {
      // A first step cut short at once: no time has passed yet.
      result.dps = seconds > 0 ? damages[n] / seconds : 0
      result.comboDps = w.start + seconds > 0 ? sofar / (w.start + seconds) : 0
    }
    return result
  })

  const result: ComboResult = {
    steps,
    damage,
    duration: hasFigures ? duration : undefined,
    dps,
    timed: true,
    break: lastBreak,
    warnings: [...warnings.values()].sort((a, b) => a.step - b.step),
    counted: counted.length,
    untimed: sequence.length - timedAt.length,
    unseen,
    unsure,
    loopProblem,
    effects: effectChecks,
    ...(rules.player && { player: { totalAp: rules.player.totalAp, zone: rules.player.zone.id, stats: rules.player.stats } }),
    ...(rules.tooWeak && { tooWeak: true as const }),
    ...(inHitPoints(dps) !== undefined && { damagePerSecond: inHitPoints(dps) }),
    ...(inHitPoints(damage) !== undefined && { passDamage: inHitPoints(damage) }),
    ...(firstPass && { firstPass }),
  }
  return { result, ups: sequence.map((_, i) => counted[byIndex.get(i) ?? -1]?.up) }
}
