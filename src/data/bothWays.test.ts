import { describe, expect, it } from 'vitest'
import berserkerFile from '../../docs/research/berserker-succession/game-skills.json'
import drakaniaFile from '../../docs/research/drakania-awakening/game-skills.json'
import { scoreCombo, sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'

const source = (json: unknown) => gameSource(json as GameSkillsFile)

describe('a skill that can be tapped or held', () => {
  // dps-method.md, "Both ways of a skill". Drakania Awakening, 7013 Sundering Roar, 7332% a hit: 2 with
  // a tap, 14664, and with F pressed again 4, 29328. 6992 Impale follows both.
  const drakania = source(drakaniaFile)

  it('offers both, each with its own damage and time', () => {
    const tapped = drakania.before('7013', undefined, '6992')!
    expect(tapped.base).toBe(14664)
    expect(drakania.leaves('7013', undefined, '6992')).toEqual([4])
    const held = drakania.before('7013', undefined, '6992', 4)!
    expect(held.base).toBe(29328)
    expect(held.frames(0.2)).toBeGreaterThan(tapped.frames(0.2))
  })

  it('counts its hits against the most it can land, so a tap says how much is left', () => {
    const { hits } = drakania.before('7013', undefined, '6992')!
    expect([hits?.times(0.2).length, hits?.of]).toEqual([2, 4])
  })
})

describe('a skill used twice in a row at full damage', () => {
  // Berserker Succession, 5438 Prime: Tackling Rock: 2096 + 2 x 5242 = 12580 a use, twice 25160,
  // with a cooldown of 6 s. A third use is one on cooldown.
  const data = sourceData(source(berserkerFile), 'berserker-succession')
  const scored = (seq: string) =>
    scoreCombo({ seq, kind: 'combo', source: 'own' }, data, { bonus: false, timings: true })

  it('is not held back by its cooldown the second time', () => {
    const { break: broken, damage } = scored('5438 5438')
    expect(broken).toBeUndefined()
    // Critical hits raise both alike.
    expect(damage).toBeCloseTo(2 * scored('5438').damage!, 6)
    expect(2 * data.source.atEnd('5438', undefined)!.base).toBe(25160)
  })

  it('is the third time', () => {
    expect(scored('5438 5438 5438').break).toMatchObject({ step: 3 })
  })
})
