import { describe, expect, it } from 'vitest'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import kunoichiFile from '../../docs/research/kunoichi-awakening/game-skills.json'
import tamerFile from '../../docs/research/tamer-awakening/game-skills.json'
import { scoreCombo, sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'

const data = (json: unknown, folder: string) =>
  sourceData(gameSource(json as GameSkillsFile), folder)
const own = (seq: string) => ({ seq, kind: 'combo' as const, source: 'user, 2026-12-24' })

describe('a class from the game\'s files', () => {
  it('scores the worked example of dps-method.md', () => {
    // dps-method.md, "A class from the game's files": Hashashin Succession,
    // Absolute: Hourglass of Death, Prime: Purge, Prime: Ridge Reaver,
    // Prime: Aal's Dominion, at attack speed +20%, margin 1.04.
    //
    // 60ths of a second, file frames / speed x 2 / 1.2:
    //   5493 from `a` to its way out into 5673 (piece 3, frame 18)     147.787 (timing.md)
    //   5673 from `c`, frame 35 to 60: (2 + 23 / 1.5) x 2 / 1.2          28.889
    //   5679 from `b`, 56 to 84: (4 / 1.15 + 20 / 1.3 + 4) x 2 / 1.2     38.105
    //   5666 from `a` to its end: (7 / 1.1 + 2 / 0.7 + 5 / 1.5 + 8 / 1.1 + 18) x 2 / 1.2
    //     + 31.2 x 2, the last piece not changed by attack speed        125.445
    //   duration = 340.226 x 1.04 / 60                                  = 5.897 s
    // Damage, every skill with a critical chance of 100%, x 2.795:
    //   5493: 6955 x 2 x 2.795                                          = 38878.45
    //   5673: 8576 x 2 x 2.795 x 265 / 245 (All AP +20)                 = 51853.30
    //   5679: 9502 x 2 x 2.795 x 285 / 245 (and monster DP -20)         = 61788.21
    //   5666: 7218 x 2 x 2.795 x 285 / 245                              = 46936.15
    const result = scoreCombo(own('5493 5673 5679 5666'), data(hashashinFile, 'hashashin-succession'))
    expect(result.steps.map((step) => step.seconds!.toFixed(3))).toEqual([
      '2.562',
      '0.501',
      '0.660',
      '2.174',
    ])
    expect(result.duration).toBeCloseTo(5.897, 3)
    expect(result.damage).toBeCloseTo(199456.11, 1)
    expect(Math.round(result.dps!)).toBe(33822)
  })

  it('counts only the hits landed when the next skill cuts a skill short', () => {
    // Tamer Awakening: Horror Slam (2741) is "5679% x2", critical +100%. Its
    // only way out into Absolute: Jolt Wave (2916) is [1, 25, "a", 1]: frame
    // 25 of its second piece, where the attack of frame 24 has landed and
    // that of frame 30 has not (decision 0048, point 5).
    //   5679 x 1 x 2.795 = 15872.805, not 5679 x 2 x 2.795 = 31745.61
    const result = scoreCombo(own('2741 2916'), data(tamerFile, 'tamer-awakening'))
    expect(result.steps[0].damage).toBeCloseTo(15872.805, 3)
  })

  it('does not count attacks the files list after the end of their piece', () => {
    // Kunoichi Awakening: Lunar Dash (2142) is "2900% x1, 2900% x2", critical
    // +50%. Its second piece ends at frame 1 and has attacks at 1, 6 and 11:
    // only the first lands, with the two of the last piece, 3 as the tooltip says.
    //   2900 x 3 x 2.795 = 24316.5, not 2900 x 5 x 2.795 = 40527.5
    const result = scoreCombo(own('2142'), data(kunoichiFile, 'kunoichi-awakening'))
    expect(result.steps[0].damage).toBeCloseTo(24316.5, 3)
  })

  it('counts a typed AP buff for the next skill of the class', () => {
    // Tamer Awakening: Moonlight Strike III (1932) gives "Magic AP +28 for
    // 10 sec when using the skill". Horror Slam (2741), "5679% x2", critical
    // +100%, played to its end after it, with 2220 AP in Hermesia (reduction
    // 1975): 5679 x 2 x 2.795 x (2220 + 28 - 1975) / (2220 - 1975)
    //   = 31745.61 x 273 / 245 = 35373.68, not 31745.61 (effects.md, "Which
    // skills a typed AP buff raises").
    const result = scoreCombo(own('1932 2741'), data(tamerFile, 'tamer-awakening'))
    expect(result.steps[1].damage).toBeCloseTo(35373.68, 1)
  })

  it('breaks where the files give no way out into the next skill', () => {
    // Hashashin Succession: no start of Sand Tornado (6118) has a way out
    // into any skill, so nothing can follow it.
    const result = scoreCombo(own('5493 6118 5673'), data(hashashinFile, 'hashashin-succession'))
    expect(result.break).toEqual({ step: 3, kind: 'exit', skill: '5673', before: '6118' })
    expect(result.counted).toBe(2)
  })
})
