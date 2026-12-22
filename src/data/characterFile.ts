// A character's settings file (`gameVariable.xml`): checking it, putting a
// layout's skills and keys into it, and reading its keys. Text in, text out:
// no folder and no component. The rules: specs/applying-a-layout.md. Every
// version and attribute name is from docs/research/ui-file/format.md.
import {
  attribute,
  blockProblems,
  entryLines,
  findBlocks,
  joinLines,
  splitLines,
  withAttribute,
  type Block,
  type Changed,
  type FileProblem,
} from './gameFileText.ts'
import { duplicates, SLOTS_OF_EACH_KIND, slotName, type SlotKind } from './layoutEditing.ts'
import { canBeSet, type SlotKey, type SlotKeys } from './quickSlotKeys.ts'
import type { Layout, LayoutSlot } from './researchData.ts'
import { noNumberText, slotSkillNumber, type Skills } from './skillNumbers.ts'

/** The blocks of a character's file the app writes into, with the only version it knows. */
const VERSIONS = { SkillCoolTimeSlot: '2', QuickSlotData: '3', ShortcutKey: '15' }

type BlockName = keyof typeof VERSIONS

/**
 * What stops the app from writing into this character's file, by block. A
 * write needs only its own block: the cooldown slots `SkillCoolTimeSlot`, the
 * quick slots `QuickSlotData`, the keys `ShortcutKey`.
 */
export function checkCharacterFile(text: string): FileProblem[] {
  return blockProblems(splitLines(text), VERSIONS)
}

// ------------------------------------------------------------------- keys

/** A keyboard line of the `ShortcutKey` block. `keyCode` 0: no key. */
export type ShortcutLine = { kind: 'Action' | 'UI'; action: string; keyCode: number; alt: boolean }

/**
 * The keyboard lines of a character's `ShortcutKey` block: the one reader of
 * that block. Nothing when the file has no such block, or one of another
 * version: that is "could not be read", not "no keys".
 */
export function shortcutLines(characterFile: string): ShortcutLine[] | undefined {
  const block = /<ShortcutKey Version="(\d+)">([\s\S]*?)<\/ShortcutKey>/.exec(characterFile)
  if (block?.[1] !== VERSIONS.ShortcutKey) return undefined
  const found: ShortcutLine[] = []
  // `_Pad` lines are the controller's.
  for (const [, kind, attributes] of block[2].matchAll(/<ShortcutKey_(Action|UI)_Key(\s[^>]*)>/g)) {
    const action = attribute(attributes, 'InputType')
    if (!action) continue
    found.push({
      kind: kind as ShortcutLine['kind'],
      action,
      keyCode: Number(attribute(attributes, 'keyCode')) || 0,
      alt: attribute(attributes, 'Alt') === 'true',
    })
  }
  return found
}

/**
 * The name of a quick slot's key in the game's file. `QuickSlot0` is the
 * tenth slot; `QuickSlot10` as the twentieth is not confirmed (format.md).
 */
function inputType(slot: number): string {
  return `QuickSlot${slot % 10 === 0 ? slot - 10 : slot}`
}

/**
 * The key of each quick slot, 1 to 20, as the character has it; a slot with
 * no key has no entry. Nothing when the keys cannot be read. A key the game's
 * own window does not offer is given as it is.
 */
export function readQuickSlotKeys(characterFile: string): SlotKeys | undefined {
  const found = shortcutLines(characterFile)
  if (!found) return undefined
  const keys: Record<string, SlotKey> = {}
  for (let slot = 1; slot <= SLOTS_OF_EACH_KIND; slot++) {
    const line = found.find(({ kind, action }) => kind === 'Action' && action === inputType(slot))
    if (line?.keyCode) keys[slot] = { keyCode: line.keyCode, ...(line.alt && { alt: true as const }) }
  }
  return keys
}

/**
 * The character's file with the keys of a layout's quick slots. Only the
 * lines of the slots in `keys` change (decision 0014, point 4).
 */
export function applyKeys(text: string, keys: SlotKeys | undefined): Changed {
  const wanted = Object.entries(keys ?? {})
  if (wanted.length === 0) return { text }
  const block = oneBlock(text, 'ShortcutKey')
  if ('refused' in block) return block
  const { lines, at } = block
  for (const [number, key] of wanted) {
    const name = slotName('qs', Number(number))
    if (!canBeSet(key)) return { refused: `${name} has a key the game does not accept.` }
    const type = inputType(Number(number))
    const found = entryLines(lines, at, `ShortcutKey_Action_Key InputType="${type}"`)
    if (found.length !== 1) return { refused: notOnce(found.length, `the key of ${name}`, type) }
    const withAlt = withAttribute(lines[found[0]], 'Alt', key.alt ? 'true' : 'false')
    const line = withAlt && withAttribute(withAlt, 'keyCode', String(key.keyCode))
    if (!line) return { refused: `The line of the key of ${name} (${type}) is not in a form the app knows.` }
    lines[found[0]] = line
  }
  return { text: joinLines(lines) }
}

// ------------------------------------------------------------------ slots

function notOnce(count: number, what: string, inFile: string): string {
  return `The file has ${count === 0 ? 'no line' : `${count} lines`} for ${what} (${inFile}).`
}

function oneBlock(
  text: string,
  name: BlockName,
): { lines: string[]; at: Block } | { refused: string } {
  const lines = splitLines(text)
  const [problem] = blockProblems(lines, { [name]: VERSIONS[name] })
  if (problem) return { refused: problem.text }
  return { lines, at: findBlocks(lines, name)[0] }
}

/**
 * The number each slot of a kind gets: 0 for a slot the layout does not use
 * or that has no skill yet. Refused when a skill has no number.
 */
function numbers(
  slots: readonly LayoutSlot[],
  kind: SlotKind,
  skills: Skills,
): { bySlot: Map<number, number> } | { refused: string } {
  const bySlot = new Map<number, number>()
  for (const { slot, skill } of slots) {
    if (skill === null) continue
    const number = slotSkillNumber(skill, kind, skills)
    if (number === undefined) return { refused: noNumberText(skill, skills) }
    bySlot.set(slot, number)
  }
  return { bySlot }
}

/**
 * The character's file with the layout's skills in the 20 cooldown slots. A
 * slot the layout does not use, or one with no skill yet, is emptied
 * (`SkillNo` 0).
 */
export function applyCooldownSlots(text: string, layout: Pick<Layout, 'cd'>, skills: Skills): Changed {
  if (duplicates({ cd: layout.cd, qs: [] }).length > 0) {
    return { refused: 'The layout has the same skill in two cooldown slots.' }
  }
  const wanted = numbers(layout.cd, 'cd', skills)
  if ('refused' in wanted) return wanted
  const block = oneBlock(text, 'SkillCoolTimeSlot')
  if ('refused' in block) return block
  const { lines, at } = block
  for (let slot = 0; slot < SLOTS_OF_EACH_KIND; slot++) {
    const name = slotName('cd', slot)
    const found = entryLines(lines, at, `SkillCoolTimeSlot SlotNo="${slot}"`)
    if (found.length !== 1) return { refused: notOnce(found.length, name, `SlotNo ${slot}`) }
    const line = withAttribute(lines[found[0]], 'SkillNo', String(wanted.bySlot.get(slot) ?? 0))
    if (!line) return { refused: `The line of ${name} (SlotNo ${slot}) has no SkillNo.` }
    lines[found[0]] = line
  }
  return { text: joinLines(lines) }
}

/**
 * The character's file with the layout's skills in the 20 quick slots. A
 * slot the layout does not use, or one with no skill yet, is emptied. Each
 * line keeps its `Position`, `KeyboardKey` and `Memo`: `KeyboardKey` is not
 * the key the player presses (format.md), and the memo is the user's own.
 */
export function applyQuickSlots(text: string, layout: Pick<Layout, 'qs'>, skills: Skills): Changed {
  const wanted = numbers(layout.qs, 'qs', skills)
  if ('refused' in wanted) return wanted
  const block = oneBlock(text, 'QuickSlotData')
  if ('refused' in block) return block
  const { lines, at } = block
  for (let slot = 1; slot <= SLOTS_OF_EACH_KIND; slot++) {
    const name = slotName('qs', slot)
    const key = slot - 1
    // `QuickEmpty`, `QuickSlotSkillData`, or what else the game puts in a quick slot.
    const found = entryLines(lines, at, 'Quick').filter((i) =>
      /^\t<Quick\w+ Key="(\d+)"/.exec(lines[i])?.[1] === String(key),
    )
    if (found.length !== 1) return { refused: notOnce(found.length, name, `Key ${key}`) }
    const old = lines[found[0]]
    const number = wanted.bySlot.get(slot)
    // Already empty: the line stays as the game wrote it.
    if (number === undefined && old.startsWith('\t<QuickEmpty ')) continue
    const position = attribute(old, 'Position')
    const keyboardKey = attribute(old, 'KeyboardKey')
    const memo = attribute(old, 'Memo')
    if (position === undefined || keyboardKey === undefined) {
      return { refused: `The line of ${name} (Key ${key}) is not in a form the app knows.` }
    }
    const kept = `Position="${position}" KeyboardKey="${keyboardKey}"`
    const entry =
      number === undefined
        ? // An empty slot always has a memo in the game's files.
          `<QuickEmpty Key="${key}" ${kept} Memo="${memo ?? ''}"/>`
        : `<QuickSlotSkillData Key="${key}" SkillNo="${number}" SkillLevel="1" ${kept}` +
          `${memo === undefined ? '' : ` Memo="${memo}"`}/>`
    lines[found[0]] = `\t${entry}${old.endsWith('\r') ? '\r' : ''}`
  }
  return { text: joinLines(lines) }
}
