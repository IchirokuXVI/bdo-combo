// The spacing a layout remembers. Expected values are the worked examples of
// specs/app-screens.md, "The spacing a saved layout remembers".
import { expect, test } from 'vitest'
import { findSpacing, withSpacing } from './layoutSpacing.ts'

const column = (...places: number[]) => places.map((dy, slot) => ({ slot, skill: null, dx: 0, dy }))

test.each([
  ['a gap between the two nearest slots', [-212, -150, -87], 25],
  ['two slots that touch', [-175, -125, 40], 0],
  // Never under 0%.
  ['two slots that overlap', [0, 30], 0],
])('rows are worked out from %s', (_what, places, rows) => {
  expect(findSpacing(column(...places))).toEqual({ rows, columns: 0 })
})

test('slots that share no row and no column say nothing', () => {
  // 65 px apart down and 60 across: 30% and 20% if they counted.
  const slots = [{ dx: 0, dy: 0 }, { dx: 60, dy: 65 }]
  expect(findSpacing(slots)).toEqual({ rows: 0, columns: 0 })
})

test('the spacing is taken out of the places and put beside them', () => {
  const { cd, spacing } = withSpacing({ cd: column(-212, -150, -87), qs: [] })
  expect(spacing).toEqual({ rows: 25, columns: 0 })
  expect(cd.map(({ dy }) => dy)).toEqual([-174.6, -125, -74.6])
})

test('a saved spacing stays the one it is, also when its places look like another', () => {
  // The user moved the slots 75 px apart: 50% if it were worked out again.
  const layout = { cd: column(0, 75), qs: [], spacing: { rows: 0, columns: 0 } }
  expect(withSpacing(layout)).toEqual(layout)
})
