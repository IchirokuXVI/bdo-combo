// What the combo builder says about a step, through its entry points with
// the real data files. Expected values are hand calculations from
// skills.json with dps-method.md ("Which time a use takes").
import { expect, test } from 'vitest'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import { builderChecks, stepText } from './builderView.ts'
import { fromSeq, scoreBuilding } from './comboBuilder.ts'
import { sourceData } from './dpsMethod.ts'
import { FOOTAGE_DATA, FOOTAGE_SKILLS } from './footageSamples.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { sourceFor } from './researchData.ts'

test('a skill cut short says its time in full, also when that is its "anything else" time', () => {
  // Nothing is up, so Shuriken Malice runs at +40% (dps-method.md, "Attack
  // speed"). Before Evasive Malice: 3 frames, 3 × 1.55 / 1.40 / 60 =
  // 0.055 s. It has no whole-skill time and none at the end, so in full it
  // takes its "anything else" time: 18 frames, 18 × 1.55 / 1.40 / 60 =
  // 0.332 s.
  const result = scoreBuilding(fromSeq('M EM'), false, FOOTAGE_DATA)
  expect(stepText(0, result, FOOTAGE_SKILLS)).toBe(
    'Takes 0.06 s, cut short by Evasive Shuriken Malice (0.33 s in full)',
  )
})

const hashashinSkills = hashashinFile as unknown as GameSkillsFile
const hashashin = {
  source: sourceFor('Hashashin', 'Succession'),
  data: sourceData(gameSource(hashashinSkills), 'hashashin-succession'),
  nameOf: (number: string) => hashashinSkills.skills[number]?.name ?? number,
  iconOf: () => undefined,
}

test('Checks never says "Never applied" of a buff given only by a skill with no time', () => {
  // Aal's Protection gives All AP +20 and has no time in the game's files, so
  // it is left out of every check (decision 0063, point 2).
  const steps = fromSeq('5500')
  const rows = builderChecks(scoreBuilding(steps, false, hashashin.data), steps, false, hashashin)
  expect(rows.map(({ title }) => title)).toEqual(['Skills with no timings'])
})

test('Checks says which skills of a combo cannot be learned together', () => {
  // Dominion Slash (5711) and Prophecy Blade (5710) are one Rabam choice of
  // Hashashin, Mirage Assault (5713) one of another (decision 0066, point 4).
  const steps = fromSeq('5711 5673 5713 5710')
  const rows = builderChecks(scoreBuilding(steps, false, hashashin.data), steps, false, hashashin)
  expect(rows.filter(({ title }) => title === 'skills')).toEqual([
    {
      state: 'problem',
      title: 'skills',
      text: 'Dominion Slash and Prophecy Blade cannot be learned together. Use only one of them.',
    },
  ])
})
