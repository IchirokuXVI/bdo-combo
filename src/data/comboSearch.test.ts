// The combo generator and the suggestions, through their entry points with
// the real data files. The rules are those of decision 0064.
import { describe, expect, test } from 'vitest'
import witchFile from '../../docs/research/witch-awakening/game-skills.json'
import combosFile from '../../docs/research/ninja-succession/combos.json'
import { fromSeq, scoreBuilding, skillPicks, stringPicks } from './comboBuilder.ts'
import { methodOptions } from './comboFigures.ts'
import {
  DEFAULT_EXCLUSIONS,
  excludedSkills,
  generateCombos,
  suggesterOf,
  suggesting,
  suggestNext,
  type SearchInput,
} from './comboSearch.ts'
import { methodData, sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { growerOf } from './growingCombo.ts'
import { defaultParameters } from './parameters.ts'
import type { CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const file = combosFile as CombosFile
const folder = 'ninja-succession'
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills, folder)
const options = methodOptions(defaultParameters(), { folder, skills: file.skills })
const skills = Object.keys(file.skills)
const input: SearchInput = {
  steps: [],
  skills,
  waits: false,
  style: 'most-damage',
  excluded: new Set(),
  data,
  options,
}

test('a combo worked out one skill at a time has the figures the builder shows', () => {
  // With a wait, buffs that run out and are renewed, and a skill used twice.
  const steps = fromSeq('SS FB RR ~SS SF FC BH BM GC M EM ST CT DC MD')
  const shown = scoreBuilding(steps, false, data, options)
  const grown = growerOf(data, options, skills).addAll(undefined, steps)
  expect(shown.break).toBeUndefined()
  expect(grown?.end?.damage).toBeCloseTo(shown.damage!, 6)
  expect(grown?.end?.duration).toBeCloseTo(shown.duration!, 9)
})

describe('an excluded skill', () => {
  const excluded = new Set(['BS', 'DC'])

  test('is in no suggestion, no sequence and no string, and is listed apart', () => {
    const picks = [...stringPicks(file), ...skillPicks(file, data)]
    const steps = fromSeq('BH1 M FB SS BM SF')
    const { rows, excluded: out } = suggestNext({ ...input, steps, picks, excluded })
    expect(rows).toHaveLength(5)
    const used = [...rows, ...out].flatMap(({ pick, sequence }) =>
      // The first skill of a listed one is the excluded skill itself.
      sequence.slice(rows.some((row) => row.pick === pick) ? 0 : 1).map(({ skill }) => skill),
    )
    expect(used.filter((skill) => excluded.has(skill))).toEqual([])
    expect(rows.flatMap(({ pick }) => pick.skills).filter((skill) => excluded.has(skill))).toEqual([])
    expect(out.map(({ pick }) => pick.id)).toContain('BS')
  })

  test('is in no generated combo, but stays in the combo it starts from', () => {
    const steps = fromSeq('BH1 M FB SS BM SF BS')
    const made = generateCombos({ ...input, steps, excluded, end: { kind: 'time', seconds: 10 } })
    if ('problem' in made) throw new Error(made.problem)
    for (const combo of made.combos) {
      expect(combo.steps.slice(0, steps.length)).toEqual(steps)
      const added = combo.steps.slice(steps.length).map(({ skill }) => skill)
      expect(added.length).toBeGreaterThan(0)
      expect(added.filter((skill) => excluded.has(skill))).toEqual([])
    }
  })
})

test('the suggestions are the same however the work is shared out', () => {
  const picks = [...stringPicks(file), ...skillPicks(file, data)]
  const asked = { ...input, steps: fromSeq('BH1 M FB SS HA EM BS FC BM GC SF M'), picks, style: 'low-apm' as const }
  const suggester = suggesterOf(asked)!
  const work = suggesting(asked, suggester, 7)
  let step = work.next()
  while (!step.done) step = work.next(step.value.flatMap(suggester.look))
  expect(step.value).toEqual(suggestNext(asked))
})

test('a combo that ends at a damage ends with the first skill that reaches it', () => {
  const hitPoints = 1_500_000
  const made = generateCombos({ ...input, end: { kind: 'damage', hitPoints } })
  if ('problem' in made) throw new Error(made.problem)
  const [{ steps, result }] = made.combos
  expect(result.passDamage).toBeGreaterThanOrEqual(hitPoints)
  const before = scoreBuilding(steps.slice(0, -1), false, data, options)
  expect(before.passDamage).toBeLessThan(hitPoints)
})

test('a skill the user took out of the excluded ones stays out', () => {
  // Witch Awakening: Absolute: Blizzard (3139) has a cooldown of 60 s.
  const witch = sourceData(gameSource(witchFile as unknown as GameSkillsFile), 'witch-awakening')
  const all = Object.keys(witchFile.skills)
  const listed = excludedSkills(DEFAULT_EXCLUSIONS, all, witch)
  expect(listed).toContain('3139')
  const own = { ...DEFAULT_EXCLUSIONS, removed: ['3139'], added: ['3140'] }
  expect(excludedSkills({ ...own, seconds: 30 }, all, witch)).not.toContain('3139')
  // Turned off, only what the option added goes.
  expect(excludedSkills({ ...own, byCooldown: false }, all, witch)).toEqual(['3140'])
})
