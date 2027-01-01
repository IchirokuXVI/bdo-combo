import { describe, expect, it } from 'vitest'
import archerFile from '../../docs/research/archer-ascension/game-skills.json'
import berserkerFile from '../../docs/research/berserker-succession/game-skills.json'
import drakaniaFile from '../../docs/research/drakania-awakening/game-skills.json'
import { toSeq } from './comboBuilder.ts'
import { generateCombos } from './comboSearch.ts'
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

  // 6992 Tip of the Scale can be left for 7013 after 2 hits both ways. By hand from its pieces, 60ths at
  // +20%: played on it is 17 and 13 frames at speed 1.04, 30 / 1.04 x 2 / 1.2; its start alone 22 / 1.04 x 2 / 1.2.
  it('is played the way the step says, where both land the number', () => {
    const data = sourceData(drakania, 'drakania-awakening')
    const seconds = (seq: string) =>
      scoreCombo({ seq, kind: 'combo' }, data, { bonus: false, timings: true }).steps[0].seconds! * 60
    expect(seconds('6992:2h 7013')).toBeCloseTo(48.077, 3)
    expect(seconds('6992:2t 7013')).toBeCloseTo(35.256, 3)
  })

  it('stays as it was generated when new data makes its other way the quicker', () => {
    const archer = (json: unknown) => sourceData(source(json), 'archer-ascension')
    const options = { bonus: false, timings: true }
    const scored = (json: unknown, seq: string) => scoreCombo({ seq, kind: 'combo' }, archer(json), options).duration!
    // 3942 Light's Path can be left for 3353 after 1 hit both ways.
    const made = generateCombos({
      steps: [],
      skills: ['3942', '3353'],
      waits: false,
      style: 'most-damage',
      excluded: new Set(),
      data: archer(archerFile),
      options,
      end: { kind: 'time', seconds: 4 },
    })
    if ('problem' in made) throw new Error(made.problem)
    const saved = toSeq(made.combos[0].steps)
    const withNoWay = saved.replace(/[ht]/g, '')
    expect(withNoWay).toBe('3942:1 3353')

    const later = structuredClone(archerFile)
    for (const piece of later.skills['3942'].starts.a.also.pieces) piece.speed *= 2
    expect(scored(later, withNoWay)).toBeLessThan(scored(archerFile, withNoWay))
    expect(scored(later, saved)).toBe(scored(archerFile, saved))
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
