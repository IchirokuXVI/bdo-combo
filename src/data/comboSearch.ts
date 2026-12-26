// The combo generator and the suggestions of the combo builder (decision
// 0064): one search that adds skills to a combo as the builder does, and
// keeps the best combos at every moment. Plain functions with no screen; a
// page runs them in a worker, since a whole combo can take seconds.
//
// The search does a fixed amount of work and never stops after a time, so the
// same settings give the same result on every computer. It finds a very good
// combo; it cannot prove the best.
import { scoreBuilding, type BuildStep, type Pick } from './comboBuilder.ts'
import { FRAME_RATE, type ComboResult, type MethodData, type MethodOptions } from './dpsMethod.ts'
import { growerOf, stepsOf, type Grower, type Grown } from './growingCombo.ts'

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
/** For the damage a second a style is counted in, and to compare a style with. */
const REFERENCE: Width = { kept: 25, same: 6, moment: 0.05 }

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
  data: MethodData
  /** The options of the figures the builder shows (`buildingOptions`). */
  options: MethodOptions
}

/** Where a generated combo ends. Both count the whole combo, with the steps it starts from. */
export type End =
  | { kind: 'time'; seconds: number }
  /** At a total damage in hit points, or when a monster with that HP dies. */
  | { kind: 'damage'; hitPoints: number }

type Search = {
  grower: Grower
  /** The skills it may add. */
  skills: readonly string[]
  waits: boolean
  worth: Worth
  /** The damage a second that `worth` is counted in. */
  rate: number
}

/** The seconds a style gives a combo for what it has over `since`. */
const styled = ({ worth }: Search, combo: Grown, since?: Grown) =>
  worth.press * (combo.count - (since?.count ?? 0)) +
  worth.flow * (combo.flows - (since?.flows ?? 0)) +
  worth.cancel * (combo.saved - (since?.saved ?? 0))

/** The combo with one more skill, with a wait before it where one is needed and allowed. */
const next = ({ grower, waits }: Search, combo: Grown | undefined, skill: string) =>
  grower.add(combo, skill) ?? (waits && combo ? grower.add(combo, skill, true) : undefined)

/** The combo with all of these added; none when one cannot follow. */
function nextAll(search: Search, combo: Grown | undefined, skills: readonly string[]) {
  let grown = combo
  for (const skill of skills) {
    grown = next(search, grown, skill)
    if (!grown) return undefined
  }
  return grown
}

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
    const value = (damage + search.rate * styled(search, combo, since)) / Math.max(time, width.moment)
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
      // The same skills in another order, with the same last one: the better order is enough.
      const key = `${last} ${combo.count} ${[...combo.lastUse.keys()].sort().join(' ')}`
      if (seen.has(key)) continue
      seen.add(key)
      kept.set(group, inGroup + 1)
      ofLast.set(last, withLast + 1)
      for (const skill of search.skills) {
        const grown = next(search, combo, skill)
        if (grown && grown.start < until - EPSILON && found(grown, group)) place(grown, group, at + 1)
      }
    }
    onProgress?.(Math.min(1, (at * width.moment) / (until - from)))
  }
}

/** What a search is made with, and the combo it starts from. `grey`: a step of that combo breaks. */
function prepare({ steps, skills, waits, style, excluded, data, options }: SearchInput) {
  const timed = skills.filter((skill) => data.source.hasTime(skill))
  const all = [...new Set([...timed, ...steps.map(({ skill }) => skill)])]
  const grower = growerOf(data, options, all)
  const search: Search = {
    grower,
    skills: timed.filter((skill) => !excluded.has(skill)),
    waits: waits && style !== 'flow',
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

/** Whole combos for these settings. Never for a loop. */
export function generateCombos(
  input: SearchInput & { end: End },
  onProgress?: (share: number) => void,
): GeneratedCombos | NoCombo {
  const { end } = input
  const { search, base, grey } = prepare(input)
  if (grey) return { problem: 'grey' }
  if (search.skills.length === 0) return { problem: 'no-skills' }

  const perPercent = search.grower.inHitPoints(1)
  let goal = Infinity
  let until = LONGEST
  if (end.kind === 'time') until = Math.min(end.seconds, LONGEST)
  else {
    if (!perPercent) return { problem: 'no-hit-points' }
    goal = end.hitPoints / perPercent
  }
  if (base?.end && (base.end.duration >= until - EPSILON || base.end.damage >= goal)) {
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

  /**
   * Runs one search: the combos that end the way asked, best first, the best
   * one of each beginning. `others`: only combos that can still differ from
   * these.
   */
  const run = (
    by: Search,
    width: Width,
    others: readonly Grown[],
    progress: (share: number) => void,
  ) => {
    const avoid = others.map((other) => stepsOf(other, base).map(({ skill }) => skill))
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
          const begins = stepsOf(combo, base).slice(0, 4).map(({ skill }) => skill).join(' ')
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
    return { best: [...best.values()].sort((a, b) => b.value - a.value), nearest }
  }

  const rateOf = (combo: Grown) => combo.end!.damage / combo.end!.duration
  // The Most damage combos come first: a style is counted in their damage, and compared with them.
  const isPlain = input.style === 'most-damage'
  // The parts of the work, by the combos each run keeps.
  const work = [isPlain ? 0 : REFERENCE.kept, GENERATE.kept, OTHERS.kept, OTHERS.kept]
  const total = work.reduce((sum, part) => sum + part, 0)
  const progressOf = (part: number) => {
    const done = work.slice(0, part).reduce((sum, one) => sum + one, 0)
    return (share: number) => onProgress?.((done + share * work[part]) / total)
  }
  const reference = isPlain ? undefined : run(plain(search), REFERENCE, [], progressOf(0))
  const usual = reference && (reference.best[0]?.combo ?? reference.nearest)
  const by = usual ? { ...search, rate: rateOf(usual) } : search
  const enough = ({ combo }: { combo: Grown }) => !usual || rateOf(combo) >= LEAST * rateOf(usual)
  const main = run(by, GENERATE, [], progressOf(1))
  const { nearest } = main
  const best = main.best.some(enough) ? main.best.filter(enough) : main.best

  if (best.length === 0) {
    if (!nearest?.end) return { problem: 'nothing-follows' }
    // Still going when the longest combo ends: it is only a matter of time.
    if (end.kind === 'damage' && nearest.end.duration >= until * NEAR) {
      return { problem: 'too-long', seconds: goal / rateOf(nearest) }
    }
  }
  let chosen: Grown[] = [best[0]?.combo ?? nearest!]
  const values = new Map(best.map(({ combo, value }) => [combo, value]))
  // The best of a search all begin much alike, so each other combo has a search of its own.
  while (best.length > 0 && chosen.length < RESULTS) {
    const more = run(by, OTHERS, chosen, progressOf(chosen.length + 1)).best.filter(enough)
    const found = [...more, ...best]
    found.sort((a, b) => b.value - a.value)
    const other = found.find(({ combo }) =>
      chosen.every((one) => differs(stepsOf(combo, base), stepsOf(one, base))),
    )
    if (!other) break
    chosen.push(other.combo)
    values.set(other.combo, other.value)
  }
  // A later search can find a better one than the first.
  chosen = chosen.sort((a, b) => (values.get(b) ?? 0) - (values.get(a) ?? 0))
  onProgress?.(1)

  const top = usual ? Math.max(rateOf(usual), ...chosen.map(rateOf)) : 0
  const combos = chosen.map((combo): Generated => {
    const steps = [...input.steps, ...stepsOf(combo, base)]
    const result = scoreBuilding(steps, false, input.data, input.options)
    return {
      steps,
      result,
      skillsPerSecond: result.counted / result.duration!,
      flows: combo.flows,
      givesUp: usual ? 1 - rateOf(combo) / top : 0,
    }
  })
  return { combos, reached: best.length > 0 }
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
  rest?: readonly string[]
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

/** None for an empty combo, or one with a grey skill. */
export function suggesterOf(input: SuggestInput): Suggester | undefined {
  const { picks, excluded, rest = [] } = input
  const skills = picks.filter(({ kind }) => kind === 'skill').map(({ id }) => id)
  const { search, base, grey } = prepare({ ...input, skills })
  if (!base || grey) return undefined
  const until = (base.end?.duration ?? search.grower.soonest(base).time) + LOOK_AHEAD

  const { hasTime } = input.data.source
  const roots = new Map<number, Grown>()
  const out = new Set<number>()
  let began: number | undefined
  const goesOn = rest.length > 0 && !rest.some((skill) => excluded.has(skill))
  for (const [at, pick] of picks.entries()) {
    const holdsOut = pick.skills.some((skill) => excluded.has(skill))
    // A string that holds an excluded skill is left out whole: that skill has its own place.
    if (!pick.skills.every(hasTime) || (holdsOut && pick.kind === 'string')) continue
    const isOut = holdsOut || excluded.has(pick.id)
    if (goesOn && pick.kind === 'skill' && pick.id === rest[0]) {
      const root = nextAll(search, base, rest)
      if (root) {
        roots.set(at, root)
        began = at
        continue
      }
    }
    const root = nextAll(search, base, pick.skills)
    if (!root) continue
    roots.set(at, root)
    if (isOut) out.add(at)
  }

  /** The combo after each skill of a pick. */
  const ofPick = (at: number) => {
    const list: Grown[] = []
    for (let one = roots.get(at); one && one !== base; one = one.parent) list.unshift(one)
    return list.slice(0, picks[at].skills.length)
  }
  const ready = search.grower.soonest(base)
  const rightNow = (at: number) => {
    const { time, damage } = search.grower.soonest(ofPick(at).at(-1)!)
    // At least a frame: a skill that takes no time is not worth any amount.
    return (damage - ready.damage) / Math.max(time - ready.time, 1 / FRAME_RATE)
  }
  let now: number | undefined
  let most = -Infinity
  for (const at of roots.keys()) {
    if (out.has(at)) continue
    const worth = rightNow(at)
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
  const buffs = search.grower.runsOut(base)

  return {
    usable: [...roots.keys()],
    out,
    began,
    now,
    until,
    look: ({ picks: among, second, rate }) => {
      const by = rate === undefined ? plain(search) : { ...search, rate }
      const best = among.map((at) => ({ combo: roots.get(at)!, value: -Infinity }))
      explore(
        by,
        best.map(({ combo }, group) => ({ combo, group })),
        base,
        until,
        second ? SECOND_LOOK : FIRST_LOOK,
        (combo, group) => {
          const value = (damageAhead(combo) + by.rate * styled(by, combo, base)) / until
          if (value > best[group].value) best[group] = { combo, value }
          return true
        },
      )
      return best.map(({ combo, value }, group): Look => {
        const at = among[group]
        const own = ofPick(at)
        const applied = new Set(own.flatMap((one) => search.grower.applies(one)))
        const length = at === began ? rest.length : Math.max(SEQUENCE, own.length)
        return {
          at,
          value,
          sequence: stepsOf(combo, base).slice(0, length),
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
  { at, sequence, dps, renews, wait }: Look,
  labels: SuggestionLabel[],
): Suggestion => ({
  pick: picks[at],
  labels,
  sequence,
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
