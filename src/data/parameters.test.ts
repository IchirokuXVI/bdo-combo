import { expect, test } from 'vitest'
import { apAndMonster, defaultParameters, hasSetStats, statRows, statsOf, type Parameters } from './parameters.ts'

const NINJA = 'ninja-succession'

const typing = (typed: Partial<Parameters['typed']>, start = defaultParameters()): Parameters => ({
  ...start,
  typed: { ...start.typed, ...typed },
})

/** The column "Used" of the page. */
const used = (parameters: Parameters, folder: string) =>
  Object.fromEntries(statRows(parameters, folder).map((row) => [row.stat, row.used]))

// Decision 0084: the column "Used" of its table; Succession Ninja's passives give 13% attack speed.
test('the default ticks give the stats of a first visit', () => {
  expect(used(defaultParameters(), NINJA)).toMatchObject({
    ap: 2220,
    critRate: 48,
    critDamage: 74.5,
    attackSpeed: 50,
    backDamage: 50.5,
    downDamage: 30,
    airDamage: 30,
  })
  // The method adds the always-on +30% itself, and has the 200% of every critical hit.
  expect(statsOf(defaultParameters(), NINJA)).toMatchObject({ critRate: 0.18, critDamage: 2.745 })
})

// Decision 0084, point 6, and screen 184: 18 typed, 20 of the level, 5 of Vell's Heart, 10 of the add-on.
test('a typed stat replaces passives and gear, and changes no other stat', () => {
  const start = used(defaultParameters(), NINJA)
  expect(used(typing({ attackSpeed: '18' }), NINJA)).toEqual({ ...start, attackSpeed: 53 })
})

// docs/research/damage/parameters.md, "A character explained": the owner's Agent, first window.
test('gear, passives and a meal add up to a stats window of the game', () => {
  const window: Parameters = {
    ...defaultParameters(),
    attackSpeedLevel: 0,
    critRateLevel: 2,
    alwaysOn: [],
    ticks: [
      'sovereign-main-weapon',
      'sovereign-sub-weapon',
      'fiery-awakening-weapon',
      'ekleta-rings',
      'simple-cron-meal',
      'vicious-shadows',
    ],
  }
  expect(used(window, 'agent-awakening')).toMatchObject({
    critRate: 19,
    critDamage: 30.5,
    backDamage: 22.5,
    downDamage: 11,
    airDamage: 11,
  })
})

// Decision 0058, point 6. Harmony Draught - Kamasylvia: All AP 13, and 17
// against Kamasylvia (parameters.json, item 1405). Hermesia Castle is Edania, Ash Forest is Kamasylvia.
test('a draught against one type of monster adds its AP in zones of that type and with a custom DP', () => {
  const draught = (monster: Parameters['monster']): Parameters => ({
    ...defaultParameters(),
    typed: { ...defaultParameters().typed, ap: '2000' },
    ticks: ['harmony-draught-kamasylvia'],
    monster,
  })
  expect(apAndMonster(draught({ zone: 'Hermesia Castle' })).ap).toBe(2013)
  expect(apAndMonster(draught({ zone: 'Ash Forest' })).ap).toBe(2030)
  expect(apAndMonster(draught({ dp: 1900 })).ap).toBe(2030)
})

// Decision 0094, point 8: the add-ons of a class count for its own combos only.
test('the stats of a class are typical while only another class has add-ons', () => {
  const parameters: Parameters = {
    ...defaultParameters(),
    addOns: { 'witch-succession': [{ skill: 1, addOns: ['crit_damage'] }] },
  }
  expect(hasSetStats(parameters, NINJA)).toBe(false)
  expect(hasSetStats(parameters, 'witch-succession')).toBe(true)
})
