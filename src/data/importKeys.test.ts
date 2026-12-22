// The rules of specs/app-screens.md, "Import my keybinds" (decisions 0014,
// point 3, and 0037). Expected values are worked out by hand from them.
import { describe, expect, test } from 'vitest'
import { importKeys } from './importKeys.ts'

const at = { dx: 0, dy: 0 }
const slot = (number: number) => ({ slot: number, skill: 'BS', ...at })

describe('importing the keys of a character', () => {
  test('leaves a slot with no key when the character has none there', () => {
    const layout = { cd: [], qs: [slot(6), slot(7)], keys: { 6: { keyCode: 54 }, 7: { keyCode: 55 } } }
    // The character: F1 on quick slot 6, nothing on 7.
    expect(importKeys(layout, { 6: { keyCode: 112 } }).keys).toEqual({ 6: { keyCode: 112 } })
  })

  test('gives no key to a quick slot that is not on the layout', () => {
    const layout = { cd: [], qs: [slot(1)] }
    const character = { 1: { keyCode: 49 }, 2: { keyCode: 50 } }
    expect(importKeys(layout, character).keys).toEqual({ 1: { keyCode: 49 } })
  })

  test('leaves out a key a quick slot cannot have', () => {
    const layout = { cd: [], qs: [slot(1), slot(2), slot(3)] }
    // 192 is not on the game's "Set Hotkey" keyboard; ALT + Tab (9) is Windows' own.
    const character = { 1: { keyCode: 192 }, 2: { keyCode: 9, alt: true as const }, 3: { keyCode: 9 } }
    expect(importKeys(layout, character).keys).toEqual({ 3: { keyCode: 9 } })
  })

  test('gives a key the character has on two quick slots to the lower one only', () => {
    // 8 and ALT + 8 are two keys (decision 0037, point 3).
    const layout = { cd: [], qs: [slot(9), slot(3), slot(4)] }
    const eight = { keyCode: 56 }
    const character = { 3: eight, 4: { keyCode: 56, alt: true as const }, 9: eight }
    expect(importKeys(layout, character).keys).toEqual({
      3: eight,
      4: { keyCode: 56, alt: true },
    })
  })
})
