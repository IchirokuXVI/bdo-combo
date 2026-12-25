// The layouts the game keeps, as the Library shows and saves them: a
// character's skills put on their places, whether a layout is already in the
// app, and what a saved copy holds. No folder and no component. The rules:
// specs/app-screens.md, "Layouts from the game"; decision 0054.
import type { ViewSlot } from '../components/LayoutView/LayoutView.tsx'
import type { GamePlace } from './accountFile.ts'
import type { CharacterSlots } from './characterFile.ts'
import type { ClassSpec } from './classes.ts'
import { drawnInputs } from './comboPage.ts'
import { skillIcon } from './icons.ts'
import { drawnAt, savedAt, slotName, type LayoutSlots, type Spacing } from './layoutEditing.ts'
import { findSpacing, withSpacing } from './layoutSpacing.ts'
import { isSavedId } from './links.ts'
import type { IconPosition } from './miniatureView.ts'
import { canBeSet, keyLabel, sameKey, type SlotKey } from './quickSlotKeys.ts'
import { isResearched, sourceFor, type Layout, type LayoutSlot } from './researchData.ts'
import type { ClassInfo } from './skillInfo.ts'
import type { SkillTable, SkillTableEntry } from './skillVersions.ts'

// ----------------------------------------------------------------- skills

/** What the app knows of the skill numbers in a character's slots. */
export type NumberData = {
  /** The tooltips of the character's class, or of each it may be. */
  info?: ClassInfo
  /** The table of every skill, once it is read. */
  table?: SkillTable
}

const rows = new WeakMap<SkillTable, Map<number, SkillTableEntry>>()

function rowOf(number: number, table: SkillTable | undefined): SkillTableEntry | undefined {
  if (!table) return undefined
  const known = rows.get(table) ?? new Map(table.skills.map((entry) => [entry.no, entry]))
  rows.set(table, known)
  return known.get(number)
}

/** Whether two numbers are ranks of one skill. */
function sameSkill(a: number, b: number, { info, table }: NumberData): boolean {
  const top = (number: number) => rowOf(number, table)?.top ?? number
  return a === b || top(a) === top(b) || (info?.[a] !== undefined && info[a] === info[b])
}

/** The code of a skill number in a class and spec with a combos.json; none when it has no such skill. */
function codeOf(number: number, of: ClassSpec, data: NumberData): string | undefined {
  const skills = Object.entries(sourceFor(of.class, of.spec).file.skills).filter(
    ([, skill]) => skill.of === undefined,
  )
  const has = (same: (one: number) => boolean) =>
    skills.find(([, { no, quick_no }]) => [no, quick_no].some((one) => one !== undefined && same(one)))
  // Its own number first: a rank of it may be another skill's number.
  return (has((one) => one === number) ?? has((one) => sameSkill(one, number, data)))?.[0]
}

/**
 * The character's note for a skill. The game keeps it under a base number
 * (format.md, "Input guide text"): the one in the app's files, else the skill
 * itself, a lower rank of it, or the skill it is a better version of.
 */
function noteOf(
  number: number,
  of: ClassSpec | undefined,
  { notes }: CharacterSlots,
  data: NumberData,
): string | undefined {
  const code = of && codeOf(number, of, data)
  const listed = of && code ? sourceFor(of.class, of.spec).file.skills[code].note_no : undefined
  const top = rowOf(number, data.table)?.top ?? number
  const family = [number, ...(rowOf(top, data.table)?.base ?? [])]
  const kept =
    [listed, number].find((one) => one !== undefined && notes.has(one)) ??
    [...notes.keys()].find((key) => family.some((one) => sameSkill(key, one, data)))
  return kept === undefined ? undefined : notes.get(kept)
}

// ---------------------------------------------------------------- drawing

/** What is in a slot of the game: a skill number, an item, or nothing. */
const contentOf = ({ kind, slot }: GamePlace, slots: CharacterSlots) =>
  kind === 'cd' ? slots.cd.get(slot) : slots.qs.get(slot)

/**
 * The slots of a layout from the game, as the pictures draw them: with the
 * skills, notes and keys of a character, or with none their names. `of` is
 * the character's class and spec, when both are known.
 */
export function gameSlots(
  places: readonly GamePlace[],
  slots: CharacterSlots | undefined,
  of: ClassSpec | undefined,
  data: NumberData,
): ViewSlot[] {
  return places.map((place) => {
    const { kind, slot, dx, dy } = place
    const at = { name: slotName(kind, slot), dx, dy }
    if (!slots) return { ...at, tile: { text: at.name, label: 'No character chosen' } }
    const key: SlotKey | undefined = kind === 'qs' ? slots.keys[slot] : undefined
    const hotkey = key && canBeSet(key) ? keyLabel(key) : undefined
    const content = contentOf(place, slots)
    if (content === undefined) return { ...at, hotkey, tile: { text: '', label: 'Empty' } }
    if (content === 'item') return { ...at, hotkey, tile: { text: 'Item', label: 'Item' } }
    const code = of && codeOf(content, of, data)
    const skill = code ?? String(content)
    return {
      ...at,
      hotkey,
      skill,
      skillName:
        (of && code && sourceFor(of.class, of.spec).file.skills[code].name) ||
        data.info?.[content]?.name ||
        rowOf(content, data.table)?.name ||
        skill,
      icon: data.info?.[content]?.iconUrl ?? skillIcon(skill),
      text: kind === 'cd' ? noteOf(content, of, slots, data) : undefined,
    }
  })
}

// --------------------------------------------------------------- matching

/** How far a slot may be from its place and still count as there, px at UI scale 1.00. */
const NEAR = 2
/** The spacings tried: every one the app can set. */
const PERCENTS = Array.from({ length: 21 }, (_, i) => i * 5)

/** Where the app's layout has the game's slots: at which spacing, and how many more the game shows. */
export type Placed = { spacing: Spacing; extra: number }

/** The spacing of one direction at which every slot is near its place: the best, the lowest of equals. */
function bestPercent(far: (percent: number) => number): number | undefined {
  let best: { percent: number; off: number } | undefined
  for (const percent of PERCENTS) {
    const off = far(percent)
    // Half a thousandth for the noise of the numbers.
    if (off <= NEAR + 0.0005 && (!best || off < best.off - 0.0005)) best = { percent, off }
  }
  return best?.percent
}

function placedAs(
  places: readonly GamePlace[],
  cd: readonly LayoutSlot[],
  qs: readonly LayoutSlot[],
): Placed | undefined {
  if (cd.length + qs.length === 0) return undefined
  if (cd.length !== places.filter(({ kind }) => kind === 'cd').length) return undefined
  const pairs: { at: IconPosition; game: IconPosition }[] = []
  for (const [kind, slots] of [['cd', cd], ['qs', qs]] as const) {
    for (const { slot, dx, dy } of slots) {
      const game = places.find((one) => one.kind === kind && one.slot === slot)
      if (!game) return undefined
      pairs.push({ at: { dx, dy }, game })
    }
  }
  const furthest = (axis: 'dx' | 'dy') => (percent: number) => {
    const spacing = { rows: percent, columns: percent }
    return Math.max(...pairs.map(({ at, game }) => Math.abs(drawnAt(at, spacing)[axis] - game[axis])))
  }
  const rows = bestPercent(furthest('dy'))
  const columns = bestPercent(furthest('dx'))
  if (rows === undefined || columns === undefined) return undefined
  return { spacing: { rows, columns }, extra: places.length - pairs.length }
}

/**
 * Whether a layout from the game is this one of the app, at any spacing. A
 * slot of it with no skill may be left out: applying hides such a slot.
 */
export function samePlaces(
  places: readonly GamePlace[],
  layout: LayoutSlots,
): Placed | undefined {
  const { cd, qs } = withSpacing(layout)
  const used = (slots: readonly LayoutSlot[]) => slots.filter(({ skill }) => skill !== null)
  return placedAs(places, cd, qs) ?? placedAs(places, used(cd), used(qs))
}

/** How many slots of the app's layout hold another skill on the character. */
function otherSkills(
  layout: Layout,
  places: readonly GamePlace[],
  slots: CharacterSlots,
  data: NumberData,
): number {
  const { skills } = sourceFor(layout.class, layout.spec).file
  return places.filter((place) => {
    const own = layout[place.kind].find(({ slot }) => slot === place.slot)
    if (!own) return false
    const content = contentOf(place, slots)
    const held = typeof content === 'number' ? content : undefined
    if (own.skill === null || held === undefined) return (own.skill === null) !== (held === undefined)
    const known = skills[own.skill]
    const numbers = known ? [known.no, known.quick_no] : [Number(own.skill)]
    return !numbers.some((one) => one !== undefined && sameSkill(one, held, data))
  }).length
}

/** The layout of the app a layout from the game is the same as. */
export type KnownLayout = Placed & {
  layout: Layout
  /** It is in the Library, and not only ready-made. */
  saved: boolean
  /** Slots that hold another skill on the character; 0 with no character. */
  others: number
}

/**
 * The layout of the app with the same places: one of the Library first, then
 * the one with the fewest slots that differ. `layouts` are the ready-made and
 * the saved ones.
 */
export function knownLayout(
  places: readonly GamePlace[],
  slots: CharacterSlots | undefined,
  layouts: readonly Layout[],
  data: NumberData,
): KnownLayout | undefined {
  return layouts
    .flatMap((layout): KnownLayout[] => {
      const placed = samePlaces(places, layout)
      if (!placed) return []
      const others = slots ? otherSkills(layout, places, slots, data) : 0
      return [{ ...placed, layout, saved: isSavedId(layout.id), others }]
    })
    .sort(
      (a, b) => Number(b.saved) - Number(a.saved) || a.others - b.others || a.extra - b.extra,
    )[0]
}

// ----------------------------------------------------------------- saving

/** The keys of these quick slots that a layout can have: each one a slot can take, and only once. */
function keysFor(quickSlots: readonly LayoutSlot[], { keys }: CharacterSlots) {
  const taken: [string, SlotKey][] = []
  for (const { slot, skill } of quickSlots.toSorted((a, b) => a.slot - b.slot)) {
    const key: SlotKey | undefined = keys[slot]
    if (skill === null || !key || !canBeSet(key)) continue
    if (!taken.some(([, other]) => sameKey(other, key))) taken.push([String(slot), key])
  }
  return taken.length > 0 ? { keys: Object.fromEntries(taken) } : {}
}

/** The notes of the skills in these cooldown slots. */
function notesFor(
  cooldownSlots: readonly LayoutSlot[],
  slots: CharacterSlots,
  of: ClassSpec,
  data: NumberData,
): Record<string, string> {
  const notes: Record<string, string> = {}
  for (const { slot, skill } of cooldownSlots) {
    const number = slots.cd.get(slot)
    const note = number === undefined ? undefined : noteOf(number, of, slots, data)
    if (skill !== null && note) notes[skill] = note
  }
  return notes
}

/** What a saved copy holds. */
export type GameCopy = {
  slots: LayoutSlots
  /** The quick slots whose item is left out: "Q14". */
  items: readonly string[]
  /** How many skills are left out because the class and spec has no such skill in the app. */
  unknown: number
}

/**
 * A layout from the game as a saved one: its places with their spacing beside
 * them, and with `slots` the character's skills, notes and keys. A slot with
 * no skill, or an item, keeps its place.
 */
export function gameCopy(
  places: readonly GamePlace[],
  of: ClassSpec,
  slots: CharacterSlots | undefined,
  data: NumberData,
): GameCopy {
  const researched = isResearched(sourceFor(of.class, of.spec))
  const items: string[] = []
  let unknown = 0
  const skillOf = (place: GamePlace): string | null => {
    const content = slots && contentOf(place, slots)
    if (content === undefined) return null
    if (content === 'item') {
      items.push(slotName(place.kind, place.slot))
      return null
    }
    // A layout holds only codes or only numbers, never both.
    if (!researched) return String(content)
    const code = codeOf(content, of, data)
    if (code === undefined) unknown++
    return code ?? null
  }
  const spacing = findSpacing(places)
  const ofKind = (kind: GamePlace['kind']): LayoutSlot[] =>
    places
      .filter((place) => place.kind === kind)
      .map((place) => {
        const { dx, dy } = savedAt(place, spacing, false)
        const round = (px: number) => Math.round(px * 1000) / 1000
        return { slot: place.slot, skill: skillOf(place), dx: round(dx), dy: round(dy) }
      })
  const cd = ofKind('cd')
  const qs = ofKind('qs')
  const inputs = slots ? notesFor(cd, slots, of, data) : {}
  return {
    slots: {
      ...(Object.keys(inputs).length > 0 && { inputs }),
      ...(slots && keysFor(qs, slots)),
      spacing,
      cd,
      qs,
    },
    items,
    unknown,
  }
}

/**
 * A ready-made layout as it is in the game: at the spacing it has there, and
 * with the character's keys and those of its notes that say something else.
 */
export function readyMadeCopy(
  { layout, spacing }: KnownLayout,
  slots: CharacterSlots | undefined,
  data: NumberData,
): Layout {
  const { cd, qs } = withSpacing(layout)
  if (!slots) return { ...layout, cd, qs, spacing }
  const drawn = drawnInputs(layout)
  const notes = Object.entries(notesFor(cd, slots, layout, data)).filter(
    ([skill, note]) => note !== drawn?.[skill],
  )
  const inputs = { ...layout.inputs, ...Object.fromEntries(notes) }
  return {
    ...layout,
    ...(Object.keys(inputs).length > 0 && { inputs }),
    ...keysFor(qs, slots),
    cd,
    qs,
    spacing,
  }
}
