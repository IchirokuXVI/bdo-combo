// What the combo builder says about a step, through its entry points with
// the real data files. Expected values are hand calculations from
// skills.json with dps-method.md ("Which time a use takes").
import { expect, test } from 'vitest'
import combosFile from '../../docs/research/ninja-succession/combos.json'
import { researchedSkills, stepText } from './builderView.ts'
import { fromSeq, scoreBuilding } from './comboBuilder.ts'
import { methodData } from './dpsMethod.ts'
import { COMBO_SOURCES, type CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const data = methodData(NINJA_SUCCESSION_SKILLS, (combosFile as CombosFile).skills)
const skills = researchedSkills(COMBO_SOURCES[0], data)

test('a skill cut short says its time in full, also when that is its "anything else" time', () => {
  // Nothing is up, so Shuriken Malice runs at +40% (dps-method.md, "Attack
  // speed"). Before Evasive Malice: 3 frames, 3 × 1.55 / 1.40 × 1.04 / 60 =
  // 0.058 s. It has no whole-skill time and none at the end, so in full it
  // takes its "anything else" time: 18 frames, 18 × 1.55 / 1.40 × 1.04 / 60 =
  // 0.345 s.
  const result = scoreBuilding(fromSeq('M EM'), false, data)
  expect(stepText(0, result, skills)).toBe(
    'Takes 0.06 s, cut short by Evasive Shuriken Malice (0.35 s in full)',
  )
})
