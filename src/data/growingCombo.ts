// A combo worked out one skill at a time, for the search of comboSearch.ts:
// adding a skill costs the same whatever the length of the combo, where
// `scoreCombo` works out the whole combo again. Every rule and figure is that
// of `rulesOf` (dpsMethod.ts), so both give the same start, damage and
// duration. Never a loop.
import type { BuildStep } from './comboBuilder.ts'
import {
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
  /** The combo with one more skill; none when it cannot follow. */
  add: (combo: Grown | undefined, skill: string, wait?: boolean) => Grown | undefined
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
  const timed = (use: Use | undefined): Use | undefined => {
    if (!use) return undefined
    const times = new Map<number, number>()
    return {
      ...use,
      frames: (speed) => {
        const known = times.get(speed)
        if (known !== undefined) return known
        const frames = use.frames(speed)
        times.set(speed, frames)
        return frames
      },
    }
  }
  return {
    ...source,
    before: once((skill, from, next) => timed(source.before(skill, from, next))),
    inFull: once((skill, from) => timed(source.inFull(skill, from))),
    atEnd: once((skill, from) => timed(source.atEnd(skill, from))),
    link: once(source.link),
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
  const rules = rulesOf({ ...data, source }, options, source.effects(skills))
  const effects = source.effects(skills)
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

  const add: Grower['add'] = (combo, skill, wait = false) => {
    const next = rules.follow(combo?.lastUse ?? new Map(), combo, { skill, wait })
    if ('broken' in next) return undefined
    const { use, start, from } = next
    const started = new Map(combo?.started)
    let before = combo?.before ?? 0
    if (combo && use) {
      rules.apply(started, combo.start, use, combo.skill)
      before += damageOf(combo.skill, use, combo.up)
    } else if (!combo) {
      for (const effect of effects) {
        const left = options.effectsUp?.[effect.code]
        if (left !== undefined && left > 0) started.set(effect.code, left - effect.seconds)
      }
    }
    const { up, speed } = upOf(rules.upAt(started, start))
    const lastUse = new Map(combo?.lastUse)
    lastUse.set(rules.keyOf(skill), start)
    const counts = combo && !wait && (source.base(skill) ?? 0) > 0 && !repeats(combo, skill)
    const link = counts ? source.link(combo.skill, combo.from, skill) : undefined
    const last = source.atEnd(skill, from)
    return {
      parent: combo,
      skill,
      wait,
      waited: next.wait,
      start,
      speed,
      from,
      up,
      started,
      lastUse,
      before,
      count: (combo?.count ?? 0) + 1,
      flows: (combo?.flows ?? 0) + (link?.flow ? 1 : 0),
      saved: (combo?.saved ?? 0) + (link?.saves ?? 0),
      end: last && {
        duration: start + rules.toSeconds(last, speed),
        damage: before + damageOf(skill, last, up),
      },
    }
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
    addAll: (combo, steps) => {
      let grown = combo
      for (const { skill, wait } of steps) {
        if (!source.hasTime(skill)) continue
        grown = add(grown, skill, wait && grown !== undefined)
        if (!grown) return undefined
      }
      return grown
    },
    applies: (combo) => {
      const use = source.atEnd(combo.skill, combo.from)
      return use ? [...rules.apply(new Map(combo.started), combo.start, use, combo.skill)] : []
    },
    runsOut: (combo) => {
      const use = source.atEnd(combo.skill, combo.from)
      if (!use || !combo.end) return []
      const started = new Map(combo.started)
      rules.apply(started, combo.start, use, combo.skill)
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

/** The steps of a grown combo after `since`, first to last. */
export function stepsOf(combo: Grown | undefined, since?: Grown): BuildStep[] {
  const steps: BuildStep[] = []
  for (let at = combo; at && at !== since; at = at.parent) steps.push({ skill: at.skill, wait: at.wait })
  return steps.reverse()
}
