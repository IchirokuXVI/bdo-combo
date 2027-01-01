// What the combo and layout page shows, worked out once here so no
// component reads the data files (ui-workflow: pages take their data from
// outside). The rules: app-screens.md, "Details that come from the approved
// mocks"; the figures: dps-method.md, with the user's parameters, through
// `scoreWith` only (decision 0058, point 10).
import type { Figures, FiguresStats } from '../components/ComboFigures/ComboFigures.tsx'
import type { SlotPlay, ViewSlot } from '../components/LayoutView/LayoutView.tsx'
import type { SkillText } from '../components/SkillTextDialog/SkillTextDialog.tsx'
import type { SkillChoice } from '../components/SkillDialog/SkillDialog.tsx'
import type { ListSlot } from '../components/SlotList/SlotList.tsx'
import type { ComboStep } from '../components/StepTable/StepTable.tsx'
import type { ComboPageData, PageLayout } from '../pages/Combo/ComboPage.tsx'
import { comboScore, FIRST_PARAMETERS, speedNote } from './browse.ts'
import { classLine } from './classLine.ts'
import {
  countTheSame,
  madeWithTexts,
  monsterLine,
  speedsText,
  type ScoredClass,
} from './comboFigures.ts'
import type { ComboInput, MethodData } from './dpsMethod.ts'
import { noTimings } from './format.ts'
import { methodDataOf } from './gameMethod.ts'
import { specFolder } from './gameSkills.ts'
import { shortInput } from './inputText.ts'
import { ownSpacing, withSpacing } from './layoutSpacing.ts'
import { cardLink, ownLinks } from './links.ts'
import {
  duplicates,
  placedSlots,
  SLOTS_OF_EACH_KIND,
  slotName,
  type SlotKind,
} from './layoutEditing.ts'
import { hasSetStats, type Parameters } from './parameters.ts'
import { keyLabel } from './quickSlotKeys.ts'
import {
  COMBO_SOURCES,
  LAYOUTS,
  skillName,
  sourceFor,
  withFetched,
  type ComboEntry,
  type ComboSource,
  type Layout,
  type LayoutSlot,
  type LayoutsFile,
  type Link,
} from './researchData.ts'
import { skillsOfSeq } from './seq.ts'

/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

/** A combo, loop or string and the file it is in. */
export type FoundCombo = { source: ComboSource; entry: ComboEntry }

/** The combo `<folder>/<id>`, such as `ninja-succession/C1`, of a combos.json. */
export function findCombo(
  folder: string,
  id: string,
  sources: readonly ComboSource[] = COMBO_SOURCES,
): FoundCombo | undefined {
  for (const source of sources) {
    if (source.folder !== folder) continue
    const entry = source.file.combos.find(
      (one) => one.id === id && (one.kind === 'combo' || one.kind === 'loop'),
    )
    if (entry) return { source: withFetched(source), entry }
  }
  return undefined
}

/** The parts a step, slot or input is looked up with. */
type Context = {
  source: ComboSource
  layout?: Layout
  /** The link the layout is shown with, if any. */
  link?: Link
}

const iconOf = (source: ComboSource, code: string): string | undefined =>
  source.info?.[code]?.iconUrl

/** Seconds: that of the game's files, which the method counts with, else its tooltip's; none for a skill in neither. */
function cooldownOf(source: ComboSource, code: string): number | undefined {
  return (
    source.game?.skills[code]?.cooldown ??
    source.info?.[code]?.cooldown
  )
}

/** `quick slot` is written "Quick slot". */
const written = (input: string | undefined) => (input === 'quick slot' ? 'Quick slot' : input)

/**
 * What a step of the combo is pressed with: the link's `inputs`, then the
 * tooltip's input. Never the layout's, which can be any note.
 */
function pressOf({ source, link }: Context, code: string): string | undefined {
  return written(link?.inputs?.[code] ?? source.info?.[code]?.input)
}

/** The text of a skill in a cooldown slot: what the layout sets, else how it is pressed. */
function slotText(context: Context, code: string): SkillText {
  const set = written(context.layout?.inputs?.[code])
  return { set, default: pressOf(context, code), known: knownInputs(context.source, code) }
}

/** The text a layout draws: an input short (decision 0051), the user's own note as it is. */
function drawnText({ set, default: usual, known }: SkillText): string | undefined {
  if (set !== undefined && !known.includes(set)) return set
  const input = set ?? usual
  return input && shortInput(input)
}

/**
 * The text of each skill in a cooldown slot, as the picture draws it with
 * `link`: what Apply layout writes into the game's input guide (decisions
 * 0052 and 0097).
 */
export function drawnInputs(layout: Layout, link?: Link): Record<string, string> {
  const context = { source: sourceFor(layout.class, layout.spec), layout, link }
  return Object.fromEntries(
    layout.cd.flatMap(({ skill }) => {
      if (skill === null) return []
      const drawn = drawnText(slotText(context, skill))
      return drawn ? [[skill, drawn]] : []
    }),
  )
}

/** The skills whose text in the layout is the user's own note, not an input the app knows. */
export function ownNotes(layout: Layout): string[] {
  const context = { source: sourceFor(layout.class, layout.spec), layout }
  return Object.keys(layout.inputs ?? {}).filter((skill) => {
    const { set, known } = slotText(context, skill)
    return set !== undefined && !known.includes(set)
  })
}

/** The key of a quick slot, "ALT + 8"; none when it has none. */
function hotkeyOf(layout: Layout, slot: number): string | undefined {
  const key = layout.keys?.[slot]
  return key && keyLabel(key)
}

/** Every input the app's files give a skill: its usual one, then those of layouts and links. */
function knownInputs(source: ComboSource, code: string): string[] {
  const layouts = LAYOUTS.layouts.filter(
    (one) => one.class === source.class && one.spec === source.spec,
  )
  // By their layout: the folder of a saved combo's source is not that of the data.
  const links = LAYOUTS.links.filter((one) => layouts.some(({ id }) => id === one.layout))
  const all = [
    source.info?.[code]?.input,
    ...[...layouts, ...links].map((one) => one.inputs?.[code]),
  ].map(written)
  return [...new Set(all)].filter((input) => input !== undefined)
}

/** `cd15` is C16 (`SlotNo` 15), `qs1` is Q1 (quickslot 1). */
function stepSlotName(key: string): string | undefined {
  const match = /^(cd|qs)(\d+)$/.exec(key)
  return match ? slotName(match[1] as SlotKind, Number(match[2])) : undefined
}

/** Every slot of a layout, cooldown slots first, in the order of the file. */
function namedSlots<Slot extends LayoutSlot>(layout: { cd: readonly Slot[]; qs: readonly Slot[] }) {
  return [
    ...layout.cd.map((slot) => ({ ...slot, name: slotName('cd', slot.slot) })),
    ...layout.qs.map((slot) => ({ ...slot, name: slotName('qs', slot.slot) })),
  ]
}

/** Those that are shown on the layout. */
const shownSlots = (layout: Layout) =>
  namedSlots({ cd: placedSlots(layout.cd), qs: placedSlots(layout.qs) })

/**
 * The slot a step lights: the one the link's `steps` gives it; with none, or
 * one that is not shown on the layout, the first shown one that holds the
 * skill. None when the layout has no such slot.
 */
function stepSlot({ layout, link }: Context, step: number, code: string) {
  if (!layout) return undefined
  const slots = namedSlots(layout)
  const listed = Object.entries(link?.steps ?? {}).find(([, steps]) => steps.includes(step))
  if (listed) {
    const name = stepSlotName(listed[0])
    const slot = slots.find((one) => one.name === name)
    if (!slot || slot.dx !== undefined) return slot?.name
  }
  return shownSlots(layout).find((slot) => slot.skill === code)?.name
}

/** A combo's steps and figures, with what its page writes under the figures. */
export type PlayedCombo = {
  steps: ComboStep[]
  figures: Figures
  untimed?: string
  /** Whose stats the figures are for (0094). A combo with a DPS only: no other figure counts them. */
  stats?: FiguresStats
  /** What was scored, for the Stats dialog to say what each tick adds. With a DPS only. */
  scored?: { input: ComboInput; data: MethodData; skills: ScoredClass['skills'] }
  /** The user's attack speed does not fit (0058, point 15): the words in bold, then the sentence. */
  speed?: SpeedText & {
    /** What it says in the other view of `madeWith`, so the page keeps room for both. */
    also?: SpeedText
  }
  /** The combo was made with stats that are not the user's (0094, point 4). */
  madeWith?: {
    /** The figures, the chart and the steps are for those stats. */
    seen: boolean
    /** "Hermesia Castle, 2,413 AP and 40% attack speed.", in each view. */
    texts: { unseen: string; seen: string }
    /** The user has set no stats: the way back is to the typical ones. */
    typical: boolean
    /** They came with a shared link (0094, point 11). */
    shared?: boolean
  }
}

type SpeedText = { what: string; detail: string }

/** The stats a saved combo was made with, or a shared one came with, and whether its page shows it with them. */
export type MadeWith = { stats: Parameters; seen: boolean; shared?: boolean }

/**
 * A combo's steps and figures as its page shows them, played on `layout`
 * when it has one. Every figure comes from `scoreWith`, with `parameters`:
 * too fast for the user, they are those at the highest attack speed that
 * works. The steps and the chart show `%/s`; damage in hit points is in the
 * figures alone, when the user gave both AP and monster (0058, point 17).
 * With `made` seen, all of it is for those stats, and only the message about
 * the attack speed is still the user's (0094, points 4 and 6).
 */
export function comboSteps(
  combo: FoundCombo,
  layout?: Layout,
  link?: Link,
  parameters: Parameters = FIRST_PARAMETERS,
  made?: MadeWith,
): PlayedCombo {
  const { source, entry } = combo
  const context: Context = { source, layout, link }
  const folder = specFolder(source)
  const user = comboScore(source, entry, parameters)
  const typical = !hasSetStats(parameters, folder)
  const other =
    made && !countTheSame(made.stats, parameters, { folder, skills: source.file.skills })
      ? { ...made, scored: comboScore(source, entry, made.stats) }
      : undefined
  // Only a DPS counts stats: a combo with none, as before its times are loaded, has no other view.
  const madeWith =
    user && other?.scored && (user.result.dps ?? other.scored.result.dps) !== undefined
      ? {
          seen: other.seen,
          texts: madeWithTexts(other.stats, other.scored),
          typical,
          ...(other.shared && { shared: true }),
        }
      : undefined
  const seen = madeWith?.seen === true
  const shown = seen ? other!.stats : parameters
  const scored = seen ? other!.scored : user
  const score = scored?.result
  const note = user && speedNote(source, entry, user, parameters, seen)
  const also = madeWith && user && speedNote(source, entry, user, parameters, !seen)
  const attackSpeed = speedsText(scored?.speeds)
  const codes = skillsOfSeq(entry.seq)
  const method = methodDataOf({ ...source, folder })?.source

  const wholeOf = (code: string) => method?.whole(code) ?? code
  const held = layout ? shownSlots(layout) : []

  const steps = codes.map((code, i): ComboStep => {
    const result = score?.steps[i]
    const before = score?.steps[i - 1]?.comboDps
    const comboDps = result?.comboDps
    return {
      number: i + 1,
      skill: code,
      name: skillName(source, code),
      icon: iconOf(source, code),
      press: pressOf(context, code),
      slot: stepSlot(context, i + 1, code),
      slots: held.flatMap(({ name, skill }) =>
        skill !== null && wholeOf(skill) === wholeOf(code) ? [name] : [],
      ),
      cooldown: cooldownOf(source, code),
      whole: wholeOf(code),
      cooldowns: result?.cooldowns,
      start: result?.start,
      seconds: result?.seconds,
      damage: result?.damage,
      share: result?.share,
      comboDps,
      // None after steps with no damage yet: there is nothing to compare with.
      change: comboDps !== undefined && before ? comboDps / before - 1 : undefined,
    }
  })

  return {
    steps,
    figures: {
      dps: score?.dps,
      duration: score?.duration,
      damage: score?.damage,
      timed: score?.timed ?? false,
      skills: codes.length,
      ...(attackSpeed !== undefined && { attackSpeed }),
      // A loop: the repeating pass first, then the first pass (0059, point 8).
      ...(score?.firstPass && { firstPassDps: score.firstPass.dps }),
      ...(scored?.damage &&
        score?.damagePerSecond !== undefined && {
          damagePerSecond: score.damagePerSecond,
          passDamage: score.passDamage,
        }),
    },
    ...(scored?.result.dps !== undefined && {
      stats: {
        whose: seen ? (other!.shared ? 'shared' : 'combo') : typical ? 'typical' : 'yours',
        line: monsterLine(shown),
      },
      scored: { input: entry, data: scored.data, skills: source.file.skills },
    }),
    ...(note && {
      speed: {
        what: note.what,
        detail: note.detail,
        ...(also && { also: { what: also.what, detail: also.detail } }),
      },
    }),
    ...(madeWith && { madeWith }),
    // Some steps have a time and some have none: the page says how many are left out.
    untimed:
      score && score.untimed > 0 && score.untimed < codes.length
        ? noTimings(score.untimed)
        : undefined,
  }
}

/** One list of slots of the Layout tab: C1 to C20 or Q1 to Q20, used or not. */
function slotList(context: Context, kind: SlotKind): ListSlot[] {
  const { source, layout } = context
  const held = layout?.[kind] ?? []
  const twice = layout && kind === 'cd' ? duplicates(layout) : []
  return Array.from({ length: SLOTS_OF_EACH_KIND }, (_, i) => {
    const number = kind === 'cd' ? i : i + 1
    const name = slotName(kind, number)
    const slot = held.find((one) => one.slot === number)
    // A key is the slot's, also of one that is not on the layout.
    const hotkey = kind === 'qs' && layout ? hotkeyOf(layout, number) : undefined
    if (!slot) return { name, hotkey }
    if (slot.skill === null) return { name, placed: true, hotkey }
    // A quick slot has its key, and no text.
    const text = kind === 'cd' ? slotText(context, slot.skill) : undefined
    const alsoIn = twice
      .find(({ skill }) => skill === slot.skill)
      ?.slots.filter((other) => other !== name)
    return {
      name,
      placed: slot.dx !== undefined,
      hotkey,
      alsoIn,
      skill: {
        code: slot.skill,
        name: skillName(source, slot.skill),
        icon: iconOf(source, slot.skill),
        input: text && drawnText(text),
        cooldown: cooldownOf(source, slot.skill),
        quickslot: source.info?.[slot.skill]?.quickslot,
      },
    }
  })
}

/**
 * The skills a slot can show, by name: those of the table of every skill,
 * once it is loaded, saved by their number as text (decision 0027, point 3).
 * Which of them fit a quick slot, and their icons, come from their tooltips;
 * a skill with no tooltip data is listed, since the app does not know.
 */
function skillChoices(source: ComboSource): SkillChoice[] {
  return (source.listed ?? []).map(({ no, name }) => {
    const known = source.info?.[String(no)]
    return { code: String(no), name, icon: known?.iconUrl, quickslot: known?.quickslot }
  })
}

/** A layout as the page shows it, with the inputs of the link it is shown with. */
function pageLayout(source: ComboSource, saved: Layout, link?: Link): PageLayout {
  const layout = withSpacing(saved)
  const context: Context = { source, layout, link }
  const twice = duplicates(layout)
  const texts: Record<string, SkillText> = {}
  for (const { slot, skill } of layout.cd) {
    if (skill !== null) texts[slotName('cd', slot)] = slotText(context, skill)
  }
  const hotkeys = new Map(
    layout.qs.map(({ slot }) => [slotName('qs', slot), hotkeyOf(layout, slot)]),
  )
  const slots: ViewSlot[] = shownSlots(layout).map(({ name, skill, dx, dy }) => ({
    name,
    hotkey: hotkeys.get(name),
    ...(skill !== null && {
      skill,
      skillName: skillName(source, skill),
      icon: iconOf(source, skill),
      times: twice.find((one) => one.slots.includes(name))?.slots.length,
      text: texts[name] && drawnText(texts[name]),
    }),
    dx,
    dy,
  }))
  return {
    id: layout.id,
    name: layout.name,
    class: layout.class,
    spacing: ownSpacing(saved),
    slots,
    texts,
    cooldownSlots: slotList(context, 'cd'),
    quickSlots: slotList(context, 'qs'),
    duplicates: twice.map((one) => ({ ...one, name: skillName(source, one.skill) })),
    skills: skillChoices(source),
  }
}

/** The first three different skills of a combo, for its emblem; none without three icons. */
function emblemSkills(steps: readonly ComboStep[]): [string, string, string] | undefined {
  const icons: string[] = []
  const seen = new Set<string>()
  for (const step of steps) {
    if (seen.has(step.name)) continue
    seen.add(step.name)
    if (!step.icon) return undefined
    icons.push(step.icon)
    if (icons.length === 3) return [icons[0], icons[1], icons[2]]
  }
  return undefined
}

/**
 * The page of a combo: its steps and figures, played on the layout its card
 * shows (app-screens.md), or on none. `shown` is the id of another layout to
 * play it on, assigned or not; one that does not fit is ignored. `made` are
 * the stats a saved combo was made with.
 */
export function comboPageData(
  folder: string,
  id: string,
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
  shown?: string,
  parameters: Parameters = FIRST_PARAMETERS,
  made?: MadeWith,
): ComboPageData | undefined {
  const found = findCombo(folder, id, sources)
  if (!found) return undefined
  const { source, entry } = found
  const comboId = `${folder}/${id}`
  const chosen = layoutsFile.layouts.find(
    (one) => one.id === shown && one.class === source.class && one.spec === source.spec,
  )
  const link = chosen
    ? linkBetween(layoutsFile.links, comboId, chosen.id)
    : cardLink(ownLinks(layoutsFile.links, 'combo', comboId))
  const layout = chosen ?? layoutsFile.layouts.find((one) => one.id === link?.layout)
  const played = comboSteps(found, layout, link, parameters, made)
  const skills = emblemSkills(played.steps)
  return {
    title: entry.name,
    class: source.class,
    spec: source.spec,
    details: classLine({
      kind: entry.kind === 'loop' ? 'loop' : 'combo',
      class: source.class,
      spec: source.spec,
      links: 0,
    }),
    emblem: skills ? { skills } : { symbol: 'builder' },
    combo: { id: comboId, name: entry.name, about: entry.about, ...played },
    layout: layout ? pageLayout(source, layout, link) : null,
  }
}

/** The link that joins a combo and a layout, if any: its inputs and steps count. */
export const linkBetween = (links: readonly Link[], combo: string, layout: string) =>
  links.find((link) => link.combo === combo && link.layout === layout)

/**
 * The page of a layout: the layout, playing the combo of its first link
 * (app-screens.md), or with no combo. `shown` is the id of another combo to
 * play, assigned or not; one that does not fit is ignored.
 */
export function layoutPageData(
  layoutId: string,
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
  shown?: string,
  parameters: Parameters = FIRST_PARAMETERS,
): ComboPageData | undefined {
  const layout = layoutsFile.layouts.find((one) => one.id === layoutId)
  if (!layout) return undefined
  const source = sourceFor(layout.class, layout.spec, sources)
  const own = ownLinks(layoutsFile.links, 'layout', layoutId)
  const comboOf = (id: string | undefined) => {
    const [folder, comboId] = id?.split('/') ?? []
    const one = findCombo(folder, comboId, sources)
    const fits = one?.source.class === layout.class && one.source.spec === layout.spec
    return fits ? one : undefined
  }
  const chosen = comboOf(shown)
  const link = chosen ? linkBetween(layoutsFile.links, shown!, layoutId) : own[0]
  const found = chosen ?? comboOf(link?.combo)
  const played = found && comboSteps(found, layout, link, parameters)
  const skills = played && emblemSkills(played.steps)
  return {
    title: layout.name,
    class: layout.class,
    spec: layout.spec,
    details: classLine({
      kind: 'layout',
      class: layout.class,
      spec: layout.spec,
      links: own.length,
    }),
    emblem: skills ? { skills } : { symbol: 'layout' },
    combo:
      found && played
        ? {
            id: `${found.source.folder}/${found.entry.id}`,
            name: found.entry.name,
            about: found.entry.about,
            ...played,
          }
        : null,
    layout: pageLayout(source, layout, link),
  }
}

/** What playing shows at one time. */
export type PlayState = {
  /** Index of the step being pressed. */
  current?: number
  /** Index of the step after it. */
  next?: number
  /** Slot name → what its icon shows. */
  slots: Readonly<Record<string, SlotPlay>>
}

/**
 * The step being pressed at `time`, the next one, and each slot's icon: the
 * current step's slot is lit, and every slot of a skill used so far shows its
 * cooldown's seconds left, rounded up. A cooldown counts from the start of
 * the use, also while the skill is pressed; a use on cooldown leaves it as it
 * is, some skills take seconds off another's, and one that other skills start
 * (the arrows of Stub Arrow) counts from the last of them. A combo with no
 * times stays on its first step. A step with no slot lights nothing.
 */
export function playAt(steps: readonly ComboStep[], time: number): PlayState {
  if (steps.length === 0) return { slots: {} }
  let current = 0
  for (const [i, step] of steps.entries()) {
    if (step.start !== undefined && step.start <= time + EPSILON) current = i
  }
  // When the cooldown of each skill counts from.
  const from = new Map<string, number>()
  for (const step of steps.slice(0, current + 1)) {
    for (const { skill, sooner } of step.cooldowns ?? []) {
      const since = from.get(skill)
      if (sooner === undefined) from.set(skill, step.start!)
      else if (since !== undefined) from.set(skill, since - sooner)
    }
  }
  // One that a later step starts, before the skill is used again, has not started yet.
  const later = new Set<string>()
  for (const { skill, sooner, byOther } of steps.slice(current + 1).flatMap((step) => step.cooldowns ?? [])) {
    if (sooner !== undefined || later.has(skill)) continue
    later.add(skill)
    if (byOther) from.delete(skill)
  }
  const slots: Record<string, SlotPlay> = {}
  for (const step of steps.slice(0, current + 1)) {
    const since = from.get(step.whole ?? step.skill)
    const left =
      step.cooldown !== undefined && since !== undefined ? step.cooldown - (time - since) : 0
    if (left <= EPSILON) continue
    for (const slot of step.slots ?? []) {
      slots[slot] = { seconds: Math.ceil(left - EPSILON), left: left / step.cooldown! }
    }
  }
  const pressed = steps[current].slot
  if (pressed) slots[pressed] = { current: true, ...slots[pressed] }
  return {
    current,
    next: current + 1 < steps.length ? current + 1 : undefined,
    slots,
  }
}
