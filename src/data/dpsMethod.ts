// The DPS method of specs/dps-method.md: a combo's damage, duration and DPS,
// the figures of each step, where the combo breaks and why, and how long
// each effect goes without being renewed, worked out from the skill data
// file (decision 0031). Plain functions, no screen: every page takes its
// figures from here and adds no formula of its own.
//
// Which steps count: dps-method.md, "What is shown when data is missing"
// and "Where a combo breaks" (decision 0039). A step with no time is left
// out of every check and every time, as if it were not in the combo.
//
// Not built here (out of scope, see the spec): the on-cooldown damage of a
// skill, Black Spirit's Rage, a change of attack speed, the first 10 s of a
// loop.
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
  /** Effects already up at the start: effect code (`AS`) → seconds left. Not used for a loop. */
  effectsUp?: Readonly<Record<string, number>>
  /** Default: on for a combo of our own (`timingsByDefault`). */
  timings?: boolean
}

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

export type ComboBreak = {
  /** The step, counted from 1. At a loop's restart: the first step. */
  step: number
  kind: BreakKind
  skill: string
  /** The skill before it, for `entry`, `exit` and `wait`. */
  before?: string
  /** Seconds until it is ready, for `cooldown`. */
  ready?: number
}

/**
 * `counted`: timed and before the break. `not-counted`: from the break on
 * (grey). `no-timings`: a step with no time, never grey.
 */
export type StepState = 'counted' | 'not-counted' | 'no-timings'

export type StepResult = {
  skill: string
  /** With timings on. */
  state?: StepState
  /** Seconds waited before this step (at a loop's first step with a time: the wait back to the start). */
  wait?: number
  /** `start_s`. Counted steps only. */
  start?: number
  bestFrames?: number
  countedFrames?: number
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
  /** The buff bonus (0.16 is +16%). When the damage is timed. */
  bonus?: number
  damage?: number
  /** Of the combo's damage, 0 to 1. */
  share?: number
  /** Skill `%/s`. When the combo has a DPS. */
  dps?: number
  /** Combo `%/s` so far, up to the end of this step. When the combo has a DPS. */
  comboDps?: number
}

/** How long an effect goes without being renewed (app-screens.md, "Loops and buffs"). */
export type EffectCheck = {
  code: string
  /** The longest time without renewing it, seconds. None when it is never applied nor up. */
  longest?: number
  /** At most the effect's length. */
  ok: boolean
}

export type ComboResult = {
  steps: StepResult[]
  /** Total damage, `%`. With timings off, the plain sum (no bonus). */
  damage?: number
  /** Seconds. */
  duration?: number
  /** `%/s`. */
  dps?: number
  /** Whether timings are on: checks, starts and the buff bonus. */
  timed: boolean
  /** The first step that fails, with timings on. */
  break?: ComboBreak
  /** Steps counted for the figures. */
  counted: number
  /** Steps with no time, with timings on. */
  untimed: number
  /** Links between counted steps that were not seen in footage. */
  unseen: number
  /** For a loop: why it cannot restart. Its figures are then those of one pass. */
  loopProblem?: ComboBreak
  /** One for each effect of the skill data, when a step is counted. */
  effects: EffectCheck[]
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

/** The steps of a sequence; `~X` marks a wait before X. */
export function parseSeq(seq: string): { skill: string; wait: boolean }[] {
  return seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => ({ skill: step.replace(/^~/, ''), wait: step.startsWith('~') }))
}

/**
 * The entry rules of `skill` after `before` (undefined: it is the first).
 * `afterWait`: a wait comes between them.
 */
function entryBreak(
  data: MethodData,
  skill: string,
  before: string | undefined,
  afterWait: boolean,
): Omit<ComboBreak, 'step'> | undefined {
  const entry = data.skillData.skills[skill]
  const after = entry?.after
  if (after === undefined || before === undefined) return undefined
  if (after.length === 0) return { kind: 'first', skill }
  if (afterWait) return entry?.after_wait ? undefined : { kind: 'entry-wait', skill }
  const named = after.includes(before) || after.includes(data.parts[before] ?? before)
  return named ? undefined : { kind: 'entry', skill, before }
}

/** Whether the link from `a` to `b` was seen in footage. */
function seen(data: SkillDataFile, a: string, b: string): boolean {
  return data.pairs.strong.includes(`${a} ${b}`) || data.pairs.any_after.includes(a)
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
  const sequence = parseSeq(combo.seq)
  const timingsOn = options.timings ?? timingsByDefault(combo.source)
  const toSeconds = (frames: number) => (frames * margin) / FRAME_RATE

  if (!timingsOn) {
    // The plain sum of every step with damage, with no bonus.
    const plain = sequence.map((step) => {
      const entry = skills[step.skill]
      return entry ? skillDamage(entry) : undefined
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
    return {
      steps,
      damage,
      timed: false,
      counted: sequence.length,
      untimed: 0,
      unseen: 0,
      effects: [],
    }
  }

  const timedAt = sequence.flatMap((step, i) => (hasTime(skillData, step.skill) ? [i] : []))
  const keyOf = (code: string) => parts[code] ?? code
  const cooldownOf = (code: string) => skills[keyOf(code)]?.cooldown ?? undefined

  // Walk the timed steps in counted seconds: checks, starts, waits.
  type Walked = { i: number; start: number; wait: number; frames?: number }
  const walked: Walked[] = []
  let broken: ComboBreak | undefined
  const lastUse = new Map<string, number>()
  const firstUse = new Map<string, number>()
  for (const [j, i] of timedAt.entries()) {
    const step = sequence[i]
    const prev = walked[j - 1]
    const before = prev && sequence[prev.i].skill
    const afterWait = prev !== undefined && step.wait
    const rule = entryBreak(data, step.skill, before, afterWait)
    if (rule) {
      broken = { step: i + 1, ...rule }
      break
    }
    let start = 0
    if (prev) {
      const prevEntry = skills[before] as SkillEntry
      const frames = afterWait
        ? framesInFull(prevEntry)
        : framesBefore(skillData, before, step.skill)
      if (frames === undefined) {
        broken = { step: i + 1, kind: afterWait ? 'wait' : 'exit', skill: step.skill, before }
        break
      }
      prev.frames = frames
      start = prev.start + toSeconds(frames)
    }
    const key = keyOf(step.skill)
    const cooldown = cooldownOf(step.skill)
    const last = lastUse.get(key)
    let wait = 0
    if (last !== undefined && cooldown !== undefined) {
      if (afterWait) {
        wait = Math.max(0, cooldown - (start - last))
        start += wait
      } else if (start - last < cooldown - EPSILON) {
        broken = { step: i + 1, kind: 'cooldown', skill: step.skill, ready: cooldown - (start - last) }
        break
      }
    }
    lastUse.set(key, start)
    if (!firstUse.has(key)) firstUse.set(key, start)
    walked.push({ i, start, wait })
  }

  // A loop restarts: the last skill must be allowed before the first, and
  // every cooldown met on every pass.
  let loopProblem: ComboBreak | undefined
  let restartWait = 0
  let loopEnd: number | undefined
  if (combo.kind === 'loop' && !broken && walked.length > 0) {
    const first = walked[0]
    const last = walked[walked.length - 1]
    const firstStep = sequence[first.i]
    const lastSkill = sequence[last.i].skill
    const rule = entryBreak(data, firstStep.skill, lastSkill, firstStep.wait)
    const lastEntry = skills[lastSkill] as SkillEntry
    const frames = firstStep.wait
      ? framesInFull(lastEntry)
      : framesBefore(skillData, lastSkill, firstStep.skill)
    if (rule) loopProblem = { step: first.i + 1, ...rule }
    else if (frames === undefined) {
      loopProblem = {
        step: first.i + 1,
        kind: firstStep.wait ? 'wait' : 'exit',
        skill: firstStep.skill,
        before: lastSkill,
      }
    } else {
      // The pass must last until every skill is ready again at its first use.
      const end = last.start + toSeconds(frames)
      let needed = 0
      let late: string | undefined
      for (const [key, used] of lastUse) {
        const cooldown = skills[key]?.cooldown ?? undefined
        if (cooldown === undefined) continue
        const until = used + cooldown - (firstUse.get(key) as number)
        if (until > needed) {
          needed = until
          late = key
        }
      }
      if (firstStep.wait) {
        restartWait = Math.max(0, needed - end)
        last.frames = frames
        loopEnd = end + restartWait
      } else if (end < needed - EPSILON) {
        const skill = sequence[walked.find(({ i }) => keyOf(sequence[i].skill) === late)!.i].skill
        loopProblem = { step: first.i + 1, kind: 'cooldown', skill, ready: needed - end }
      } else {
        last.frames = frames
        loopEnd = end
      }
    }
  }

  // The steps counted end where the combo breaks; the last one plays in
  // full, so one that cannot moves the end back.
  let count = walked.length
  if (loopEnd === undefined) {
    while (count > 0) {
      const last = walked[count - 1]
      const frames = framesAtEnd(skills[sequence[last.i].skill] as SkillEntry)
      if (frames !== undefined) {
        last.frames = frames
        break
      }
      broken ??= { step: last.i + 1, kind: 'last', skill: sequence[last.i].skill }
      count -= 1
    }
  }
  const counted = walked.slice(0, count)
  const lastCounted = counted[counted.length - 1]
  const duration =
    loopEnd ?? (lastCounted ? lastCounted.start + toSeconds(lastCounted.frames as number) : 0)

  // Effects: up at the start (a loop: left from the pass before), then
  // renewed by each skill that applies them.
  const effectStart = new Map<string, number>()
  if (loopEnd !== undefined) {
    for (const { i, start } of counted) {
      for (const effect of skillData.effects) {
        if (effect.by.includes(sequence[i].skill)) effectStart.set(effect.code, start - duration)
      }
    }
  } else if (combo.kind !== 'loop') {
    for (const effect of skillData.effects) {
      const left = options.effectsUp?.[effect.code]
      if (left !== undefined && left > 0) effectStart.set(effect.code, left - effect.seconds)
    }
  }
  const renewals = new Map<string, number[]>(skillData.effects.map((e) => [e.code, []]))
  const bonuses = counted.map(({ i, start }) => {
    let bonus = 0
    for (const effect of skillData.effects) {
      const since = effectStart.get(effect.code)
      if (bonusOn && since !== undefined && start - since < effect.seconds - EPSILON) {
        bonus += effect.bonus
      }
    }
    for (const effect of skillData.effects) {
      if (effect.by.includes(sequence[i].skill)) {
        effectStart.set(effect.code, start)
        renewals.get(effect.code)!.push(start)
      }
    }
    return bonus
  })

  const effects: EffectCheck[] =
    counted.length === 0
      ? []
      : skillData.effects.map((effect) => {
          const times = renewals.get(effect.code)!
          const left = combo.kind !== 'loop' ? options.effectsUp?.[effect.code] : undefined
          const up = left !== undefined && left > 0
          if (times.length === 0 && !up) return { code: effect.code, ok: false }
          let longest = 0
          if (loopEnd !== undefined) {
            longest = times[0] + duration - times[times.length - 1]
          } else {
            let from = up ? (left as number) - effect.seconds : 0
            for (const at of times) {
              longest = Math.max(longest, at - from)
              from = at
            }
            longest = Math.max(longest, duration - from)
          }
          for (const [n, at] of times.entries()) {
            if (n > 0) longest = Math.max(longest, at - times[n - 1])
          }
          return { code: effect.code, longest, ok: longest <= effect.seconds + EPSILON }
        })

  let unseen = 0
  for (const [j, { i }] of counted.entries()) {
    const next = counted[j + 1] ?? (loopEnd !== undefined ? counted[0] : undefined)
    if (next === undefined || sequence[next.i].wait) continue
    if (!seen(skillData, sequence[i].skill, sequence[next.i].skill)) unseen += 1
  }

  const damages = counted.map(({ i }, n) => skillDamage(skills[sequence[i].skill] as SkillEntry) * (1 + bonuses[n]))
  const hasFigures = counted.length > 0
  const damage = hasFigures ? damages.reduce((sum, value) => sum + value, 0) : undefined
  const dps = damage !== undefined && duration > 0 ? damage / duration : undefined

  const byIndex = new Map(counted.map((w, n) => [w.i, n]))
  const timed = new Set(timedAt)
  let sofar = 0
  const steps = sequence.map((step, i): StepResult => {
    const n = byIndex.get(i)
    const atEnd = timed.has(i) ? framesAtEnd(skills[step.skill] as SkillEntry) : undefined
    const full = atEnd === undefined ? undefined : toSeconds(atEnd)
    if (n === undefined) {
      if (!timed.has(i)) return { skill: step.skill, state: 'no-timings' }
      const next = sequence.slice(i + 1).find((later) => hasTime(skillData, later.skill))
      const taken =
        next === undefined
          ? atEnd
          : next.wait
            ? framesInFull(skills[step.skill] as SkillEntry)
            : framesBefore(skillData, step.skill, next.skill)
      return {
        skill: step.skill,
        state: 'not-counted',
        full,
        wouldTake: taken === undefined ? undefined : toSeconds(taken),
      }
    }
    const w = counted[n]
    const frames = w.frames as number
    const seconds = toSeconds(frames)
    const result: StepResult = {
      skill: step.skill,
      state: 'counted',
      wait: n === 0 && loopEnd !== undefined ? restartWait : w.wait,
      start: w.start,
      bestFrames: frames,
      countedFrames: frames * margin,
      seconds,
      full,
      bonus: bonuses[n],
      damage: damages[n],
      share: damage ? damages[n] / damage : undefined,
    }
    sofar += damages[n]
    if (dps !== undefined) {
      result.dps = damages[n] / seconds
      result.comboDps = sofar / (w.start + seconds)
    }
    return result
  })

  return {
    steps,
    damage,
    duration: hasFigures ? duration : undefined,
    dps,
    timed: true,
    break: broken,
    counted: counted.length,
    untimed: sequence.length - timedAt.length,
    unseen,
    loopProblem,
    effects,
  }
}
