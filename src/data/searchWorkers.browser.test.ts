// The real workers, which read the files of a class themselves.
import { expect, test } from 'vitest'
import { methodOptions } from './comboFigures.ts'
import {
  generateCombos,
  suggestNext,
  type GeneratedCombos,
  type NoCombo,
  type Suggestions,
} from './comboSearch.ts'
import { methodDataOf } from './gameMethod.ts'
import { loadedGameSkills, loadGameSkills } from './gameSkills.ts'
import { defaultParameters } from './parameters.ts'
import { sourceFor } from './researchData.ts'
import { SEARCH } from './searchWorkers.ts'

test('the workers suggest what the page would work out itself', async () => {
  const of = { class: 'Hashashin', spec: 'Succession' }
  await loadGameSkills(of)
  const data = methodDataOf(sourceFor(of.class, of.spec))!
  const picks = Object.entries(loadedGameSkills(of)!.skills).map(([id, { name }]) => ({
    id,
    kind: 'skill' as const,
    name,
    skills: [id],
  }))
  const input = {
    // Prime: Purge and Prime: Ridge Reaver, two skills of the worked example of dps-method.md.
    steps: ['5673', '5679'].map((skill) => ({ skill, wait: false })),
    picks,
    waits: true,
    style: 'low-apm' as const,
    excluded: new Set<string>(),
    data,
    options: methodOptions(defaultParameters(), { folder: 'hashashin-succession', skills: {} }),
  }
  const found = await new Promise<Suggestions>((resolve, reject) => {
    SEARCH.suggest(of, input, { now: () => {}, done: resolve, failed: () => reject(new Error('failed')) })
  })
  expect(found.rows).toHaveLength(5)
  expect(found).toEqual(suggestNext(input))
  // About 2 to 6 s, but 8 to over 15 s on GitHub's computers.
}, 60_000)

test('the workers generate what the page would work out itself, in several rounds', async () => {
  const of = { class: 'Lahn', spec: 'Succession' }
  await loadGameSkills(of)
  const data = methodDataOf(sourceFor(of.class, of.spec))!
  const input = {
    steps: [],
    // With both Rabam skills of a choice, 4032 and 4033, so that more than one search is made (decision 0066).
    skills: '3300 3317 4032 4033 4905 4909 4913 4914 4917 4919'.split(' '),
    waits: false,
    style: 'low-apm' as const,
    excluded: new Set<string>(),
    data,
    options: methodOptions(defaultParameters(), { folder: 'lahn-succession', skills: {} }),
    end: { kind: 'time' as const, seconds: 5 },
  }
  const shares: number[] = []
  const made = await new Promise<GeneratedCombos | NoCombo>((resolve, reject) => {
    SEARCH.generate(of, input, {
      progress: (share) => shares.push(share),
      done: resolve,
      failed: () => reject(new Error('failed')),
    })
  })
  expect(made).toEqual(generateCombos(input))
  expect(shares).toEqual([...shares].sort((a, b) => a - b))
})

test('the workers count the learned skills the user picks', async () => {
  const of = { class: 'Agent', spec: 'Succession' }
  await loadGameSkills(of)
  // Piercing Round makes four skills lower the monster's DP, so they come first. No combo has it: only the data knows.
  const data = methodDataOf(sourceFor(of.class, of.spec), ['9993'])!
  const input = {
    steps: [],
    skills: '7978 7984 7985 7987 7988 7971'.split(' '),
    waits: false,
    style: 'most-damage' as const,
    excluded: new Set<string>(),
    data,
    options: methodOptions(defaultParameters(), { folder: 'agent-succession', skills: {} }),
    end: { kind: 'time' as const, seconds: 5 },
  }
  const made = await new Promise<GeneratedCombos | NoCombo>((resolve, reject) => {
    SEARCH.generate(of, input, {
      progress: () => {},
      done: resolve,
      failed: () => reject(new Error('failed')),
    })
  })
  expect(made).toEqual(generateCombos(input))
})
