// The worked examples of app-screens.md, "Details that come from the
// approved mocks". Expected values are the spec's hand calculations.
import { describe, expect, test } from 'vitest'
import { comboPageData, comboSteps, findCombo, playAt } from './comboPage.ts'
import { LAYOUTS } from './researchData.ts'

const c1 = comboPageData('ninja-succession', 'C1')!

describe('the number on a used icon', () => {
  test("is its cooldown's seconds left, rounded up, from the start of its use", () => {
    // Mock 2 at 2.40 s, at the default parameters (attack speed +50%).
    // Beheading the Dead (C16) started at 0.00 s with a 10 s cooldown: 7.60
    // left shows 8. Shuriken Malice (C12) started at 14 × 1.55 / 1.50 × 1.04
    // / 60 = 0.25 s with 4 s: 1.85 left shows 2 (from its end, 0.57 s, it
    // would be 3).
    const { slots } = playAt(c1.combo!.steps, 2.4)
    expect(slots.C16.seconds).toBe(8)
    expect(slots.C12.seconds).toBe(2)
  })
})

describe('the change in DPS after a step', () => {
  test('compares the DPS so far with the step before', () => {
    // dps-method.md, "Worked examples", at attack speed +40%: the combo so
    // far is 107128 %/s after step 2, and after step 1 38034.36 / (14 × 1.55
    // / 1.40 × 1.04 / 60) = 141567. 107,128 / 141,567 − 1 = −24.3%; step 1
    // has none. At the default parameters, +50%, both times are shorter by
    // 1.40 / 1.50 and the damage is the same, so the change is the same.
    const [first, second] = c1.combo!.steps
    expect(first.change).toBeUndefined()
    expect(second.change).toBeCloseTo(107128 / 141567 - 1, 3)
  })
})

describe('the slot a step lights', () => {
  test('with no steps in a link, is the first slot of the skill it is a part of', () => {
    // C1 played on the freestyle layout, which no link joins to it:
    // step 1, BH1, is in the slot of BH, C16 (SlotNo 15).
    const freestyle = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:freestyle')!
    const { steps } = comboSteps(findCombo('ninja-succession', 'C1')!, freestyle)
    expect(steps[0].slot).toBe('C16')
  })
})

describe('the text of a skill', () => {
  test('in the list is the note of the layout; what to press never is', () => {
    // app-screens.md: the link of C1 sets BM to LMB, the layout here a note.
    const layouts = LAYOUTS.layouts.map((one) =>
      one.id === 'ninja-succession:c1' ? { ...one, inputs: { BM: 'After Fox Claw' } } : one,
    )
    const { combo, layout } = comboPageData('ninja-succession', 'C1', undefined, {
      ...LAYOUTS,
      layouts,
    })!
    const inList = layout!.cooldownSlots.find(({ skill }) => skill?.code === 'BM')
    expect(inList!.skill!.input).toBe('After Fox Claw')
    expect(combo!.steps.find(({ skill }) => skill === 'BM')!.press).toBe('LMB')
  })
})
