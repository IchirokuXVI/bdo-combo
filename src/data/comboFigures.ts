// A combo's figures with the user's parameters (decisions 0058, 0059 and
// 0060; dps-method.md, "Parameters"): the one place every page takes them
// from, so the builder, the cards and a combo's page never disagree. It adds
// no formula of its own: the figures are `scoreCombo`'s, the limits
// `attackSpeeds`'.
import addOnSkillsFile from '../../docs/research/damage/addon-skills.json'
import {
  attackSpeeds,
  runsOut,
  scoreCombo,
  usedAttackSpeed,
  type ComboBreak,
  type ComboInput,
  type ComboResult,
  type MethodData,
  type MethodOptions,
} from './dpsMethod.ts'
import { wholeNumber } from './format.ts'
import {
  addOnRows,
  alwaysOnAddOns,
  apAndMonster,
  gaveApAndMonster,
  sameStats,
  skillAddOns,
  statsFor,
  statsOf,
  stepNames,
  TYPICAL_ZONE,
  usesClassBuff,
  usesRage,
  zoneOf,
  type AddOnSkillsFile,
  type Parameters,
} from './parameters.ts'
import type { Skills } from './skillNumbers.ts'

// docs/research/damage/addon-skills.json
export const ADD_ON_SKILLS = addOnSkillsFile as unknown as AddOnSkillsFile

/** The class and spec a combo is scored for. */
export type ScoredClass = {
  /** `ninja-succession`: names the class buff, the passives and the add-on rows. */
  folder: string
  /** `skills` of its combos.json; empty for a class with none, whose steps are skill numbers. */
  skills: Skills
}

/**
 * What the builder adds to the parameters for the combo being built: "Buff
 * damage bonus", the effects already up, those set as always on, timings.
 */
export type BuilderOptions = Pick<
  MethodOptions,
  'bonus' | 'effectsUp' | 'alwaysOn' | 'timings'
>

/** The options of `scoreCombo` for these parameters and this class and spec. */
export function methodOptions(
  parameters: Parameters,
  of: ScoredClass,
  extra: BuilderOptions = {},
): MethodOptions {
  return {
    ...extra,
    stats: statsOf(parameters, of.folder),
    rage: usesRage(parameters, of.folder),
    classBuff: usesClassBuff(parameters, of.folder),
    alwaysOnAddOns: alwaysOnAddOns(parameters),
    addOns: skillAddOns(
      addOnRows(parameters, of.folder),
      ADD_ON_SKILLS,
      of.folder,
      stepNames(of.skills),
    ),
  }
}

/**
 * How the user's attack speed fits the combo (0058, points 12 and 15).
 * `none`: the combo works at no attack speed, or has its timings off.
 */
export type SpeedFit = 'fits' | 'too-fast' | 'too-slow' | 'none'

/** A combo's figures with the parameters, its limits, and the speed the figures are for. */
export type ScoredCombo = {
  /** The figures: at the user's attack speed, or at `speed` when that is too fast. */
  result: ComboResult
  /** The attack speeds of "Used" it works at, whole percents. None when no speed works. */
  speeds?: { highest: number; lowest?: number }
  /** The user's attack speed of "Used", a whole percent. */
  used: number
  /** The attack speed the figures are for: `used`, or the highest that works. */
  speed: number
  fit: SpeedFit
  /** Too fast: the step that is not ready at the user's attack speed. */
  early?: ComboBreak
  /** Too slow: the buff that runs out, and before which step (from 1). */
  runsOut?: { buff: string; step: number }
  /** What the figures are worked out with: with the better learned skill where none is picked. */
  data: MethodData
  /** The learned skill counted because the user picked none, and how much less each other one does, a share. */
  better?: { skill: string; others: readonly { skill: string; less: number }[] }
  /** Whether damage is shown beside `%/s`: the user gave both AP and monster (0058, point 11). */
  damage: boolean
}

const cache = new WeakMap<Parameters, WeakMap<MethodData, Map<string, ScoredCombo>>>()

type Speeds = ScoredCombo['speeds']
const speedsCache = new WeakMap<MethodData, Map<string, { speeds: Speeds }>>()

/**
 * The attack speeds a combo works at. They are worked out over every percent
 * of "Used", so they do not change with the stats, the ticks or the two
 * toggles: only with the combo, its add-ons, the builder's own options, and
 * whether any hits are down or air attacks, as a buff to those counts only then.
 * Remembered by those, so that a typed stat or a tick costs one score.
 */
function speedsOf(combo: ComboInput, data: MethodData, options: MethodOptions): Speeds {
  const byKey = speedsCache.get(data) ?? new Map<string, { speeds: Speeds }>()
  speedsCache.set(data, byKey)
  const { bonus, effectsUp, alwaysOn, timings, addOns, alwaysOnAddOns, stats } = options
  const key = JSON.stringify([
    combo.seq,
    combo.kind,
    combo.source,
    combo.built,
    { bonus, effectsUp, alwaysOn, timings },
    addOns,
    alwaysOnAddOns?.map(({ kind }) => kind),
    [(stats?.downShare ?? 0) > 0, (stats?.airShare ?? 0) > 0],
  ])
  const known = byKey.get(key)
  if (known) return known.speeds
  const speeds = attackSpeeds(combo, data, options)
  byKey.set(key, { speeds })
  return speeds
}

/** The highest attack speed the limits are looked for at; over it a combo is too fast only if it breaks. */
const TOP_SPEED = 100

/**
 * A combo's figures with the kept parameters. Remembered by combo, class
 * and parameters: the limits take up to 101 scores for each combo, and the
 * store gives the same parameters object until something changes.
 */
export function scoreWith(
  combo: ComboInput,
  data: MethodData,
  parameters: Parameters,
  of: ScoredClass,
  extra: BuilderOptions = {},
): ScoredCombo {
  const { open, learn } = data
  if (open && learn) {
    const ways = open.map((skill) => ({ skill, scored: scoreWith(combo, learn([skill]), parameters, of, extra) }))
    const worth = ({ scored: { result } }: (typeof ways)[number]) => result.dps ?? 0
    // Of two as good, the first.
    const best = ways.reduce((a, b) => (worth(b) > worth(a) ? b : a))
    const others = ways
      .filter((way) => way !== best)
      .map((way) => ({ skill: way.skill, less: worth(best) > 0 ? 1 - worth(way) / worth(best) : 0 }))
    return { ...best.scored, better: { skill: best.skill, others } }
  }
  const byData = cache.get(parameters) ?? new WeakMap<MethodData, Map<string, ScoredCombo>>()
  cache.set(parameters, byData)
  const byKey = byData.get(data) ?? new Map<string, ScoredCombo>()
  byData.set(data, byKey)
  const key = JSON.stringify([combo.seq, combo.kind, combo.source, combo.built, of.folder, extra])
  const known = byKey.get(key)
  if (known) return known

  const typed = methodOptions(parameters, of, extra)
  const used = usedAttackSpeed(data, typed)
  // One attack speed for the fit and for the figures: "Used", a whole percent.
  const options = { ...typed, usedAttackSpeed: used }
  const own = scoreCombo(combo, data, options)
  const speeds = speedsOf(combo, data, options)
  const damage = gaveApAndMonster(parameters)
  let made: Omit<ScoredCombo, 'data'>
  if (!speeds) {
    made = { result: own, used, speed: used, fit: 'none', damage }
  } else if (
    used > speeds.highest &&
    !(speeds.highest === TOP_SPEED && !own.break && !own.loopProblem)
  ) {
    // 0058, point 15: the figures are those at the highest attack speed that works.
    const result = scoreCombo(combo, data, { ...options, usedAttackSpeed: speeds.highest })
    made = {
      result,
      speeds,
      used,
      speed: speeds.highest,
      fit: 'too-fast',
      early: own.break ?? own.loopProblem,
      damage,
    }
  } else if (speeds.lowest !== undefined && used < speeds.lowest) {
    made = {
      result: own,
      speeds,
      used,
      speed: used,
      fit: 'too-slow',
      runsOut: runsOut(combo, data, options, speeds.highest),
      damage,
    }
  } else {
    made = { result: own, speeds, used, speed: used, fit: 'fits', damage }
  }
  const kept = { ...made, data }
  byKey.set(key, kept)
  return kept
}

/** "Attack speed needed" (0058, point 12): "42% to 72%", "Up to 50%" or "Any". None when no speed works. */
export function speedsText(speeds: ScoredCombo['speeds']): string | undefined {
  if (!speeds) return undefined
  if (speeds.lowest !== undefined) return `${speeds.lowest}% to ${speeds.highest}%`
  return speeds.highest >= 100 ? 'Any' : `Up to ${speeds.highest}%`
}

/** The same for a card, where nothing wraps: "42–72%", "≤43%" or "Any". */
export function shortSpeedsText(speeds: ScoredCombo['speeds']): string | undefined {
  if (!speeds) return undefined
  if (speeds.lowest !== undefined) return `${speeds.lowest}–${speeds.highest}%`
  return speeds.highest >= 100 ? 'Any' : `≤${speeds.highest}%`
}

/**
 * The line under the figures (0058, point 9): "Hermesia Castle, 2,213 AP",
 * or with a custom DP "Monster with 1,900 DP, 2,213 AP".
 */
export function monsterLine(parameters: Parameters): string {
  const { ap, monster } = apAndMonster(parameters)
  // A custom DP has no cap (0058, point 3); with nothing chosen the typical zone is used.
  const place =
    monster.cap === undefined
      ? `Monster with ${wholeNumber(monster.reduction)} DP`
      : (zoneOf(parameters)?.name ?? TYPICAL_ZONE)
  return `${place}, ${wholeNumber(ap)} AP`
}

/** Too fast: the attack speed the figures are for. */
const figuresAt = ({ speed }: ScoredCombo) => `The figures are for ${speed}%.`

/** Whether two sets of stats give a combo of this class and spec the same figures against the same monster. */
export function countTheSame(a: Parameters, b: Parameters, of: ScoredClass): boolean {
  const counted = (stats: Parameters) => JSON.stringify([monsterLine(stats), methodOptions(stats, of)])
  return sameStats(statsFor(a, of.folder), statsFor(b, of.folder)) || counted(a) === counted(b)
}

/**
 * What a combo's page says of the stats it was made with (0094, point 4):
 * "Hermesia Castle, 2,413 AP and 40% attack speed." `seen` is the text while the
 * figures are for them: a speed that is too fast is named there.
 */
export function madeWithTexts(
  stats: Parameters,
  scored: ScoredCombo,
): { unseen: string; seen: string } {
  const unseen = `${monsterLine(stats)} and ${scored.used}% attack speed.`
  return {
    unseen,
    seen: scored.fit === 'too-fast' ? `${unseen} ${figuresAt(scored)}` : unseen,
  }
}

/**
 * The message when the user's attack speed does not fit (mock 112): the
 * words in bold, the sentence for the builder's panel and a combo's page,
 * and the lines of a card's details. `skill` names a step's skill, `buff` a buff
 * as `runsOut` names it. With `elsewhere` the page shows the figures for other
 * stats than the user's: the message says whose speed it is about, and
 * nothing of figures that are not there (0094, point 6).
 */
export function speedMessage(
  scored: ScoredCombo,
  names: { skill: (code: string) => string; buff: (code: string) => string },
  elsewhere = false,
): { what: string; detail: string; lines: string[] } | undefined {
  const combo = elsewhere ? 'this combo with your stats' : 'this combo'
  if (scored.fit === 'too-fast') {
    const { early } = scored
    const figures = elsewhere ? '' : ` ${figuresAt(scored)}`
    return {
      what: `Too fast for ${combo}.`,
      detail: early
        ? `At your ${scored.used}% attack speed, ${names.skill(early.skill)} in step ${early.step} is not ready yet.${figures}`
        : `You have ${scored.used}% attack speed.${figures}`,
      lines: [
        `You have ${scored.used}%. It works up to ${scored.speed}%.`,
        figuresAt(scored),
      ],
    }
  }
  if (scored.fit === 'too-slow') {
    const out = scored.runsOut
    return {
      what: `Too slow for ${combo}.`,
      detail: out
        ? `At your ${scored.used}% attack speed, ${names.buff(out.buff)} runs out before step ${out.step}. The combo still works, with less damage.`
        : `At your ${scored.used}% attack speed a buff runs out. The combo still works, with less damage.`,
      lines: [
        `You have ${scored.used}%. It needs ${scored.speeds?.lowest}%.`,
        'A buff runs out, so it does less damage.',
      ],
    }
  }
  return undefined
}
