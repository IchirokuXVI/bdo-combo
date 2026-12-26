// The worked examples of app-screens.md, "Details that come from the
// approved mocks". Expected values are the spec's hand calculations.
import { describe, expect, test } from 'vitest'
import { comboPageData, comboSteps, findCombo, playAt } from './comboPage.ts'
import { loadGameSkills } from './gameSkills.ts'
import { COMBO_SOURCES, LAYOUTS } from './researchData.ts'

// The times of Succession Ninja are in the game's files.
await loadGameSkills({ class: 'Ninja', spec: 'Succession' })

const c1 = comboPageData('ninja-succession', 'C1')!

describe('the number on a used icon', () => {
  test("is its cooldown's seconds left, rounded up, from the start of its use", () => {
    // Beheading the Dead (C16) started at 0.00 s with a 10 s cooldown: at 2.40 s
    // 7.60 left shows 8.
    const { steps } = c1.combo!
    expect(playAt(steps, 2.4).slots.C16.seconds).toBe(8)
    // Shuriken Malice (C12), step 2, has 4 s and takes 0.34 s at +46%: 2.15 s
    // after its start 1.85 left shows 2 (from its end it would be 3).
    const { slots } = playAt(steps, steps[1].start! + 2.15)
    expect(slots.C12.seconds).toBe(2)
  })
})

describe('the change in DPS after a step', () => {
  test('compares the DPS so far with the step before', () => {
    // Shuriken Malice, then Evasive Malice (4711 4723): both do 4590% x2 with a
    // critical chance of 100%, and neither gives a buff. At the default +50%,
    // from their pieces in game-skills.json: the first leaves at frame 4, 4 /
    // (1.8 × 1.5 × 30) = 0.04938 s; the second plays to its end, 31.2 / (2 ×
    // 1.5 × 30) + 18 / (1.5 × 30) = 0.74667 s. Twice the damage in 0.79605 s:
    // 2 × 0.04938 / 0.79605 − 1 = −87.6%; step 1 has none.
    const [own] = COMBO_SOURCES
    const entry = { id: 'two', name: 'Two', kind: 'combo' as const, seq: '4711 4723', source: 'computed' }
    const sources = [{ ...own, file: { ...own.file, combos: [entry] } }]
    const [first, second] = comboPageData('ninja-succession', 'two', sources)!.combo!.steps
    expect(first.change).toBeUndefined()
    expect(second.change).toBeCloseTo(-0.8759, 4)
  })
})

describe('the slot a step lights', () => {
  test('with no steps in a link, is the first slot of the skill it is a part of', () => {
    // C1 played on the freestyle layout, which no link joins to it:
    // step 1, BH1 in combos.json, is in the slot of BH, C16 (SlotNo 15).
    const freestyle = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:freestyle')!
    const { steps } = comboSteps(findCombo('ninja-succession', 'C1')!, freestyle)
    expect(steps[0].slot).toBe('C16')
  })
})

describe('the text of a skill', () => {
  test('in the list is the note of the layout; what to press never is', () => {
    // app-screens.md: the link of C1 sets Black Moonlight (4704) to LMB, the layout here a note.
    const layouts = LAYOUTS.layouts.map((one) =>
      one.id === 'ninja-succession:c1' ? { ...one, inputs: { 4704: 'After Fox Claw' } } : one,
    )
    const { combo, layout } = comboPageData('ninja-succession', 'C1', undefined, {
      ...LAYOUTS,
      layouts,
    })!
    const inList = layout!.cooldownSlots.find(({ skill }) => skill?.code === '4704')
    expect(inList!.skill!.input).toBe('After Fox Claw')
    expect(combo!.steps.find(({ skill }) => skill === '4704')!.press).toBe('LMB')
  })
})
