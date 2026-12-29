// What the combo builder's parts show, from the rules of comboBuilder.ts and
// the figures of scoreCombo (app-screens.md, "Combo builder"; decisions 0039
// and 0040). No formula here: every time and every check comes from those.
import type { Check } from '../components/CheckList/CheckList.tsx'
import type { StripStep } from '../components/ComboStrip/ComboStrip.tsx'
import type { PickListRow } from '../components/PickList/PickList.tsx'
import {
  breakText,
  pickRow,
  warningText,
  type BuildStep,
  type Building,
  type Pick,
} from './comboBuilder.ts'
import type { ComboResult, MethodData, MethodOptions } from './dpsMethod.ts'
import { leadsInto, refills, learnedChecks, lowerDamage } from './builtUp.ts'
import type { ScoredCombo } from './comboFigures.ts'
import { givesText, listed, noTimings } from './format.ts'

export { givesText }
import { ADD_ONS } from './parameterTicks.ts'
import type { ComboSource } from './researchData.ts'
import type { SkillInfo } from './skillInfo.ts'

/** How the builder names and draws the skills of one class and spec. */
export type BuilderSkills = {
  source: ComboSource
  /** The skill data, for a class that has a skills.json, or a game-skills.json that is fetched. */
  data?: MethodData
  nameOf: (code: string) => string
  iconOf: (code: string) => string | undefined
  /** What the tooltip says of a skill. */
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
    // A skill that begins out of a step or a run waits with no wait written.
    const own = !step.wait && (scored?.wait ?? 0) > 0
    return {
      code: step.skill,
      name: skills.nameOf(step.skill),
      icon: skills.iconOf(step.skill),
      start: scored?.state === 'counted' ? scored.start : undefined,
      state: result ? scored?.state : undefined,
      wait: step.wait || own ? (scored?.wait ?? 0) : undefined,
      ...(own && { fixedWait: true }),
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
 * The text of the selected step in `SelectedSkillBar`: "Takes 0.62 s, cut
 * short by Ghost Claw (0.96 s in full)", or why it has no time. A grey step
 * says the time it would take where it stands (mock 21). The last skill of
 * a loop that starts again is cut short by the loop's first skill. A skill
 * before a wait plays in full, so nothing cuts it short. Every time is the
 * scorer's. A skill known by its number then says what its tooltip says.
 */
export function stepText(
  index: number,
  result: ComboResult | undefined,
  skills: BuilderSkills,
  building?: { steps: readonly BuildStep[]; loop: boolean },
): string {
  const text = timeText(index, result, skills, building)
  const facts = building && tooltipFacts(skills.infoOf?.(building.steps[index]?.skill))
  if (!facts) return text
  return text.endsWith('.') ? `${text} ${facts}` : `${text}. ${facts}`
}

/** What `stepText` says of the step's time. */
function timeText(
  index: number,
  result: ComboResult | undefined,
  skills: BuilderSkills,
  building?: { steps: readonly BuildStep[]; loop: boolean },
): string {
  const scored = result?.steps[index]
  if (!result || !skills.data) return 'No timings for this class yet. It adds no time and no damage.'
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
  const cut = next >= 0 && !building?.steps[next]?.wait && !result.steps[next].wait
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

/** The input of a skill, from its data or its tooltip. */
export function inputOf(code: string, skills: BuilderSkills): string | undefined {
  const input = skills.data?.source.input(code) ?? skills.infoOf?.(code)?.input
  return input && written(input)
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
      const line = pick.kind === 'skill' ? inputOf(pick.id, skills) : undefined
      return { id: pick.id, name: pick.name, icons, line, available: true }
    }
    const row = pickRow(building, pick, skills.data, options)
    let line: string | undefined
    if (row.reason) line = breakText(row.reason, skills.nameOf)
    else if (row.warning) line = warningText(row.warning, skills.nameOf)
    else if (row.wait !== undefined) line = `Adds a wait of ${tenths(row.wait)} s`
    else if (pick.kind === 'string') line = `${pick.skills.length} skills`
    else {
      line = inputOf(pick.id, skills)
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

/**
 * The name of a buff that runs out, for "Too slow for this combo."
 * (`runsOut` of dpsMethod.ts): a skill's effect by its name, as Checks has
 * it; an add-on by what it gives, as its tick words it ("Attack speed
 * +10%"); a passive by its name.
 */
export function buffName(code: string, data: MethodData, steps: readonly BuildStep[]): string {
  const effect = data.source.effects(steps.map(({ skill }) => skill)).find((one) => one.code === code)
  if (effect) return effectName(effect.name)
  const addOn = ADD_ONS.find(({ kind }) => kind === code)
  if (addOn) return givesText(addOn.gives)
  return data.source.timedPassives.find((passive) => passive.code === code)?.name ?? code
}

const NOTHING_TO_CHECK: Check = {
  title: 'Nothing to check yet',
  text: 'Add a skill to see its timing and buffs.',
}

/** Checks for a class whose skill data is not there: it can only count the skills. */
export function checksWithNoData(steps: number): Check[] {
  return steps === 0
    ? [NOTHING_TO_CHECK]
    : [{ title: 'Skills with no timings', text: noTimings(steps) }]
}

/** The names of the skills of a combo that cannot be learned together (decision 0066), by choice. */
export function together(steps: readonly BuildStep[], skills: BuilderSkills): string[][] {
  const codes = new Set(steps.map(({ skill }) => skill))
  return (skills.data?.source.choices ?? []).flatMap((choice) => {
    const both = choice.filter((skill) => codes.has(skill))
    return both.length < 2 ? [] : [both.map(skills.nameOf)]
  })
}

/** What to say of them. */
export const notTogether = (steps: readonly BuildStep[], skills: BuilderSkills): string[] =>
  together(steps, skills).map(
    (names) => `${listed(names)} cannot be learned together. Use only one of them.`,
  )

/**
 * The rows of Checks (app-screens.md, "Loops and buffs"; decision 0063):
 * every buff, met or not; the timing, the loop, steps the game may not let
 * come out and skills that cannot be learned together (decision 0066) only
 * when they are a problem; each skill that does less than it could, and the
 * learned skill that counts. `better`: it was chosen for the user
 * (`ScoredCombo`). `speed`: the attack speed of "Used" the figures are for, a whole
 * percent; left out, the source's own with no buff up.
 */
export function builderChecks(
  result: ComboResult,
  steps: readonly BuildStep[],
  loop: boolean,
  skills: BuilderSkills,
  speed?: number,
  better?: ScoredCombo['better'],
): Check[] {
  const checks: Check[] = []
  if (result.break) {
    const leads =
      result.break.kind === 'form' && skills.data
        ? leadsInto(skills.data.source, result.break.form, skills.nameOf)
        : result.break.kind === 'empty' && skills.data
          ? refills(skills.data.source, result.break.state, skills.nameOf)
          : undefined
    checks.push({
      state: 'problem',
      title: 'timing',
      text:
        result.break.kind === 'cooldown'
          ? `${skills.nameOf(result.break.skill)} is used again before it is ready.`
          : `${breakText(result.break, skills.nameOf)}.${leads ? ` ${leads}` : ''}`,
    })
  }
  if (loop && result.loopProblem) {
    checks.push({
      state: 'problem',
      title: 'loop',
      text: `It cannot start again: ${breakText(result.loopProblem, skills.nameOf)}. The figures are those of one pass.`,
    })
  }
  for (const warning of result.warnings) {
    checks.push({
      state: 'problem',
      title: `step ${warning.step}`,
      text: `${warningText(warning, skills.nameOf)}. It is counted all the same.`,
    })
  }
  const source = skills.data?.source
  const codes = steps.map(({ skill }) => skill)
  for (const text of notTogether(steps, skills)) {
    checks.push({ state: 'problem', title: 'skills', text })
  }
  if (source) checks.push(...lowerDamage(source, result, skills.nameOf))
  if (source && steps.length > 0) {
    checks.push(...learnedChecks(source, skills.data?.learned ?? [], better, skills.nameOf))
  }
  const effects = source?.effects(codes) ?? []
  // A buff given only by skills with no time has no row: they are left out of every check.
  const checked = new Set(
    source?.effects(codes.filter((code) => source.hasTime(code))).map(({ code }) => code),
  )
  for (const check of result.effects) {
    const effect = effects.find(({ code }) => code === check.code)
    if (!effect || !checked.has(effect.code)) continue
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
  if (source?.estimated && result.untimed < steps.length) {
    const used = speed ?? Math.round(source.attackSpeed * 100)
    checks.push({
      title: 'Estimated times',
      text: `Times are estimates from the game's files, at attack speed +${used}%.`,
    })
  }
  if (result.unsure > 0) {
    checks.push({
      title: 'Pairs not sure',
      text: result.unsure === 1 ? '1 pair is not sure.' : `${result.unsure} pairs are not sure.`,
    })
  }
  for (const { what, why } of source?.notCounted(codes) ?? []) {
    checks.push({ title: 'Not counted', text: `${what}. ${why}` })
  }
  if (result.untimed > 0) {
    checks.push({
      title: 'Skills with no timings',
      text: noTimings(result.untimed),
    })
  }
  return checks.length > 0 ? checks : [NOTHING_TO_CHECK]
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
