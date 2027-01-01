// The rules of the combo builder (app-screens.md, "Combo builder"; decisions
// 0016 and 0039): how a combo is changed, where waits are written, and what
// each row of the lists says. Plain functions over the data files, no
// screen. Every figure and every check comes from `scoreCombo`; with the
// user's parameters, through `comboFigures.ts` (decision 0058).
import {
  methodOptions,
  scoreWith,
  type BuilderOptions,
  type ScoredClass,
  type ScoredCombo,
} from './comboFigures.ts'
import {
  FRAME_RATE,
  MOVE_WAIT,
  weaponAfter,
  scoreCombo,
  type ComboBreak,
  type ComboInput,
  type ComboResult,
  type ComboWarning,
  type MethodData,
  type MethodOptions,
} from './dpsMethod.ts'
import type { Parameters } from './parameters.ts'
import type { CombosFile } from './researchData.ts'
import { parseSeq, toSeq, withLeft, type Left, type SeqStep, type Way } from './seq.ts'

export { toSeq }

/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

/**
 * One step of the combo being built: a skill, whether a wait comes before
 * it, and the hits it lands when the next skill cuts it short early.
 */
export type BuildStep = SeqStep

/** The combo being built, as far as the rules need it. */
export type Building = {
  steps: readonly BuildStep[]
  loop: boolean
  /** "Allow waits". */
  waits: boolean
}

/** The steps of a `seq`. */
export const fromSeq: (seq: string) => BuildStep[] = parseSeq

/** The combo being built as the method takes it. Its source is the user: timings are on. */
export function comboOf(steps: readonly BuildStep[], loop: boolean): ComboInput {
  return { seq: toSeq(steps), kind: loop ? 'loop' : 'combo', built: true }
}

/** The figures of the combo being built. Timings are on: it is the user's own. `comesOut`: as in `scoreCombo`. */
export function scoreBuilding(
  steps: readonly BuildStep[],
  loop: boolean,
  data: MethodData,
  options: MethodOptions = {},
  comesOut?: (skill: string) => boolean,
): ComboResult {
  return scoreCombo(comboOf(steps, loop), data, { ...options, timings: true }, comesOut)
}

/**
 * The combo being built with the user's parameters and the builder's own
 * options: its figures, the attack speeds it works at, and the speed the
 * figures are for.
 */
export function scoreBuilt(
  steps: readonly BuildStep[],
  loop: boolean,
  data: MethodData,
  parameters: Parameters,
  of: ScoredClass,
  extra: BuilderOptions = {},
): ScoredCombo {
  return scoreWith(comboOf(steps, loop), data, parameters, of, extra)
}

/**
 * What the lists and the written waits are worked out with: the parameters
 * and the builder's own options, at the attack speed of the figures shown.
 * That is the user's, or the highest that works when the user's is too fast
 * (decision 0058, point 15). `scored`: the combo in the builder now; none
 * for an empty one.
 */
export function buildingOptions(
  parameters: Parameters,
  of: ScoredClass,
  extra: BuilderOptions,
  scored: ScoredCombo | undefined,
): MethodOptions {
  const options = methodOptions(parameters, of, extra)
  return scored ? { ...options, usedAttackSpeed: scored.speed } : options
}

/** Whether steps of a combo turn grey: those after a break, but not a last skill that only cannot end it. */
export const hasGrey = ({ break: broken }: ComboResult, count: number) =>
  broken !== undefined && !(broken.kind === 'last' && broken.step === count)

/** Why a combo cannot be saved (app-screens.md, "Save combo not available"). */
export type SaveProblem = 'empty' | 'grey' | 'loop'

/**
 * Why the combo being built cannot be saved: it is empty, or it works at no
 * attack speed, because it has grey skills or is a loop that cannot start
 * again. None when it can: it works at some attack speed, also when that is
 * not the user's (decision 0058, point 16). The builder's own options, such
 * as a buff already up, are not counted: they are not saved with the combo.
 * A class with no skill data has no checks, so only an empty combo is
 * refused.
 */
export function saveProblem(
  steps: readonly BuildStep[],
  loop: boolean,
  data: MethodData | undefined,
  parameters: Parameters,
  of: ScoredClass,
): SaveProblem | undefined {
  if (steps.length === 0) return 'empty'
  if (!data) return undefined
  const scored = scoreBuilt(steps, loop, data, parameters, of)
  if (scored.speeds) return undefined
  if (scored.result.break) return 'grey'
  return loop && scored.result.loopProblem ? 'loop' : undefined
}

/** Whether `b` breaks later than `a`, or not at all. */
function later(a: ComboResult, b: ComboResult): boolean {
  if (!b.break) return a.break !== undefined
  return a.break !== undefined && b.break.step > a.break.step
}

/** Whether `b` is at least as good as `a`: it breaks no earlier, warns of no more, and a loop that restarts still does. */
function noWorse(a: ComboResult, b: ComboResult): boolean {
  if (b.break && (!a.break || b.break.step < a.break.step)) return false
  if (b.warnings.length > a.warnings.length) return false
  return !(b.loopProblem && !a.loopProblem)
}

/**
 * With "Allow waits" on, after each change but "Remove a wait": a wait
 * before every step a wait fixes, from the first step to the last, and a
 * wait of 0 s that fixes nothing taken away. A loop can also need one only
 * because a later pass is faster than the first; those are written only
 * when the loop then holds.
 */
export function placeWaits(
  steps: readonly BuildStep[],
  loop: boolean,
  data: MethodData,
  options: MethodOptions = {},
): BuildStep[] {
  let current = steps.map((step) => ({ ...step }))
  let result = scoreBuilding(current, loop, data, options)
  for (;;) {
    const at = result.break && result.break.step - 1
    if (at === undefined || current[at].wait) break
    const tried = current.map((step, i) => (i === at ? { ...step, wait: true } : step))
    const triedResult = scoreBuilding(tried, loop, data, options)
    if (!later(result, triedResult)) break
    current = tried
    result = triedResult
  }
  if (loop && !result.break && result.loopProblem) {
    // One wait can uncover the next step that is not ready, in this pass or a later one.
    let tried = current
    let triedResult = result
    while (triedResult.loopProblem && !triedResult.break) {
      const at = triedResult.loopProblem.step - 1
      if (tried[at].wait) break
      tried = tried.map((step, i) => (i === at ? { ...step, wait: true } : step))
      triedResult = scoreBuilding(tried, loop, data, options)
    }
    if (!triedResult.loopProblem && !triedResult.break) {
      current = tried
      result = triedResult
    }
  }
  for (let i = 0; i < current.length; i++) {
    // One that begins out of a step or a run waits that long with no wait written.
    const own = data.source.begins(current[i].skill, result.steps[i].weapon) === 'moving' ? MOVE_WAIT : 0
    if (!current[i].wait || (result.steps[i].wait ?? 0) > own + EPSILON) continue
    const tried = current.map((step, n) => (n === i ? { ...step, wait: false } : step))
    const triedResult = scoreBuilding(tried, loop, data, options)
    if (noWorse(result, triedResult)) {
      current = tried
      result = triedResult
    }
  }
  return current
}

/** Add skills at the end. */
export function addSkills(steps: readonly BuildStep[], skills: readonly string[]): BuildStep[] {
  return [...steps, ...skills.map((skill) => ({ skill, wait: false }))]
}

/**
 * Add the steps of a suggestion or a part of one. `leaves`: how the last
 * step so far is left, when they cut it short early.
 */
export function addSequence(
  steps: readonly BuildStep[],
  { steps: added, leaves }: Sequence,
): BuildStep[] {
  const last = steps.at(-1)
  if (!last || added.length === 0) return [...steps, ...added]
  return [...steps.slice(0, -1), withLeft(last, leaves), ...added]
}

/** Steps to add to a combo, and how the step before them is left, when that is early. */
export type Sequence = { steps: readonly BuildStep[]; leaves?: Left }

/**
 * Each step left early goes back to all its hits when the step after it does
 * not allow its number, played the way it says, or there is none (decision 0067, point 6). A step
 * with no time is left out, as the method does.
 */
export function keepHits(steps: readonly BuildStep[], loop: boolean, data: MethodData): BuildStep[] {
  if (steps.every(({ hits }) => hits === undefined)) return [...steps]
  const { source } = data
  const timed = steps.flatMap(({ skill }, at) => (source.hasTime(skill) ? [at] : []))
  const kept = [...steps]
  let from: string | undefined
  let weapon = timed.length > 0 ? source.weapons?.first(steps[timed[0]].skill) : undefined
  if (weapon) from = source.weapons?.start(steps[timed[0]].skill, weapon)
  for (const [n, at] of timed.entries()) {
    const step = steps[at]
    const next = steps[timed[n + 1] ?? (loop ? timed[0] : -1)]
    const { hits, way } = step
    const allowed =
      hits !== undefined &&
      next !== undefined &&
      !next.wait &&
      source.leaves(step.skill, from, next.skill).includes(hits) &&
      (way === undefined || source.allows(step.skill, from, next.skill, hits, way))
    if (hits !== undefined && !allowed) kept[at] = withLeft(step, undefined)
    if (!next) break
    const led = next.wait ? undefined : source.before(step.skill, from, next.skill, hits, way)
    weapon = weaponAfter(led ?? source.inFull(step.skill, from), weapon)
    from = led?.into ?? (weapon && source.weapons?.start(next.skill, weapon))
  }
  return kept
}

/**
 * Set the hits a step lands before the next skill cuts it short. None: all
 * it can land before that skill. `way`: as `SeqStep.way`.
 */
export function setHits(
  steps: readonly BuildStep[],
  at: number,
  hits: number | undefined,
  way?: Way,
): BuildStep[] {
  const left = hits === undefined ? undefined : { hits, ...(way && { way }) }
  return steps.map((step, i) => (i === at ? withLeft(step, left) : step))
}

/**
 * Move the skill at `from` to `to` (a drop, or an arrow key). A wait
 * stays where it was: it belongs to the place, not to the skill.
 */
export function moveSkill(steps: readonly BuildStep[], from: number, to: number): BuildStep[] {
  const moved = [...steps]
  moved.splice(to, 0, ...moved.splice(from, 1))
  return moved.map((step, i) => ({ ...step, wait: steps[i].wait }))
}

/** Put a copy of a skill right after it, with the hits it is set to. A wait before it is not copied. */
export function cloneSkill(steps: readonly BuildStep[], at: number): BuildStep[] {
  return [...steps.slice(0, at + 1), { ...steps[at], wait: false }, ...steps.slice(at + 1)]
}

/** Remove a skill; the wait before it goes too. */
export function removeSkill(steps: readonly BuildStep[], at: number): BuildStep[] {
  return steps.filter((_, i) => i !== at)
}

/** Remove only the wait before a step. */
export function removeWait(steps: readonly BuildStep[], at: number): BuildStep[] {
  return steps.map((step, i) => (i === at ? { ...step, wait: false } : step))
}

/** Turn "Allow waits" off: every wait goes. */
export function withoutWaits(steps: readonly BuildStep[]): BuildStep[] {
  return steps.map((step) => ({ ...step, wait: false }))
}

/** A string or a single skill of the lists. */
export type Pick = {
  /** The string's id, or the skill code. */
  id: string
  kind: 'string' | 'skill'
  name: string
  skills: readonly string[]
}

/** What a row of the lists says (app-screens.md, "The lists"). */
export type PickRow = Pick & {
  /** Why it cannot be added; none when it can. */
  reason?: ComboBreak
  /** Set when it can be added, but the game may not let it come out. */
  warning?: ComboWarning
  /** Seconds of waits it would add; none when it adds none. */
  wait?: number
  /** Its time, seconds; none: "No timings". */
  seconds?: number
  /** Its usual time when the last skill of the combo makes it faster. */
  usual?: number
  /** The last skill of the combo, when it makes this one faster. */
  fasterAfter?: string
}

/** The strings of a class's combos.json, in the file's order. */
export function stringPicks(file: CombosFile): Pick[] {
  return file.combos
    .filter(({ kind }) => kind === 'string')
    .map(({ id, name, seq }) => ({ id, kind: 'string', name, skills: fromSeq(seq).map(({ skill }) => skill) }))
}

/** Every skill code of a class's combos.json: the ones with a time, then the others. */
export function skillPicks(file: CombosFile, data: MethodData | undefined): Pick[] {
  const picks = Object.entries(file.skills).map(
    ([code, skill]): Pick => ({ id: code, kind: 'skill', name: skill.name, skills: [code] }),
  )
  const timed = (pick: Pick) => data !== undefined && data.source.hasTime(pick.id)
  return [...picks.filter(timed), ...picks.filter((pick) => !timed(pick))]
}

/** The time of a single skill in the lists, in frames of the source. */
const skillFrames = (data: MethodData, skill: string) => data.source.listFrames(skill)

/**
 * The time of a string: its skills joined, the last one at its "anything
 * else" time (decision 0016, point 5). Best frames.
 */
function stringFrames(data: MethodData, skills: readonly string[]): number | undefined {
  let total = 0
  for (const [i, skill] of skills.entries()) {
    const next = skills[i + 1]
    const frames =
      next === undefined ? skillFrames(data, skill) : data.source.listFramesBefore(skill, next)
    if (frames === undefined) return undefined
    total += frames
  }
  return total
}

/**
 * The row of a string or a skill: whether it can be added now, why not,
 * the wait it would add, its time and its usual time. It tries the combo
 * with the row added and reads where it breaks.
 */
export function pickRow(
  building: Building,
  pick: Pick,
  data: MethodData,
  options: MethodOptions = {},
): PickRow {
  const toSeconds = (frames: number) => frames / FRAME_RATE
  const row: PickRow = { ...pick }

  const before = building.steps.length
  let steps = addSkills(building.steps, pick.skills)
  if (building.waits) steps = placeWaits(steps, building.loop, data, options)
  const result = scoreBuilding(steps, building.loop, data, options)
  const broken = result.break
  // A last skill that cannot end a combo is grey only until a skill follows.
  if (broken && broken.step > before && !(broken.kind === 'last' && broken.step === steps.length)) {
    row.reason = broken
  } else {
    row.warning = result.warnings.find(({ step }) => step > before)
    // The first step of a loop holds the wait of its restart, which no row speaks of unless it is written.
    const added = result.steps.slice(before).reduce((sum, step, i) => {
      return before + i > 0 || steps[i].wait ? sum + (step.wait ?? 0) : sum
    }, 0)
    if (added > EPSILON || steps.slice(before).some(({ wait }) => wait)) row.wait = added
  }

  if (pick.kind === 'string') {
    const frames = stringFrames(data, pick.skills)
    if (frames !== undefined) row.seconds = toSeconds(frames)
    return row
  }
  const frames = skillFrames(data, pick.id)
  if (frames === undefined) return row
  row.seconds = toSeconds(frames)

  // A skill that cuts the last skill of the combo short: its time, less
  // what the last skill loses.
  const now = scoreBuilding(building.steps, false, data, options)
  if (now.break) return row
  const last = [...now.steps].reverse().find(({ state }) => state === 'counted')
  if (!last) return row
  const lost = data.source.shorterBefore(last.skill, pick.id)
  if (lost === undefined) return row
  const shorter = Math.max(0, frames - lost)
  row.usual = row.seconds
  row.seconds = toSeconds(shorter)
  row.fasterAfter = last.skill
  return row
}

/** The words of a break (dps-method.md, "Where a combo breaks"). */
export function breakText(broken: ComboBreak, nameOf: (code: string) => string): string {
  const name = nameOf(broken.skill)
  switch (broken.kind) {
    case 'first':
      return 'Only works as the first skill'
    case 'entry':
    case 'exit':
      return `${name} cannot follow ${nameOf(broken.before ?? '')}`
    case 'entry-wait':
      return `${name} cannot start after a wait`
    case 'wait':
      return `Cannot wait after ${nameOf(broken.before ?? '')}`
    case 'last':
      return `${name} cannot be the last skill`
    case 'cooldown':
      return `${name}: ready in ${(broken.ready ?? 0).toFixed(1)} s`
    case 'form':
      return `${name} needs ${broken.form ?? ''}`
    case 'empty':
      return broken.needed === undefined
        ? `${broken.state ?? ''} runs out at ${name}`
        : `${name} needs ${broken.needed} ${broken.state ?? ''}${broken.needed > 1 ? 's' : ''}`
  }
}

/** The words of a step the game may not let come out (dps-method.md, "What can start a combo"). */
export function warningText(warning: ComboWarning, nameOf: (code: string) => string): string {
  const name = nameOf(warning.skill)
  const by = nameOf(warning.by ?? '')
  switch (warning.kind) {
    case 'first':
      return `${name} cannot be the first skill`
    case 'after-wait':
      return `${name} cannot start after a wait`
    case 'needs':
      return `${name} needs ${by} before it`
    case 'keys':
      return warning.before === undefined
        ? `${name} cannot start here, because ${by} has the same keys and comes out first`
        : `${name} cannot follow ${nameOf(warning.before)}, because ${by} has the same keys and comes out first`
    case 'weapon':
      return `${name} needs the ${warning.weapon} weapon`
  }
}

/** Whether a row matches the search: the name of a string, or of one of its skills. */
export function matchesSearch(
  pick: Pick,
  query: string,
  nameOf: (code: string) => string,
): boolean {
  const words = query.trim().toLowerCase()
  if (words === '') return true
  return [pick.name, ...pick.skills.map(nameOf)].some((name) => name.toLowerCase().includes(words))
}
