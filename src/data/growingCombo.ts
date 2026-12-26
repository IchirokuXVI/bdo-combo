// A combo worked out one skill at a time, for the search of comboSearch.ts:
// adding a skill costs the same whatever the length of the combo, where
// `scoreCombo` works out the whole combo again. Every rule and figure is that
// of `rulesOf` (dpsMethod.ts), so both give the same start, damage and
// duration. Never a loop.
import type { BuildStep, Sequence } from './comboBuilder.ts'
import {
  effectsOf,
  rulesOf,
  type MethodData,
  type MethodOptions,
  type MethodSource,
  type Use,
} from './dpsMethod.ts'

/** A link counts for the style "Flow sequences" once in so many links (decision 0064, point 4). */
const REPEAT = 8

/** A combo up to one skill, and the combo before it. Never changed once made. */
export type Grown = {
  parent?: Grown
  skill: string
  /** A wait comes before it. */
  wait: boolean
  /** Seconds of that wait. */
  waited: number
  /** The hits the skill before it lands, when it is left early for this one (decision 0067). */
  leaves?: number
  start: number
  speed: number
  from?: string
  up: ReadonlySet<string>
  /** When each buff last started, before this skill applies its own. */
  started: ReadonlyMap<string, number>
  lastUse: ReadonlyMap<string, number>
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
  /** The combo's duration and damage if it ends here. None: it cannot be the last skill. */
  end?: { duration: number; damage: number }
}

export type Grower = {
  /**
   * The combo with one more skill; none when it cannot follow. `leaves`: the
   * last skill so far lands only that many hits before it.
   */
  add: (
    combo: Grown | undefined,
    skill: string,
    wait?: boolean,
    leaves?: number,
  ) => Grown | undefined
  /**
   * The other numbers of hits the last skill can be left after for `skill`.
   * 0 only when it gives a buff that counts without hitting: else it is no
   * more than a free bridge between two skills (decision 0067, point 4).
   */
  leaves: (combo: Grown, skill: string) => readonly number[]
  /** The combo with these steps added; none when one cannot follow. A step with no time is left out, as the method does. */
  addAll: (combo: Grown | undefined, steps: readonly BuildStep[]) => Grown | undefined
  /** The codes of the buffs that the last skill applies or renews. */
  applies: (combo: Grown) => readonly string[]
  /** The buffs of the combo that are up when it ends, and when each runs out if nothing renews it. */
  runsOut: (combo: Grown) => { code: string; at: number }[]
  /**
   * When the combo is ready for another skill at the soonest, over the
   * skills it can be followed by with every hit it can land, and its damage by then.
   */
  soonest: (combo: Grown) => { time: number; damage: number }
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
  const timed = (use: Use | undefined): Use | undefined =>
    use && { ...use, frames: known(use.frames), firstHit: use.firstHit && known(use.firstHit) }
  const before = once((skill, from, next) => timed(source.before(skill, from, next)))
  const early = once((skill, from, next) => {
    const uses = new Map<number, Use | undefined>()
    return (hits: number) => {
      if (!uses.has(hits)) uses.set(hits, timed(source.before(skill, from, next, hits)))
      return uses.get(hits)
    }
  })
  const link = once((skill, from, next) => source.link(skill, from, next))
  const base = once((skill) => source.base(skill))
  return {
    ...source,
    base: (skill) => base(skill, undefined),
    before: (skill, from, next, hits) =>
      hits === undefined ? before(skill, from, next) : early(skill, from, next)(hits),
    leaves: once(source.leaves),
    inFull: once((skill, from) => timed(source.inFull(skill, from))),
    atEnd: once((skill, from) => timed(source.atEnd(skill, from))),
    link: (skill, from, next, hits) =>
      hits === undefined ? link(skill, from, next) : source.link(skill, from, next, hits),
  }
}

/** A combo made by `add`. `lastUse` is made when it is asked for: most combos of a search are dropped before. */
class Added implements Grown {
  readonly parent: Grown['parent']
  readonly skill: string
  readonly wait: boolean
  readonly waited: number
  readonly leaves: Grown['leaves']
  readonly start: number
  readonly speed: number
  readonly from: Grown['from']
  readonly up: Grown['up']
  readonly started: Grown['started']
  readonly before: number
  readonly count: number
  readonly flows: number
  readonly saved: number
  readonly end: Grown['end']
  /** The name its cooldown is kept under. */
  private readonly key: string
  private uses: Map<string, number> | undefined

  constructor(key: string, of: Omit<Grown, 'lastUse'>) {
    this.key = key
    this.uses = undefined
    this.parent = of.parent
    this.skill = of.skill
    this.wait = of.wait
    this.waited = of.waited
    this.leaves = of.leaves
    this.start = of.start
    this.speed = of.speed
    this.from = of.from
    this.up = of.up
    this.started = of.started
    this.before = of.before
    this.count = of.count
    this.flows = of.flows
    this.saved = of.saved
    this.end = of.end
  }

  get lastUse(): ReadonlyMap<string, number> {
    return (this.uses ??= new Map(this.parent?.lastUse).set(this.key, this.start))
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
  /** What is up, once for each set of buffs, with what it gives: most combos of a search share it. */
  type Up = { up: ReadonlySet<string>; speed: number; damages: Map<Use, number> }
  const ups = new Map<string, Up>()
  const upOf = (up: ReadonlySet<string>): Up => {
    let key = ''
    for (const code of up) key += `${code} `
    const known = ups.get(key)
    if (known) return known
    const made = { up, speed: rules.speedOf(up), damages: new Map<Use, number>() }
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
  const leaves = once((skill, from, next) =>
    source
      .leaves(skill, from, next)
      .filter(
        (hits) =>
          hits > 0 || source.before(skill, from, next, 0)?.applies.some((code) => counted.has(code)),
      ),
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
      text = `${use.landed} ${use.firstHit?.(speed)} ${use.applies.join(' ')}`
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
    for (const effect of effects) {
      const left = options.effectsUp?.[effect.code]
      if (left !== undefined && left > 0) started.set(effect.code, left - effect.seconds)
    }
    return { started, ups: new Map() }
  }

  const add: Grower['add'] = (combo, skill, wait = false, left) => {
    const prev = combo && {
      skill: combo.skill,
      start: combo.start,
      speed: combo.speed,
      from: combo.from,
      hits: left,
    }
    const next = rules.follow(combo?.lastUse ?? new Map(), prev, { skill, wait })
    if ('broken' in next) return undefined
    const { use, start, from } = next
    const { started, ups: known } = combo && use ? afterOf(combo, use) : atStart()
    const before = combo && use ? combo.before + damageOf(combo.skill, use, combo.up) : 0
    let then = known.get(start)
    if (!then) known.set(start, (then = upOf(rules.upAt(started, start))))
    const { up, speed } = then
    const counts = combo && !wait && (source.base(skill) ?? 0) > 0 && !repeats(combo, skill)
    const link = counts ? source.link(combo.skill, combo.from, skill, left) : undefined
    const last = source.atEnd(skill, from)
    return new Added(rules.keyOf(skill), {
      parent: combo,
      skill,
      wait,
      waited: next.wait,
      leaves: left,
      start,
      speed,
      from,
      up,
      started,
      before,
      count: (combo?.count ?? 0) + 1,
      flows: (combo?.flows ?? 0) + (link?.flow ? 1 : 0),
      saved: (combo?.saved ?? 0) + (link?.saves ?? 0),
      end: last && {
        duration: start + rules.toSeconds(last, speed),
        damage: before + damageOf(skill, last, up),
      },
    })
  }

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
    leaves: (combo, skill) => leaves(combo.skill, combo.from, skill),
    addAll: (combo, steps) => {
      let grown = combo
      let left: number | undefined
      for (const { skill, wait, hits } of steps) {
        if (!source.hasTime(skill)) continue
        grown = add(grown, skill, wait && grown !== undefined, left)
        if (!grown) return undefined
        left = hits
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
 * The steps of a grown combo after `since`, first to last, and the hits the
 * last skill of `since` lands before them, when it is left early.
 */
export function sequenceOf(combo: Grown | undefined, since?: Grown): Sequence {
  const steps: BuildStep[] = []
  let leaves: number | undefined
  for (let at = combo; at && at !== since; at = at.parent) {
    steps.push({ skill: at.skill, wait: at.wait, ...(leaves !== undefined && { hits: leaves }) })
    leaves = at.leaves
  }
  return { steps: steps.reverse(), ...(leaves !== undefined && { leaves }) }
}
