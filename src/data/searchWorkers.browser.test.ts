// The real workers, which read the files of a class themselves.
import { expect, test } from 'vitest'
import { methodOptions } from './comboFigures.ts'
import { suggestNext, type Suggestions } from './comboSearch.ts'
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
})
