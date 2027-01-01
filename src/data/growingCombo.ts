// A combo worked out one skill at a time, for the search of comboSearch.ts:
// adding a skill costs the same whatever the length of the combo, where
// `scoreCombo` works out the whole combo again. Every rule and figure is that
// of `rulesOf` (dpsMethod.ts), so both give the same start, damage and
// duration. It is one pass from a cold start; `again` ends it as a loop's does.
import type { BuildStep, Sequence } from './comboBuilder.ts'
import { leftOf, type Left, type Way } from './seq.ts'
import { ON_COOLDOWN } from './classStates.ts'
import type { Weapon } from './gameSkills.ts'
import {
  effectsOf,
  rulesOf,
  weaponAfter,
  type Blow,
  type MethodData,
  type MethodOptions,
  type MethodSource,
  type Use,
} from './dpsMethod.ts'

/** A link counts for the style "Flow sequences" once in so many links (decision 0064, point 4). */
const REPEAT = 8
/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

/** A combo up to one skill, and the combo before it. Never changed once made. */
export type Grown = {
  parent?: Grown
  skill: string
  /** A wait is written before it. */
  wait: boolean
  /** Seconds waited before it: also with none written, for a skill that begins out of a step or a run. */
  waited: number
  /** How the skill before it is left, when that is early for this one (decision 0067). */
  leaves?: Left
  start: number
  speed: number
  from?: string
  /** The weapon in hand when it starts; none for a class and spec with one. */
  weapon?: Weapon
  up: ReadonlySet<string>
  /** When each buff last started, before this skill applies its own. */
  started: ReadonlyMap<string, number>
  lastUse: ReadonlyMap<string, number>
  /** When each skill was first used. */
  firstUse: ReadonlyMap<string, number>
  /** Its first skill: this one, for a combo of one. */
  first: Grown
  /** How long a pass must last at least, for every skill to be ready again in the next one. */
  ready: number
  /** Damage of the skills before it, `%`. */
  before: number
  /** Skills with a time so far, this one too. */
  count: number
  /**
   * Links that are a flow, and the shares of animations saved by cancels,
   * added up. Not a link into a skill that does no damage, nor one that was
   * among the last `REPEAT` links: two quick skills can follow each other for ever.
   */
  flows: number
  saved: number
  /**
   * What the skills before it have given less what they and this one have taken of the state that may never run
   * out: a loop that ends below 0 runs out of it in a later pass. 0 for a class with none.
   */
  balance: number
  /** The combo's duration and damage if it ends here. None: it cannot be the last skill. */
  end?: { duration: number; damage: number }
}

/** One pass of a loop, from a cold start. */
export type Pass = {
  duration: number
  damage: number
  /** As in `Grown`, with the link from the last skill to the first. */
  flows: number
  saved: number
  /** A wait is written before the first skill, which starts it again. */
  wait: boolean
  /** Seconds waited before the first skill starts again, as in `Grown`. */
  waited: number
  /** How the last skill is left, when that is early for the first. */
  leaves?: Left
  /** The weapon in hand when the first skill starts again. */
  weapon?: Weapon
}

export type Grower = {
  /**
   * The combo with one more skill; none when it cannot follow. `leaves`: the
   * last skill so far is left so before it.
   */
  add: (
    combo: Grown | undefined,
    skill: string,
    wait?: boolean,
    leaves?: Left,
  ) => Grown | undefined
  /**
   * The other ways the last skill can be left for `skill`, one for each number of hits.
   * 0 only when it gives a buff that counts without hitting: else it is no
   * more than a free bridge between two skills (decision 0067, point 4).
   * `own`: without those that ask for the other way of playing it, held or tapped.
   */
  leaves: (combo: Grown, skill: string, own?: boolean) => readonly Left[]
  /** The combo with these steps added; none when one cannot follow. A step with no time is left out, as the method does. */
  addAll: (combo: Grown | undefined, steps: readonly BuildStep[]) => Grown | undefined
  /**
   * The combo as one pass of a loop: its last skill leads into its first, or
   * is played in full before a wait. None when the first cannot follow, or
   * a skill is not ready again by then and there is no wait.
   */
  again: (combo: Grown, wait: boolean, leaves?: Left) => Pass | undefined
  /**
   * Whether the game lets the last skill come out (dps-method.md, "What can
   * start a combo" and "Skills that share their keys"). `comesOut`: whether a
   * skill can take its keys at all.
   */
  sound: (combo: Grown, comesOut: (skill: string) => boolean) => boolean
  /** Whether the last skill leaves enough of a state that may never run out (`never_empty`). */
  leavesSpare: (combo: Pick<Grown, 'skill' | 'up'>) => boolean
  /** The same of its first skill, when `pass` starts it again. */
  soundAgain: (combo: Grown, pass: Pass, comesOut: (skill: string) => boolean) => boolean
  /** The codes of the buffs that the last skill applies or renews. */
  applies: (combo: Grown) => readonly string[]
  /** The buffs of the combo that are up when it ends, and when each runs out if nothing renews it. */
  runsOut: (combo: Grown) => { code: string; at: number }[]
  /**
   * When the combo is ready for another skill at the soonest, over the
   * skills it can be followed by with every hit it can land, and its damage by then.
   */
  soonest: (combo: Grown) => { time: number; damage: number }
  /**
   * What the class has built up when the combo is ready for another skill, as the damage it will add
   * once it is used up, so that a combo is not dropped before that (decision 0081). 0 for most classes.
   */
  held: (combo: Grown) => number
  /** The states up when its last skill began and the weapon it leaves, as a text: two combos that differ in it are not the same. */
  states: (combo: Grown) => string
  inHitPoints: (percent: number | undefined) => number | undefined
}

/** What `make` gives for a skill, what it began from and what comes next, made once: a search asks for the same over and over. */
function once<Value>(make: (skill: string, from: string | undefined, next: string) => Value) {
  // Maps in maps, and not one text for the three, which would be made anew each time.
  const bySkill = new Map<string, Map<string | undefined, Map<string, Value>>>()
  return (skill: string, from: string | undefined, next = ''): Value => {
    let byFrom = bySkill.get(skill)
    if (!byFrom) bySkill.set(skill, (byFrom = new Map()))
    let byNext = byFrom.get(from)
    if (!byNext) byFrom.set(from, (byNext = new Map()))
    if (byNext.has(next)) return byNext.get(next) as Value
    const value = make(skill, from, next)
    byNext.set(next, value)
    return value
  }
}

/** The same for `leaves`, with and without the other way of playing the skill. */
function withOwn<Value>(make: (...of: Parameters<MethodSource['leaves']>) => Value) {
  const all = once((skill, from, next) => make(skill, from, next))
  const mine = once((skill, from, next) => make(skill, from, next, true))
  return (...[skill, from, next, own]: Parameters<MethodSource['leaves']>) => (own ? mine : all)(skill, from, next)
}

/** A source that remembers each use and its times. */
function remembering(source: MethodSource): MethodSource {
  const known = (timeOf: (speed: number) => number) => {
    const times = new Map<number, number>()
    return (speed: number) => {
      let time = times.get(speed)
      if (time === undefined) times.set(speed, (time = timeOf(speed)))
      return time
    }
  }
  const timed = (use: Use | undefined): Use | undefined => {
    if (!use) return undefined
    const { blows } = use
    let made: readonly Blow[] | undefined
    return {
      ...use,
      frames: known(use.frames),
      firstHit: use.firstHit && known(use.firstHit),
      ...(blows && { blows: () => (made ??= blows().map((blow) => ({ ...blow, at: known(blow.at) }))) }),
    }
  }
  const before = once((skill, from, next) => timed(source.before(skill, from, next)))
  const early = once((skill, from, next) => {
    const uses = new Map<number, Use | undefined>()
    return (hits: number, way?: Way) => {
      const key = 3 * hits + (way === undefined ? 0 : way === 'held' ? 1 : 2)
      if (!uses.has(key)) uses.set(key, timed(source.before(skill, from, next, hits, way)))
      return uses.get(key)
    }
  })
  const link = once((skill, from, next) => source.link(skill, from, next))
  const behind = once((skill, from, next) => source.behind(skill, from, next))
  const standing = once((next, weapon) => source.behind(undefined, undefined, next, weapon as Weapon | undefined))
  const openAtEnd = once(source.openAtEnd)
  const base = once((skill) => source.base(skill))
  return {
    ...source,
    base: (skill) => base(skill, undefined),
    before: (skill, from, next, hits, way) =>
      hits === undefined ? before(skill, from, next) : early(skill, from, next)(hits, way),
    leaves: withOwn(source.leaves),
    behind: (skill, from, next, weapon) => (skill === undefined ? standing(next, weapon) : behind(skill, from, next)),
    openAtEnd: (skill, from, next) => openAtEnd(skill, from, next),
    inFull: once((skill, from) => timed(source.inFull(skill, from))),
    atEnd: once((skill, from) => timed(source.atEnd(skill, from))),
    link: (skill, from, next, hits, way) =>
      hits === undefined ? link(skill, from, next) : source.link(skill, from, next, hits, way),
  }
}

const NONE: ReadonlyMap<string, number> = new Map()
const NOTHING_SOONER: readonly (readonly [skill: string, seconds: number | undefined])[] = []

/** A combo made by `add`. `lastUse` and what a loop needs are made when they are asked for: most combos of a search are dropped before. */
class Added implements Grown {
  readonly parent: Grown['parent']
  readonly skill: string
  readonly wait: boolean
  readonly waited: number
  readonly leaves: Grown['leaves']
  readonly start: number
  readonly speed: number
  readonly from: Grown['from']
  readonly weapon: Grown['weapon']
  readonly up: Grown['up']
  readonly started: Grown['started']
  readonly before: number
  readonly count: number
  readonly flows: number
  readonly saved: number
  readonly balance: number
  readonly end: Grown['end']
  readonly first: Grown
  /** Its cooldown, seconds. */
  private readonly cooldown: number | undefined
  /** The name its cooldown is kept under. */
  private readonly key: string
  /** It is used on cooldown, which it does not start again. */
  private readonly again: boolean
  /** It never holds up the next pass of a loop, as it can be used on cooldown for as much. */
  private readonly free: boolean
  /** The cooldowns that end sooner by this use: the name each is kept under, and by how many seconds; none: it starts again. */
  private readonly sooner: readonly (readonly [key: string, seconds: number | undefined])[]
  private readonly cooldownOf: (key: string) => number | undefined
  /** A cooldown of the combo ends at another time than its use says. */
  private readonly moved: boolean
  private uses: Map<string, number> | undefined
  private firsts: ReadonlyMap<string, number> | undefined
  private pass: number | undefined

  constructor(
    key: string,
    cooldown: number | undefined,
    of: Omit<Grown, 'lastUse' | 'firstUse' | 'first' | 'ready'>,
    again: boolean,
    free: boolean,
    sooner: Added['sooner'],
    cooldownOf: Added['cooldownOf'],
  ) {
    this.again = again
    this.free = free
    this.sooner = sooner
    this.cooldownOf = cooldownOf
    this.moved = sooner.length > 0 || (of.parent instanceof Added && of.parent.moved)
    this.key = key
    this.cooldown = cooldown
    this.uses = undefined
    this.firsts = undefined
    this.pass = undefined
    this.first = of.parent?.first ?? this
    this.parent = of.parent
    this.skill = of.skill
    this.wait = of.wait
    this.waited = of.waited
    this.leaves = of.leaves
    this.start = of.start
    this.speed = of.speed
    this.from = of.from
    this.weapon = of.weapon
    this.up = of.up
    this.started = of.started
    this.before = of.before
    this.count = of.count
    this.flows = of.flows
    this.saved = of.saved
    this.balance = of.balance
    this.end = of.end
  }

  get lastUse(): ReadonlyMap<string, number> {
    if (this.again && this.parent && this.sooner.length === 0) return this.parent.lastUse
    if (this.uses) return this.uses
    const uses = new Map(this.parent?.lastUse)
    if (!this.again) uses.set(this.key, this.start)
    for (const [key, seconds] of this.sooner) {
      const used = uses.get(key)
      if (used !== undefined) uses.set(key, seconds === undefined ? this.start : used - seconds)
    }
    return (this.uses = uses)
  }

  get firstUse(): ReadonlyMap<string, number> {
    const before = this.parent?.firstUse
    if (this.free) return before ?? NONE
    return (this.firsts ??= before?.has(this.key)
      ? before
      : new Map(before).set(this.key, this.start + this.early()))
  }

  /** What was taken off its cooldown before its first use: it counts for the pass before. */
  private early(): number {
    let seconds = 0
    if (!this.moved) return seconds
    for (let one = this.parent; one instanceof Added && one.moved; one = one.parent) {
      for (const [key, off = 0] of one.sooner) if (key === this.key) seconds += off
    }
    return seconds
  }

  get ready(): number {
    if (this.moved) {
      if (this.pass !== undefined) return this.pass
      let ready = 0
      for (const [key, used] of this.lastUse) {
        const first = this.firstUse.get(key)
        const cooldown = this.cooldownOf(key)
        if (first !== undefined && cooldown !== undefined) ready = Math.max(ready, used + cooldown - first)
      }
      return (this.pass = ready)
    }
    if (this.again) return this.parent?.ready ?? 0
    const first = this.parent?.firstUse.get(this.key)
    // Only the skill used last can move it: its last use is later than before.
    return (this.pass ??= Math.max(
      this.parent?.ready ?? 0,
      this.cooldown === undefined || (this.free && first === undefined)
        ? 0
        : this.start + this.cooldown - (first ?? this.start),
    ))
  }
}

/** Whether `skill` followed the last skill of the combo in one of its last links. */
function repeats(combo: Grown, skill: string): boolean {
  let at: Grown | undefined = combo
  for (let n = 0; n < REPEAT && at?.parent; n++, at = at.parent) {
    if (at.skill === skill && at.parent.skill === combo.skill) return true
  }
  return false
}

/** `skills`: every skill the combo can hold. */
export function growerOf(
  data: MethodData,
  options: MethodOptions,
  skills: readonly string[],
): Grower {
  const source = remembering(data.source)
  const effects = effectsOf(source, skills, options)
  const rules = rulesOf({ ...data, source }, options, effects)
  // What one of each state is worth: the most that a skill gains by using it up, shared out over all it takes.
  const worth = new Map<string, number>()
  for (const { skill, takes, up, start } of rules.states?.spends ?? []) {
    const use = source.atEnd(skill, start)
    if (!use) continue
    const gain = rules.damageOf(skill, use, up) - rules.damageOf(skill, use, new Set())
    const amount = Object.values(takes).reduce((sum, one) => sum + one, 0)
    for (const id of Object.keys(takes)) worth.set(id, Math.max(worth.get(id) ?? 0, gain / amount))
  }

  /** What is up, once for each set of buffs, with what it gives: most combos of a search share it. */
  type Up = {
    up: ReadonlySet<string>
    speed: number
    damages: Map<Use, number>
    /** As the functions `held` and `states` of a combo with it. */
    held: number
    states: string
  }
  const ups = new Map<string, Up>()
  /** The same by the set itself, which most ask with again. */
  const bySet = new WeakMap<ReadonlySet<string>, Up>()
  const upOf = (up: ReadonlySet<string>): Up => {
    let made = bySet.get(up)
    if (!made) bySet.set(up, (made = madeOf(up)))
    return made
  }
  const madeOf = (up: ReadonlySet<string>): Up => {
    let key = ''
    for (const code of up) key += `${code} `
    const known = ups.get(key)
    if (known) return known
    const levels = rules.states?.held(up) ?? []
    const made: Up = {
      up,
      speed: rules.speedOf(up),
      damages: new Map(),
      held: levels.reduce((sum, { id, level }) => sum + level * (worth.get(id) ?? 0), 0),
      states: levels.map(({ id, level }) => `${id}:${level}`).join(' '),
    }
    ups.set(key, made)
    return made
  }
  const damageOf = (skill: string, use: Use, up: ReadonlySet<string>) => {
    const { damages } = upOf(up)
    const known = damages.get(use)
    if (known !== undefined) return known
    const damage = rules.damageOf(skill, use, up)
    damages.set(use, damage)
    return damage
  }

  const counted = new Set(effects.map(({ code }) => code))
  const leaves = withOwn((skill, from, next, own) =>
    source
      .leaves(skill, from, next, own)
      .filter((hits) => {
        if (hits > 0 || rules.states?.givesUnhit(skill)) return true
        // A buff that counts, or an attack that comes only when the skill is left so early.
        const use = source.before(skill, from, next, 0)
        return use !== undefined && (use.base > 0 || use.applies.some((code) => counted.has(code)))
      })
      .map((hits): Left => {
        const way = source.wayOf(skill, from, next, hits)
        return { hits, ...(way && { way }) }
      }),
  )

  /**
   * What a use of the last skill leaves behind it: when each buff last
   * started, and what is up at a moment after it. The skills that can follow
   * a combo share it: most of them follow the same way, and few are kept.
   */
  type After = { started: ReadonlyMap<string, number>; ups: Map<number, Up> }
  const afters = new WeakMap<Grown, Map<string, After>>()
  const gives = new WeakMap<Use, Map<number, string>>()
  /** All that `rules.apply` reads of a use, as a text. */
  const givesOf = (use: Use, speed: number) => {
    let bySpeed = gives.get(use)
    if (!bySpeed) gives.set(use, (bySpeed = new Map()))
    let text = bySpeed.get(speed)
    if (text === undefined) {
      const applies = use.applies.map((code) => `${code}@${use.given?.get(code)?.last(speed) ?? 0}`)
      text = `${use.landed} ${use.landings} ${use.firstHit?.(speed)} ${applies.join(' ')}`
      bySpeed.set(speed, text)
    }
    return text
  }
  const afterOf = (combo: Grown, use: Use): After => {
    let known = afters.get(combo)
    if (!known) afters.set(combo, (known = new Map()))
    const key = givesOf(use, combo.speed)
    let after = known.get(key)
    if (!after) {
      const started = new Map(combo.started)
      rules.apply(started, combo, use)
      known.set(key, (after = { started, ups: new Map() }))
    }
    return after
  }
  /** Before the first skill: what the user set as up already. */
  const atStart = (): After => {
    const started = new Map<string, number>()
    rules.begin(started)
    for (const effect of effects) {
      const left = options.effectsUp?.[effect.code]
      if (left !== undefined && left > 0) started.set(effect.code, left - effect.seconds)
    }
    return { started, ups: new Map() }
  }

  /** What `After` leaves once a wait has ended some of it. */
  const waits = new WeakMap<After, After>()
  const waitedOf = (after: After): After => {
    if (!rules.states) return after
    let known = waits.get(after)
    if (!known) {
      const started = new Map(after.started)
      rules.states.wait(started)
      waits.set(after, (known = { started, ups: new Map() }))
    }
    return known
  }
  /** What is up at `start`, after the use before it, and a wait or none. */
  const upAfter = (combo: Grown | undefined, use: Use | undefined, start: number, waited: boolean) => {
    const plain = combo && use ? afterOf(combo, use) : atStart()
    const after = waited ? waitedOf(plain) : plain
    let then = after.ups.get(start)
    if (!then) after.ups.set(start, (then = upOf(rules.upAt(after.started, start))))
    return { ...then, started: after.started }
  }

  /** The balance of the combo once its last skill is used like this. The cost of that skill counts already. */
  const balanceOf = (combo: Grown | undefined, use: Use | undefined) => {
    const of = rules.states?.balance
    return of && combo && use ? combo.balance + of(combo.skill, use.landings ?? 0) - of(combo.skill, 0) : 0
  }

  const add: Grower['add'] = (combo, skill, wait = false, left) => {
    const prev = combo && {
      skill: combo.skill,
      start: combo.start,
      speed: combo.speed,
      from: combo.from,
      weapon: combo.weapon,
      hits: left?.hits,
      way: left?.way,
    }
    const next = rules.follow(combo?.lastUse ?? new Map(), prev, { skill, wait }, undefined, (use, start, waited) =>
      upAfter(combo, use, start, waited).up,
    )
    if ('broken' in next) return undefined
    const { use, start, from, weapon } = next
    const before = combo && use ? combo.before + damageOf(combo.skill, use, combo.up) : 0
    const { started, up: plainly, speed } = upAfter(combo, use, start, next.wait > EPSILON)
    const again = next.again === true
    const up = again ? upOf(new Set([...plainly, ON_COOLDOWN])).up : plainly
    const free = again || rules.states?.onCooldown(skill, up) === 'either'
    const counts = combo && !wait && next.wait === 0 && (source.base(skill) ?? 0) > 0 && !repeats(combo, skill)
    const link = counts ? source.link(combo.skill, combo.from, skill, left?.hits, left?.way) : undefined
    const last = source.atEnd(skill, from)
    const direct = next.wait > EPSILON ? undefined : combo?.skill
    const sooner = (rules.states?.shortens(skill, direct) ?? NOTHING_SOONER).map(
      ([one, seconds]) => [rules.keyOf(one), seconds] as const,
    )
    return new Added(rules.keyOf(skill), rules.cooldownOf(rules.keyOf(skill)), {
      parent: combo,
      skill,
      wait,
      waited: next.wait,
      leaves: left,
      start,
      speed,
      from,
      weapon,
      up,
      started,
      before,
      count: (combo?.count ?? 0) + 1,
      flows: (combo?.flows ?? 0) + (link?.flow ? 1 : 0),
      saved: (combo?.saved ?? 0) + (link?.saves ?? 0),
      balance: balanceOf(combo, use) + (rules.states?.balance?.(skill, 0) ?? 0),
      end: last && {
        duration: start + rules.toSeconds(last, speed),
        damage: before + damageOf(skill, last, up),
      },
    }, again, free, sooner, rules.cooldownOf)
  }

  const again: Grower['again'] = (combo, wait, left) => {
    const { skill: first } = combo.first
    if (source.entryBreak(first, combo.skill, wait)) return undefined
    const { use, least } = rules.leading(
      { skill: combo.skill, from: combo.from, weapon: combo.weapon, hits: left?.hits, way: left?.way },
      first,
      wait,
    )
    if (!use) return undefined
    if (rules.states?.notClosed(afterOf(combo, use).started.keys())) return undefined
    if (balanceOf(combo, use) < 0) return undefined
    const end = combo.start + rules.toSeconds(use, combo.speed) + least
    if (!wait && end < combo.ready - EPSILON) return undefined
    const counts = !wait && least === 0 && (source.base(first) ?? 0) > 0 && !repeats(combo, first)
    const link = counts ? source.link(combo.skill, combo.from, first, left?.hits, left?.way) : undefined
    return {
      duration: Math.max(end, combo.ready),
      damage: combo.before + damageOf(combo.skill, use, combo.up),
      flows: combo.flows + (link?.flow ? 1 : 0),
      saved: combo.saved + (link?.saves ?? 0),
      wait,
      waited: least + Math.max(0, combo.ready - end),
      ...(left !== undefined && { leaves: left }),
      weapon: weaponAfter(use, combo.weapon),
    }
  }

  /**
   * Whether every skill of the next pass has its weapon after a wait, when that pass begins with this one:
   * its first skills may give back the one they were used with, and that can be another than in the first pass.
   */
  const keepsWeapon = (combo: Grown, weapon: Weapon | undefined): boolean => {
    if (!weapon || weapon === combo.first.weapon) return true
    const steps: Grown[] = []
    for (let at: Grown | undefined = combo; at; at = at.parent) steps.push(at)
    let now: Weapon | undefined = weapon
    for (const step of steps.reverse()) {
      if (now === step.weapon) return true
      const { parent, skill, waited, wait } = step
      if (parent && (wait || waited > EPSILON) && now && source.weapons?.needed(skill, now)) return false
      const then = steps[steps.indexOf(step) + 1]
      if (!then) return true
      const use = then.wait || then.waited > EPSILON
        ? source.inFull(skill, step.from)
        : source.before(skill, step.from, then.skill, then.leaves?.hits, then.leaves?.way)
      now = weaponAfter(use, now)
    }
    return true
  }

  const nothing: ReadonlyMap<string, number> = new Map()
  const sound: Grower['sound'] = ({ parent, skill, start, wait, waited, weapon }, comesOut) =>
    rules.doubtOf(
      parent?.lastUse ?? nothing,
      { skill, start, prev: parent, wait, waited, weapon },
      comesOut,
    ) === undefined
  const soundAgain: Grower['soundAgain'] = (combo, { duration, wait, waited, weapon }, comesOut) =>
    rules.doubtOf(
      combo.lastUse,
      { skill: combo.first.skill, start: duration, prev: combo, wait, waited, weapon },
      comesOut,
    ) === undefined && keepsWeapon(combo, weapon)

  const ways = new Map<string, Use | undefined>()
  /** The way out that lands the most, and of those the soonest. */
  const wayOf = ({ skill, from, speed }: Grown) => {
    const key = `${skill}|${from ?? ''}|${speed}`
    if (ways.has(key)) return ways.get(key)
    let best: Use | undefined
    for (const next of skills) {
      const use = source.before(skill, from, next)
      if (!use) continue
      const more = best ? use.base - best.base : 1
      if (more > 0 || (more === 0 && use.frames(speed) < best!.frames(speed))) best = use
    }
    best ??= source.atEnd(skill, from)
    ways.set(key, best)
    return best
  }

  return {
    add,
    again,
    held: (combo) => {
      if (worth.size === 0) return 0
      const way = wayOf(combo)
      if (!way) return 0
      return upAfter(combo, way, combo.start + rules.toSeconds(way, combo.speed), false).held
    },
    states: ({ up, skill, from, weapon }) =>
      `${rules.states ? upOf(up).states : ''} ${weaponAfter(source.atEnd(skill, from), weapon) ?? ''}`,
    sound,
    leavesSpare: ({ skill, up }) => rules.states?.empties(skill, up, true) === undefined,
    soundAgain,
    leaves: (combo, skill, own) => leaves(combo.skill, combo.from, skill, own),
    addAll: (combo, steps) => {
      let grown = combo
      let left: Left | undefined
      for (const step of steps) {
        const { skill, wait } = step
        if (!source.hasTime(skill)) continue
        grown = add(grown, skill, wait && grown !== undefined, left)
        if (!grown) return undefined
        left = leftOf(step)
      }
      return grown
    },
    applies: (combo) => {
      const use = source.atEnd(combo.skill, combo.from)
      return use ? [...rules.apply(new Map(combo.started), combo, use)] : []
    },
    runsOut: (combo) => {
      const use = source.atEnd(combo.skill, combo.from)
      if (!use || !combo.end) return []
      const started = new Map(combo.started)
      rules.apply(started, combo, use)
      const at = combo.end.duration
      return rules
        .buffsAt(started, at, rules.upAt(started, at))
        .flatMap(({ code, seconds }) => (seconds === undefined ? [] : [{ code, at: at + seconds }]))
    },
    soonest: (combo) => {
      const way = wayOf(combo)
      return way
        ? {
            time: combo.start + rules.toSeconds(way, combo.speed),
            damage: combo.before + damageOf(combo.skill, way, combo.up),
          }
        : { time: combo.start, damage: combo.before }
    },
    inHitPoints: rules.inHitPoints,
  }
}

/**
 * The steps of a grown combo after `since`, first to last, and how the
 * last skill of `since` is left before them, when that is early.
 */
export function sequenceOf(combo: Grown | undefined, since?: Grown): Sequence {
  const steps: BuildStep[] = []
  let leaves: Left | undefined
  for (let at = combo; at && at !== since; at = at.parent) {
    steps.push({ skill: at.skill, wait: at.wait, ...leaves })
    leaves = at.leaves
  }
  return { steps: steps.reverse(), ...(leaves !== undefined && { leaves }) }
}
