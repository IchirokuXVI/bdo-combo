// The worked examples of app-screens.md, "Details that come from the
// approved mocks". Expected values are the spec's hand calculations.
import { describe, expect, test } from 'vitest'
import { browseItems } from './browse.ts'
import { comboPageData, comboSteps, findCombo, playAt } from './comboPage.ts'
import { loadGameSkills } from './gameSkills.ts'
import { defaultParameters, type Parameters } from './parameters.ts'
import { COMBO_SOURCES, LAYOUTS, sourceFor } from './researchData.ts'

// The times of Succession Ninja are in the game's files.
await loadGameSkills({ class: 'Ninja', spec: 'Succession' })
await loadGameSkills({ class: 'Maehwa', spec: 'Succession' })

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

  /** The steps of a combo of our own, on a layout with its first skill in C1. */
  const stepsOf = (className: string, seq: string) => {
    const entry = { id: 'one', name: 'One', kind: 'combo' as const, seq, source: 'computed' }
    const cd = [{ slot: 0, skill: seq.split(' ')[0], dx: 0, dy: 0 }]
    const layout = { id: 'one', name: 'One', class: className, spec: 'Succession', cd, qs: [] }
    return comboSteps({ source: sourceFor(className, 'Succession'), entry }, layout).steps
  }

  test('shows from the first frame of the skill, with its ring', () => {
    // Beheading the Dead, step 1: the whole 10 s are left as it starts.
    expect(playAt(c1.combo!.steps, 0).slots.C16).toEqual({ current: true, seconds: 10, left: 1 })
  })

  test('shows on every slot of the skill, and the ring only on the one pressed', () => {
    // Shuriken Malice, 4 s, is in C12, Q10 and Q12: step 2 presses C12, step 12 Q10.
    const { steps } = c1.combo!
    const { C12, Q10, Q12 } = playAt(steps, steps[1].start!).slots
    expect(C12).toEqual({ current: true, seconds: 4, left: 1 })
    expect([Q10, Q12]).toEqual([{ seconds: 4, left: 1 }, { seconds: 4, left: 1 }])
    const later = playAt(steps, steps[11].start!).slots
    expect(later.Q10).toEqual({ current: true, seconds: 4, left: 1 })
    expect(later.C12).toEqual({ seconds: 4, left: 1 })
  })

  test('goes on when the skill is used on cooldown', () => {
    // Fox Claw has 6 s: 5 s after its first use 1 s is left, whenever the second was.
    const steps = stepsOf('Ninja', '4720 4711 4720')
    expect(steps[2].start).toBeLessThan(5)
    const { C1 } = playAt(steps, 5).slots
    expect(C1.current).toBe(true)
    expect(C1.left).toBeCloseTo(1 / 6, 6)
  })

  test('starts with the last arrow of Stub Arrow, not with the shot that loads them', () => {
    // class-mechanics.md, "Maehwa Succession": 14 s from the third 4244.
    const steps = stepsOf('Maehwa', '3183 4244 4244 4244 ~3183')
    expect(playAt(steps, steps[2].start!).slots.C1).toBeUndefined()
    expect(playAt(steps, steps[3].start!).slots.C1).toEqual({ seconds: 14, left: 1 })
    expect(playAt(steps, steps[3].start! + 4).slots.C1.seconds).toBe(10)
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

// Decision 0094, point 12. C1 works up to 46% attack speed (dps-method.md, "Succession Ninja"),
// and the stats of a first visit have 50%. The combo builder has a story for it.
test('nothing warns about the attack speed on a card or a page until the user sets stats', () => {
  const start = defaultParameters()
  const warnings = (parameters: Parameters) => [
    browseItems(COMBO_SOURCES, LAYOUTS, parameters)
      .find(({ id }) => id === 'ninja-succession/C1')!
      .numbers.flatMap(({ warning }) => warning?.title ?? []),
    comboPageData('ninja-succession', 'C1', undefined, undefined, undefined, parameters)!.combo!.speed
      ?.what,
  ]
  expect(warnings(start)).toEqual([[], undefined])
  expect(warnings({ ...start, typed: { ...start.typed, ap: '2117' } })).toEqual([
    ['Too fast for this combo.'],
    'Too fast for this combo.',
  ])
})

describe('a combo made with other stats', () => {
  // Decision 0094, points 4 and 6. C1 works up to 46% attack speed (dps-method.md, "Succession Ninja").
  const start = defaultParameters()
  const typed = (stats: Partial<Parameters['typed']>): Parameters => ({
    ...start,
    typed: { ...start.typed, ...stats },
  })
  const page = (user: Parameters, stats?: Parameters, seen = false) =>
    comboPageData('ninja-succession', 'C1', undefined, undefined, undefined, user, stats && { stats, seen })!
      .combo!

  test('is seen with those, and the warning stays about the speed of the user', () => {
    // The level and the buffs of a first visit add 35%: an empty field is 50%, a typed 5% is 40%.
    const user = typed({ ap: '2117' })
    const made = typed({ ap: '2310', attackSpeed: '5' })
    const seen = page(user, made, true)
    expect(seen.figures).toEqual(page(made).figures)
    expect(seen.stats).toEqual({ whose: 'combo', line: 'Hermesia Castle, 2,413 AP' })
    expect(seen.speed!.what).toBe('Too fast for this combo with your stats.')
    expect(seen.speed!.detail).toContain('At your 50% attack speed')
    expect(seen.speed!.detail).not.toContain('The figures are for')
    expect(page(made, user).speed).toBeUndefined()
  })

  test('says nothing when they count the same as those of the user', () => {
    const [first, second, ...others] = start.ticks
    const user = { ...typed({ ap: '2,220' }), ticks: [first, second, ...others] }
    const made = { ...typed({ ap: '2220' }), ticks: [...others, second, first] }
    expect(page(user, made).madeWith).toBeUndefined()
    // A first visit is scored against this zone.
    expect(page(start, { ...start, monster: { zone: 'Hermesia Castle' } }).madeWith).toBeUndefined()
    expect(page(user, typed({ ap: '2221' })).madeWith).toBeDefined()
  })
})
