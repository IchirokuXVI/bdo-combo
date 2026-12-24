import { describe, expect, it } from 'vitest'
import darkKnightFile from '../../docs/research/dark-knight-awakening/game-skills.json'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import valkyrieFile from '../../docs/research/valkyrie-awakening/game-skills.json'
import warriorFile from '../../docs/research/warrior-awakening/game-skills.json'
import type { GameSkillsFile } from './gameSkills.ts'
import { routeTime } from './gameTimes.ts'

const file = (json: unknown) => json as GameSkillsFile

describe('routeTime', () => {
  // docs/research/game-files/timing.md, "Worked examples from game-skills.json":
  // the figures of `python scripts/research/game_skills_times.py`, in 60ths
  // of a second at attack speed +0%, +20% and +55%. Each skill from its start
  // `a`: to its way out into the other skill, then to its end.
  it.each([
    // Speed changes that last.
    [file(hashashinFile), '5493', '5523', [177.344, 147.787, 114.416], [325.144, 270.954, 209.771]],
    // Speed changes of 0.4 s and 0.25 s that run out inside their piece.
    [file(darkKnightFile), '2402', '2377', [51.0, 42.5, 32.903], [219.833, 183.194, 141.828]],
    // Slow motion among lasting changes.
    [file(valkyrieFile), '1971', '1954', [197.417, 164.814, 128.004], [371.817, 310.147, 240.52]],
    // Changes of 1 s, slow motion, and a last piece attack speed does not change.
    [file(warriorFile), '1762', '1138', [107.5, 91.833, 74.145], [400.3, 356.233, 306.481]],
  ])('gives the worked examples of timing.md: %#', (data, skill, next, toCut, toEnd) => {
    const { pieces, cuts } = data.skills[skill].starts.a
    const cut = cuts[next].both ?? cuts[next].after_hits
    for (const [n, attackSpeed] of [0, 0.2, 0.55].entries()) {
      expect(routeTime(pieces, attackSpeed, cut)).toBeCloseTo(toCut[n], 3)
      expect(routeTime(pieces, attackSpeed)).toBeCloseTo(toEnd[n], 3)
    }
  })
})
