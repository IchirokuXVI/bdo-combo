// Putting a layout's skills and keys into a character's settings file, and
// reading its keys. The file is made up for the test, in the form of
// docs/research/ui-file/format.md; the skill and its number are made up too.
import { expect, test } from 'vitest'
import {
  applyCooldownSlots,
  applyKeys,
  applyQuickSlots,
  readQuickSlotKeys,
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

const SKILLS = { XX: { name: 'Made-up skill', quickslot: true, no: 222 } }

const characterFile = (keys: readonly string[] = KEYS) =>
  [
    '<SkillCoolTimeSlot Version="2">',
    ...Array.from(
      { length: 20 },
      (_, slot) => `\t<SkillCoolTimeSlot SlotNo="${slot}" SkillNo="${slot === 5 ? 333 : 0}"/>`,
    ),
    '</SkillCoolTimeSlot>',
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

test('a quick slot the layout does not use keeps what the character has in it', () => {
  const result = applyQuickSlots(
    characterFile(),
    { qs: [{ slot: 3, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect('text' in result && result.text.split('\r\n')).toContain(ITEM)
})

test('a cooldown slot the layout does not use keeps its skill', () => {
  const result = applyCooldownSlots(
    characterFile(),
    { cd: [{ slot: 0, skill: 'XX', dx: 0, dy: 0 }] },
    SKILLS,
  )
  expect('text' in result && result.text.split('\r\n')).toContain(
    '\t<SkillCoolTimeSlot SlotNo="5" SkillNo="333"/>',
  )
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
