// The DPS method of specs/dps-method.md: a combo's damage, duration and DPS,
// the figures of each step, where the combo breaks and why, and how long
// each effect goes without being renewed, worked out from the skill data
// file (decision 0031) and the buff and zone files (decisions 0053 and 0055). Plain functions, no screen: every page takes its
// figures from here and adds no formula of its own.
//
// Which steps count: dps-method.md, "What is shown when data is missing"
// and "Where a combo breaks" (decision 0039). A step with no time is left
// out of every check and every time, as if it were not in the combo.
//
// Not built here (out of scope, see the spec): the on-cooldown damage of a
// skill, the first 10 s of a loop, a displayed AP in place of the total.
import type { ComboKind, SkillCode } from './researchData.ts'
import { BUFFS, ZONES } from './skillData.ts'
import type { BuffsFile, Gives, SkillDataFile, SkillEntry, Zone, ZonesFile } from './skillData.ts'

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
/** dps-method.md, Constants: `counted_frames = frames × margin`. */
export const MARGIN = 1.04
/** dps-method.md, Window: the most passes a loop is repeated for its steady state. */
const PASSES = 50
/** Seconds compared as the research scripts compare them. */
const EPSILON = 1e-9

/** The skill data of one class and spec, with the buff and zone data. */
export type MethodData = {
  skillData: SkillDataFile
  /** Skill code → the skill it is a part of (`of` in combos.json). */
  parts: Readonly<Record<string, string>>
  /** What Black Spirit's Rage gives. None for a class and spec with no such toggle. */
  rage?: Gives
  /** What the class buff gives. None when the class and spec has no known one. */
  classBuff?: Gives
  zones: ZonesFile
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
  const known = folder !== undefined
  return {
    skillData,
    parts,
    rage: known && !buffs.rage.except?.includes(folder) ? buffs.rage.gives : undefined,
    classBuff: known ? buffs.class_buffs[folder]?.gives : undefined,
    zones,
  }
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
  /** The attack speed the use runs at: 0.55 is +55%. Counted steps only. */
  attackSpeed?: number
  /** The time of the use in the timings spec, at `ATTACK_SPEED_OF_TIMES`. */
  bestFrames?: number
  /** `frames × margin`, at the use's attack speed. */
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
  /** What the buffs add to its damage: `damage / skill_damage − 1` (0.163 is +16.3%). Counted steps only. */
  gain?: number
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
  /** The total AP and zone the gains of AP and monster DP are worked out with. With timings on. */
  player?: Player
  /**
   * The total AP is not above the zone's reduction: "too weak for this
   * zone" (decision 0053, point 5). AP and monster DP buffs then count for
   * nothing.
   */
  tooWeak?: true
}

/**
 * Timings are on only for a combo of our own: one whose source starts with
 * `computed` or `user` (dps-method.md, "What is shown when data is missing").
 */
export function timingsByDefault(source: string): boolean {
  return source.startsWith('computed') || source.startsWith('user')
}

/** `skill_damage` of one use: tooltip percentages with the expected crit. */
export function skillDamage(
  entry: SkillEntry,
  critRate: number = CRIT_RATE,
  critDamage: number = CRIT_DAMAGE,
): number {
  const base = entry.hits.reduce((sum, [percent, count]) => sum + percent * count, 0)
  const p = Math.min(1, entry.crit_bonus + critRate)
  return base * (1 + (critDamage - 1) * p)
}

/** `frames`: a time of the timings spec at another attack speed (0.4 is +40%). */
export function framesAt(entry: SkillEntry, bestFrames: number, attackSpeed: number): number {
  const fixed = entry.fixed ?? 0
  return fixed + ((bestFrames - fixed) * (1 + ATTACK_SPEED_OF_TIMES)) / (1 + attackSpeed)
}

/** `net AP`: what is left of a total AP in a zone. `shred` is what debuffs take off the monster's reduction. */
function netAp(total: number, zone: Zone, shred = 0): number {
  const over = Math.max(0, total - zone.cap)
  return Math.min(total, zone.cap) + zone.over_cap * over - (zone.reduction - shred)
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
  const critRate = options.critRate ?? CRIT_RATE
  const { skillData, parts } = data
  const skills = skillData.skills
  const sequence = parseSeq(combo.seq)
  const timingsOn = options.timings ?? timingsByDefault(combo.source)

  if (!timingsOn) {
    // The plain sum of every step with damage, with no buff.
    const plain = sequence.map((step) => {
      const entry = skills[step.skill]
      return entry ? skillDamage(entry, critRate) : undefined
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

  const player = playerOf(data.zones, options)
  const tooWeak = bonusOn && player.totalAp <= player.zone.reduction
  const loop = combo.kind === 'loop'
  const always = new Set(options.alwaysOn ?? [])
  const toggles = [
    ...(options.rage && data.rage ? [data.rage] : []),
    ...(options.classBuff && data.classBuff ? [data.classBuff] : []),
  ]
  /** One value of every buff that is up: the highest of the skills' buffs, plus each toggle's. */
  const given = (up: ReadonlySet<string>, key: string) => {
    let highest = 0
    for (const effect of skillData.effects) {
      if (up.has(effect.code)) highest = Math.max(highest, effect.gives[key] ?? 0)
    }
    return toggles.reduce((sum, toggle) => sum + (toggle[key] ?? 0), highest)
  }
  /** How far the buffs that are up lower the monster's damage reduction. */
  const shredOf = (up: ReadonlySet<string>) => {
    let lowest = 0
    for (const effect of skillData.effects) {
      if (up.has(effect.code)) lowest = Math.min(lowest, effect.gives.monster_dp ?? 0)
    }
    return -toggles.reduce((sum, toggle) => sum + (toggle.monster_dp ?? 0), lowest)
  }
  const speedOf = (up: ReadonlySet<string>) => ATTACK_SPEED + given(up, 'attack_speed')
  const toSeconds = (entry: SkillEntry, frames: number, speed: number) =>
    (framesAt(entry, frames, speed) * margin) / FRAME_RATE
  /** `damage` of one use, with the buffs that are up when it starts. */
  const damageOf = (entry: SkillEntry, up: ReadonlySet<string>) => {
    if (!bonusOn) return skillDamage(entry, critRate)
    const critical = skillDamage(
      entry,
      critRate + given(up, 'crit_rate'),
      CRIT_DAMAGE + given(up, 'crit_damage'),
    )
    const ap = given(up, 'all_ap') + given(up, `${entry.type}_ap`)
    const apGain = tooWeak
      ? 1
      : netAp(player.totalAp + ap, player.zone, shredOf(up)) / netAp(player.totalAp, player.zone)
    const own = 0.5 + BACK_OWN
    const backGain =
      (1 + BACK_SHARE * (own + given(up, 'back_damage'))) / (1 + BACK_SHARE * own)
    return critical * apGain * backGain
  }

  const timedAt = sequence.flatMap((step, i) => (hasTime(skillData, step.skill) ? [i] : []))
  const keyOf = (code: string) => parts[code] ?? code
  const cooldownOf = (code: string) => skills[keyOf(code)]?.cooldown ?? undefined
  /** The effects up at `at`, given when each last started. */
  const upAt = (started: ReadonlyMap<string, number>, at: number) => {
    const up = new Set<string>()
    for (const effect of skillData.effects) {
      const since = started.get(effect.code)
      if (always.has(effect.code)) up.add(effect.code)
      else if (since !== undefined && at - since < effect.seconds - EPSILON) up.add(effect.code)
    }
    return up
  }

  // One pass over the timed steps in counted seconds: checks, starts,
  // waits, and what is up when each step starts. `started` holds when each
  // effect last started, and is brought up to date.
  type Walked = {
    i: number
    start: number
    wait: number
    up: ReadonlySet<string>
    speed: number
    frames?: number
  }
  type Pass = {
    walked: Walked[]
    broken?: ComboBreak
    lastUse: Map<string, number>
    firstUse: Map<string, number>
  }
  const walk = (started: Map<string, number>): Pass => {
    const walked: Walked[] = []
    const lastUse = new Map<string, number>()
    const firstUse = new Map<string, number>()
    for (const [j, i] of timedAt.entries()) {
      const step = sequence[i]
      const prev = walked[j - 1]
      const before = prev && sequence[prev.i].skill
      const afterWait = prev !== undefined && step.wait
      const rule = entryBreak(data, step.skill, before, afterWait)
      if (rule) return { walked, broken: { step: i + 1, ...rule }, lastUse, firstUse }
      let start = 0
      if (prev) {
        const prevEntry = skills[before] as SkillEntry
        const frames = afterWait
          ? framesInFull(prevEntry)
          : framesBefore(skillData, before, step.skill)
        if (frames === undefined) {
          const broken: ComboBreak = {
            step: i + 1,
            kind: afterWait ? 'wait' : 'exit',
            skill: step.skill,
            before,
          }
          return { walked, broken, lastUse, firstUse }
        }
        prev.frames = frames
        start = prev.start + toSeconds(prevEntry, frames, prev.speed)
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
          const broken: ComboBreak = {
            step: i + 1,
            kind: 'cooldown',
            skill: step.skill,
            ready: cooldown - (start - last),
          }
          return { walked, broken, lastUse, firstUse }
        }
      }
      // A skill does not gain from the buff it applies itself.
      const up = upAt(started, start)
      for (const effect of skillData.effects) {
        if (effect.by.includes(step.skill)) started.set(effect.code, start)
      }
      lastUse.set(key, start)
      if (!firstUse.has(key)) firstUse.set(key, start)
      walked.push({ i, start, wait, up, speed: speedOf(up) })
    }
    return { walked, lastUse, firstUse }
  }

  // How a pass of a loop ends: the last skill must be allowed before the
  // first, and the pass must last until every skill is ready again.
  type Restart = { problem?: ComboBreak; structural?: true; end?: number; wait: number; frames?: number }
  const restartOf = ({ walked, lastUse, firstUse }: Pass): Restart => {
    const first = walked[0]
    const last = walked[walked.length - 1]
    const firstStep = sequence[first.i]
    const lastSkill = sequence[last.i].skill
    const rule = entryBreak(data, firstStep.skill, lastSkill, firstStep.wait)
    const lastEntry = skills[lastSkill] as SkillEntry
    const frames = firstStep.wait
      ? framesInFull(lastEntry)
      : framesBefore(skillData, lastSkill, firstStep.skill)
    if (rule) return { problem: { step: first.i + 1, ...rule }, structural: true, wait: 0 }
    if (frames === undefined) {
      const problem: ComboBreak = {
        step: first.i + 1,
        kind: firstStep.wait ? 'wait' : 'exit',
        skill: firstStep.skill,
        before: lastSkill,
      }
      return { problem, structural: true, wait: 0 }
    }
    const end = last.start + toSeconds(lastEntry, frames, last.speed)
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
      const wait = Math.max(0, needed - end)
      return { end: end + wait, wait, frames }
    }
    if (end < needed - EPSILON) {
      const skill = sequence[walked.find(({ i }) => keyOf(sequence[i].skill) === late)!.i].skill
      const problem: ComboBreak = { step: first.i + 1, kind: 'cooldown', skill, ready: needed - end }
      return { problem, end, wait: 0, frames }
    }
    return { end, wait: 0, frames }
  }

  // What is up at the start: nothing for a loop, whose passes start with
  // what the pass before left.
  const initial = new Map<string, number>()
  if (!loop) {
    for (const effect of skillData.effects) {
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
          pass.walked[pass.walked.length - 1].frames = restart.frames
        }
        break
      }
      old = pass
      oldEnd = restart.end
      for (const [code, at] of started) started.set(code, at - restart.end)
      from = new Map(started)
      pass = walk(started)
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
      const frames = framesAtEnd(skills[sequence[last.i].skill] as SkillEntry)
      if (frames !== undefined) {
        last.frames = frames
        break
      }
      lastBreak ??= { step: last.i + 1, kind: 'last', skill: sequence[last.i].skill }
      count -= 1
    }
  }
  const counted = walked.slice(0, count)
  const lastCounted = counted[counted.length - 1]
  const secondsOf = (w: Walked) =>
    toSeconds(skills[sequence[w.i].skill] as SkillEntry, w.frames as number, w.speed)
  const duration = loopEnd ?? (lastCounted ? lastCounted.start + secondsOf(lastCounted) : 0)

  // When each effect was renewed by a counted step, and what is up at the
  // end of the counted steps.
  const renewals = new Map<string, number[]>(skillData.effects.map((e) => [e.code, []]))
  const atEnd = new Map(before)
  for (const { i, start } of counted) {
    for (const effect of skillData.effects) {
      if (effect.by.includes(sequence[i].skill)) {
        renewals.get(effect.code)!.push(start)
        atEnd.set(effect.code, start)
      }
    }
  }
  const endSpeed = speedOf(upAt(atEnd, duration))

  const effects: EffectCheck[] =
    counted.length === 0
      ? []
      : skillData.effects.map((effect): EffectCheck => {
          const times = renewals.get(effect.code)!
          const left = !loop ? options.effectsUp?.[effect.code] : undefined
          const up = left !== undefined && left > 0
          const set = always.has(effect.code) ? { always: true as const } : {}
          if (times.length === 0 && !up) return { code: effect.code, ok: 'always' in set, ...set }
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
          const ok = 'always' in set || longest <= effect.seconds + EPSILON
          return { code: effect.code, longest, ok, ...set }
        })

  let unseen = 0
  for (const [j, { i }] of counted.entries()) {
    const next = counted[j + 1] ?? (loopEnd !== undefined ? counted[0] : undefined)
    if (next === undefined || sequence[next.i].wait) continue
    if (!seen(skillData, sequence[i].skill, sequence[next.i].skill)) unseen += 1
  }

  const damages = counted.map(({ i, up }) => damageOf(skills[sequence[i].skill] as SkillEntry, up))
  const hasFigures = counted.length > 0
  const damage = hasFigures ? damages.reduce((sum, value) => sum + value, 0) : undefined
  const dps = damage !== undefined && duration > 0 ? damage / duration : undefined

  const byIndex = new Map(counted.map((w, n) => [w.i, n]))
  const timed = new Set(timedAt)
  let sofar = 0
  const steps = sequence.map((step, i): StepResult => {
    const n = byIndex.get(i)
    if (!timed.has(i)) return { skill: step.skill, state: 'no-timings' }
    const entry = skills[step.skill] as SkillEntry
    const inFull = framesAtEnd(entry)
    if (n === undefined) {
      // A step that is not counted has no start: it is timed at the attack
      // speed the counted steps end with.
      const next = sequence.slice(i + 1).find((later) => hasTime(skillData, later.skill))
      const taken =
        next === undefined
          ? inFull
          : next.wait
            ? framesInFull(entry)
            : framesBefore(skillData, step.skill, next.skill)
      return {
        skill: step.skill,
        state: 'not-counted',
        full: inFull === undefined ? undefined : toSeconds(entry, inFull, endSpeed),
        wouldTake: taken === undefined ? undefined : toSeconds(entry, taken, endSpeed),
      }
    }
    const w = counted[n]
    const frames = w.frames as number
    const seconds = secondsOf(w)
    const plain = skillDamage(entry, critRate)
    const result: StepResult = {
      skill: step.skill,
      state: 'counted',
      wait: n === 0 && loopEnd !== undefined ? restartWait : w.wait,
      start: w.start,
      attackSpeed: w.speed,
      bestFrames: frames,
      countedFrames: framesAt(entry, frames, w.speed) * margin,
      seconds,
      full: inFull === undefined ? undefined : toSeconds(entry, inFull, w.speed),
      gain: plain > 0 ? damages[n] / plain - 1 : 0,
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
    break: lastBreak,
    counted: counted.length,
    untimed: sequence.length - timedAt.length,
    unseen,
    loopProblem,
    effects,
    player: { totalAp: player.totalAp, zone: player.zone.id, stats: player.stats },
    ...(tooWeak && { tooWeak: true as const }),
  }
}
