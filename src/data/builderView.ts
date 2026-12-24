// What the combo builder's parts show, from the rules of comboBuilder.ts and
// the figures of scoreCombo (app-screens.md, "Combo builder"; decisions 0039
// and 0040). No formula here: every time and every check comes from those.
import type { Check } from '../components/CheckList/CheckList.tsx'
import type { StripStep } from '../components/ComboStrip/ComboStrip.tsx'
import type { PickListRow } from '../components/PickList/PickList.tsx'
import {
  breakText,
  pickRow,
  type BuildStep,
  type Building,
  type Pick,
} from './comboBuilder.ts'
import type { ComboResult, MethodData, MethodOptions } from './dpsMethod.ts'
import { noTimings } from './format.ts'
import { skillIcon } from './icons.ts'
import type { ComboSource } from './researchData.ts'
import type { SkillInfo } from './skillInfo.ts'

/** How the builder names and draws the skills of one class and spec. */
export type BuilderSkills = {
  source: ComboSource
  /** The skill data, for a class that has a skills.json. */
  data?: MethodData
  nameOf: (code: string) => string
  iconOf: (code: string) => string | undefined
  /** What the tooltip says of a skill, for a class with no skills.json. */
  infoOf?: (code: string) => SkillInfo | undefined
}

/** `"7.1"`, the one-decimal seconds of the builder's texts. */
const tenths = (value: number) => value.toFixed(1)

/** "quick slot" is written "Quick slot", as on the combo page. */
const written = (input: string) => (input === 'quick slot' ? 'Quick slot' : input)

/** The steps as `ComboStrip` shows them. `result` is none for a class with no data. */
export function stripSteps(
  steps: readonly BuildStep[],
  result: ComboResult | undefined,
  skills: BuilderSkills,
): StripStep[] {
  return steps.map((step, i) => {
    const scored = result?.steps[i]
    return {
      code: step.skill,
      name: skills.nameOf(step.skill),
      icon: skills.iconOf(step.skill),
      start: scored?.state === 'counted' ? scored.start : undefined,
      state: result ? scored?.state : undefined,
      wait: step.wait ? (scored?.wait ?? 0) : undefined,
    }
  })
}

/** "30 s" and "1.5 s": a tooltip's cooldown. */
const cooldownText = (seconds: number) => `${seconds} s`

/**
 * What the tooltip says of a skill, in one line, each part as the tooltip
 * prints it and ended with a full stop when it has no end of its own: its cooldown, its damage lines, its protections, its effects
 * and its PvP lines (research-data-files.md, "skill-tooltips.json"). None
 * for a skill with no tooltip data.
 */
export function tooltipFacts(info: SkillInfo | undefined): string | undefined {
  if (!info) return undefined
  const parts = [
    info.cooldown !== undefined ? `Cooldown ${cooldownText(info.cooldown)}` : undefined,
    ...(info.damage ?? []).map(({ text }) => text),
    ...(info.protections ?? []).map(({ text }) => text),
    ...(info.effects ?? []),
    ...(info.pvp ?? []),
  ].filter((part) => part !== undefined)
  // A line that ends a sentence itself, or opens a list, keeps its own end.
  const ended = parts.map((part) => (/[.:!?]$/.test(part) ? part : `${part}.`))
  return ended.length > 0 ? ended.join(' ') : undefined
}

/**
 * The text of the selected step in `SelectedSkillBar`: "Takes 0.64 s, cut
 * short by Ghost Claw (0.99 s in full)", or why it has no time. A grey step
 * says the time it would take where it stands (mock 21). The last skill of
 * a loop that starts again is cut short by the loop's first skill. A skill
 * before a wait plays in full, so nothing cuts it short. Every time is the
 * scorer's.
 */
export function stepText(
  index: number,
  result: ComboResult | undefined,
  skills: BuilderSkills,
  building?: { steps: readonly BuildStep[]; loop: boolean },
): string {
  const scored = result?.steps[index]
  if (!result || !skills.data) {
    const facts = building && tooltipFacts(skills.infoOf?.(building.steps[index]?.skill))
    const none = 'No timings for this class yet. It adds no time and no damage.'
    return facts ? `${none} ${facts}` : none
  }
  if (scored?.state === 'no-timings') return 'No timings. It adds no time and no damage.'
  const seconds = scored?.state === 'not-counted' ? scored.wouldTake : scored?.seconds
  if (scored === undefined || seconds === undefined) return 'Not counted.'
  const text = `Takes ${seconds.toFixed(2)} s`
  const timed = (at: number) => result.steps[at].state !== 'no-timings'
  let next = result.steps.findIndex((_, at) => at > index && timed(at))
  // After the last skill of a working loop comes its first skill again.
  if (next < 0 && building?.loop && !result.break && !result.loopProblem) {
    next = result.steps.findIndex((_, at) => timed(at))
  }
  const cut = next >= 0 && !building?.steps[next]?.wait
  if (scored.full === undefined || !cut || seconds >= scored.full - 1e-9) return text
  const by = skills.nameOf(result.steps[next].skill)
  return `${text}, cut short by ${by} (${scored.full.toFixed(2)} s in full)`
}

/**
 * The step that holds a loop's wait back to the start, from 0: the first
 * with a time (dps-method.md, "Window"). None when the combo is no loop or
 * no step has a time.
 */
export function restartStep(result: ComboResult | undefined, loop: boolean): number | undefined {
  if (!loop || !result) return undefined
  const at = result.steps.findIndex((step) => step.state !== 'no-timings')
  return at < 0 ? undefined : at
}

/** The rows of the lists, as `PickList` shows them (app-screens.md, "The lists"). */
export function pickListRows(
  building: Building,
  picks: readonly Pick[],
  skills: BuilderSkills,
  options: MethodOptions = {},
): PickListRow[] {
  return picks.map((pick) => {
    const icons = pick.skills.map((code) => ({ code, src: skills.iconOf(code) }))
    if (!skills.data) {
      // No time to show: the tooltip's input, as for a skill with timings.
      const input = pick.kind === 'skill' ? skills.infoOf?.(pick.id)?.input : undefined
      return { id: pick.id, name: pick.name, icons, line: input && written(input), available: true }
    }
    const row = pickRow(building, pick, skills.data, options)
    let line: string | undefined
    if (row.reason) line = breakText(row.reason, skills.nameOf)
    else if (row.wait !== undefined) line = `Adds a wait of ${tenths(row.wait)} s`
    else if (pick.kind === 'string') line = `${pick.skills.length} skills`
    else {
      const input = skills.data.skillData.skills[pick.id]?.input
      line = input && written(input)
      if (row.fasterAfter) {
        const faster = `Faster after ${skills.nameOf(row.fasterAfter)}`
        line = line ? `${line}. ${faster}` : faster
      }
    }
    return {
      id: pick.id,
      name: pick.name,
      icons,
      line,
      seconds: row.seconds,
      usual: row.usual,
      available: row.reason === undefined,
    }
  })
}

/** "Melee AP +20" from "melee AP +20" in skills.json. */
export function effectName(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

/** What a share is written as: "+15%" from 0.15. */
const shareText = (value: number) => `+${Math.round(value * 100)}%`
/** What points are written as: "+20", and "−20" with a minus sign. */
const pointsText = (value: number) => (value < 0 ? `−${-value}` : `+${value}`)

/** The words for each field of what a buff gives (research-data-files.md, "What a buff gives"). */
const GIVES: Readonly<Record<string, readonly [string, (value: number) => string]>> = {
  all_ap: ['All AP', pointsText],
  melee_ap: ['Melee AP', pointsText],
  ranged_ap: ['Ranged AP', pointsText],
  magic_ap: ['Magic AP', pointsText],
  monster_dp: ['Monster DP', pointsText],
  crit_rate: ['Critical rate', shareText],
  crit_damage: ['Critical damage', shareText],
  back_damage: ['Back attack damage', shareText],
  down_damage: ['Down attack damage', shareText],
  air_damage: ['Air attack damage', shareText],
  special_damage: ['All special attack damage', shareText],
  attack_speed: ['Attack speed', shareText],
  casting_speed: ['Casting speed', shareText],
  accuracy: ['Accuracy', pointsText],
}

/** "Melee AP +20" or "Monster DP −20": what a buff gives, from its `gives` in skills.json. */
export function givesText(gives: Readonly<Record<string, number>>): string {
  return Object.entries(gives)
    .flatMap(([field, value]) => {
      const words = GIVES[field]
      return words ? [`${words[0]} ${words[1](value)}`] : []
    })
    .join(', ')
}

/** The rows of Checks (app-screens.md, "Loops and buffs"). */
export function builderChecks(
  result: ComboResult,
  steps: readonly BuildStep[],
  loop: boolean,
  skills: BuilderSkills,
): Check[] {
  if (steps.length === 0) {
    return [{ title: 'Nothing to check yet', text: 'Add a skill to see its timing and buffs.' }]
  }
  const checks: Check[] = []
  if (result.break) {
    checks.push({
      state: 'problem',
      title: 'timing',
      text:
        result.break.kind === 'cooldown'
          ? `${skills.nameOf(result.break.skill)} is used again before it is ready.`
          : `${breakText(result.break, skills.nameOf)}.`,
    })
  } else {
    const waits = steps.some(({ wait }) => wait)
    checks.push({
      state: 'ok',
      title: 'timing',
      text: waits
        ? 'Every skill is ready when you use it, with the waits shown.'
        : 'Every skill is ready when you use it.',
    })
  }
  if (loop) {
    checks.push(
      result.loopProblem
        ? {
            state: 'problem',
            title: 'loop',
            text: `It cannot start again: ${breakText(result.loopProblem, skills.nameOf)}. The figures are those of one pass.`,
          }
        : { state: 'ok', title: 'loop', text: 'It can start again from step 1.' },
    )
  }
  const effects = skills.data?.skillData.effects ?? []
  for (const check of result.effects) {
    const effect = effects.find(({ code }) => code === check.code)
    if (!effect) continue
    checks.push({
      state: check.ok ? 'ok' : 'problem',
      title: effectName(effect.name),
      text:
        check.longest === undefined
          ? 'Never applied.'
          : `Longest time without renewing it: ${tenths(check.longest)} s. It lasts ${effect.seconds} s.`,
    })
  }
  if (result.unseen > 0) {
    checks.push({
      title: 'Estimated links',
      text:
        result.unseen === 1
          ? '1 link was not seen in footage. Its time is an estimate.'
          : `${result.unseen} links were not seen in footage. Their times are estimates.`,
    })
  }
  if (result.untimed > 0) {
    checks.push({
      title: 'Skills with no timings',
      text: noTimings(result.untimed),
    })
  }
  return checks
}

/** The message under the combo where it breaks (mock 21); none when it does not. */
export function breakMessage(
  result: ComboResult,
  waits: boolean,
  skills: BuilderSkills,
): { title: string; text: string } | undefined {
  const broken = result.break
  if (!broken) return undefined
  const fix =
    broken.kind === 'cooldown' && !waits
      ? ' Move it later, or turn on "Allow waits".'
      : broken.kind === 'cooldown'
        ? ' Move it later.'
        : ''
  return {
    title: `The combo breaks at step ${broken.step}.`,
    text: `${breakText(broken, skills.nameOf)}.${fix} The grey skills are not counted.`,
  }
}

/** The message after the builder wrote a wait (mock 63, decision 0040). */
export function waitMessage(step: number, seconds: number): { title: string; text: string } {
  return {
    title: `A wait was added before step ${step}.`,
    text: `The skill you picked was still on cooldown for ${tenths(seconds)} seconds.`,
  }
}

/** The skills of a class with a combos.json, named and drawn from it. */
export function researchedSkills(source: ComboSource, data?: MethodData): BuilderSkills {
  const whole = (code: string) => source.file.skills[code]?.of ?? code
  return {
    source,
    data,
    nameOf: (code) => source.file.skills[code]?.name ?? code,
    iconOf: (code) => skillIcon(code) ?? skillIcon(whole(code)),
  }
}
