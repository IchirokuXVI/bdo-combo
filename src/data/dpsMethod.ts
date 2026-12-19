// The DPS method of specs/dps-method.md: a combo's damage, duration and DPS,
// and the figures of each step, worked out from the skill data file
// (decision 0031). Plain functions, no screen: every page takes its figures
// from here and adds no formula of its own.
//
// Not built here (out of scope, see the spec): scoring a loop (waits, the
// steady state), the on-cooldown damage of a skill, link rules, Black
// Spirit's Rage, a change of attack speed.
import type { ComboKind, SkillCode } from './researchData.ts'
import type { SkillDataFile, SkillEntry } from './skillData.ts'

/** dps-method.md, Constants. */
export const CRIT_DAMAGE = 2.795
/** dps-method.md, Constants: `crit_rate` outside Black Spirit's Rage. */
export const CRIT_RATE = 0.63
/** dps-method.md, Constants: frames per second. */
export const FRAME_RATE = 60
/** dps-method.md, Constants: `counted_frames = best_frames × margin`. */
export const MARGIN = 1.04
/** Seconds compared as the research scripts compare them. */
const EPSILON = 1e-9

/** The skill data of one class and spec. */
export type MethodData = {
  skillData: SkillDataFile
  /** Skill code → the skill it is a part of (`of` in combos.json). */
  parts: Readonly<Record<string, string>>
}

/** The skill data of a class and spec, with the parts of skills from its combos.json. */
export function methodData(
  skillData: SkillDataFile,
  codes: Readonly<Record<string, SkillCode>>,
): MethodData {
  const parts: Record<string, string> = {}
  for (const [code, entry] of Object.entries(codes)) {
    if (entry.of !== undefined) parts[code] = entry.of
  }
  return { skillData, parts }
}

export type ComboInput = {
  /** Skill codes separated by spaces; `~X` is a wait before X. */
  seq: string
  kind: ComboKind
  /** `source` in combos.json: it decides whether timings are on. */
  source: string
}

export type MethodOptions = {
  /** Default `MARGIN`. */
  margin?: number
  /** The buff damage bonus; default on. Off: the plain sum of the skills. */
  bonus?: boolean
  /** Effects already up at the start: effect code (`AS`) → seconds left. */
  effectsUp?: Readonly<Record<string, number>>
  /** Default: on for a combo of our own (`timingsByDefault`). */
  timings?: boolean
}

export type StepResult = {
  skill: string
  /** Seconds waited before this step for its cooldown. When every step has a time. */
  wait?: number
  /** `start_s`. When every step has a time. */
  start?: number
  bestFrames?: number
  countedFrames?: number
  /** `time_s`. */
  seconds?: number
  /** The buff bonus (0.16 is +16%). When the damage is timed. */
  bonus?: number
  /** When every step has damage. */
  damage?: number
  /** Of the combo's damage, 0 to 1. */
  share?: number
  /** Skill `%/s`. When the combo has a DPS. */
  dps?: number
  /** Combo `%/s` so far, up to the end of this step. When the combo has a DPS. */
  comboDps?: number
}

/** Why a figure is missing. `step` counts from 1. */
export type Gap =
  | { kind: 'loop' }
  | { kind: 'timings-off' }
  | { kind: 'no-damage'; step: number }
  | { kind: 'no-time'; step: number }
  | { kind: 'no-cooldown'; step: number }
  | { kind: 'on-cooldown'; step: number }

export type ComboResult = {
  steps: StepResult[]
  /** Total damage, `%`. With no times, the plain sum (no bonus). */
  damage?: number
  /** Seconds. */
  duration?: number
  /** `%/s`. */
  dps?: number
  /** Whether `damage` includes the buff bonus. */
  timed: boolean
  gaps: Gap[]
}

/**
 * Timings are on only for a combo of our own: one whose source starts with
 * `computed` or `user` (dps-method.md, "What is shown when data is missing").
 */
export function timingsByDefault(source: string): boolean {
  return source.startsWith('computed') || source.startsWith('user')
}

/** `skill_damage` of one use: tooltip percentages with the expected crit. */
export function skillDamage(entry: SkillEntry): number {
  const base = entry.hits.reduce((sum, [percent, count]) => sum + percent * count, 0)
  const p = Math.min(1, entry.crit_bonus + CRIT_RATE)
  return base * (1 + (CRIT_DAMAGE - 1) * p)
}

/**
 * `best_frames` of a use (dps-method.md, "Which time a use takes"). `next`
 * is the following skill; none when the use plays in full.
 */
function bestFrames(
  data: SkillDataFile,
  skill: string,
  entry: SkillEntry,
  next: { skill: string; afterWait: boolean } | undefined,
): number | undefined {
  if (next === undefined) return entry.whole ?? entry.end ?? entry.frames ?? undefined
  if (next.afterWait) return entry.whole ?? entry.frames ?? undefined
  const pair = data.times.find((t) => t.skill === skill && t.next === next.skill)
  return pair?.frames ?? entry.frames ?? undefined
}

/** The steps of a sequence; `~X` marks a wait before X. */
function parse(seq: string): { skill: string; wait: boolean }[] {
  return seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => ({ skill: step.replace(/^~/, ''), wait: step.startsWith('~') }))
}

/** A combo's figures, as dps-method.md works them out. */
export function scoreCombo(
  combo: ComboInput,
  data: MethodData,
  options: MethodOptions = {},
): ComboResult {
  const margin = options.margin ?? MARGIN
  const bonusOn = options.bonus ?? true
  const { skillData, parts } = data
  const skills = skillData.skills
  const sequence = parse(combo.seq)
  const gaps: Gap[] = []

  const timingsOn = combo.kind !== 'loop' && (options.timings ?? timingsByDefault(combo.source))
  if (combo.kind === 'loop') gaps.push({ kind: 'loop' })
  else if (!timingsOn) gaps.push({ kind: 'timings-off' })

  const entries = sequence.map((step) => skills[step.skill])
  const plain = entries.map((entry) => (entry ? skillDamage(entry) : undefined))
  const noDamage = plain.findIndex((value) => value === undefined)
  if (noDamage >= 0) gaps.push({ kind: 'no-damage', step: noDamage + 1 })

  const frames = sequence.map((step, i) => {
    const entry = entries[i]
    if (!entry) return undefined
    const following = sequence[i + 1]
    return bestFrames(
      skillData,
      step.skill,
      entry,
      following ? { skill: following.skill, afterWait: following.wait } : undefined,
    )
  })
  const noTime = timingsOn ? frames.findIndex((value) => value === undefined) : -1
  if (noTime >= 0) gaps.push({ kind: 'no-time', step: noTime + 1 })

  // Walk the combo in counted seconds: starts, waits, cooldowns, effects.
  type Walked = { wait: number; start: number; seconds: number; bonus: number }
  let walked: Walked[] | undefined
  let end = 0
  let cooldownGap = false
  if (timingsOn && noTime < 0) {
    walked = []
    const lastUse = new Map<string, number>()
    const effectStart = new Map<string, number>()
    for (const effect of skillData.effects) {
      const left = options.effectsUp?.[effect.code]
      if (left !== undefined && left > 0) effectStart.set(effect.code, left - effect.seconds)
    }
    let t = 0
    for (const [i, step] of sequence.entries()) {
      const key = parts[step.skill] ?? step.skill
      const cooldown = skills[key]?.cooldown ?? undefined
      const last = lastUse.get(key)
      let wait = 0
      if (step.wait && last !== undefined) {
        if (cooldown === undefined) {
          gaps.push({ kind: 'no-time', step: i + 1 })
          walked = undefined
          break
        }
        wait = Math.max(0, cooldown - (t - last))
      }
      const start = t + wait
      if (last !== undefined && !cooldownGap) {
        if (cooldown === undefined) {
          gaps.push({ kind: 'no-cooldown', step: i + 1 })
          cooldownGap = true
        } else if (start - last < cooldown - EPSILON) {
          gaps.push({ kind: 'on-cooldown', step: i + 1 })
          cooldownGap = true
        }
      }
      lastUse.set(key, start)
      // Effects up when the use starts; the skill gains nothing from its own.
      let bonus = 0
      if (bonusOn) {
        for (const effect of skillData.effects) {
          const since = effectStart.get(effect.code)
          if (since !== undefined && start - since < effect.seconds - EPSILON) bonus += effect.bonus
        }
      }
      for (const effect of skillData.effects) {
        if (effect.by.includes(step.skill)) effectStart.set(effect.code, start)
      }
      const seconds = ((frames[i] as number) * margin) / FRAME_RATE
      walked.push({ wait, start, seconds, bonus })
      t = start + seconds
    }
    end = t
  }

  const damages =
    noDamage >= 0
      ? undefined
      : plain.map((value, i) => (value as number) * (1 + (walked ? walked[i].bonus : 0)))
  const damage = damages?.reduce((sum, value) => sum + value, 0)
  const duration = walked && !cooldownGap ? end : undefined
  const dps = damage !== undefined && duration !== undefined ? damage / duration : undefined

  let sofar = 0
  const steps = sequence.map((step, i): StepResult => {
    const result: StepResult = { skill: step.skill }
    const w = walked?.[i]
    if (w) {
      result.wait = w.wait
      result.start = w.start
      result.bestFrames = frames[i]
      result.countedFrames = (frames[i] as number) * margin
      result.seconds = w.seconds
      result.bonus = w.bonus
    }
    if (damages && damage !== undefined) {
      result.damage = damages[i]
      result.share = damages[i] / damage
      sofar += damages[i]
      if (w && dps !== undefined) {
        result.dps = damages[i] / w.seconds
        result.comboDps = sofar / (w.start + w.seconds)
      }
    }
    return result
  })

  return { steps, damage, duration, dps, timed: walked !== undefined, gaps }
}
