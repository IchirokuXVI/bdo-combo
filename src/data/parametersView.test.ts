import { describe, expect, it, test } from 'vitest'
import { defaultParameters, type Parameters } from './parameters.ts'
import { buffGroups, monsterLine, NO_ADDS } from './parametersView.ts'

/** Nothing ticked, so the AP used is the AP typed. */
function typed(ap: string, monster?: Parameters['monster']): Parameters {
  const start = defaultParameters()
  return { ...start, typed: { ...start.typed, ap }, ticks: [], ...(monster && { monster }) }
}

describe('monsterLine', () => {
  // The states and sentences of mock 102; zones from parameters.json:
  // Hermesia Castle 1,975 and 2,250, Orbita Castle 1,560 and 1,800, Magaia Temple 2,095.
  it.each([
    [
      'AP under the AP Cap',
      typed('2100', { zone: 'Hermesia Castle' }),
      '125 AP gets through.',
      'The next 150 AP count in full, then 5%.',
    ],
    [
      'AP over the AP Cap',
      typed('2220', { zone: 'Orbita Castle' }),
      '420 AP over the AP Cap.',
      "More AP adds little here. Your combo's DP debuffs still count in full.",
    ],
    [
      'AP not above the monster DP',
      typed('2000', { zone: 'Magaia Temple' }),
      'Too weak for this monster.',
      'You need more than 2,095 AP. Below it a hit does only about 5% of your AP.',
    ],
    [
      'a custom DP',
      typed('2220', { dp: 1900 }),
      '320 AP gets through.',
      'A custom DP has no AP Cap, so all your AP counts.',
    ],
    [
      'nothing chosen: the typical zone',
      typed('2117'),
      '142 AP gets through.',
      'The next 133 AP count in full, then 5%.',
    ],
    [
      'AP as shown on the character',
      typed('405', { zone: 'Hermesia Castle' }),
      'Check your AP.',
      '405 looks like the AP shown on your character. Type your total AP against monsters.',
    ],
    [
      // Mock 98: 2,110 typed, and the ticks of the start add 103.
      'the AP used, with what is ticked',
      { ...typed('2,110', { zone: 'Hermesia Castle' }), ticks: defaultParameters().ticks },
      '238 AP gets through.',
      'The next 37 AP count in full, then 5%.',
    ],
  ])('says the state of mock 102: %s', (_state, parameters, what, detail) => {
    expect(monsterLine(parameters)).toMatchObject({ what, detail })
  })
})

// Decision 0084, point 6, and screen 184: a tick is "In yours" once every stat it gives is typed.
test('a tick is in yours only when every stat it gives is typed', () => {
  const start = defaultParameters()
  const parameters = { ...start, typed: { ...start.typed, critDamage: '48.5' } }
  const adds = { ...NO_ADDS, ticks: { 'vicious-shadows': '+2.6%', 'corrupted-magic-crystals': '+8.5%' } }
  const ticks = buffGroups(parameters, 'ninja-succession', adds).flatMap((group) => group.ticks)
  const end = (id: string) => ticks.find((tick) => tick.id === id)?.adds
  // Critical hit damage alone; and with back attack damage, which is not typed.
  expect(end('corrupted-magic-crystals')).toBe('In yours')
  expect(end('vicious-shadows')).toBe('+2.6%')
})
