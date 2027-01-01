// Putting a layout's positions into the account's settings file. The file is
// made up for the test, in the form of docs/research/ui-file/format.md: CRLF,
// tabs, no root element, the attributes in the game's order. Expected values
// are from format.md ("Coordinate rule", the worked example) and
// specs/app-screens.md ("Spacing and the grid"), worked out by hand.
import { expect, test } from 'vitest'
import { applyPositions, readPlaces, type ApplyTo } from './accountFile.ts'
import type { LayoutSlot } from './researchData.ts'

const COOLDOWN = [128, 129, 130, 131, 132, 133, 134, 135, 136, 137]
  .concat([148, 149, 150, 151, 152, 153, 154, 155, 156, 157])
// The order the game writes the quick slots in.
const QUICK = [100, 91, 92, 93, 94, 95, 96, 97, 98, 99, 110, 101, 102, 103, 104, 105, 106, 107, 108]
  .concat([109])

/** The 40 slot entries of one list. Only `Index` 128 starts hidden. */
const slots = (tag: string) => [
  ...COOLDOWN.map(
    (index) =>
      `\t<${tag} Index="${index}" IsShow="${index !== 128}" PendingType="LeftTop" PosX="10" PosY="20" RelativePosX="0.01" RelativePosY="0.03"/>`,
  ),
  ...QUICK.map(
    (index) =>
      `\t<${tag} Index="${index}" IsShow="true" PendingType="LeftTop" PosX="10" PosY="20" RelativePosX="0.01" RelativePosY="0.03" IsPinHold="false"/>`,
  ),
]

const preset = (number: number) => [
  `\t<UISettingPreset${number}/>`,
  `\t<UISettingPreset${number} Index="9" IsShow="true" PendingType="LeftTop" PosX="3113" PosY="20" RelativePosX="0.951453" RelativePosY="0.111034" SizeX="320" SizeY="280" Alpha="1" Zoom="1"/>`,
  ...slots(`UISettingPreset${number}`),
]

const accountFile = (version = 2) =>
  [
    '<DynamicPanelScale Version="1">',
    '\t<DynamicPanelScale Index="0" scaleX="0.9986" scaleY="1"/>',
    '</DynamicPanelScale>',
    `<UIData Version="${version}">`,
    '\t<UIData Index="3" IsShow="true"/>',
    '\t<UIData Index="9" IsShow="true" PendingType="RightTop" PosX="327" PosY="20" RelativePosX="0.9514535" RelativePosY="0.111034" SizeX="320" SizeY="280" Alpha="1" Zoom="1"/>',
    ...slots('UIData'),
    '</UIData>',
    '<UISettingPreset Version="1">',
    ...preset(0),
    ...preset(1),
    ...preset(2),
    '</UISettingPreset>',
    '<SkillCoolTimeSlot Version="2"/>',
    '',
    '',
  ].join('\r\n')

const at = (dx: number, dy: number, slot: number): LayoutSlot => ({ slot, skill: 'XX', dx, dy })

const to = (target: ApplyTo['target'], columns = 0): ApplyTo => ({
  target,
  spacing: { rows: 0, columns },
  screen: { width: 3440, height: 1440, uiScale: 1 },
})

/** The new text, or a failed test with the reason it was refused. */
function applied(...[text, layout, where]: Parameters<typeof applyPositions>): string {
  const result = applyPositions(text, layout, where)
  if ('refused' in result) throw new Error(result.refused)
  return result.text
}

const entry = (text: string, tag: string, index: number) =>
  text.split('\r\n').find((line) => line.startsWith(`\t<${tag} Index="${index}"`))

// format.md, worked example: left 2066, top 461 is 346 right of and 259 above
// the centre of 3440 x 1440 (1720, 720).
const workedExample = { cd: [at(346, -259, 0)], qs: [] }

test('the layout in use gets the corner of its quarter of the screen and 10 digits', () => {
  expect(entry(applied(accountFile(), workedExample, to('general')), 'UIData', 128)).toBe(
    '\t<UIData Index="128" IsShow="true" PendingType="RightTop" PosX="1374" PosY="461" RelativePosX="0.6078488231" RelativePosY="0.3372657895"/>',
  )
})

test('a preset is measured from the top left, with 6 digits', () => {
  expect(
    entry(applied(accountFile(), workedExample, to('preset3')), 'UISettingPreset2', 128),
  ).toBe(
    '\t<UISettingPreset2 Index="128" IsShow="true" PendingType="LeftTop" PosX="2066" PosY="461" RelativePosX="0.607849" RelativePosY="0.337266"/>',
  )
})

test('every line that is not a slot of the chosen layout keeps its bytes', () => {
  const ofPreset2 = (line: string) => {
    const index = Number(/^\t<UISettingPreset1 Index="(\d+)"/.exec(line)?.[1])
    return COOLDOWN.includes(index) || QUICK.includes(index)
  }
  const before = accountFile().split('\r\n')
  const after = applied(accountFile(), workedExample, to('preset2')).split('\r\n')
  expect(after.length).toBe(before.length)
  expect(after.filter((line) => !ofPreset2(line))).toEqual(
    before.filter((line) => !ofPreset2(line)),
  )
})

test('quick slot 1 is Index 100', () => {
  const text = applied(accountFile(), { cd: [], qs: [at(-500, 100, 1)] }, to('preset1'))
  expect(entry(text, 'UISettingPreset0', 100)).toContain('IsShow="true" PendingType="LeftTop" PosX="1220"')
})

test('quick slot 11 is Index 110', () => {
  const text = applied(accountFile(), { cd: [], qs: [at(200, -300, 11)] }, to('preset1'))
  expect(entry(text, 'UISettingPreset0', 110)).toContain('IsShow="true" PendingType="LeftTop" PosX="1920"')
})

test("a quick slot's box is 15 px above its icon", () => {
  const text = applied(accountFile(), { cd: [], qs: [at(-500, 100, 2)] }, to('preset1'))
  // 720 + 100 - 15.
  expect(entry(text, 'UISettingPreset0', 91)).toContain('PosY="805"')
})

test('positions are written with the spacing', () => {
  // app-screens.md: at 20% an icon at dx -450 is drawn at -535. 1720 - 535.
  const text = applied(accountFile(), { cd: [at(-450, 0, 1)], qs: [] }, to('preset1', 20))
  expect(entry(text, 'UISettingPreset0', 129)).toContain('PosX="1185"')
})

test('a slot with a skill is shown and every other slot is hidden', () => {
  const text = applied(accountFile(), workedExample, to('general'))
  expect(entry(text, 'UIData', 128)).toContain('IsShow="true"')
  expect(entry(text, 'UIData', 129)).toContain('IsShow="false"')
})

test('a slot with a skill that is not shown on the layout is hidden', () => {
  const layout = { cd: [at(0, 0, 0)], qs: [{ slot: 14, skill: 'XX' }] }
  // Q14 is Index 103 (format.md).
  expect(entry(applied(accountFile(), layout, to('general')), 'UIData', 103)).toContain('IsShow="false"')
})

test('an account file of a version the app does not know is refused', () => {
  expect(applyPositions(accountFile(3), workedExample, to('general'))).toEqual({
    refused: 'The UIData block is of version 3. The app knows only version 2.',
  })
})

/** The slots the account shows, by the layout the game keeps them in. */
function placesOf(text: string) {
  const places = readPlaces(text, { width: 3440, height: 1440, uiScale: 1 })
  if ('refused' in places) throw new Error(places.refused)
  return places
}

test('a slot is read back where it is, from any corner of the screen and by its icon', () => {
  // The worked example, and a quick slot in the bottom left quarter: its box
  // starts 15 px above its icon.
  const layout = { cd: [at(346, -259, 0)], qs: [at(-500, 100, 2)] }
  const text = applied(accountFile(), layout, to('general'))
  expect(entry(text, 'UIData', 128)).toContain('PendingType="RightTop" PosX="1374" PosY="461"')
  expect(placesOf(text).general).toEqual([
    { kind: 'cd', slot: 0, dx: 346, dy: -259 },
    { kind: 'qs', slot: 2, dx: -500, dy: 100 },
  ])
})
