// Decision 0052: Apply layout writes the texts of a layout as its picture draws them.
// Decision 0058, point 10: a saved combo's figures are worked out with the parameters.
import { expect, test } from 'vitest'
import { findCombo } from './comboPage.ts'
import { defaultParameters } from './parameters.ts'
import { layoutById, savedPageData } from './savedItems.ts'
import { saveBuilt } from './savedRecords.ts'

test('a layout is applied with its inputs short, and a note of the user as written', () => {
  const layout = {
    id: 'saved:x',
    name: 'x',
    class: 'Ninja',
    spec: 'Succession',
    // "Shift + E" is the usual input of BH; the text of FC is no input the app knows.
    inputs: { BH: 'Shift + E', FC: 'Shift + RMB + wait' },
    cd: [],
    qs: [],
  }
  expect(layoutById('saved:x', [layout])?.layout.inputs).toEqual({
    BH: 'SFT+E',
    FC: 'Shift + RMB + wait',
  })
})

test('a saved combo has the figures of its class and spec, with the parameters', () => {
  // dps-method.md, "Parameters": C1 at the default stats is 110404 %/s and
  // works up to 43%, with the 13% of Succession Ninja's passives in it.
  const { seq } = findCombo('ninja-succession', 'C1')!.entry
  const record = saveBuilt(
    { seq, loop: false, class: 'Ninja', spec: 'Succession' },
    { name: 'My C1', characters: [] },
    { now: new Date('2026-12-24T10:00:00.000Z'), newId: () => 'my-c1' },
  )
  const page = savedPageData([record], record.id, undefined, undefined, defaultParameters())!
  expect(Math.round(page.combo!.figures.dps!)).toBe(110404)
  expect(page.combo!.figures.attackSpeed).toBe('Up to 43%')
})
