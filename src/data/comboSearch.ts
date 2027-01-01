// The combo generator and the suggestions of the combo builder (decision
// 0064): one search that adds skills to a combo as the builder does, and
// keeps the best combos at every moment. Plain functions with no screen; a
// page runs them in a worker, since a whole combo can take seconds.
//
// The search does a fixed amount of work and never stops after a time, so the
// same settings give the same result on every computer. It finds a very good
// combo; it cannot prove the best.
import {
  addSequence,
  keepHits,
  placeWaits,
  scoreBuilding,
  type BuildStep,
  type Pick,
  type Sequence,
} from './comboBuilder.ts'
import {
  FRAME_RATE,
  type ComboResult,
  type ComboWarning,
  type MethodData,
  type MethodOptions,
} from './dpsMethod.ts'
import { leftOf, type Left } from './seq.ts'
import { growerOf, sequenceOf, type Grower, type Grown, type Pass } from './growingCombo.ts'

/** "Most damage", "Flow sequences" and "Low APM". */
export type Style = 'most-damage' | 'flow' | 'low-apm'

type Worth = {
  /** For each skill used. */
  press: number
  /** For each link that is a flow. */
  flow: number
  /** For the whole animation of a skill cut off by a cancel; a part of it counts as much less. */
  cancel: number
}

/**
 * What a style adds to the damage of a combo, in seconds of the damage a
 * Most damage combo does (decision 0064, point 4). So one number fits every
 * class.
 */
export const STYLE_WORTH: Readonly<Record<Style, Worth>> = {
  'most-damage': { press: 0, flow: 0, cancel: 0 },
  'low-apm': { press: -0.15, flow: 0, cancel: 0 },
  flow: { press: 0, flow: 0.15, cancel: 0.1 },
}

/** The longest generated combo, seconds. */
export const LONGEST = 30
/** The longest pass of a generated loop, seconds (decision 0074, point 1). */
export const LONGEST_LOOP = 40
/** Seconds the suggestions look ahead. */
export const LOOK_AHEAD = 4
/** The most suggestions, and the most skills of the sequence of one. */
const ROWS = 5
const SEQUENCE = 4
/** The most generated combos. */
const RESULTS = 3
/** A combo that ends "after 10 s" lasts at most that, and at least this share of it. */
const NEAR = 0.95
/** A style keeps at least this share of the damage a second of the best Most damage combo, when it can. */
const LEAST = 0.85
/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

/**
 * The combos kept at each moment: in all, and with the same last skill. A
 * moment is so many seconds: combos are compared with those that are ready for
 * the next skill in the same one.
 */
type Width = { kept: number; same: number; moment: number }
const GENERATE: Width = { kept: 60, same: 10, moment: 0.05 }
/** For the second and the third combo. */
const OTHERS: Width = { kept: 15, same: 4, moment: 0.05 }
/** To rank the skills of the open choices. */
const LIGHT: Width = { kept: 12, same: 4, moment: 0.05 }
/** The skills of the open choices that get a full search after that. */
const FULL_LOOKS = 4
/** For the damage a second a style is counted in, and to compare a style with. */
const REFERENCE: Width = { kept: 25, same: 6, moment: 0.05 }
/** The same for loops, whose passes are longer: twice the moment takes half the time, and finds loops as good. */
const LOOP_MOMENT = 0.1
const GENERATE_LOOP: LoopWidth = { kept: 80, same: 12, moment: LOOP_MOMENT, hold: 80 }
/**
 * Of the loops with the best estimates, how many that hold are scored: the best
 * is among the first ones. Enough for the narrower searches.
 */
const HOLD = 40
type LoopWidth = Width & { hold: number }

/**
 * The most loops of a search that are scored: those with the best estimates. The
 * estimate is of a pass from a cold start; only the score of the repeating
 * pass decides (decision 0074, point 7).
 */
const SCORED = 300

/** With no loop found, the shortest longest pass tried in its place, in seconds. */
const SHORTEST_TRY = 5

/** What the suggestions and the generator both need. */
export type SearchInput = {
  /** The combo in the builder; none to generate from nothing. */
  steps: readonly BuildStep[]
  /** Every skill the class can use. Those with no time are never chosen. */
  skills: readonly string[]
  /** "Allow waits". Flow sequences never has any. */
  waits: boolean
  style: Style
  /** The skill codes the user excludes (`excludedSkills`). */
  excluded: ReadonlySet<string>
  /**
   * "Cancels before the first hit": skills may be left with no hit landed,
   * for a buff they give without hitting (decision 0067, point 4). Low APM
   * never does. Left out: off.
   */
  noHits?: boolean
  data: MethodData
  /** The options of the figures the builder shows (`buildingOptions`). */
  options: MethodOptions
}

/** Where a generated combo ends. Both count the whole combo, with the steps it starts from. */
export type End =
  | { kind: 'time'; seconds: number }
  /** At a total damage in hit points, or when a monster with that HP dies. */
  | { kind: 'damage'; hitPoints: number }
  /** It never does: a loop whose passes last at most that (decision 0074). */
  | { kind: 'loop'; seconds: number }

type Search = {
  grower: Grower
  /** For each skill of a choice, the others: a combo with one of them cannot have it (decision 0066). */
  apart: ReadonlyMap<string, readonly string[]>
  /** The skills that the steps the search starts from leave out, also through a step with no time. */
  barred: ReadonlySet<string>
  /** The skills it may add. */
  skills: readonly string[]
  waits: boolean
  /** Whether a skill that begins out of a step or a run may follow one that does not lead into it: it takes a short wait. */
  moves: boolean
  /** Whether a skill can take the keys of another one, whatever the combo holds: not one the user excludes. */
  learned: (skill: string) => boolean
  /** Whether a skill may be left after some of its hits: `no-hits` also after none. */
  early?: 'hits' | 'no-hits'
  /** Whether a skill may also be played the other way, its key held or not. */
  bothWays?: boolean
  worth: Worth
  /** The damage a second that `worth` is counted in. */
  rate: number
}

/** The seconds a style gives a combo for what it has over `since`. */
const styled = ({ worth }: Search, combo: Grown, since?: Grown) =>
  worth.press * (combo.count - (since?.count ?? 0)) +
  worth.flow * (combo.flows - (since?.flows ?? 0)) +
  worth.cancel * (combo.saved - (since?.saved ?? 0))

/**
 * Whether a skill can come out in place of another one with the same keys in
 * this combo: the character has it, so the combo uses no other skill of its choice.
 */
const comesOut =
  ({ learned, apart }: Search, combo: Grown) =>
  (skill: string) =>
    learned(skill) && !apart.get(skill)?.some((other) => combo.lastUse.has(other))

/** The combo when the game lets its last skill come out there and it uses nothing up that must last, else none. */
const sound = (search: Search, combo: Grown | undefined) =>
  combo && search.grower.leavesSpare(combo) && (search.moves || combo.wait || combo.waited === 0) && search.grower.sound(combo, comesOut(search, combo))
    ? combo
    : undefined

/** The combo with one more skill, with a wait before it where one is needed and allowed. */
function next(search: Search, combo: Grown | undefined, skill: string) {
  const { grower, waits, apart, barred } = search
  if (barred.has(skill) || apart.get(skill)?.some((other) => combo?.lastUse.has(other))) return undefined
  const grown = grower.add(combo, skill)
  if (grown) return sound(search, grown)
  return waits && combo ? sound(search, grower.add(combo, skill, true)) : undefined
}

/** The combo with one more skill, once for each other way its last skill can be left. */
function nextEarly(search: Search, combo: Grown, skill: string): Grown[] {
  const { grower, apart, barred, early, bothWays } = search
  if (!early || barred.has(skill)) return []
  if (apart.get(skill)?.some((other) => combo.lastUse.has(other))) return []
  return grower.leaves(combo, skill, !bothWays).flatMap((left) => {
    if (left.hits === 0 && early !== 'no-hits') return []
    return sound(search, grower.add(combo, skill, false, left)) ?? []
  })
}

/** The combo with all of these added; none when one cannot follow. */
function nextAll(search: Search, combo: Grown | undefined, { steps, leaves }: Sequence) {
  let grown = combo
  let left = leaves
  for (const step of steps) {
    const { skill } = step
    const early =
      left !== undefined && grown && !search.barred.has(skill)
        ? sound(search, search.grower.add(grown, skill, false, left))
        : undefined
    grown = early ?? next(search, grown, skill)
    if (!grown) return undefined
    left = leftOf(step)
  }
  return grown
}

const plainSteps = (skills: readonly string[]): Sequence => ({
  steps: skills.map((skill) => ({ skill, wait: false })),
})

/** A combo the search starts from. `group`: its combos are kept apart from those of the other groups. */
type Root = { combo: Grown; group: number }

/**
 * Adds skills to `roots` until `until` seconds, and gives each combo to
 * `found`, which says whether to go on from it. `width` counts for each
 * group.
 */
function explore(
  search: Search,
  roots: readonly Root[],
  since: Grown | undefined,
  until: number,
  width: Width,
  found: (combo: Grown, group: number) => boolean,
  onProgress?: (share: number) => void,
) {
  if (roots.length === 0) return
  type Entry = Root & { value: number }
  const moments: (Entry[] | undefined)[] = []
  // The same for every group, so that a group gets the same result whatever others are looked at with it.
  const from = since?.start ?? 0
  const place = (combo: Grown, group: number, earliest: number) => {
    const { time, damage } = search.grower.soonest(combo)
    // Always a later moment than the combo it comes from, so that skills that take no time end too.
    const at = Math.max(earliest, Math.floor((time - from) / width.moment))
    const worth = damage + search.grower.held(combo) + search.rate * styled(search, combo, since)
    const value = worth / Math.max(time, width.moment)
    ;(moments[at] ??= []).push({ combo, group, value })
  }
  for (const { combo, group } of roots) if (found(combo, group)) place(combo, group, 0)
  for (let at = 0; at < moments.length; at++) {
    const here = moments[at]
    if (!here) continue
    moments[at] = undefined
    here.sort((a, b) => b.value - a.value)
    const kept = new Map<number, number>()
    const ofLast = new Map<string, number>()
    const seen = new Set<string>()
    for (const { combo, group } of here) {
      const inGroup = kept.get(group) ?? 0
      const last = `${group} ${combo.skill}`
      const withLast = ofLast.get(last) ?? 0
      if (inGroup === width.kept || withLast === width.same) continue
      // The same skills in another order, with the same last one: the better order is enough,
      // unless the class has built up something else (decision 0081).
      const key = `${last} ${combo.count} ${[...combo.lastUse.keys()].sort().join(' ')} ${search.grower.states(combo)}`
      if (seen.has(key)) continue
      seen.add(key)
      kept.set(group, inGroup + 1)
      ofLast.set(last, withLast + 1)
      const goOn = (grown: Grown) => {
        if (grown.start < until - EPSILON && found(grown, group)) place(grown, group, at + 1)
      }
      for (const skill of search.skills) {
        const grown = next(search, combo, skill)
        if (grown) goOn(grown)
        if (search.early) nextEarly(search, combo, skill).forEach(goOn)
      }
    }
    onProgress?.(Math.min(1, (at * width.moment) / (until - from)))
  }
}

/** For each skill of a choice, the others of it. */
const othersOf = (choices: MethodData['source']['choices']) =>
  new Map(choices.flatMap((choice) => choice.map((skill) => [skill, choice.filter((one) => one !== skill)])))

/** What a search is made with, and the combo it starts from. `grey`: a step of that combo breaks. */
function prepare(
  { steps, skills, waits, style, excluded, noHits, data, options }: SearchInput,
  { early = false, bothWays = false, loop = false } = {},
) {
  const timed = skills.filter((skill) => data.source.hasTime(skill))
  const all = [...new Set([...timed, ...steps.map(({ skill }) => skill)])]
  // Nothing is up already when a loop starts: its passes go on for ever.
  const grower = growerOf(data, loop ? { ...options, effectsUp: undefined } : options, all)
  const apart = othersOf(data.source.choices)
  const barred = new Set(steps.flatMap(({ skill }) => apart.get(skill) ?? []))
  const search: Search = {
    grower,
    apart,
    barred,
    skills: timed.filter(
      (skill) => !excluded.has(skill) && !barred.has(skill) && !data.source.leftOut(skill, style),
    ),
    waits: waits && style !== 'flow',
    moves: style !== 'flow',
    learned: (skill) => !excluded.has(skill) && !barred.has(skill),
    early: !early ? undefined : noHits && style !== 'low-apm' ? 'no-hits' : 'hits',
    bothWays,
    worth: STYLE_WORTH[style],
    rate: 0,
  }
  const base = grower.addAll(undefined, steps)
  // One that only cannot be the last skill is grey until a skill follows.
  const some = steps.some(({ skill }) => data.source.hasTime(skill))
  return { search, timed, base, grey: some && !base }
}

/** The first skill of each combo, or the first after `base`. */
const firsts = (search: Search, base: Grown | undefined): Root[] =>
  base
    ? [{ combo: base, group: 0 }]
    : search.skills.flatMap((skill) => {
        const combo = next(search, undefined, skill)
        return combo ? [{ combo, group: 0 }] : []
      })

/** The same search with no style: only damage counts. */
const plain = (search: Search): Search => ({ ...search, worth: STYLE_WORTH['most-damage'], rate: 0 })

export type Generated = {
  steps: BuildStep[]
  /** What the builder shows once the combo is used. */
  result: ComboResult
  /** Skills with a time, each second. */
  skillsPerSecond: number
  /** Links that are a flow. */
  flows: number
  /** The share of the damage a second it gives up against the best Most damage combo found; 0 for none. */
  givesUp: number
}

/** Why there is no combo. */
export type NoCombo =
  /** The combo in the builder has a grey skill. */
  | { problem: 'grey' }
  /** The combo in the builder already ends later, or does more damage. */
  | { problem: 'already'; duration: number }
  /** No skill has a time, or every one is excluded. */
  | { problem: 'no-skills' }
  /** Hit points need the user's AP, above what the monster takes off. */
  | { problem: 'no-hit-points' }
  /** It takes longer than `LONGEST`: about how long. */
  | { problem: 'too-long'; seconds: number }
  /** Nothing can follow the combo in the builder. */
  | { problem: 'nothing-follows' }
  /** No loop starts again on every pass, within the longest pass and with the waits allowed. */
  | { problem: 'no-loop' }

export type GeneratedCombos = {
  /** Best first, up to 3. */
  combos: Generated[]
  /**
   * `false`: none ends the way asked, since every skill is on cooldown or
   * excluded before that. `combos` then holds the nearest one.
   */
  reached: boolean
}

/** Whether at least a third of the added skills are in other places. */
function differs(a: readonly BuildStep[], b: readonly BuildStep[]): boolean {
  const length = Math.max(a.length, b.length)
  let other = 0
  for (let i = 0; i < length; i++) if (a[i]?.skill !== b[i]?.skill) other += 1
  return other * 3 >= length
}

/** Whether two loops differ, whatever skill each is started from: the same loop from another skill is the same loop. */
function differsTurned(a: readonly BuildStep[], b: readonly BuildStep[]): boolean {
  const turns = (steps: readonly BuildStep[]) =>
    steps.map((_, i) => [...steps.slice(i), ...steps.slice(0, i)])
  // Loops of the same length line up in every way when one of them is turned.
  const others = a.length === b.length ? [b] : turns(b)
  return turns(a).every((one) => others.every((other) => differs(one, other)))
}

export type GenerateInput = SearchInput & { end: End }

/** Whether two generated combos can be shown together: only the skills added to the combo they start from count. */
function apart({ steps, end }: GenerateInput, a: MadeCombo, b: MadeCombo): boolean {
  const compare = end.kind === 'loop' && steps.length === 0 ? differsTurned : differs
  return compare(a.steps.slice(steps.length), b.steps.slice(steps.length))
}

/**
 * A part of the work for whole combos: one search, which can run beside the
 * others. `picks`: skills of open choices, whose others it leaves out.
 * `early`: skills may be left after some of their hits. `bothWays`: and played
 * the other way, held or tapped. `noWaits`: without
 * the waits the user allows. `learned`: with these, of a choice the user left open. `most`: how many
 * combos. `usual`: the damage a second of the best Most damage combo, once
 * the first search of a style has found it.
 */
export type MakeJob = {
  picks: readonly string[]
  early?: boolean
  bothWays?: boolean
  noWaits?: boolean
  /** Skills learned that change others (`MethodData.learned`). */
  learned?: readonly string[]
  light?: boolean
  most: number
  usual?: number
}

/**
 * `value`: what the style makes of it, higher is better. `rate`: its damage a second.
 * `styled`: the seconds the style gives it; `duration`: its own.
 */
type MadeCombo = {
  steps: BuildStep[]
  value: number
  rate: number
  flows: number
  styled: number
  duration: number
}

/** What one search found, best first. `reached`: as in `GeneratedCombos`. */
export type Made = { combos: MadeCombo[]; reached: boolean; usual?: number }

/** A combo a search found, as it grew. */
type Found = MadeCombo & { combo: Grown }

/** Runs one search: `others` are combos that the ones it finds must still be able to differ from. */
type Run = (
  by: Search,
  width: Width & { hold?: number },
  others: readonly Found[],
  progress: (share: number) => void,
) => {
  /** Those that end the way asked, best first. */
  best: Found[]
  nearest?: Found
}

/**
 * The runs of a search for loops of at most `until` seconds (decision 0074).
 * Combos are kept as for any other end; each one met is rated as a loop by
 * its first pass, and the best of those are scored.
 */
function loopRun(
  { steps, data, options }: GenerateInput,
  roots: readonly Root[],
  base: Grown | undefined,
  until: number,
): Run {
  const { hasTime } = data.source
  // A wait before the first skill is that of a restart: a loop made from the combo has its own.
  const firstOf = (all: readonly BuildStep[]) => all.findIndex(({ skill }) => hasTime(skill))
  const start = steps.map((step, i) => (i === firstOf(steps) ? { ...step, wait: false } : step))
  type Rated = { combo: Grown; pass: Pass; value: number }
  // Where the game may not let a skill of the combo in the builder come out: the user put it there.
  const warned = ({ step, kind }: ComboWarning) => `${step} ${kind}`
  const own = new Set(scoreBuilding(start, false, data, options).warnings.map(warned))

  /** The ways `combo` can start again. */
  const passesOf = (search: Search, combo: Grown): Pass[] => {
    const { grower, waits, early, bothWays, moves } = search
    const plainly = grower.again(combo, false)
    // A wait only where it needs one, as `next` does.
    const ways = [plainly ?? (waits ? grower.again(combo, true) : undefined)]
    if (early) {
      for (const left of grower.leaves(combo, combo.first.skill, !bothWays)) {
        if (left.hits > 0 || early === 'no-hits') ways.push(grower.again(combo, false, left))
      }
    }
    return ways.filter(
      (pass) =>
        pass &&
        pass.duration <= until + EPSILON &&
        (moves || pass.wait || pass.waited === 0) &&
        grower.soundAgain(combo, pass, comesOut(search, combo)),
    ) as Pass[]
  }
  /** The seconds a style gives a whole pass. */
  const styledPass = (
    { worth }: { worth: Worth },
    { count }: Grown,
    { flows, saved }: { flows: number; saved: number },
  ) =>
    worth.press * count + worth.flow * flows + worth.cancel * saved

  /** At least what `combo` is worth as a loop: most are far below those kept, and need no closer look. */
  const mostOf = ({ worth, rate }: Search, combo: Grown) => {
    const links = Math.max(0, worth.flow) + Math.max(0, worth.cancel)
    const styled = styledPass({ worth }, combo, combo) + links
    return ((combo.end?.damage ?? Infinity) + rate * styled) / Math.max(combo.start, combo.ready)
  }

  /** The loop as the builder shows it, with the waits its later passes need; none when it does not hold. */
  const settle = (by: Search, { combo, pass }: Rated): Found | undefined => {
    let made = addSequence(start, sequenceOf(combo, base))
    const first = firstOf(made)
    made = made.map((step, i) => ({
      ...step,
      ...(i === first && pass.wait && { wait: true }),
      ...(i === made.length - 1 && pass.leaves),
    }))
    if (by.waits) made = keepHits(placeWaits(made, true, data, options), true, data)
    const result = scoreBuilding(made, true, data, options, comesOut(by, combo))
    const { duration, dps, firstPass } = result
    if (result.break || result.loopProblem || duration === undefined || dps === undefined) return undefined
    if (result.warnings.some((warning) => !own.has(warned(warning)))) return undefined
    if (Math.max(duration, firstPass?.duration ?? 0) > until + EPSILON) return undefined
    // Its later passes start with less than the first.
    const runsLow = result.steps.some(
      ({ skill, built }, i) => i >= start.length && built && !by.grower.leavesSpare({ skill, up: built.up }),
    )
    if (runsLow) return undefined
    // The waits put in later take links away.
    const last = leftOf(made.at(-1)!)
    const whole = by.grower.addAll(undefined, made)
    const again = whole && (by.grower.again(whole, made[first].wait, last) ?? by.grower.again(whole, true))
    const links = again ?? pass
    const styled = styledPass(by, combo, links)
    return {
      combo,
      steps: made,
      value: dps + (by.rate * styled) / duration,
      rate: dps,
      flows: links.flows,
      styled,
      duration,
    }
  }

  return (by, width, others, progress) => {
    const avoid = others.map(({ combo }) => sequenceOf(combo, base).steps.map(({ skill }) => skill))
    /** For each of `others` and each turn of it, the skills in the same place. */
    const shared = new WeakMap<Grown, number[][]>()
    const sharedOf = (combo: Grown): number[][] => {
      const known = shared.get(combo)
      if (known) return known
      const place = combo.count - (base?.count ?? 0) - 1
      const before = combo.parent && combo.parent !== base ? sharedOf(combo.parent) : undefined
      const same = avoid.map((skills, n) =>
        // From the combo in the builder they all begin the same way: no turns.
        Array.from({ length: base ? 1 : skills.length }, (_, turn) => {
          const other = base ? skills[place] : skills[(place + turn) % skills.length]
          return (before?.[n][turn] ?? 0) + (other === combo.skill ? 1 : 0)
        }),
      )
      shared.set(combo, same)
      return same
    }
    const tooAlike = (combo: Grown) =>
      combo !== base &&
      sharedOf(combo).some((turns, n) => turns.some((count) => count * 3 > avoid[n].length * 2))

    let rated: Rated[] = []
    let least = -Infinity
    const trim = () => {
      rated.sort((a, b) => b.value - a.value)
      rated = rated.slice(0, SCORED)
      if (rated.length === SCORED) least = rated[SCORED - 1].value
    }
    explore(
      by,
      roots,
      base,
      until,
      width,
      (combo) => {
        // Its skills are never ready again soon enough, whatever comes next.
        if (combo.ready > until + EPSILON) return false
        if (avoid.length > 0 && tooAlike(combo)) return false
        if (combo === base || mostOf(by, combo) <= least) return true
        let best: Rated | undefined
        for (const pass of passesOf(by, combo)) {
          const value = (pass.damage + by.rate * styledPass(by, combo, pass)) / pass.duration
          if (value > (best?.value ?? least)) best = { combo, pass, value }
        }
        if (best) rated.push(best)
        if (rated.length >= SCORED * 4) trim()
        return true
      },
      (share) => progress(share * 0.8),
    )
    trim()
    const { hold = HOLD } = width
    const best: Found[] = []
    for (const one of rated) {
      if (best.length === hold) break
      progress(0.8 + (0.2 * best.length) / hold)
      const found = settle(by, one)
      if (found) best.push(found)
    }
    return { best: best.sort((a, b) => b.value - a.value) }
  }
}

/**
 * `loopRun`, and again with half the longest pass while no loop is found:
 * those rated best can all be long ones that a later pass breaks, with a short
 * one that holds under them (Agent Succession without waits).
 */
function loopRuns(
  input: GenerateInput,
  roots: readonly Root[],
  base: Grown | undefined,
  until: number,
): Run {
  return (by, width, others, progress) => {
    let found = loopRun(input, roots, base, until)(by, width, others, progress)
    for (
      let shorter = until / 2;
      found.best.length === 0 && shorter >= SHORTEST_TRY && shorter > (base?.start ?? 0);
      shorter /= 2
    ) {
      found = loopRun(input, roots, base, shorter)(by, width, others, () => {})
    }
    return found
  }
}

/** The same work with these skills learned too. */
const learning = <Input extends { data: MethodData }>(input: Input, learned: readonly string[] = []): Input =>
  learned.length > 0 && input.data.learn ? { ...input, data: input.data.learn(learned) } : input

/** Runs one search. */
export function makeCombos(
  asked: GenerateInput,
  job: MakeJob,
  onProgress?: (share: number) => void,
): Made | NoCombo {
  const input = learning(asked, job.learned)
  const { end } = input
  const loop = end.kind === 'loop'
  const { search: open, base, grey } = prepare(input, { early: job.early, bothWays: job.bothWays, loop })
  const without = new Set(job.picks.flatMap((skill) => open.apart.get(skill) ?? []))
  const search = {
    ...open,
    skills: open.skills.filter((skill) => !without.has(skill)),
    waits: open.waits && !job.noWaits,
  }
  if (grey) return { problem: 'grey' }
  if (search.skills.length === 0) return { problem: 'no-skills' }

  const perPercent = search.grower.inHitPoints(1)
  let goal = Infinity
  let until = LONGEST
  if (end.kind === 'time') until = Math.min(end.seconds, LONGEST)
  else if (loop) until = Math.min(end.seconds, LONGEST_LOOP)
  else {
    if (!perPercent) return { problem: 'no-hit-points' }
    goal = end.hitPoints / perPercent
  }
  if (loop && base && (base.end?.duration ?? base.start) > until + EPSILON) {
    return { problem: 'already', duration: base.end?.duration ?? base.start }
  }
  if (!loop && base?.end && (base.end.duration >= until - EPSILON || base.end.damage >= goal)) {
    return { problem: 'already', duration: base.end.duration }
  }

  /** Whether a combo ends the way asked. */
  const ends = (combo: Grown) =>
    combo.end !== undefined &&
    combo.end.duration <= until + EPSILON &&
    (end.kind === 'time' ? combo.end.duration >= until * NEAR : combo.end.damage >= goal)
  const roots = firsts(search, base)

  /** The place of a combo's last skill among the added ones, from 0. */
  const placeOf = (combo: Grown) => combo.count - (base?.count ?? 0) - 1

  const rateOf = (combo: Grown) => combo.end!.damage / combo.end!.duration
  const foundOf = (by: Search, combo: Grown, value: number): Found => ({
    combo,
    steps: addSequence(input.steps, sequenceOf(combo, base)),
    value,
    rate: rateOf(combo),
    flows: combo.flows,
    styled: styled(by, combo, base),
    duration: combo.end!.duration,
  })
  /** The runs for a combo that ends: of each beginning, only the best one. */
  const comboRun: Run = (by, width, others, progress) => {
    const avoid = others.map(({ combo: other }) => sequenceOf(other, base).steps.map(({ skill }) => skill))
    /** How many skills are in the same place as in each of `others`. */
    const shared = new WeakMap<Grown, number[]>()
    const tooAlike = (combo: Grown) => {
      if (combo === base) return false
      const before = combo.parent && shared.get(combo.parent)
      const place = placeOf(combo)
      const same = avoid.map((skills, n) => (before?.[n] ?? 0) + (skills[place] === combo.skill ? 1 : 0))
      shared.set(combo, same)
      return same.some((count, n) => count * 3 > avoid[n].length * 2)
    }
    /** Higher is better: damage a second, or how soon the damage is reached. */
    const worthOf = (combo: Grown) => {
      const { duration, damage } = combo.end!
      return end.kind === 'time'
        ? (damage + by.rate * styled(by, combo, base)) / duration
        : styled(by, combo, base) - duration
    }
    const best = new Map<string, { combo: Grown; value: number }>()
    let nearest: Grown | undefined
    explore(
      by,
      roots,
      base,
      until,
      width,
      (combo) => {
        if (avoid.length > 0 && tooAlike(combo)) return false
        if (combo === base || !combo.end) return true
        const { duration, damage } = combo.end
        if (ends(combo)) {
          const begins = sequenceOf(combo, base).steps.slice(0, 4).map(({ skill }) => skill).join(' ')
          const value = worthOf(combo)
          if (value > (best.get(begins)?.value ?? -Infinity)) best.set(begins, { combo, value })
        } else if (duration <= until) {
          const near = nearest?.end
          const nearer =
            !near ||
            (end.kind === 'time'
              ? duration > near.duration + EPSILON ||
                (duration > near.duration - EPSILON && damage > near.damage)
              : damage > near.damage)
          if (nearer) nearest = combo
        }
        // A combo that reaches the damage ends with that skill.
        return damage < goal
      },
      progress,
    )
    return {
      best: [...best.values()]
        .map(({ combo, value }) => foundOf(by, combo, value))
        .sort((a, b) => b.value - a.value),
      nearest: nearest && foundOf(by, nearest, 0),
    }
  }
  const run = loop ? loopRuns(input, roots, base, until) : comboRun

  // The Most damage combos come first: a style is counted in their damage, and compared with them.
  const asksUsual = input.style !== 'most-damage' && job.usual === undefined
  const asLoop = (width: Width): Width => (loop ? { ...width, moment: LOOP_MOMENT } : width)
  const width = job.light ? asLoop(LIGHT) : loop ? GENERATE_LOOP : GENERATE
  // The parts of the work, by the combos each run keeps.
  const work = [asksUsual ? REFERENCE.kept : 0, width.kept, ...Array(job.most - 1).fill(OTHERS.kept)]
  const total = work.reduce((sum, part) => sum + part, 0)
  const progressOf = (part: number) => {
    const done = work.slice(0, part).reduce((sum, one) => sum + one, 0)
    return (share: number) => onProgress?.((done + share * work[part]) / total)
  }
  let { usual } = job
  if (asksUsual) {
    const reference = run(plain(search), asLoop(REFERENCE), [], progressOf(0))
    usual = (reference.best[0] ?? reference.nearest)?.rate
  }
  const by = usual === undefined ? search : { ...search, rate: usual }
  const enough = ({ rate }: Found) => keepsEnough(rate, usual)
  const main = run(by, width, [], progressOf(1))
  const { nearest } = main
  const best = main.best.some(enough) ? main.best.filter(enough) : main.best

  if (best.length === 0) {
    if (loop) return { problem: 'no-loop' }
    if (!nearest) return { problem: 'nothing-follows' }
    // Still going when the longest combo ends: it is only a matter of time.
    if (end.kind === 'damage' && nearest.duration >= until * NEAR) {
      return { problem: 'too-long', seconds: goal / nearest.rate }
    }
  }
  const chosen: Found[] = [best[0] ?? nearest!]
  // The best of a search all begin much alike, so each other combo has a search of its own.
  while (best.length > 0 && chosen.length < job.most) {
    const more = run(by, asLoop(OTHERS), chosen, progressOf(chosen.length + 1)).best.filter(enough)
    const found = [...more, ...best]
    found.sort((a, b) => b.value - a.value)
    const other = found.find((one) => chosen.every((before) => apart(input, one, before)))
    if (!other) break
    chosen.push(other)
  }
  onProgress?.(1)
  const combos = chosen.map(({ combo: _combo, ...made }): MadeCombo => made)
  // A later search can find a better one than the first.
  combos.sort((a, b) => b.value - a.value)
  return { combos, reached: best.length > 0, usual }
}

/** Whether a combo of a style keeps enough of the damage a second of the best Most damage combo. */
const keepsEnough = (rate: number, usual: number | undefined) =>
  usual === undefined || rate >= LEAST * usual

/** The searches that can run at the same time, and the share of the whole work done after them. */
export type MakeRound = { jobs: MakeJob[]; until: number }

/**
 * The work for whole combos. While the user has a choice open, the first
 * search takes whichever skill does more damage early, which is not always
 * the better one. So each other skill of the open choices is tried: all in a
 * light search, the best of them in a full one, and those that helped
 * together (decision 0066, point 6).
 */
function* searching(
  input: GenerateInput,
): Generator<MakeRound, Made[] | NoCombo, (Made | NoCombo)[]> {
  const usable = new Set(prepare(input).search.skills)
  const choices = input.data.source.choices
    .map((choice) => choice.filter((skill) => usable.has(skill)))
    .filter((choice) => choice.length > 1)
  const [first] = yield {
    jobs: [{ picks: [], most: RESULTS }],
    until: choices.length > 0 ? 0.3 : 1,
  }
  // Another skill of a choice can make a loop hold where the first ones did not.
  if ('problem' in first && !(first.problem === 'no-loop' && choices.length > 0)) return first
  const usual = 'problem' in first ? undefined : first.usual
  const all = 'problem' in first ? [] : [first]

  if (choices.length > 0) {
    /** What the best combo of a search is worth: nothing when it does not end the way asked. */
    const worth = (made: Made | NoCombo) =>
      'problem' in made || !made.reached || !keepsEnough(made.combos[0].rate, usual)
        ? -Infinity
        : made.combos[0].value
    const tried: { picks: readonly string[]; made: Made | NoCombo }[] = []
    const keep = (jobs: readonly MakeJob[], found: readonly (Made | NoCombo)[]) => {
      for (const [i, made] of found.entries()) {
        tried.push({ picks: jobs[i].picks, made })
        if (!('problem' in made)) all.push(made)
      }
    }
    const used = new Set(all[0]?.combos[0].steps.map(({ skill }) => skill))
    const looks = choices.flat().filter((skill) => !used.has(skill))
    const light = looks.map((skill): MakeJob => ({ picks: [skill], light: true, most: 1, usual }))
    keep(light, yield { jobs: light, until: 0.6 })
    const ranked = [...tried].sort((a, b) => worth(b.made) - worth(a.made)).slice(0, FULL_LOOKS)
    // With its own picks fixed, the first search has more room for the rest of the combo.
    const own = choices.flat().filter((skill) => used.has(skill))
    const full = [...(own.length > 0 ? [own] : []), ...ranked.map(({ picks }) => picks)].map(
      (picks): MakeJob => ({ picks, most: 1, usual }),
    )
    keep(full, yield { jobs: full, until: 0.9 })
    const helped = tried
      .filter(({ made }) => worth(made) > worth(first))
      .sort((a, b) => worth(b.made) - worth(a.made))
    const together = new Map<readonly string[], string>()
    for (const skill of helped.flatMap(({ picks }) => picks)) {
      const choice = choices.find((one) => one.includes(skill))!
      if (!together.has(choice)) together.set(choice, skill)
    }
    if (together.size > 0) {
      const last: MakeJob = { picks: [...together.values()], most: RESULTS, usual }
      keep([last], yield { jobs: [last], until: 1 })
    }
  }

  return all.length > 0 || !('problem' in first) ? all : first
}

/**
 * The work for whole combos, done twice at the same time: with every skill
 * landing all it can, and with skills left early or played the other way, held
 * or tapped. More to choose from crowds the same search, so the second alone
 * finds less for some classes: the better combos of both count, and none is
 * worse than without these choices (decision 0067, point 5; decision 0057,
 * point 2). Loops with waits also without them, which leaves
 * the search more room: a loop with no wait can be the better one. That search leaves
 * no skill early: with both it never found the best loop, and took as long.
 */
export function* generating(
  input: GenerateInput,
): Generator<MakeRound, GeneratedCombos | NoCombo, (Made | NoCombo)[]> {
  const both = input.end.kind === 'loop' && input.waits && input.style !== 'flow'
  const ways: Omit<MakeJob, 'picks' | 'light' | 'most' | 'usual'>[] = [
    {},
    { early: true, bothWays: true },
  ]
  if (both) ways.push({ noWaits: true })
  // A learned skill that changes others is in no combo: each is a search of its own.
  const { open } = input.data
  const works = (open ? open.flatMap((skill) => ways.map((way) => ({ ...way, learned: [skill] }))) : ways).map(
    (own) => ({ own, work: searching(learning(input, own.learned)), jobs: 0 }),
  )
  const found: (Made[] | NoCombo | undefined)[] = works.map(() => undefined)
  let answers: (Made | NoCombo)[] | undefined
  for (;;) {
    const round: MakeRound = { jobs: [], until: 1 }
    let at = 0
    for (const [n, one] of works.entries()) {
      if (found[n]) continue
      const own = answers?.slice(at, at + one.jobs)
      at += one.jobs
      const step = own ? one.work.next(own) : one.work.next()
      if (step.done) {
        found[n] = step.value
        continue
      }
      one.jobs = step.value.jobs.length
      round.jobs.push(...step.value.jobs.map((job) => ({ ...job, ...one.own })))
      round.until = Math.min(round.until, step.value.until)
    }
    if (round.jobs.length === 0) break
    answers = yield round
  }
  const all = found as (Made[] | NoCombo)[]
  const made = all.flatMap((one) => ('problem' in one ? [] : one))
  return made.length > 0 ? chosenOf(input, made) : (all[0] as NoCombo)
}

/** The combos to show of everything the searches found. */
function chosenOf(input: GenerateInput, all: readonly Made[]): GeneratedCombos {
  const rates = all.flatMap(({ usual }) => usual ?? [])
  const usual = rates.length > 0 ? Math.max(...rates) : undefined
  const reached = all.some((made) => made.reached)
  const [first] = all
  let found = (
    reached ? all.filter((made) => made.reached).flatMap(({ combos }) => combos) : first.combos
  ).map((combo) =>
    // A style is counted in the damage of its own search: here all in the same.
    input.end.kind !== 'damage' && usual !== undefined
      ? { ...combo, value: combo.rate + (usual * combo.styled) / combo.duration }
      : combo,
  )
  if (found.some(({ rate }) => keepsEnough(rate, usual))) {
    found = found.filter(({ rate }) => keepsEnough(rate, usual))
  }
  const chosen: MadeCombo[] = []
  for (const combo of [...found].sort((a, b) => b.value - a.value)) {
    if (chosen.length === RESULTS) break
    if (chosen.every((one) => apart(input, combo, one))) chosen.push(combo)
  }
  const top = usual === undefined ? 0 : Math.max(usual, ...chosen.map(({ rate }) => rate))
  const combos = chosen.map(({ steps, rate, flows }): Generated => {
    const [result] = (input.data.open?.map((skill) => learning(input, [skill])) ?? [input])
      .map(({ data }) => scoreBuilding(steps, input.end.kind === 'loop', data, input.options))
      .sort((a, b) => (b.dps ?? 0) - (a.dps ?? 0))
    return {
      steps,
      result,
      skillsPerSecond: result.counted / result.duration!,
      flows,
      givesUp: usual === undefined ? 0 : 1 - rate / top,
    }
  })
  return { combos, reached }
}

/** Whole combos for these settings, worked out here and now. */
export function generateCombos(input: GenerateInput): GeneratedCombos | NoCombo {
  const work = generating(input)
  let step = work.next()
  while (!step.done) step = work.next(step.value.jobs.map((job) => makeCombos(input, job)))
  return step.value
}

/**
 * Why a suggestion is in the list. `next`: the rest of the sequence the user
 * began. `ahead`: the best over the look ahead. `now`: the most damage for
 * its own time. `renews`: the best that renews the buff that runs out first.
 */
export type SuggestionLabel = 'next' | 'ahead' | 'now' | 'renews'

export type Suggestion = {
  pick: Pick
  labels: SuggestionLabel[]
  /** The skills to follow, at most 4 or those of the string: first those of `pick`. */
  sequence: BuildStep[]
  /** How the last skill of the combo is left, when that is early for them. */
  leaves?: Left
  /** The damage a second of the combo at the end of the look ahead, `%/s`, when the best combo found is followed. */
  dps: number
  /** The codes of the buffs of the combo that `pick` renews. */
  renews: string[]
  /** Seconds waited before the skills of `pick`. */
  wait: number
}

export type Suggestions = {
  /**
   * The best over the look ahead or the rest of the sequence begun, then the
   * best right now, the one that renews a buff, and the next best. At most 5.
   */
  rows: Suggestion[]
  /** The excluded skills that would be among them, best first. */
  excluded: Suggestion[]
}

/** The width for each pick, and for a second look at the best ones. */
const FIRST_LOOK: Width = { kept: 2, same: 1, moment: 0.2 }
const SECOND_LOOK: Width = { kept: 40, same: 8, moment: 0.2 }
const SECOND_LOOKS = 4

/** What the suggestions are made from. */
export type SuggestInput = Omit<SearchInput, 'skills'> & {
  /** The strings and skills of the builder's lists. */
  picks: readonly Pick[]
  /** What is left of the sequence the user began by adding its first skill. */
  rest?: Sequence
}

/**
 * A part of the work: how these picks go on. The parts of one list can run at
 * the same time, and give the same however the picks are shared out. `rate`:
 * the damage a second the style is counted in; none for no style.
 */
export type LookJob = { picks: number[]; second: boolean; rate?: number }

/** How a pick goes on: the best combo found that begins with it. */
export type Look = {
  /** Its place in `picks`. */
  at: number
  /** What the style makes of it: higher is better. */
  value: number
  /** As in `Suggestion`. */
  sequence: BuildStep[]
  leaves?: Left
  dps: number
  wait: number
  /** The buffs of the combo it renews, and when each would run out. */
  renews: { code: string; at: number }[]
}

/** The suggestions for one combo, in parts that can be worked out apart. */
export type Suggester = {
  /** The picks that can come next, by their place in `picks`. */
  usable: number[]
  /** Those of them that are excluded skills. */
  out: ReadonlySet<number>
  /** The pick that goes on with the sequence begun. */
  began?: number
  /** The most damage for its own time, with no look ahead. */
  now?: number
  /** When the look ahead ends, seconds. */
  until: number
  look: (job: LookJob) => Look[]
}

const NOTHING: Sequence = { steps: [] }

/** None for a combo with a grey skill. An empty one gets the skills and strings to start with. */
export function suggesterOf(input: SuggestInput): Suggester | undefined {
  const { picks, excluded, rest: { steps: rest, leaves } = NOTHING } = input
  const skills = picks.filter(({ kind }) => kind === 'skill').map(({ id }) => id)
  const { search, base, grey } = prepare({ ...input, skills }, { early: true, bothWays: true })
  if (grey) return undefined
  const ready = base ? search.grower.soonest(base) : { time: 0, damage: 0 }
  const until = (base?.end?.duration ?? ready.time) + LOOK_AHEAD

  const { hasTime } = input.data.source
  /** The combo with a pick added; after the first, with its last skill left early. */
  const roots = new Map<number, Grown[]>()
  const out = new Set<number>()
  let began: number | undefined
  const goesOn = rest.length > 0 && !rest.some(({ skill }) => excluded.has(skill))
  for (const [at, pick] of picks.entries()) {
    const holdsOut = pick.skills.some((skill) => excluded.has(skill))
    // A string that holds an excluded skill is left out whole: that skill has its own place.
    if (!pick.skills.every(hasTime) || (holdsOut && pick.kind === 'string')) continue
    const isOut = holdsOut || excluded.has(pick.id)
    if (goesOn && pick.kind === 'skill' && pick.id === rest[0].skill) {
      const root = nextAll(search, base, { steps: rest, leaves })
      if (root) {
        roots.set(at, [root])
        began = at
        continue
      }
    }
    const [first, ...others] = pick.skills
    const root = nextAll(search, base, plainSteps(pick.skills))
    if (!root) continue
    const early = base ? nextEarly(search, base, first) : []
    roots.set(at, [
      root,
      ...early.flatMap((one) => nextAll(search, one, plainSteps(others)) ?? []),
    ])
    if (isOut) out.add(at)
  }

  /** The combo after each skill of a pick, of a combo that begins with it. */
  const ofPick = (at: number, combo: Grown) => {
    const list: Grown[] = []
    for (let one: Grown | undefined = combo; one && one !== base; one = one.parent) list.push(one)
    return list.reverse().slice(0, picks[at].skills.length)
  }
  const rightNow = (at: number, root: Grown) => {
    const { time, damage } = search.grower.soonest(ofPick(at, root).at(-1)!)
    // At least a frame: a skill that takes no time is not worth any amount.
    return (damage - ready.damage) / Math.max(time - ready.time, 1 / FRAME_RATE)
  }
  let now: number | undefined
  let most = -Infinity
  for (const [at, own] of roots) {
    if (out.has(at)) continue
    const worth = Math.max(...own.map((root) => rightNow(at, root)))
    if (worth > most) {
      most = worth
      now = at
    }
  }

  /** The damage at the end of the look ahead: a skill under way by then counts for the part that is done. */
  const damageAhead = (combo: Grown) => {
    const { time, damage } = combo.end
      ? { time: combo.end.duration, damage: combo.end.damage }
      : search.grower.soonest(combo)
    const done = time > until ? Math.max(0, until - combo.start) / (time - combo.start) : 1
    return combo.before + (damage - combo.before) * done
  }
  const buffs = base ? search.grower.runsOut(base) : []

  return {
    usable: [...roots.keys()],
    out,
    began,
    now,
    until,
    look: ({ picks: among, second, rate }) => {
      const by = rate === undefined ? plain(search) : { ...search, rate }
      const best = among.map((at) => ({ combo: roots.get(at)![0], value: -Infinity }))
      // Twice, as `generating` does: with every hit, and with skills left early or played the other way.
      for (const early of [undefined, search.early]) {
        explore(
          { ...by, early },
          among.flatMap((at, group) =>
            (early ? roots.get(at)! : roots.get(at)!.slice(0, 1)).map((combo) => ({ combo, group })),
          ),
          base,
          until,
          second ? SECOND_LOOK : FIRST_LOOK,
          (combo, group) => {
            const value = (damageAhead(combo) + by.rate * styled(by, combo, base)) / until
            if (value > best[group].value) best[group] = { combo, value }
            return true
          },
        )
      }
      return best.map(({ combo, value }, group): Look => {
        const at = among[group]
        const own = ofPick(at, combo)
        const applied = new Set(own.flatMap((one) => search.grower.applies(one)))
        const length = at === began ? rest.length : Math.max(SEQUENCE, own.length)
        const { steps, leaves: left } = sequenceOf(combo, base)
        return {
          at,
          value,
          sequence: steps.slice(0, length),
          ...(left !== undefined && { leaves: left }),
          dps: damageAhead(combo) / until,
          wait: own.reduce((sum, { waited }) => sum + waited, 0),
          renews: buffs.filter(({ code }) => applied.has(code)),
        }
      })
    },
  }
}

const suggestionOf = (
  { picks }: SuggestInput,
  { at, sequence, leaves, dps, renews, wait }: Look,
  labels: SuggestionLabel[],
): Suggestion => ({
  pick: picks[at],
  labels,
  sequence,
  ...(leaves !== undefined && { leaves }),
  dps,
  renews: renews.map(({ code }) => code),
  wait,
})

/** "Best right now", which needs so little that it is there at once, before the other rows. */
export function suggestNow(input: SuggestInput, suggester: Suggester): Suggestion | undefined {
  const { now } = suggester
  if (now === undefined) return undefined
  const [look] = suggester.look({ picks: [now], second: false })
  return suggestionOf(input, look, ['now'])
}

/**
 * The work for the skills and strings to add next: it gives the jobs that can
 * run at the same time, and goes on with what they found. `parts`: in how many
 * jobs the first look is split.
 */
export function* suggesting(
  input: SuggestInput,
  suggester: Suggester,
  parts = 1,
): Generator<LookJob[], Suggestions, Look[]> {
  const { usable, out, began, now, until } = suggester
  // Dealt out in turn: the picks of one kind stand together, and take about as long.
  const split = (picks: readonly number[], rate?: number): LookJob[] =>
    Array.from({ length: Math.min(parts, picks.length) }, (_, part) => ({
      picks: picks.filter((_, i) => i % parts === part),
      second: false,
      rate,
    }))
  let rate: number | undefined
  if (input.style !== 'most-damage') {
    // The damage a second a style is counted in: that of the best way on with no style.
    const found = yield split(usable.filter((at) => !out.has(at)))
    rate = Math.max(0, ...found.map(({ dps }) => dps))
  }
  const byValue = (a: Look, b: Look) => b.value - a.value || a.at - b.at
  const looks = new Map((yield split(usable, rate)).map((look) => [look.at, look]))
  const again = [...looks.values()].sort(byValue).slice(0, SECOND_LOOKS)
  const found = yield again.map(({ at }) => ({ picks: [at], second: true, rate }))
  for (const look of found) looks.set(look.at, look)

  const sorted = [...looks.values()].sort(byValue)
  const allowed = sorted.filter(({ at }) => !out.has(at))
  const labels = new Map<Look, SuggestionLabel[]>()
  const label = (look: Look | undefined, what: SuggestionLabel) => {
    if (look) labels.set(look, [...(labels.get(look) ?? []), what])
  }
  // The rest of a sequence stands in the place of the best over the look ahead.
  if (began === undefined) label(allowed[0], 'ahead')
  else label(looks.get(began), 'next')
  if (now !== undefined) label(looks.get(now), 'now')
  const [firstOut] = allowed
    .flatMap(({ renews }) => renews.filter(({ at }) => at < until))
    .sort((a, b) => a.at - b.at)
  if (firstOut) {
    label(allowed.find(({ renews }) => renews.some(({ code }) => code === firstOut.code)), 'renews')
  }
  // The labelled ones have their places; the next best fill the rest.
  const others = allowed.filter((look) => !labels.has(look)).slice(0, ROWS - labels.size)
  const fifth = allowed[ROWS - 1]?.value ?? -Infinity
  return {
    rows: [...labels.keys(), ...others].map((look) =>
      suggestionOf(input, look, labels.get(look) ?? []),
    ),
    excluded: sorted
      .filter(({ at, value }) => out.has(at) && value > fifth)
      .map((look) => suggestionOf(input, look, [])),
  }
}

/** The skills and strings to add next, worked out here and now. */
export function suggestNext(input: SuggestInput): Suggestions {
  const suggester = suggesterOf(input)
  if (!suggester) return { rows: [], excluded: [] }
  const work = suggesting(input, suggester)
  let step = work.next()
  while (!step.done) step = work.next(step.value.flatMap(suggester.look))
  return step.value
}

/** What is kept of the excluded skills and strings of a class and spec: the list is worked out from it. */
export type Exclusions = {
  /** "Add skills with a cooldown of 60 s or more". */
  byCooldown: boolean
  seconds: number
  /** The skills and strings (by id) the user added, and the skills the user took out. */
  added: readonly string[]
  removed: readonly string[]
}

export const DEFAULT_EXCLUSIONS: Exclusions = {
  byCooldown: true,
  seconds: 60,
  added: [],
  removed: [],
}

/** The excluded skills of a class, in the order of `skills`. One the user took out stays out. */
export function excludedSkills(
  { byCooldown, seconds, added, removed }: Exclusions,
  skills: readonly string[],
  data: MethodData,
): string[] {
  return skills.filter((skill) => {
    if (added.includes(skill)) return true
    if (removed.includes(skill) || !byCooldown) return false
    return (data.source.cooldown(skill) ?? 0) >= seconds
  })
}

/** "Do not suggest again". */
export const exclude = (kept: Exclusions, id: string): Exclusions => ({
  ...kept,
  added: [...kept.added.filter((one) => one !== id), id],
  removed: kept.removed.filter((one) => one !== id),
})

/** "Suggest again": also a skill that the cooldown leaves out. */
export const suggestAgain = (kept: Exclusions, id: string): Exclusions => ({
  ...kept,
  added: kept.added.filter((one) => one !== id),
  removed: [...kept.removed.filter((one) => one !== id), id],
})

/**
 * The skills that the picks leave out, each with the picked skill of its
 * choice (decision 0066, point 5). They are excluded while it is picked,
 * whatever `Exclusions` says of them.
 */
export function notLearned(
  picks: readonly string[],
  choices: readonly (readonly string[])[],
): Map<string, string> {
  return new Map(
    choices.flatMap((choice) => {
      const picked = choice.find((skill) => picks.includes(skill))
      if (!picked) return []
      return choice.filter((skill) => skill !== picked).map((skill): [string, string] => [skill, picked])
    }),
  )
}

/** Picks a skill of a choice in place of the others, or takes the pick back when it is picked already. */
export function pickSkill(
  picks: readonly string[],
  skill: string,
  choice: readonly string[],
): string[] {
  const others = picks.filter((one) => !choice.includes(one))
  return picks.includes(skill) ? others : [...others, skill]
}
