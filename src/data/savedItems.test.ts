// Decision 0052: Apply layout writes the texts of a layout as its picture draws them.
// Decision 0058, point 10: a saved combo's figures are worked out with the parameters.
import { expect, test, vi } from 'vitest'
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
    cd: [],
    qs: [],
  }
  expect(layoutById('saved:x', [layout])?.layout.inputs).toEqual({
    4719: 'SFT+E',
    4720: 'Shift + RMB + wait',
  })
})

test('a saved combo has the figures of its class and spec, with the parameters', () => {
  // dps-method.md, "Succession Ninja": C1 at the default stats is 95917 %/s and
  // works up to 46%, with the 13% of Succession Ninja's passives in it.
  const { seq } = findCombo('ninja-succession', 'C1')!.entry
  const record = saveBuilt(
    { seq, loop: false, class: 'Ninja', spec: 'Succession' },
    { name: 'My C1', characters: [] },
    { now: new Date('2026-12-24T10:00:00.000Z'), newId: () => 'my-c1' },
  )
  const page = savedPageData([record], record.id, undefined, undefined, defaultParameters())!
  expect(Math.round(page.combo!.figures.dps!)).toBe(95917)
  expect(page.combo!.figures.attackSpeed).toBe('Up to 46%')
})
