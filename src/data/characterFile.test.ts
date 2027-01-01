// Putting a layout's skills and keys into a character's settings file, and
// reading its keys. The file is made up for the test, in the form of
// docs/research/ui-file/format.md; the skill and its number are made up too.
import { expect, test } from 'vitest'
import {
  applyCooldownSlots,
  applyKeys,
  applyQuickSlots,
  readQuickSlotKeys,
  readSlots,
} from './characterFile.ts'

const key = (action: string, keyCode: number) =>
  `\t<ShortcutKey_Action_Key InputType="${action}" Alt="false" IgnoreFuncKey="false" keyCode="${keyCode}"/>`

const KEYS = [
  '<ShortcutKey Version="15">',
  key('MoveFront', 87),
  key('QuickSlot1', 49),
  key('QuickSlot7', 55),
  key('QuickSlot8', 0),
  key('QuickSlot0', 48),
  '\t<ShortcutKey_Action_Pad InputType="QuickSlot8" PadKey="0"/>',
  '</ShortcutKey>',
]

const EMPTY_WITH_MEMO =
  '\t<QuickEmpty Key="2" Position="0.250000 0.500000" KeyboardKey="51" Memo="pull"/>'
// Quick slot 5 holds an item, a potion for example.
const ITEM =
  '\t<QuickSlotItemData Key="4" ItemKey="518" Position="0.000000 0.000000" KeyboardKey="0" Memo=""/>'

const SKILLS = {
  XX: { name: 'Made-up skill', quickslot: true, no: 222 },
  YY: { name: 'Another made-up skill', quickslot: true, no: 333 },
}

const note = (skill: number, text: string) => `\t<SkillCoolTimeMemo SkillNo="${skill}" Memo="${text}"/>`
// The character has skill 333 in C6, with a note, and a note for a skill in no slot.
const NOTES = [
  '<SkillCoolTimeMemo Version="1">',
  note(333, 'S+F'),
  note(444, 'Q'),
  '</SkillCoolTimeMemo>',
]

const characterFile = (keys: readonly string[] = KEYS, notes: readonly string[] = NOTES) =>
  [
    '<SkillCoolTimeSlot Version="2">',
    ...Array.from(
      { length: 20 },
      (_, slot) => `\t<SkillCoolTimeSlot SlotNo="${slot}" SkillNo="${slot === 5 ? 333 : 0}"/>`,
    ),
    '</SkillCoolTimeSlot>',
    ...notes,
    '<QuickSlotData Version="3">',
    ...Array.from({ length: 20 }, (_, slot) => {
      if (slot === 2) return EMPTY_WITH_MEMO
      if (slot === 4) return ITEM
      return `\t<QuickEmpty Key="${slot}" Position="0.000000 0.000000" KeyboardKey="0" Memo=""/>`
    }),
    '</QuickSlotData>',
    ...keys,
    '<UISettingPreset Version="1"/>',
    '',
    '',
  ].join('\r\n')

test('a quick slot that gets a skill keeps its KeyboardKey and Memo', () => {
  const result = applyQuickSlots(
    characterFile(),
    { qs: [{ slot: 3, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect('text' in result && result.text.split('\r\n')).toContain(
    '\t<QuickSlotSkillData Key="2" SkillNo="222" SkillLevel="1" Position="0.250000 0.500000" KeyboardKey="51" Memo="pull"/>',
  )
})

test('a quick slot that is not shown on the layout gets its skill too', () => {
  // applying-a-layout.md, "Which slots are shown".
  const result = applyQuickSlots(characterFile(), { qs: [{ slot: 3, skill: 'XX' }] }, SKILLS)
  expect('text' in result && result.text).toContain('Key="2" SkillNo="222"')
})

test('a quick slot the layout does not use keeps what the character has in it', () => {
  const result = applyQuickSlots(
    characterFile(),
    { qs: [{ slot: 3, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect('text' in result && result.text.split('\r\n')).toContain(ITEM)
})

const notesOf = (result: ReturnType<typeof applyCooldownSlots>) =>
  'text' in result && result.text.split('\r\n').filter((line) => line.includes('SkillCoolTimeMemo'))

test('a cooldown slot the layout gives no skill is emptied', () => {
  const result = applyCooldownSlots(
    characterFile(),
    { cd: [{ slot: 0, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect('text' in result && result.text.split('\r\n')).toContain(
    '\t<SkillCoolTimeSlot SlotNo="5" SkillNo="0"/>',
  )
})

test('only the note of an emptied cooldown slot is deleted', () => {
  const result = applyCooldownSlots(
    characterFile(),
    { cd: [{ slot: 0, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect(notesOf(result)).toEqual([NOTES[0], note(444, 'Q'), NOTES[3]])
})

test('the note of a skill the layout moves to another cooldown slot stays', () => {
  const result = applyCooldownSlots(
    characterFile(),
    { cd: [{ slot: 0, skill: 'YY', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect(notesOf(result)).toEqual(NOTES)
})

test('a block whose last note is deleted is written as an empty block', () => {
  const result = applyCooldownSlots(
    characterFile(KEYS, [NOTES[0], note(333, 'S+F'), NOTES[3]]),
    { cd: [{ slot: 0, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect(notesOf(result)).toEqual(['<SkillCoolTimeMemo Version="1"/>'])
})

// Skill 222 goes in a slot; the game keeps its note under 111.
const WITH_NOTE_NO = { XX: { ...SKILLS.XX, note_no: 111 } }
const withText = (text: string) => ({
  cd: [{ slot: 5, skill: 'XX', dx: 0, dy: 0 }],
  inputs: { XX: text },
})

test('the text of the layout replaces the note the game keeps under the base number', () => {
  const notes = [NOTES[0], note(111, 'old'), note(444, 'Q'), NOTES[3]]
  const result = applyCooldownSlots(characterFile(KEYS, notes), withText('SFT+RMB'), WITH_NOTE_NO)
  expect(notesOf(result)).toEqual([NOTES[0], note(111, 'SFT+RMB'), note(444, 'Q'), NOTES[3]])
})

test('a text is written for a character with no note yet', () => {
  const empty = ['<SkillCoolTimeMemo Version="1"/>']
  const result = applyCooldownSlots(characterFile(KEYS, empty), withText('1'), SKILLS)
  expect(notesOf(result)).toEqual([NOTES[0], note(222, '1'), NOTES[3]])
})

test('a character the game does not know is written as a question mark', () => {
  // Decision 0097, point 10: a quote would end the note early and break the file.
  const notes = [NOTES[0], note(222, 'old'), NOTES[3]]
  const result = applyCooldownSlots(characterFile(KEYS, notes), withText('\u21e7+E "x"'), SKILLS)
  expect(notesOf(result)).toEqual([NOTES[0], note(222, '?+E ?x?'), NOTES[3]])
})

test('only the key line of a slot of the layout changes', () => {
  expect(applyKeys(characterFile(), { 8: { keyCode: 56 } })).toEqual({
    text: characterFile().replace(key('QuickSlot8', 0), key('QuickSlot8', 56)),
  })
})

test('ALT + 8 is written with Alt', () => {
  const result = applyKeys(characterFile(), { 8: { keyCode: 56, alt: true } })
  expect('text' in result && result.text.split('\r\n')).toContain(
    '\t<ShortcutKey_Action_Key InputType="QuickSlot8" Alt="true" IgnoreFuncKey="false" keyCode="56"/>',
  )
})

test('keys are not written into a file with no ShortcutKey block', () => {
  expect(applyKeys(characterFile([]), { 8: { keyCode: 56 } })).toEqual({
    refused: 'The file has no ShortcutKey block.',
  })
})

test('the key of quick slot 10 is read from QuickSlot0', () => {
  expect(readQuickSlotKeys(characterFile())).toEqual({
    1: { keyCode: 49 },
    7: { keyCode: 55 },
    10: { keyCode: 48 },
  })
})

test('what a character has in its slots is read: skills, items, notes and keys', () => {
  const text = characterFile().replace(
    EMPTY_WITH_MEMO,
    '\t<QuickSlotSkillData Key="2" SkillNo="222" SkillLevel="1" Position="0.250000 0.500000" KeyboardKey="51"/>',
  )
  const slots = readSlots(text)
  // `SlotNo` 5 is slot 5; `Key` 2 and 4 are quick slots 3 and 5.
  expect(slots?.cd).toEqual(new Map([[5, 333]]))
  expect(slots?.qs).toEqual(new Map<number, number | 'item'>([[3, 222], [5, 'item']]))
  expect(slots?.notes).toEqual(new Map([[333, 'S+F'], [444, 'Q']]))
  expect(slots?.keys[7]).toEqual({ keyCode: 55 })
})
