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
import {
  duplicates,
  SLOTS_OF_EACH_KIND,
  slotName,
  slotsProblem,
  type SlotKind,
} from './layoutEditing.ts'
import { canBeSet, sameKey, type SlotKey, type SlotKeys } from './quickSlotKeys.ts'
import type { Layout, LayoutSlot } from './researchData.ts'
import { noNumberText, noteNumber, slotSkillNumber, type Skills } from './skillNumbers.ts'

/** The blocks of a character's file the app writes into, with the only version it knows. */
const VERSIONS = {
  SkillCoolTimeSlot: '2',
  SkillCoolTimeMemo: '1',
  QuickSlotData: '3',
  ShortcutKey: '15',
}

type BlockName = keyof typeof VERSIONS

/**
 * What stops the app from writing into this character's file, by block. A
 * write needs only its own blocks: the cooldown slots `SkillCoolTimeSlot` and
 * `SkillCoolTimeMemo` (their notes), the quick slots `QuickSlotData`, the keys
 * `ShortcutKey`.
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
 * lines of the slots in `keys` change (decision 0014, point 4). Two slots
 * with the same key are refused: a layout never has them (decision 0037).
 */
export function applyKeys(text: string, keys: SlotKeys | undefined): Changed {
  const wanted = Object.entries(keys ?? {})
  if (wanted.length === 0) return { text }
  const block = oneBlock(text, 'ShortcutKey')
  if ('refused' in block) return block
  const { lines, at } = block
  for (const [number, key] of wanted) {
    // Only the plain numbers 1 to 20: "01" is not a second name for slot 1.
    const slot = /^([1-9]|1\d|20)$/.test(number) ? Number(number) : undefined
    if (slot === undefined) {
      return { refused: `The layout has a key for a quick slot (number ${number}) the game does not have.` }
    }
    const name = slotName('qs', slot)
    const other = wanted.find(([one, its]) => one !== number && sameKey(its, key))
    if (other) {
      const names = [slot, Number(other[0])].sort((a, b) => a - b).map((one) => slotName('qs', one))
      return { refused: `${names[0]} and ${names[1]} have the same key.` }
    }
    if (!canBeSet(key)) return { refused: `${name} has a key the game does not accept.` }
    const type = inputType(slot)
    const found = entryLines(lines, at, `ShortcutKey_Action_Key InputType="${type}"`)
    if (found.length !== 1) return { refused: notOnce(found.length, `the key of ${name}`, type) }
    const withAlt = withAttribute(lines[found[0]], 'Alt', key.alt ? 'true' : 'false')
    const line = withAlt && withAttribute(withAlt, 'keyCode', String(key.keyCode))
    if (!line) return { refused: `The line of the key of ${name} (${type}) is not in a form the app knows.` }
    lines[found[0]] = line
  }
  return { text: joinLines(lines) }
}

// --------------------------------------------------------- what it holds

/** What a character has in its slots. A slot that is empty has no entry. */
export type CharacterSlots = {
  /** Skill number by `SlotNo`, 0 to 19. */
  cd: ReadonlyMap<number, number>
  /** Skill number by quick slot, 1 to 20, or an item. */
  qs: ReadonlyMap<number, number | 'item'>
  /** Input guide text by the skill number the game keeps it under. */
  notes: ReadonlyMap<number, string>
  keys: SlotKeys
}

/**
 * The skills, items, notes and keys of a character. Nothing when a block of
 * its slots is missing or of another version. Keys that cannot be read are
 * none: the skills still show.
 */
export function readSlots(characterFile: string): CharacterSlots | undefined {
  const lines = splitLines(characterFile)
  const { SkillCoolTimeSlot, SkillCoolTimeMemo, QuickSlotData } = VERSIONS
  if (blockProblems(lines, { SkillCoolTimeSlot, SkillCoolTimeMemo, QuickSlotData }).length > 0) {
    return undefined
  }
  const entries = (block: BlockName, start: string) =>
    entryLines(lines, findBlocks(lines, block)[0], start).map((i) => lines[i])
  const number = (line: string, name: string) => Number(attribute(line, name) ?? NaN)

  const cd = new Map<number, number>()
  for (const line of entries('SkillCoolTimeSlot', 'SkillCoolTimeSlot ')) {
    const skill = number(line, 'SkillNo')
    if (skill > 0) cd.set(number(line, 'SlotNo'), skill)
  }
  const qs = new Map<number, number | 'item'>()
  for (const line of entries('QuickSlotData', 'Quick')) {
    if (line.startsWith('\t<QuickEmpty ')) continue
    const skill = line.startsWith('\t<QuickSlotSkillData ') ? number(line, 'SkillNo') : 'item'
    if (skill === 'item' || skill > 0) qs.set(number(line, 'Key') + 1, skill)
  }
  const notes = new Map<number, string>()
  for (const line of entries('SkillCoolTimeMemo', 'SkillCoolTimeMemo ')) {
    const text = attribute(line, 'Memo')
    if (text) notes.set(number(line, 'SkillNo'), text)
  }
  return { cd, qs, notes, keys: readQuickSlotKeys(characterFile) ?? {} }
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
 * The number of each slot the layout gives a skill. A slot with no skill
 * yet is not in it. Refused when the slots cannot be written, or a skill
 * has no number.
 */
function numbers(
  slots: readonly LayoutSlot[],
  kind: SlotKind,
  skills: Skills,
): { bySlot: Map<number, number> } | { refused: string } {
  const problem = slotsProblem(slots, kind)
  if (problem) return { refused: problem }
  const bySlot = new Map<number, number>()
  for (const { slot, skill } of slots) {
    if (skill === null) continue
    // A skill number of a class with no data has no such field, and is allowed.
    if (kind === 'qs' && skills[skill]?.quickslot === false) {
      return { refused: `${skills[skill].name} cannot go in a quick slot.` }
    }
    const number = slotSkillNumber(skill, kind, skills)
    if (number === undefined) return { refused: noNumberText(skill, skills) }
    bySlot.set(slot, number)
  }
  return { bySlot }
}

/**
 * The lines without the notes (`SkillCoolTimeMemo`) of these skill numbers.
 * A note is found only where the game keeps it under the same number as the
 * slot's: for most skills it is kept under another, base number, which the
 * app does not know (format.md), and such a note stays. A block left with no
 * note is written as the game writes an empty one.
 */
function withoutNotes(lines: string[], at: Block, numbers: ReadonlySet<number>): string[] {
  const gone = new Set(
    [...numbers].flatMap((number) => entryLines(lines, at, `SkillCoolTimeMemo SkillNo="${number}"`)),
  )
  if (gone.size === 0) return lines
  // Every entry of the block is going: the two lines of the block become one.
  if (gone.size === at.last - at.first - 1) {
    const end = lines[at.first].endsWith('\r') ? '\r' : ''
    return [
      ...lines.slice(0, at.first),
      `<SkillCoolTimeMemo Version="${at.version}"/>${end}`,
      ...lines.slice(at.last + 1),
    ]
  }
  return lines.filter((_, i) => !gone.has(i))
}

/** The input guide texts the layout itself sets for the skills of its cooldown slots. */
export function layoutNotes({
  cd,
  inputs,
}: Pick<Layout, 'cd' | 'inputs'>): { skill: string; text: string }[] {
  return cd.flatMap(({ skill }) => {
    const text = skill === null ? undefined : inputs?.[skill]
    return skill !== null && text ? [{ skill, text }] : []
  })
}

/**
 * Why a text of the layout cannot be written: only plain ASCII shows right
 * in the game (format.md), and `"`, `&`, `<` and `>` belong to the file's form.
 */
export function noteProblem(
  layout: Pick<Layout, 'cd' | 'inputs'>,
  skills: Skills,
): string | undefined {
  for (const { skill, text } of layoutNotes(layout)) {
    const wrong = [...text].find((one) => !/^[ -~]$/.test(one) || '"&<>'.includes(one))
    if (wrong) {
      return `The text of ${skills[skill]?.name ?? skill} has a character the app cannot write into the game: ${wrong}`
    }
  }
  return undefined
}

/** The lines with these notes, by skill number. Every other note stays; the block stays sorted. */
function withNotes(
  lines: readonly string[],
  notes: ReadonlyMap<number, string>,
): { lines: string[] } | { refused: string } {
  const out = [...lines]
  if (notes.size === 0) return { lines: out }
  const start = findBlocks(out, 'SkillCoolTimeMemo')[0]
  const end = out[start.first].endsWith('\r') ? '\r' : ''
  if (start.first === start.last) {
    const block = `<SkillCoolTimeMemo Version="${start.version}">${end}`
    out.splice(start.first, 1, block, `</SkillCoolTimeMemo>${end}`)
  }
  for (const [number, text] of notes) {
    const at = findBlocks(out, 'SkillCoolTimeMemo')[0]
    const line = `\t<SkillCoolTimeMemo SkillNo="${number}" Memo="${text}"/>${end}`
    const found = entryLines(out, at, `SkillCoolTimeMemo SkillNo="${number}"`)
    if (found.length > 1) {
      return { refused: `The file has ${found.length} notes for one skill (SkillNo ${number}).` }
    }
    if (found.length === 1) {
      out[found[0]] = line
      continue
    }
    const after = entryLines(out, at, 'SkillCoolTimeMemo SkillNo="').find(
      (i) => Number(attribute(out[i], 'SkillNo')) > number,
    )
    out.splice(after ?? at.last, 0, line)
  }
  return { lines: out }
}

/**
 * The character's file with the layout's skills in its cooldown slots, and
 * every other cooldown slot empty (`SkillNo="0"`), its note deleted: the
 * positions hide such a slot (decision 0014, point 1), and the owner decided
 * on 2026-12-22 that it is emptied too. The note of a skill the layout still
 * has in a slot stays: the game keeps a note for the skill, not the slot.
 * The texts the layout sets are then written as notes, the game's input guide
 * (decision 0050); a skill with no text of its own keeps its note.
 */
export function applyCooldownSlots(
  text: string,
  layout: Pick<Layout, 'cd' | 'inputs'>,
  skills: Skills,
): Changed {
  if (duplicates({ cd: layout.cd, qs: [] }).length > 0) {
    return { refused: 'The layout has the same skill in two cooldown slots.' }
  }
  const wanted = numbers(layout.cd, 'cd', skills)
  if ('refused' in wanted) return wanted
  const badText = noteProblem(layout, skills)
  if (badText) return { refused: badText }
  const lines = splitLines(text)
  const [problem] = blockProblems(lines, {
    SkillCoolTimeSlot: VERSIONS.SkillCoolTimeSlot,
    SkillCoolTimeMemo: VERSIONS.SkillCoolTimeMemo,
  })
  if (problem) return { refused: problem.text }
  const at = findBlocks(lines, 'SkillCoolTimeSlot')[0]
  /** The skills taken out of a slot the layout gives no skill. */
  const emptied = new Set<number>()
  for (let slot = 0; slot < SLOTS_OF_EACH_KIND; slot++) {
    const name = slotName('cd', slot)
    const found = entryLines(lines, at, `SkillCoolTimeSlot SlotNo="${slot}"`)
    if (found.length !== 1) return { refused: notOnce(found.length, name, `SlotNo ${slot}`) }
    const old = Number(attribute(lines[found[0]], 'SkillNo'))
    const number = wanted.bySlot.get(slot) ?? 0
    const line = withAttribute(lines[found[0]], 'SkillNo', String(number))
    if (!line) return { refused: `The line of ${name} (SlotNo ${slot}) has no SkillNo.` }
    lines[found[0]] = line
    if (number === 0 && old > 0) emptied.add(old)
  }
  for (const number of wanted.bySlot.values()) emptied.delete(number)
  const notes = new Map<number, string>()
  for (const { skill, text: note } of layoutNotes(layout)) {
    const number = noteNumber(skill, skills)
    if (number !== undefined) notes.set(number, note)
  }
  const kept = withoutNotes(lines, findBlocks(lines, 'SkillCoolTimeMemo')[0], emptied)
  const written = withNotes(kept, notes)
  return 'refused' in written ? written : { text: joinLines(written.lines) }
}

/**
 * The character's file with the layout's skills in its quick slots. Only the
 * slots the layout gives a skill are written; every other slot keeps what
 * the character has, an item too. A written line keeps its `Position`,
 * `KeyboardKey` and `Memo`: `KeyboardKey` is not the key the player presses
 * (format.md), and the memo is the user's own.
 */
export function applyQuickSlots(text: string, layout: Pick<Layout, 'qs'>, skills: Skills): Changed {
  const wanted = numbers(layout.qs, 'qs', skills)
  if ('refused' in wanted) return wanted
  const block = oneBlock(text, 'QuickSlotData')
  if ('refused' in block) return block
  const { lines, at } = block
  for (const [slot, number] of wanted.bySlot) {
    const name = slotName('qs', slot)
    const key = slot - 1
    // `QuickEmpty`, `QuickSlotSkillData`, or what else the game puts in a quick slot.
    const found = entryLines(lines, at, 'Quick').filter(
      (i) => /^\t<Quick\w+ Key="(\d+)"/.exec(lines[i])?.[1] === String(key),
    )
    if (found.length !== 1) return { refused: notOnce(found.length, name, `Key ${key}`) }
    const old = lines[found[0]]
    const position = attribute(old, 'Position')
    const keyboardKey = attribute(old, 'KeyboardKey')
    const memo = attribute(old, 'Memo')
    if (position === undefined || keyboardKey === undefined) {
      return { refused: `The line of ${name} (Key ${key}) is not in a form the app knows.` }
    }
    const entry =
      `<QuickSlotSkillData Key="${key}" SkillNo="${number}" SkillLevel="1"` +
      ` Position="${position}" KeyboardKey="${keyboardKey}"` +
      `${memo === undefined ? '' : ` Memo="${memo}"`}/>`
    lines[found[0]] = `\t${entry}${old.endsWith('\r') ? '\r' : ''}`
  }
  return { text: joinLines(lines) }
}
