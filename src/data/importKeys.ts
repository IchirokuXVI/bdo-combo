// Import my keybinds: the quick slot keys of a character, put on a layout
// (decision 0014, point 3). No browser and no component. The rules:
// specs/app-screens.md, "Import my keybinds". Nothing here writes a file.
import { checkCharacterFile, readQuickSlotKeys } from './characterFile.ts'
import { SLOTS_OF_EACH_KIND, slotName, type LayoutSlots } from './layoutEditing.ts'
import { canBeSet, keyLabel, sameKey, type SlotKey, type SlotKeys } from './quickSlotKeys.ts'

/** The quick slot keys of a character, or why they cannot be read. */
export type KeysRead = { keys: SlotKeys } | { refused: string }

/**
 * The quick slot keys of a character's settings file. Refused, with the
 * reason, when the file has no `ShortcutKey` block or one of another version
 * than the app knows.
 */
export function fileKeys(characterFile: string): KeysRead {
  const keys = readQuickSlotKeys(characterFile)
  if (keys) return { keys }
  const problem = checkCharacterFile(characterFile).find(({ block }) => block === 'ShortcutKey')
  return { refused: problem?.text ?? 'The ShortcutKey block is not in a form the app knows.' }
}

/** One quick slot in the import: its key now, and after. */
export type ImportRow = {
  /** The quick slot, 1 to 20. */
  slot: number
  now?: SlotKey
  /** None: the slot ends with no key. */
  after?: SlotKey
  /**
   * The key the character has there, when the layout cannot take it: a quick
   * slot cannot have it, or another quick slot (`sameAs`) got the same key.
   */
  leftOut?: { key: SlotKey; sameAs?: number }
}

type Keyed = Pick<LayoutSlots, 'qs' | 'keys'>

/**
 * What the import does to each of the 20 quick slots, by slot number. A slot
 * takes the key the character has there, and none when the character has
 * none. A key a quick slot cannot have is left out, and so is one another slot
 * took: two slots never have the same key (decision 0037). The slots on the
 * layout take theirs first, then the others, each by number (decision 0095,
 * row 13).
 */
export function importRows({ qs, keys = {} }: Keyed, character: SlotKeys): ImportRow[] {
  const rows: ImportRow[] = []
  const all = Array.from({ length: SLOTS_OF_EACH_KIND }, (_, i) => i + 1)
  const placed = new Set(qs.map(({ slot }) => slot))
  const inTurn = [...all.filter((slot) => placed.has(slot)), ...all.filter((slot) => !placed.has(slot))]
  for (const slot of inTurn) {
    const now: SlotKey | undefined = keys[slot]
    const key: SlotKey | undefined = character[slot]
    const taken = key && rows.find(({ after }) => sameKey(after, key))
    if (!key) rows.push({ slot, now })
    else if (!canBeSet(key)) rows.push({ slot, now, leftOut: { key } })
    else if (taken) rows.push({ slot, now, leftOut: { key, sameAs: taken.slot } })
    else rows.push({ slot, now, after: key })
  }
  return rows.sort((a, b) => a.slot - b.slot)
}

/** The layout with the keys of the character. Every key it had is replaced. */
export function importKeys(slots: LayoutSlots, character: SlotKeys): LayoutSlots {
  const { keys: _before, ...others } = slots
  const keys = Object.fromEntries(
    importRows(slots, character).flatMap(({ slot, after }) => (after ? [[slot, after]] : [])),
  )
  return { ...others, ...(Object.keys(keys).length > 0 && { keys }) }
}

/** Whether the import would change a key of the layout. */
export function changesKeys(slots: Keyed, character: SlotKeys): boolean {
  const before = Object.entries(slots.keys ?? {})
  const after: SlotKeys = importKeys({ cd: [], qs: slots.qs, keys: slots.keys }, character).keys ?? {}
  return (
    before.length !== Object.keys(after).length ||
    before.some(([slot, key]) => !sameKey(key, after[slot]))
  )
}

/** Why a key is left out, as the dialog says it; nothing for a slot whose key is taken. */
export function leftOutText({ slot, leftOut }: ImportRow): string | undefined {
  if (!leftOut) return undefined
  const name = slotName('qs', slot)
  const { key, sameAs } = leftOut
  if (sameAs !== undefined) {
    const other = slotName('qs', sameAs)
    return `${name}: ${keyLabel(key)} is also the key of ${other} on this character. ${other} keeps it.`
  }
  // A key with no name in the app is told by its code in the game's file.
  const named = canBeSet({ keyCode: key.keyCode })
  const what = named ? keyLabel(key) : `${key.alt ? 'ALT + the' : 'The'} key with code ${key.keyCode}`
  return `${name}: ${what} cannot be the key of a quick slot here.`
}
