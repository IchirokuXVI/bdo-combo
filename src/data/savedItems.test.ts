// Decision 0052: Apply layout writes the texts of a layout as its picture draws them.
import { expect, test } from 'vitest'
import { layoutById } from './savedItems.ts'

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
