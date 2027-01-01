// The combo generator and the suggestions, through their entry points with
// the real data files. The rules are those of decision 0064.
import { describe, expect, test } from 'vitest'
import lahnFile from '../../docs/research/lahn-succession/game-skills.json'
import witchFile from '../../docs/research/witch-awakening/game-skills.json'
import combosFile from '../../docs/research/ninja-succession/footage-combos.json'
import wizardFile from '../../docs/research/wizard-succession/game-skills.json'
import wukongFile from '../../docs/research/wukong-ascension/game-skills.json'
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
import { methodData, sourceData, type MethodData, type Use } from './dpsMethod.ts'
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

describe('a generated loop (decision 0074)', () => {
  // Few skills and short passes keep each search under 2 s.
  const few = { ...input, skills: 'SS FB RR SF FC BH BM GC M EM DC'.split(' '), waits: true }
  const loops = (asked: Partial<SearchInput>, seconds: number) =>
    generateCombos({ ...few, ...asked, end: { kind: 'loop', seconds } })

  test('begins with the combo in the builder, restarts on every pass, and has the figures the builder shows', () => {
    const start = ['SS', 'FB', 'M']
    const made = loops({ steps: fromSeq(start.join(' ')) }, 12)
    if ('problem' in made) throw new Error(made.problem)
    for (const { steps, result } of made.combos) {
      expect(steps.slice(0, 3).map(({ skill }) => skill)).toEqual(start)
      const shown = scoreBuilding(steps, true, data, options)
      expect(shown.break ?? shown.loopProblem).toBeUndefined()
      expect(shown.duration).toBeLessThanOrEqual(12 + 1e-9)
      expect(result.dps).toBeCloseTo(shown.dps!, 6)
      expect(result.duration).toBeCloseTo(shown.duration!, 9)
    }
  })

  test('is not made when it would need waits and they are not allowed', () => {
    expect(loops({}, 10)).toHaveProperty('combos')
    expect(loops({ waits: false }, 10)).toEqual({ problem: 'no-loop' })
  })

  test('is not shown again started from another skill', () => {
    const made = loops({}, 5)
    if ('problem' in made) throw new Error(made.problem)
    const turns = (skills: string[]) => skills.map((_, i) => [...skills.slice(i), ...skills.slice(0, i)])
    const [one, ...others] = made.combos.map(({ steps }) => turns(steps.map(({ skill }) => skill)))
    expect(others.length).toBeGreaterThan(0)
    // The skills in the same places, in the turn that lines up the most.
    const alike = (a: string[][], b: string[][]) =>
      Math.max(...a.flatMap((x) => b.map((y) => x.filter((skill, i) => skill === y[i]).length)))
    for (const other of others) {
      expect(alike(one, other) / Math.max(one.length, other.length)).toBeLessThanOrEqual(2 / 3)
    }
  })
})

test('a skill the search adds leaves a fifth of a state that may never run out (decision 0085)', () => {
  // 32 skills of 2.5% leave 20% of the Do energy: only the gourd (9618), which fills it, can come next.
  const wukong = sourceData(gameSource(wukongFile as unknown as GameSkillsFile), 'wukong-ascension')
  const costly = ['9544', '9553', '9557', '9608']
  const added = (uses: number) =>
    suggestNext({
      ...input,
      steps: fromSeq(Array.from({ length: uses }, (_, i) => `~${costly[i % 4]}`).join(' ')),
      waits: true,
      data: wukong,
      options: methodOptions(defaultParameters(), { folder: 'wukong-ascension', skills: {} }),
      picks: [...costly, '9618'].map((id) => ({ id, kind: 'skill' as const, name: id, skills: [id] })),
    })
      .rows.map(({ pick }) => pick.id)
      .sort()
  expect(added(31)).toEqual([...costly, '9618'])
  expect(added(32)).toEqual(['9618'])
})

describe('skills of which only one can be learned (decision 0066)', () => {
  const fromFiles = (file: unknown, folder: string) => {
    const { skills } = file as GameSkillsFile
    return {
      ...input,
      skills: Object.keys(skills),
      data: sourceData(gameSource(file as GameSkillsFile), folder),
      options: methodOptions(defaultParameters(), { folder, skills: {} }),
    }
  }
  const wizard = fromFiles(wizardFile, 'wizard-succession')

  test('are never together in a generated combo', () => {
    // The skills of the best combo before the rule, which had 4993 with 4995 and 4998 with 4999.
    const skills = '4047 4940 2750 4993 5306 4998 4960 4999 4963 4995 4961'.split(' ')
    const made = generateCombos({ ...wizard, skills, end: { kind: 'time', seconds: 5 } })
    if ('problem' in made) throw new Error(made.problem)
    for (const { steps } of made.combos) {
      const used = new Set(steps.map(({ skill }) => skill))
      const together = wizard.data.source.choices.filter(
        (choice) => choice.filter((skill) => used.has(skill)).length > 1,
      )
      expect(together).toEqual([])
    }
    // About 0.7 s, but over 5 s on a slow computer.
  }, 20_000)

  test('are not suggested beside each other, also when the one in the combo has no time', () => {
    // Prime: Fireball Explosion: Areal III excludes Spread III (4995); Sage's
    // Light, which has no time, excludes Sage's Rage (2750).
    const picks = wizard.skills.map((id) => ({ id, kind: 'skill' as const, name: id, skills: [id] }))
    const offered = (seq: string) => {
      const { usable } = suggesterOf({ ...wizard, picks, steps: fromSeq(seq) })!
      return usable.map((at) => picks[at].id)
    }
    expect(offered('4940')).toEqual(expect.arrayContaining(['4995', '2750']))
    expect(offered('4993 4940')).not.toContain('4995')
    expect(offered('2749 4940')).not.toContain('2750')
  })

  test('the generator takes the quick one when it is better than the heavy one', () => {
    // Two Rabam skills of Lahn with made-up values: one that is ready every 2 s
    // and takes 8 frames, and one with 5 times its damage that is ready every
    // 24 s and takes 1 s. The heavy one does more at first, so a plain search
    // keeps only combos with it, and misses the quick one, which is 15% better
    // over 8 s. Only trying the other skill of the choice finds that. With
    // only 8 other skills, a plain search has room to find it by itself.
    const skills = '3300 3308 3317 4032 4033 4895 4898 4905 4909 4913 4914 4917 4919 6125 7154'.split(' ')
    const lahn = { ...fromFiles(lahnFile, 'lahn-succession'), skills }
    const values: Record<string, { base: number; frames: number; cooldown: number }> = {
      4033: { base: 25_000, frames: 8, cooldown: 2 },
      4032: { base: 125_000, frames: 60, cooldown: 24 },
    }
    const { source } = lahn.data
    const changed = (skill: string, use: Use | undefined): Use | undefined =>
      use && values[skill] ? { ...use, base: values[skill].base, frames: () => values[skill].frames } : use
    const data: MethodData = {
      ...lahn.data,
      source: {
        ...source,
        base: (skill) => values[skill]?.base ?? source.base(skill),
        cooldown: (skill) => values[skill]?.cooldown ?? source.cooldown(skill),
        before: (skill, from, next, hits) => changed(skill, source.before(skill, from, next, hits)),
        inFull: (skill, from) => changed(skill, source.inFull(skill, from)),
        atEnd: (skill, from) => changed(skill, source.atEnd(skill, from)),
      },
    }
    const best = (excluded: string[]) => {
      const made = generateCombos({
        ...lahn,
        data,
        excluded: new Set(excluded),
        end: { kind: 'time', seconds: 8 },
      })
      if ('problem' in made) throw new Error(made.problem)
      return made.combos[0]
    }
    const [open, quick, heavy] = [best([]), best(['4032']), best(['4033'])]
    expect(quick.result.dps).toBeGreaterThan(heavy.result.dps!)
    expect(open.steps.map(({ skill }) => skill)).toContain('4033')
    // Whole searches, each with and without skills left early (decision 0067):
    // about 4 s, and an estimated 8 to 17 s on GitHub's computers.
  }, 60_000)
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
