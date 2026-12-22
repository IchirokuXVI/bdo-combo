// Putting a layout's skills and keys into a character's settings file, and
// reading its keys. The file is made up for the test, in the form of
// docs/research/ui-file/format.md; the skill and its number are made up too.
import { expect, test } from 'vitest'
import { applyKeys, applyQuickSlots, readQuickSlotKeys } from './characterFile.ts'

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

const characterFile = (keys: readonly string[] = KEYS) =>
  [
    '<SkillCoolTimeSlot Version="2">',
    ...Array.from({ length: 20 }, (_, slot) => `\t<SkillCoolTimeSlot SlotNo="${slot}" SkillNo="0"/>`),
    '</SkillCoolTimeSlot>',
    '<QuickSlotData Version="3">',
    ...Array.from({ length: 20 }, (_, slot) =>
      slot === 2
        ? '\t<QuickEmpty Key="2" Position="0.250000 0.500000" KeyboardKey="51" Memo="pull"/>'
        : `\t<QuickEmpty Key="${slot}" Position="0.000000 0.000000" KeyboardKey="0" Memo=""/>`,
    ),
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
    { XX: { name: 'Made-up skill', no: 222 } },
  )
  expect('text' in result && result.text.split('\r\n')).toContain(
    '\t<QuickSlotSkillData Key="2" SkillNo="222" SkillLevel="1" Position="0.250000 0.500000" KeyboardKey="51" Memo="pull"/>',
  )
})

test('only the key lines of the layout change, and ALT + 8 is written with Alt', () => {
  expect(applyKeys(characterFile(), { 8: { keyCode: 56, alt: true } })).toEqual({
    text: characterFile().replace(
      key('QuickSlot8', 0),
      '\t<ShortcutKey_Action_Key InputType="QuickSlot8" Alt="true" IgnoreFuncKey="false" keyCode="56"/>',
    ),
  })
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
