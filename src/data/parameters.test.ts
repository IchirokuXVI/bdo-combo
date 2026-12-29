import { expect, test } from 'vitest'
import { apAndMonster, defaultParameters, statRows, statsOf, type Parameters } from './parameters.ts'

// Decision 0058, point 7: the "Used" column with the default ticks and no stat typed.
test('the default ticks give the stats of a first visit', () => {
  const parameters = defaultParameters()
  expect(statsOf(parameters, 'ninja-succession')).toMatchObject({
    ap: 2220,
    critRate: 0.63,
    critDamage: 2.795,
    backDamage: 0.27,
    downDamage: 0.19,
    airDamage: 0.19,
  })
  // Succession Ninja: its passives give 13%.
  const { rows } = statRows(parameters, { folder: 'ninja-succession', classAttackSpeed: 0.13 })
  expect(rows.find((row) => row.stat === 'attackSpeed')?.used).toBe(50)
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
