// The combo generator and the suggestions of the combo builder (decision
// 0064): one search that adds skills to a combo as the builder does, and
// keeps the best combos at every moment. Plain functions with no screen; a
// page runs them in a worker, since a whole combo can take seconds.
//
// The search does a fixed amount of work and never stops after a time, so the
// same settings give the same result on every computer. It finds a very good
// combo; it cannot prove the best.
import { scoreBuilding, type BuildStep, type Pick } from './comboBuilder.ts'
import type { ComboResult, MethodData, MethodOptions } from './dpsMethod.ts'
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
  const from = Math.min(...roots.map(({ combo }) => combo.start))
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
  /** Best first, but for the row of the sequence begun, which is the first. At most 5. */
  rows: Suggestion[]
  /** The excluded skills that would be among them, best first. */
  excluded: Suggestion[]
}

/** The width for each pick, and for a second look at the best ones. */
const FIRST_LOOK: Width = { kept: 2, same: 1, moment: 0.2 }
const SECOND_LOOK: Width = { kept: 40, same: 8, moment: 0.2 }
const SECOND_LOOKS = 4

/**
 * The skills and strings to add next. None for an empty combo, or one with
 * a grey skill. `picks`: the strings and skills of the builder's lists.
 * `rest`: what is left of the sequence the user began by adding its first
 * skill.
 */
export function suggestNext(
  input: Omit<SearchInput, 'skills'> & { picks: readonly Pick[]; rest?: readonly string[] },
): Suggestions {
  const { picks, excluded, rest = [] } = input
  const singles = picks.filter(({ kind }) => kind === 'skill')
  const { search, base, grey } = prepare({ ...input, skills: singles.map(({ id }) => id) })
  if (!base || grey) return { rows: [], excluded: [] }
  const now = base.end?.duration ?? search.grower.soonest(base).time
  const until = now + LOOK_AHEAD

  type Candidate = {
    pick: Pick
    root: Grown
    out: boolean
    began: boolean
    value: number
    best: Grown
  }
  const { hasTime } = input.data.source
  const candidates = picks.flatMap((pick): Candidate[] => {
    const out = pick.skills.some((skill) => excluded.has(skill))
    if (!pick.skills.every(hasTime) || (out && pick.kind === 'string')) return []
    const root = nextAll(search, base, pick.skills)
    return root ? [{ pick, root, out, began: false, value: -Infinity, best: root }] : []
  })
  const begun = singles.find(({ id }) => id === rest[0])
  if (begun && !rest.some((skill) => excluded.has(skill))) {
    const root = nextAll(search, base, rest)
    if (root) {
      const at = candidates.findIndex(({ pick }) => pick === begun)
      candidates[at] = { pick: begun, root, out: false, began: true, value: -Infinity, best: root }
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
  const look = (by: Search, among: readonly Candidate[], width: Width) => {
    for (const one of among) Object.assign(one, { value: -Infinity, best: one.root })
    explore(
      by,
      among.map(({ root }, group) => ({ combo: root, group })),
      base,
      until,
      width,
      (combo, group) => {
        const value = (damageAhead(combo) + by.rate * styled(by, combo, base)) / until
        const one = among[group]
        if (value > one.value) Object.assign(one, { value, best: combo })
        return true
      },
    )
  }
  let by = search
  if (input.style !== 'most-damage') {
    // The damage a second a style is counted in: that of the best way on with no style.
    look(plain(search), candidates.filter(({ out }) => !out), FIRST_LOOK)
    const usual = Math.max(0, ...candidates.map(({ best }) => damageAhead(best) / until))
    by = { ...search, rate: usual }
  }
  look(by, candidates, FIRST_LOOK)
  const byValue = (a: Candidate, b: Candidate) => b.value - a.value
  const again = [...candidates].sort(byValue).slice(0, SECOND_LOOKS)
  look(by, again, SECOND_LOOK)
  candidates.sort(byValue)
  const usable = candidates.filter(({ out }) => !out)

  /** The combos after each skill of a pick. */
  const chain = (combo: Grown) => {
    const list: Grown[] = []
    for (let at: Grown | undefined = combo; at && at !== base; at = at.parent) list.unshift(at)
    return list
  }
  const ofPick = ({ pick, root }: Candidate) => chain(root).slice(0, pick.skills.length)

  const ready = search.grower.soonest(base)
  const rightNow = (one: Candidate) => {
    const { time, damage } = search.grower.soonest(ofPick(one).at(-1)!)
    // At least a frame: a skill that takes no time is not worth any amount.
    return (damage - ready.damage) / Math.max(time - ready.time, 1 / 60)
  }
  const buffs = search.grower.runsOut(base)
  const renewed = new Map(
    candidates.map((one) => {
      const applied = new Set(ofPick(one).flatMap((combo) => search.grower.applies(combo)))
      return [one, buffs.filter(({ code }) => applied.has(code))]
    }),
  )

  const labels = new Map<Candidate, SuggestionLabel[]>()
  const label = (one: Candidate | undefined, what: SuggestionLabel) => {
    if (one) labels.set(one, [...(labels.get(one) ?? []), what])
  }
  label(usable.find(({ began }) => began), 'next')
  label(usable[0], 'ahead')
  label(
    usable.reduce<Candidate | undefined>(
      (best, one) => (!best || rightNow(one) > rightNow(best) ? one : best),
      undefined,
    ),
    'now',
  )
  const firstOut = buffs
    .filter(({ at }) => at < until)
    .sort((a, b) => a.at - b.at)
    .find(({ code }) => usable.some((one) => renewed.get(one)!.some((buff) => buff.code === code)))
  if (firstOut) {
    label(usable.find((one) => renewed.get(one)!.some(({ code }) => code === firstOut.code)), 'renews')
  }

  // The labelled ones have a place; the best of the others fill the rest.
  const places = ROWS - labels.size
  const others = usable.filter((one) => !labels.has(one)).slice(0, places)
  const shown = usable.filter((one) => labels.has(one) || others.includes(one))
  shown.sort((a, b) => Number(b.began) - Number(a.began) || byValue(a, b))

  const suggestion = (one: Candidate): Suggestion => ({
    pick: one.pick,
    labels: labels.get(one) ?? [],
    sequence: stepsOf(one.best, base).slice(
      0,
      one.began ? rest.length : Math.max(SEQUENCE, one.pick.skills.length),
    ),
    dps: damageAhead(one.best) / until,
    renews: renewed.get(one)!.map(({ code }) => code),
    wait: ofPick(one).reduce((sum, { waited }) => sum + waited, 0),
  })
  const fifth = usable[ROWS - 1]?.value ?? -Infinity
  return {
    rows: shown.map(suggestion),
    excluded: candidates.filter(({ out, value }) => out && value > fifth).map(suggestion),
  }
}

/** What is kept of the excluded skills of a class and spec: the list is worked out from it. */
export type Exclusions = {
  /** "Add skills with a cooldown of 60 s or more". */
  byCooldown: boolean
  seconds: number
  /** The skills the user added, and those the user took out. */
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

