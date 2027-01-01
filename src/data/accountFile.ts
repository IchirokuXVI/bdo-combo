// The account's settings file (`UserCache\<account>\gamevariable.xml`) and
// `GameOption.txt`: reading the screen, checking the file, and putting a
// layout's positions into it. Text in, text out: no folder and no component.
// The rules: specs/applying-a-layout.md. Every index, version and attribute
// name is from docs/research/ui-file/format.md.
import {
  attribute,
  blockProblems,
  entryLines,
  findBlocks,
  joinLines,
  splitLines,
  withAttribute,
  type Changed,
  type FileProblem,
} from './gameFileText.ts'
import {
  duplicates,
  drawnAt,
  ICON,
  placedSlots,
  SLOTS_OF_EACH_KIND,
  slotName,
  slotsProblem,
  type SlotKind,
  type Spacing,
} from './layoutEditing.ts'
import type { Layout } from './researchData.ts'

/** The game's screen in px, and its interface scale: 1 is 100%. */
export type Screen = { width: number; height: number; uiScale: number }

/** The four layouts the game keeps for an account (decision 0005). */
export type GameLayout = 'general' | 'preset1' | 'preset2' | 'preset3'

/** The blocks of the account file the app writes into, with the only version it knows. */
const VERSIONS = { UIData: '2', UISettingPreset: '1' }

/**
 * Where each game layout is in the file: its block and the name of its
 * entries (format.md, "Which preset is which").
 */
const PLACES: Record<GameLayout, { name: string; block: keyof typeof VERSIONS; entry: string }> = {
  general: { name: 'General', block: 'UIData', entry: 'UIData' },
  preset1: { name: 'Preset 1', block: 'UISettingPreset', entry: 'UISettingPreset0' },
  preset2: { name: 'Preset 2', block: 'UISettingPreset', entry: 'UISettingPreset1' },
  preset3: { name: 'Preset 3', block: 'UISettingPreset', entry: 'UISettingPreset2' },
}

/** "General", "Preset 1". */
export const gameLayoutName = (layout: GameLayout): string => PLACES[layout].name

/** A quick slot's box has its key in the 15 px above its icon. */
const KEY_LABEL = 15

/** The `Index` of a slot's entry: `SlotNo` 0 to 19, or quick slot 1 to 20. */
export function slotIndex(kind: SlotKind, slot: number): number {
  if (kind === 'cd') return slot < 10 ? 128 + slot : 138 + slot
  const key = slot - 1
  if (key === 0) return 100
  return key === 10 ? 110 : 90 + key
}

/** `width`, `height` and `uiScale` of `GameOption.txt`; nothing when it has no size. */
export function readScreen(gameOption: string): Screen | undefined {
  const value = (key: string) => {
    const found = new RegExp(`^${key}\\s*=\\s*([\\d.]+)`, 'mi').exec(gameOption)
    return found ? Number(found[1]) : undefined
  }
  const width = value('width')
  const height = value('height')
  if (!width || !height) return undefined
  return { width, height, uiScale: value('uiScale') || 1 }
}

/** What stops the app from writing into this account file; nothing when it can. */
export function checkAccountFile(text: string): FileProblem[] {
  return blockProblems(splitLines(text), VERSIONS)
}

/**
 * A number as the game writes a relative position: a 32-bit value, with 10
 * digits in the layout in use and 6 in a preset, and no zeros at the end.
 */
function relative(value: number, digits: number): string {
  const stored = Math.fround(value)
  return stored === 0 ? '0' : String(Number(stored.toPrecision(digits)))
}

/** Every slot the game has of a kind: 0 to 19, or 1 to 20. */
const everySlot = (kind: SlotKind) =>
  Array.from({ length: SLOTS_OF_EACH_KIND }, (_, i) => (kind === 'cd' ? i : i + 1))

/** A slot the game shows, and its icon's top-left corner from the screen centre, px at UI scale 1.00. */
export type GamePlace = { kind: SlotKind; slot: number; dx: number; dy: number }

/**
 * The slots each game layout shows and where, the opposite of what
 * `applyPositions` writes. A layout that shows none is an empty list. A slot
 * whose entry has no place is left out: the game has never placed it.
 */
export function readPlaces(
  text: string,
  { width, height, uiScale }: Screen,
): Record<GameLayout, GamePlace[]> | { refused: string } {
  const lines = splitLines(text)
  const [problem] = blockProblems(lines, VERSIONS)
  if (problem) return { refused: problem.text }

  const read = (layout: GameLayout): GamePlace[] => {
    const place = PLACES[layout]
    const [block] = findBlocks(lines, place.block)
    return (['cd', 'qs'] as const).flatMap((kind) =>
      everySlot(kind).flatMap((slot): GamePlace[] => {
        const [at] = entryLines(lines, block, `${place.entry} Index="${slotIndex(kind, slot)}"`)
        const line = at === undefined ? '' : lines[at]
        const corner = /^(Left|Right)(Top|Bottom)$/.exec(attribute(line, 'PendingType') ?? '')
        const x = attribute(line, 'PosX')
        const y = attribute(line, 'PosY')
        if (attribute(line, 'IsShow') !== 'true' || !corner || !x || !y) return []
        const left = corner[1] === 'Left' ? Number(x) : width - Number(x)
        const top = corner[2] === 'Top' ? Number(y) : height - Number(y)
        if (!Number.isFinite(left) || !Number.isFinite(top)) return []
        const label = kind === 'qs' ? KEY_LABEL : 0
        return [
          {
            kind,
            slot,
            dx: (left - width / 2) / uiScale,
            dy: (top - height / 2) / uiScale + label,
          },
        ]
      }),
    )
  }
  return {
    general: read('general'),
    preset1: read('preset1'),
    preset2: read('preset2'),
    preset3: read('preset3'),
  }
}

/** The attributes of a shown slot, or nothing when its box is not whole on the screen. */
function placed(
  kind: SlotKind,
  icon: { dx: number; dy: number },
  { target, spacing, screen }: ApplyTo,
): Record<string, string> | undefined {
  const { width, height, uiScale } = screen
  const drawn = drawnAt(icon, spacing)
  const label = kind === 'qs' ? KEY_LABEL : 0
  const boxWidth = ICON * uiScale
  const boxHeight = (ICON + label) * uiScale
  const left = Math.round(width / 2 + drawn.dx * uiScale)
  const top = Math.round(height / 2 + (drawn.dy - label) * uiScale)
  if (left < 0 || top < 0 || left + boxWidth > width || top + boxHeight > height) return undefined
  const x = (left + boxWidth / 2) / width
  const y = (top + boxHeight / 2) / (height + 1)
  // The layout in use is measured from the corner of the quarter of the
  // screen the box's centre is in; a preset always from the top left.
  const live = target === 'general'
  const fromLeft = !live || x < 0.5
  const fromTop = !live || y < 0.5
  const digits = live ? 10 : 6
  return {
    IsShow: 'true',
    PendingType: (fromLeft ? 'Left' : 'Right') + (fromTop ? 'Top' : 'Bottom'),
    PosX: String(fromLeft ? left : width - left),
    PosY: String(fromTop ? top : height - top),
    RelativePosX: relative(x, digits),
    RelativePosY: relative(y, digits),
  }
}

/** Which game layout is written, with which spacing, on which screen. */
export type ApplyTo = { target: GameLayout; spacing: Spacing; screen: Screen }

const isSize = (value: number) => Number.isInteger(value) && value > 0

/**
 * The account file with the layout's positions in General or one preset. A
 * slot with a skill and a place is shown where the layout has it; every other of the 40
 * slots is hidden and keeps its place (decision 0014, point 1). Nothing else
 * changes, and no line is added or removed.
 */
export function applyPositions(text: string, layout: Pick<Layout, 'cd' | 'qs'>, to: ApplyTo): Changed {
  const lines = splitLines(text)
  const problems = blockProblems(lines, VERSIONS)
  if (problems.length > 0) return { refused: problems[0].text }
  const { width, height, uiScale } = to.screen
  if (!isSize(width) || !isSize(height) || !(uiScale > 0) || !Number.isFinite(uiScale)) {
    return { refused: 'The size of the screen is not known.' }
  }
  const problem = slotsProblem(layout.cd, 'cd') ?? slotsProblem(layout.qs, 'qs')
  if (problem) return { refused: problem }
  if (duplicates({ cd: layout.cd, qs: layout.qs }).length > 0) {
    return { refused: 'The layout has the same skill in two cooldown slots.' }
  }

  const place = PLACES[to.target]
  const [block] = findBlocks(lines, place.block)
  for (const kind of ['cd', 'qs'] as const) {
    const first = kind === 'cd' ? 0 : 1
    for (let slot = first; slot < first + SLOTS_OF_EACH_KIND; slot++) {
      const name = slotName(kind, slot)
      const index = slotIndex(kind, slot)
      const used = placedSlots(layout[kind]).find((one) => one.slot === slot && one.skill !== null)
      const values = used ? placed(kind, used, to) : { IsShow: 'false' }
      if (!values) return { refused: `${name} would not be whole on the screen.` }

      const found = entryLines(lines, block, `${place.entry} Index="${index}"`)
      if (found.length !== 1) {
        const count = found.length === 0 ? 'no entry' : `${found.length} entries`
        return { refused: `The file has ${count} for ${name} (Index ${index}) in ${place.name}.` }
      }
      let line: string | undefined = lines[found[0]]
      for (const [attribute, value] of Object.entries(values)) {
        line = withAttribute(line, attribute, value)
        if (line === undefined) {
          return {
            refused: `The entry of ${name} (Index ${index}) in ${place.name} has no ${attribute}.`,
          }
        }
      }
      lines[found[0]] = line
    }
  }
  return { text: joinLines(lines) }
}
