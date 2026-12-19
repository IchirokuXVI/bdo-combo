// The worked examples of specs/app-screens.md, "The layout miniature on a
// card". Expected views are the spec's hand calculations.
import { describe, expect, test } from 'vitest'
import layoutsFile from '../../docs/research/ui-layout/layouts.json'
import { miniatureView } from './miniatureView.ts'

const layout = (id: string) => {
  const found = layoutsFile.layouts.find((one) => one.id === id)!
  return [...found.cd, ...found.qs]
}

// 40 icons in a 10 x 4 block, x -250 to 250, y -100 to 100.
const block = Array.from({ length: 40 }, (_, i) => ({
  dx: -250 + (i % 10) * 50,
  dy: -100 + Math.floor(i / 10) * 50,
}))
const middleHalf = { x: -480, y: -270, width: 960, height: 540 }

describe('the view of a card miniature', () => {
  test('a layout narrower than 960 x 540 gets 960 x 540, centred on its icons', () => {
    expect(miniatureView(layout('ninja-succession:c1'))).toEqual({
      x: -542.5,
      y: -320,
      width: 960,
      height: 540,
    })
  })

  test('a layout wider than 960 x 540 gets the box around all its icons, with half an icon around it', () => {
    const view = miniatureView(layout('ninja-succession:freestyle'))
    expect(view.x).toBeCloseTo(-579.17, 2)
    expect(view.y).toBeCloseTo(-339.06, 2)
    expect(view.width).toBeCloseTo(983.33, 2)
    expect(view.height).toBeCloseTo(553.13, 2)
  })

  test('two icons far out on opposite sides are both left out', () => {
    const icons = [...block, { dx: -900, dy: 0 }, { dx: 850, dy: 0 }]
    expect(miniatureView(icons)).toEqual(middleHalf)
  })

  test('two icons far out side by side are both left out', () => {
    const icons = [...block, { dx: 850, dy: 0 }, { dx: 850, dy: 50 }]
    expect(miniatureView(icons)).toEqual(middleHalf)
  })

  test('no more than 15% of the icons are left out', () => {
    // 6 icons far out are 6 of 46, 13%: left out. 8 are 8 of 48, 17%: kept.
    const far = (count: number) =>
      Array.from({ length: count }, (_, i) => ({ dx: 850, dy: -150 + i * 50 }))
    expect(miniatureView([...block, ...far(6)])).toEqual(middleHalf)
    expect(miniatureView([...block, ...far(8)]).width).toBeGreaterThan(960)
  })
})

describe('the view of the combo and layout page', () => {
  test('leaves no icon out, however far out it is', () => {
    // Decision 0030, point 1. The 42 icons of the third worked example:
    // x -900 to 900 and y -100 to 100 give a box 1800 wide (1800 / (16/9)
    // = 1012.5 high, over the 200 of the icons), 1850 x 1040.625 with half
    // an icon around it, centred on 0, 0.
    const icons = [...block, { dx: -900, dy: 0 }, { dx: 850, dy: 0 }]
    expect(miniatureView(icons, { every: true })).toEqual({
      x: -925,
      y: -520.3125,
      width: 1850,
      height: 1040.625,
    })
  })
})
