import { expect, test } from 'vitest'
import { parametersStore } from './parametersKept.ts'

test('kept parameters with a zone that is gone keep the rest', () => {
  const rest = {
    typed: { ap: '2,110', critDamage: '249.5' },
    attackSpeedLevel: 3,
    critRateLevel: 5,
    ticks: ['frenzy-draught', 'villa-buff'],
    alwaysOn: ['crit_rate'],
    addOns: { 'ninja-succession': [{ skill: 1662, addOns: ['monster_dp'] }] },
  }
  const kept = { ...rest, monster: { zone: 'A zone the game removed' } }
  const storage = {
    getItem: (key: string) => (key === 'bdo-combo:parameters-2' ? JSON.stringify(kept) : null),
  } as Storage
  const read = parametersStore(() => storage).read()
  expect(read.monster).toBeUndefined()
  expect(read).toMatchObject(rest)
})
