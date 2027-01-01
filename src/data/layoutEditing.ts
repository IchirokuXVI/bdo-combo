// The rules for changing a layout: where a slot is put and saved, which
// number a new one takes, and which skills are in two cooldown slots. Each
// function takes a layout's slots and returns new ones. No storage and no
// component. The rules: specs/app-screens.md, "Spacing and the grid",
// decisions 0018, 0020 and 0035.
import type { MiniatureView } from '../components/LayoutMiniature/LayoutMiniature.tsx'
import { isInView, miniatureView, RATIO, type IconPosition } from './miniatureView.ts'
import { withKey, type SlotKey } from './quickSlotKeys.ts'
import type { Layout, LayoutSlot, PlacedSlot } from './researchData.ts'

/** The slots of a layout, the texts of its skills, its keys and its spacing: the part of it that editing saves. */
export type LayoutSlots = Pick<Layout, 'cd' | 'qs' | 'inputs' | 'keys' | 'spacing'>

/** A cooldown slot or a quickslot. */
export type SlotKind = 'cd' | 'qs'

/** Space between rows and between columns, % of an icon (decision 0018). */
export type Spacing = { rows: number; columns: number }

/** An icon is 50 px at UI scale 1.00, four grid cells wide. */
export const ICON = 50
/** Distance between grid lines at 0% spacing. */
export const GRID = 12.5
/** A layout has at most this many of each kind. */
export const SLOTS_OF_EACH_KIND = 20
/** The longest note a skill can have (app-screens.md). The game's own limit is not known. */
export const LONGEST_NOTE = 50

/** The number of the first slot of each kind: `SlotNo` 0, quickslot 1. */
const FIRST: Record<SlotKind, number> = { cd: 0, qs: 1 }

/** C1 to C20 for `SlotNo` 0 to 19, Q1 to Q20 for quickslot 1 to 20. */
export function slotName(kind: SlotKind, slot: number): string {
  return kind === 'cd' ? `C${slot + 1}` : `Q${slot}`
}

/** Q7 is quick slot 7, C7 is `SlotNo` 6. */
export function slotNumber(name: string): number {
  return Number(name.slice(1)) - (kindOf(name) === 'cd' ? 1 : 0)
}

export function kindOf(name: string): SlotKind {
  return name.startsWith('C') ? 'cd' : 'qs'
}

/**
 * What stops slots of one kind from being written into the game's files: a
 * number the game does not have, or the same slot twice. Nothing when they
 * can be.
 */
export function slotsProblem(slots: readonly LayoutSlot[], kind: SlotKind): string | undefined {
  const seen = new Set<number>()
  for (const { slot } of slots) {
    const inRange =
      Number.isInteger(slot) && slot >= FIRST[kind] && slot < FIRST[kind] + SLOTS_OF_EACH_KIND
    if (!inRange) {
      const what = kind === 'cd' ? `cooldown slot (SlotNo ${slot})` : `quick slot (number ${slot})`
      return `The layout has a ${what} the game does not have.`
    }
    if (seen.has(slot)) return `The layout has ${slotName(kind, slot)} twice.`
    seen.add(slot)
  }
  return undefined
}

/** The slots that are on the layout: a slot with no place has only a skill. */
export function placedSlots(slots: readonly LayoutSlot[]): PlacedSlot[] {
  return slots.filter((slot): slot is PlacedSlot => slot.dx !== undefined)
}

// --------------------------------------------------------------- positions

/** Where an icon is drawn, from the screen centre, with spacing. */
export function drawnAt({ dx, dy }: IconPosition, spacing: Spacing): IconPosition {
  const columns = spacing.columns / 100
  const rows = spacing.rows / 100
  return {
    dx: dx * (1 + columns) + (ICON / 2) * columns,
    dy: dy * (1 + rows) + (ICON / 2) * rows,
  }
}

/** What is saved of an icon drawn there: the spacing taken out, on the grid with snap on. */
export function savedAt(drawn: IconPosition, spacing: Spacing, snap: boolean): IconPosition {
  const saved = (at: number, percent: number) => {
    const s = percent / 100
    const exact = (at - (ICON / 2) * s) / (1 + s)
    // `+ 0` turns -0 into 0.
    return snap ? Math.round(exact / GRID) * GRID + 0 : exact
  }
  return { dx: saved(drawn.dx, spacing.columns), dy: saved(drawn.dy, spacing.rows) }
}

/** The view that shows every slot (decision 0030, point 1). */
export function everySlotView(
  slots: readonly IconPosition[],
  spacing: Spacing,
  ratio = RATIO,
): MiniatureView {
  return miniatureView(
    slots.map((slot) => drawnAt(slot, spacing)),
    { every: true, ratio },
  )
}

/**
 * A view of this shape, as small as can be, that shows all of another one and
 * has the same centre.
 */
export function fitView(view: MiniatureView, ratio: number): MiniatureView {
  const width = Math.max(view.width, view.height * ratio)
  const height = width / ratio
  return {
    x: view.x + (view.width - width) / 2,
    y: view.y + (view.height - height) / 2,
    width,
    height,
  }
}

/**
 * The view that shows the whole screen, centred on its centre (decision 0046,
 * point 1). A screen of another shape than the view has bars beside it.
 */
export function wholeScreenView(
  { width, height }: { width: number; height: number },
  ratio = RATIO,
): MiniatureView {
  return fitView({ x: -width / 2, y: -height / 2, width, height }, ratio)
}

// ------------------------------------------------------------------ changes

/** The lowest free number of a kind, or none when all 20 are used. */
export function freeSlot(slots: LayoutSlots, kind: SlotKind): number | undefined {
  const used = new Set(slots[kind].map(({ slot }) => slot))
  for (let i = 0; i < SLOTS_OF_EACH_KIND; i++) {
    if (!used.has(FIRST[kind] + i)) return FIRST[kind] + i
  }
  return undefined
}

/** A new slot with no skill, under the lowest free number; the same slots when none is free. */
export function addSlot(slots: LayoutSlots, kind: SlotKind, { dx, dy }: IconPosition): LayoutSlots {
  const slot = freeSlot(slots, kind)
  if (slot === undefined) return slots
  return { ...slots, [kind]: [...slots[kind], { slot, skill: null, dx, dy }] }
}

function changeSlot(
  slots: LayoutSlots,
  name: string,
  change: (slot: LayoutSlot) => LayoutSlot[],
): LayoutSlots {
  const kind = kindOf(name)
  return {
    ...slots,
    [kind]: slots[kind].flatMap((one) => (slotName(kind, one.slot) === name ? change(one) : [one])),
  }
}

/** Where a slot goes: its name and its new saved position. */
export type SlotMove = { name: string; to: IconPosition }

/**
 * Where several slots go when one of them is dragged to where it is drawn
 * now: that one on the grid, the others by the same amount, so they keep their
 * distances also off the grid (decision 0095, row 6).
 */
export function movedTogether(
  slots: readonly ({ name: string } & IconPosition)[],
  dragged: string,
  drawn: IconPosition,
  spacing: Spacing,
  snap: boolean,
): SlotMove[] {
  const from = slots.find(({ name }) => name === dragged)
  if (!from) return []
  const at = savedAt(drawn, spacing, snap)
  return slots.map(({ name, dx, dy }) => ({
    name,
    to: name === dragged ? at : { dx: dx + at.dx - from.dx, dy: dy + at.dy - from.dy },
  }))
}

export function moveSlots(slots: LayoutSlots, moves: readonly SlotMove[]): LayoutSlots {
  return moves.reduce(
    (all, { name, to: { dx, dy } }) => changeSlot(all, name, (slot) => [{ ...slot, dx, dy }]),
    slots,
  )
}

export function removeSlot(slots: LayoutSlots, name: string): LayoutSlots {
  return withUsedTexts(changeSlot(slots, name, () => []))
}

/**
 * Gives a slot another number, also one of the other kind. A slot of the
 * layout that has that number takes this one's. Each keeps its place and its
 * skill; a key stays with its number (decision 0095, rows 9, 10 and 12).
 */
export function changeSlotNumber(slots: LayoutSlots, from: string, to: string): LayoutSlots {
  const renamed = { [from]: to, [to]: from }
  const all = (['cd', 'qs'] as const).flatMap((kind) =>
    slots[kind].map((slot) => {
      const before = slotName(kind, slot.slot)
      const name = renamed[before] ?? before
      return { kind: kindOf(name), slot: { ...slot, slot: slotNumber(name) } }
    }),
  )
  const ofKind = (kind: SlotKind) => all.filter((one) => one.kind === kind).map(({ slot }) => slot)
  return { ...slots, cd: ofKind('cd'), qs: ofKind('qs') }
}

/** A slot and the skill in it, with whether the game lets that skill go in a quick slot. */
type HeldSkill = { name: string; skill?: { quickslot?: boolean } }

/**
 * The slot whose skill stops two slots from changing their numbers: it would
 * go to a quick slot, and does not work from one. Nothing when they can
 * change, as when both are quick slots: then no skill comes to one. A skill the app does not know this of can go anywhere
 * (decision 0095, row 11).
 */
export function stopsChange<T extends HeldSkill>(from: T, to: T): T | undefined {
  const stuck = (one: T, other: T) =>
    kindOf(one.name) === 'cd' && kindOf(other.name) === 'qs' && one.skill?.quickslot === false
  return stuck(from, to) ? from : stuck(to, from) ? to : undefined
}

/**
 * Gives a slot a skill. One that is not there gets it with no place: it is not
 * shown on the layout (decision 0095, rows 14 and 17).
 */
export function setSkill(slots: LayoutSlots, name: string, skill: string): LayoutSlots {
  if (hasSlot(slots, name)) {
    return withUsedTexts(changeSlot(slots, name, (slot) => [{ ...slot, skill }]))
  }
  const kind = kindOf(name)
  return { ...slots, [kind]: [...slots[kind], { slot: slotNumber(name), skill }] }
}

const hasSlot = (slots: LayoutSlots, name: string) =>
  slots[kindOf(name)].some(({ slot }) => slot === slotNumber(name))

/** Puts a slot on the layout at a saved position: with its skill, or with none when it is not there. */
export function showSlot(slots: LayoutSlots, name: string, { dx, dy }: IconPosition): LayoutSlots {
  if (hasSlot(slots, name)) return moveSlots(slots, [{ name, to: { dx, dy } }])
  const kind = kindOf(name)
  return { ...slots, [kind]: [...slots[kind], { slot: slotNumber(name), skill: null, dx, dy }] }
}

/** How far from the middle a free place is looked for, in grid steps: more than 40 icons can fill. */
const REACH = 24

/**
 * The saved position on the grid nearest to the middle of the view where an
 * icon overlaps no other: inside the view when there is one (decision 0095,
 * row 16).
 */
export function freePlace(
  slots: readonly IconPosition[],
  view: MiniatureView,
  spacing: Spacing,
): IconPosition {
  const middle = {
    dx: view.x + view.width / 2 - ICON / 2,
    dy: view.y + view.height / 2 - ICON / 2,
  }
  const from = savedAt(middle, spacing, true)
  const taken = slots.map((slot) => drawnAt(slot, spacing))
  const steps = (size: number) => Math.max(REACH, Math.ceil(size / 2 / GRID))
  const down = steps(view.height)
  const across = steps(view.width)
  let best: { at: IconPosition; inside: boolean; far: number } | undefined
  for (let row = -down; row <= down; row++) {
    for (let column = -across; column <= across; column++) {
      const at = { dx: from.dx + column * GRID, dy: from.dy + row * GRID }
      const drawn = drawnAt(at, spacing)
      const inside = isInView(drawn, view)
      const far = Math.hypot(drawn.dx - middle.dx, drawn.dy - middle.dy)
      if (best && (best.inside === inside ? far >= best.far : best.inside)) continue
      const overlaps = taken.some(
        (one) => Math.abs(one.dx - drawn.dx) < ICON && Math.abs(one.dy - drawn.dy) < ICON,
      )
      if (!overlaps) best = { at, inside, far }
    }
  }
  return best?.at ?? from
}

/**
 * Sets the key of a quick slot, or none, also of one that is not on the
 * layout. The key is the slot's, not its skill's. Another slot that had it is left with none (decision 0037).
 */
export function setKey(slots: LayoutSlots, name: string, key: SlotKey | undefined): LayoutSlots {
  const { keys: before = {}, ...others } = slots
  const keys = withKey(before, slotNumber(name), key)
  return { ...others, ...(Object.keys(keys).length > 0 && { keys }) }
}

function withTexts(
  { inputs: _before, ...others }: LayoutSlots,
  texts: readonly (readonly [string, string])[],
): LayoutSlots {
  return { ...others, ...(texts.length > 0 && { inputs: Object.fromEntries(texts) }) }
}

/** Without the texts of skills that are in no slot any more. */
function withUsedTexts(slots: LayoutSlots): LayoutSlots {
  const used = new Set([...slots.cd, ...slots.qs].map(({ skill }) => skill))
  return withTexts(
    slots,
    Object.entries(slots.inputs ?? {}).filter(([skill]) => used.has(skill)),
  )
}

/** Sets the text of a skill in every slot that has it; with none, back to the default. */
export function setText(slots: LayoutSlots, skill: string, text: string | undefined): LayoutSlots {
  const others = Object.entries(slots.inputs ?? {}).filter(([code]) => code !== skill)
  return withTexts(slots, text ? [...others, [skill, text]] : others)
}

// --------------------------------------------------------------- duplicates

/** A skill in two or more cooldown slots, with their names. */
export type Duplicate = { skill: string; slots: readonly string[] }

/**
 * The skills in two or more cooldown slots (decision 0020, point 4). A
 * quickslot never counts, nor does a slot with no skill. One that is not shown
 * on the layout does (decision 0095, row 19).
 */
export function duplicates(slots: LayoutSlots): Duplicate[] {
  const bySkill = new Map<string, number[]>()
  for (const { skill, slot } of slots.cd) {
    if (skill !== null) bySkill.set(skill, [...(bySkill.get(skill) ?? []), slot])
  }
  return [...bySkill]
    .filter(([, numbers]) => numbers.length > 1)
    .map(([skill, numbers]) => ({
      skill,
      slots: numbers.sort((a, b) => a - b).map((slot) => slotName('cd', slot)),
    }))
}
