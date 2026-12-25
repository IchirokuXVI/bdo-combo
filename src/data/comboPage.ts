// What the combo and layout page shows, worked out once here so no
// component reads the data files (ui-workflow: pages take their data from
// outside). The rules: app-screens.md, "Details that come from the approved
// mocks"; the figures: dps-method.md, with the user's parameters, through
// `scoreWith` only (decision 0058, point 10).
import type { Figures } from '../components/ComboFigures/ComboFigures.tsx'
import type { SlotPlay, ViewSlot } from '../components/LayoutView/LayoutView.tsx'
import type { SkillText } from '../components/SkillTextDialog/SkillTextDialog.tsx'
import type { SkillChoice } from '../components/SkillDialog/SkillDialog.tsx'
import type { ListSlot } from '../components/SlotList/SlotList.tsx'
import type { ComboStep } from '../components/StepTable/StepTable.tsx'
import type { ComboPageData, PageLayout } from '../pages/Combo/ComboPage.tsx'
import { comboScore, FIRST_PARAMETERS, speedNote } from './browse.ts'
import { classLine } from './classLine.ts'
import { monsterLine, speedsText } from './comboFigures.ts'
import { skillIcon } from './icons.ts'
import { noTimings } from './format.ts'
import { shortInput } from './inputText.ts'
import { ownSpacing, withSpacing } from './layoutSpacing.ts'
import { cardLink, ownLinks } from './links.ts'
import { duplicates, SLOTS_OF_EACH_KIND, slotName, type SlotKind } from './layoutEditing.ts'
import type { Parameters } from './parameters.ts'
import { keyLabel } from './quickSlotKeys.ts'
import {
  COMBO_SOURCES,
  LAYOUTS,
  skillName,
  sourceFor,
  type ComboEntry,
  type ComboSource,
  type Layout,
  type LayoutsFile,
  type Link,
} from './researchData.ts'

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
    if (entry) return { source, entry }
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

/** The skill a code is a part of (`BH1` is a part of `BH`), or the code itself. */
function whole(source: ComboSource, code: string): string {
  return source.file.skills[code]?.of ?? code
}

/** A part of a skill has no icon of its own: it shows its skill's. */
function iconOf(source: ComboSource, code: string): string | undefined {
  return source.info?.[code]?.iconUrl ?? skillIcon(code) ?? skillIcon(whole(source, code))
}

/**
 * Seconds, or none when the skill has no entry or its cooldown is unverified. A class with no
 * skills.json has that of the game's files, which the method counts with, else its tooltip's.
 */
function cooldownOf(source: ComboSource, code: string): number | undefined {
  return (
    source.skillData?.skills[whole(source, code)]?.cooldown ??
    source.game?.skills[code]?.cooldown ??
    source.info?.[code]?.cooldown
  )
}

/** `quick slot` is written "Quick slot". */
const written = (input: string | undefined) => (input === 'quick slot' ? 'Quick slot' : input)

/**
 * What a step of the combo is pressed with: the link's `inputs`, then `input`
 * in skills.json, then the tooltip's. Never the layout's, which can be any note.
 */
function pressOf({ source, link }: Context, code: string): string | undefined {
  const skills = source.skillData?.skills
  return written(
    link?.inputs?.[code] ??
      skills?.[code]?.input ??
      skills?.[whole(source, code)]?.input ??
      source.info?.[code]?.input,
  )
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
 * The texts a layout sets, as the picture draws them: what Apply layout
 * writes into the game's input guide (decision 0052).
 */
export function drawnInputs(layout: Layout): Layout['inputs'] {
  const context = { source: sourceFor(layout.class, layout.spec), layout }
  return (
    layout.inputs &&
    Object.fromEntries(
      Object.entries(layout.inputs).map(([code, text]) => [
        code,
        drawnText(slotText(context, code)) ?? text,
      ]),
    )
  )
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
    source.skillData?.skills[code]?.input ?? source.info?.[code]?.input,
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
function namedSlots(layout: Layout) {
  return [
    ...layout.cd.map((slot) => ({ ...slot, name: slotName('cd', slot.slot) })),
    ...layout.qs.map((slot) => ({ ...slot, name: slotName('qs', slot.slot) })),
  ]
}

/**
 * The slot a step lights: the one the link's `steps` gives it; with none,
 * the first slot that holds the skill or the skill it is a part of. None
 * when the layout has no such slot.
 */
function stepSlot({ source, layout, link }: Context, step: number, code: string) {
  if (!layout) return undefined
  const slots = namedSlots(layout)
  const listed = Object.entries(link?.steps ?? {}).find(([, steps]) => steps.includes(step))
  if (listed) {
    const name = stepSlotName(listed[0])
    return slots.some((slot) => slot.name === name) ? name : undefined
  }
  const own = whole(source, code)
  return slots.find((slot) => slot.skill === code || slot.skill === own)?.name
}

/** Steps of a sequence; a wait (`~X`) belongs to its skill. */
function sequence(seq: string): string[] {
  return seq
    .split(/\s+/)
    .filter((step) => step !== '' && step !== '~')
    .map((step) => step.replace(/^~/, ''))
}

/** A combo's steps and figures, with what its page writes under the figures. */
export type PlayedCombo = {
  steps: ComboStep[]
  figures: Figures
  untimed?: string
  /** "Hermesia Castle, 2,220 AP" (0058, point 9). A combo with a DPS only: no other figure counts them. */
  line?: string
  /** The user's attack speed does not fit (0058, point 15): the words in bold, then the sentence. */
  speed?: { what: string; detail: string }
}

/**
 * A combo's steps and figures as its page shows them, played on `layout`
 * when it has one. Every figure comes from `scoreWith`, with `parameters`:
 * too fast for the user, they are those at the highest attack speed that
 * works. The steps and the chart show `%/s`; damage in hit points is in the
 * figures alone, when the user gave both AP and monster (0058, point 17).
 */
export function comboSteps(
  combo: FoundCombo,
  layout?: Layout,
  link?: Link,
  parameters: Parameters = FIRST_PARAMETERS,
): PlayedCombo {
  const { source, entry } = combo
  const context: Context = { source, layout, link }
  const scored = comboScore(source, entry, parameters)
  const score = scored?.result
  const note = scored && speedNote(source, entry, scored)
  const attackSpeed = speedsText(scored?.speeds)
  const codes = sequence(entry.seq)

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
      cooldown: cooldownOf(source, code),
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
    ...(score?.dps !== undefined && { line: monsterLine(parameters) }),
    ...(note && { speed: { what: note.what, detail: note.detail } }),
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
    if (!slot || !layout) return { name }
    const hotkey = kind === 'qs' ? hotkeyOf(layout, number) : undefined
    if (slot.skill === null) return { name, placed: true, hotkey }
    // A quick slot has its key, and no text.
    const text = kind === 'cd' ? slotText(context, slot.skill) : undefined
    const alsoIn = twice
      .find(({ skill }) => skill === slot.skill)
      ?.slots.filter((other) => other !== name)
    return {
      name,
      placed: true,
      hotkey,
      alsoIn,
      skill: {
        code: slot.skill,
        name: skillName(source, slot.skill),
        icon: iconOf(source, slot.skill),
        input: text && drawnText(text),
        cooldown: cooldownOf(source, slot.skill),
      },
    }
  })
}

/**
 * The skills a slot can show, by name: a part of a skill is not one. A
 * class with no combos.json has those of the table of every skill, saved
 * by their number as text (decision 0027, point 3). Which of them fit a
 * quick slot, and their icons, come from their tooltips; a skill with no
 * tooltip data is listed, since the app does not know.
 */
function skillChoices(source: ComboSource): SkillChoice[] {
  if (source.listed) {
    return source.listed.map(({ no, name }) => {
      const known = source.info?.[String(no)]
      return { code: String(no), name, icon: known?.iconUrl, quickslot: known?.quickslot }
    })
  }
  return Object.entries(source.file.skills)
    .filter(([, skill]) => skill.of === undefined)
    .map(([code, skill]) => ({
      code,
      name: skill.name,
      icon: skillIcon(code),
      quickslot: skill.quickslot === true,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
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
  const slots: ViewSlot[] = namedSlots(layout).map(({ name, skill, dx, dy }) => ({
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
 * play it on, assigned or not; one that does not fit is ignored.
 */
export function comboPageData(
  folder: string,
  id: string,
  sources: readonly ComboSource[] = COMBO_SOURCES,
  layoutsFile: LayoutsFile = LAYOUTS,
  shown?: string,
  parameters: Parameters = FIRST_PARAMETERS,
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
  const played = comboSteps(found, layout, link, parameters)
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
const linkBetween = (links: readonly Link[], combo: string, layout: string) =>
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
 * current step's slot is lit; a slot used before shows its cooldown's
 * seconds left, rounded up, counted from the start of its last use. A combo
 * with no times stays on its first step. A step with no slot lights nothing.
 */
export function playAt(steps: readonly ComboStep[], time: number): PlayState {
  if (steps.length === 0) return { slots: {} }
  let current = 0
  for (const [i, step] of steps.entries()) {
    if (step.start !== undefined && step.start <= time + EPSILON) current = i
  }
  const slots: Record<string, SlotPlay> = {}
  for (const step of steps.slice(0, current + 1)) {
    if (!step.slot) continue
    if (step === steps[current]) {
      slots[step.slot] = { current: true }
      continue
    }
    const left =
      step.cooldown !== undefined && step.start !== undefined
        ? step.cooldown - (time - step.start)
        : 0
    if (left > EPSILON) {
      slots[step.slot] = { seconds: Math.ceil(left - EPSILON), left: left / step.cooldown! }
    } else {
      delete slots[step.slot]
    }
  }
  return {
    current,
    next: current + 1 < steps.length ? current + 1 : undefined,
    slots,
  }
}
