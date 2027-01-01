// Decision 0052: Apply layout writes the texts of a layout as its picture draws them.
// Decision 0058, point 10: a saved combo's figures are worked out with the parameters.
import { expect, test, vi } from 'vitest'
import { applyFacts } from './applyLayout.ts'
import { findCombo } from './comboPage.ts'
import { loadGameSkills } from './gameSkills.ts'
import { defaultParameters } from './parameters.ts'
import { layoutById, savedPageData } from './savedItems.ts'
import { saveBuilt } from './savedRecords.ts'
import { loadSkillInfo } from './skillInfo.ts'

// The thousands of icon addresses are slow to list, and no test here needs one.
vi.mock('./skillIconUrls.ts', () => ({ SKILL_ICON_URLS: {} }))
// What a page that shows Succession Ninja fetches: its times and its tooltips.
await loadGameSkills({ class: 'Ninja', spec: 'Succession' })
await loadSkillInfo('Ninja')

test('a layout is applied with its inputs short, and a note of the user as written', () => {
  const layout = {
    id: 'saved:x',
    name: 'x',
    class: 'Ninja',
    spec: 'Succession',
    // "Shift + E" is the usual input of Beheading the Dead (4719); the text of
    // Fox Claw (4720) is no input the app knows.
    inputs: { 4719: 'Shift + E', 4720: 'Shift + RMB + wait' },
    cd: ['4719', '4720'].map((skill, slot) => ({ slot, skill, dx: slot * 50, dy: 0 })),
    qs: [],
  }
  expect(layoutById('saved:x', [layout])?.layout.inputs).toEqual({
    4719: 'SFT+E',
    4720: 'Shift + RMB + wait',
  })
})

test('a layout is applied with the input of every skill, as the combo shown presses it', () => {
  const layout = {
    id: 'saved:x',
    name: 'x',
    class: 'Ninja',
    spec: 'Succession',
    // No text of its own: the usual input of 4719 is "Shift + E"; the link says how 4720 is pressed.
    cd: ['4719', '4720'].map((skill, slot) => ({ slot, skill, dx: slot * 50, dy: 0 })),
    qs: [],
  }
  const link = { combo: 'ninja-succession/C1', layout: 'saved:x', inputs: { 4720: 'S + RMB' } }
  expect(layoutById('saved:x', [layout], link)?.layout.inputs).toEqual({
    4719: 'SFT+E',
    4720: 'S+RMB',
  })
})

test('only a note the user wrote is a text the game may not show properly', () => {
  // Decision 0097, point 8. The link's input of 4719 has the same arrow and is not the user's.
  const layout = {
    id: 'saved:x',
    name: 'x',
    class: 'Ninja',
    spec: 'Succession',
    inputs: { 4720: '\u21e7 twice' },
    cd: ['4719', '4720'].map((skill, slot) => ({ slot, skill, dx: slot * 50, dy: 0 })),
    qs: [],
  }
  const link = { combo: 'ninja-succession/C1', layout: 'saved:x', inputs: { 4719: '\u21e7 + E' } }
  const facts = applyFacts(layoutById('saved:x', [layout], link)!)
  expect(facts.texts).toBe(2)
  expect(facts.unsureTexts.map(({ text }) => text)).toEqual(['\u21e7 twice'])
})

test('a saved combo has the figures of its class and spec, with the parameters', () => {
  // dps-method.md, "Succession Ninja": C1 at the default stats is 93287 %/s and
  // works up to 46%, with the 13% of Succession Ninja's passives in it.
  const { seq } = findCombo('ninja-succession', 'C1')!.entry
  const record = saveBuilt(
    { seq, loop: false, class: 'Ninja', spec: 'Succession' },
    { name: 'My C1', characters: [] },
    { now: new Date('2026-12-24T10:00:00.000Z'), newId: () => 'my-c1' },
  )
  const page = savedPageData([record], record.id, undefined, undefined, defaultParameters())!
  expect(Math.round(page.combo!.figures.dps!)).toBe(93287)
  expect(page.combo!.figures.attackSpeed).toBe('Up to 46%')
})
