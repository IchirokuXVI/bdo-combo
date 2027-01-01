// What a picked file is checked for, by hand, and what a choice that is off
// leaves alone. The files are made up.
import { expect, test } from 'vitest'
import { checkPicked, newTexts } from './applyLayout.ts'

const layout = { id: 'x', name: 'x', class: 'Ninja', spec: 'Succession', cd: [], qs: [] }

test('a picked file that is not named as the game names it is refused', async () => {
  // The steps tell the user to give the download the picked file's name.
  const file = new File(['<UIData Version="2"/>\r\n'], 'gamevariable (1).xml')
  expect(
    await checkPicked('account', file, { layout, skills: {} }, { cooldown: false, quick: false }),
  ).toBe('Choose the file named gamevariable.xml. This one is named gamevariable (1).xml.')
})

test('without the skill inputs, the notes of the character stay as they are', () => {
  // Decision 0097, point 7: the user may have written them in the game.
  const place = (index: number) =>
    `\t<UIData Index="${index}" IsShow="true" PendingType="LeftTop" PosX="1" PosY="1" RelativePosX="0.1" RelativePosY="0.1"/>`
  // The 40 slots: `Index` 91 to 110, 128 to 137 and 148 to 157 (applying-a-layout.md).
  const places = [...Array(67).keys()].map((i) => i + 91).filter((i) => i < 111 || (i > 127 && i < 138) || i > 147)
  const account = ['<UIData Version="2">', ...places.map(place), '</UIData>', '<UISettingPreset Version="1"/>', ''].join('\r\n')
  const notes = '<SkillCoolTimeMemo Version="1">\r\n\t<SkillCoolTimeMemo SkillNo="222" Memo="mine"/>\r\n</SkillCoolTimeMemo>'
  const character = [
    '<SkillCoolTimeSlot Version="2">',
    ...[...Array(20).keys()].map((slot) => `\t<SkillCoolTimeSlot SlotNo="${slot}" SkillNo="0"/>`),
    '</SkillCoolTimeSlot>',
    notes,
    '',
  ].join('\r\n')
  const result = newTexts(
    {
      layout: { ...layout, cd: [{ slot: 0, skill: '222', dx: 0, dy: 0 }], inputs: { 222: 'S+F' } },
      skills: {},
    },
    {
      target: 'general',
      spacing: { rows: 0, columns: 0 },
      screen: { width: 3440, height: 1440, uiScale: 1 },
      cooldown: true,
      inputs: false,
      quick: false,
    },
    { account, character },
  )
  expect(result).toEqual({
    account: expect.any(String),
    character: character.replace('SlotNo="0" SkillNo="0"', 'SlotNo="0" SkillNo="222"'),
  })
})
