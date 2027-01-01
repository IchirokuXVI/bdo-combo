// Which answers the page gets from the workers of the combo search, with
// workers that answer when the test says so.
import { expect, test, vi } from 'vitest'
import combosFile from '../../docs/research/ninja-succession/footage-combos.json'
import { fromSeq, skillPicks } from './comboBuilder.ts'
import { suggesterOf, type SuggestInput } from './comboSearch.ts'
import { methodData } from './dpsMethod.ts'
import type { CombosFile } from './researchData.ts'
import type { SearchRequest } from './searchJobs.ts'
import { searchWorkers, type SearchWorker } from './searchWorkers.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const file = combosFile as CombosFile
const of = { class: 'Ninja', spec: 'Succession' }
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills, 'ninja-succession')
const input = (seq: string): SuggestInput => ({
  steps: fromSeq(seq),
  picks: skillPicks(file, data),
  waits: false,
  style: 'most-damage',
  excluded: new Set(),
  data,
  options: { timings: true },
})

test('an answer for an older combo is dropped', () => {
  const asked: { worker: SearchWorker; request: SearchRequest }[] = []
  const { suggest } = searchWorkers(() => {
    const worker: SearchWorker = {
      postMessage: (request) => asked.push({ worker, request }),
      terminate: () => {},
      onmessage: null,
      onerror: null,
    }
    return worker
  }, 4)
  const answer = () => {
    const { worker, request } = asked.shift()!
    if (request.task.kind !== 'look') throw new Error('not a look')
    const looks = suggesterOf({ ...request.task.input, data })!.look(request.task.job)
    worker.onmessage?.({ data: { id: request.id, kind: 'looks', looks } })
  }
  const older = { now: vi.fn(), done: vi.fn(), failed: vi.fn() }
  const newer = { now: vi.fn(), done: vi.fn(), failed: vi.fn() }
  suggest(of, input('BH1 M'), older)
  // Up to its last jobs, which are all with a worker: none is left to take back.
  while (asked.some(({ request: { task } }) => task.kind === 'look' && !task.job.second)) answer()
  expect(asked).toHaveLength(4)
  suggest(of, input('BH1 M FB'), newer)
  while (asked.length > 0) answer()
  expect(older.done).not.toHaveBeenCalled()
  expect(newer.done).toHaveBeenCalledTimes(1)
  // Fatal Blow was just used: only the older combo could have it next.
  const rows = newer.done.mock.calls[0][0].rows as { pick: { id: string } }[]
  expect(rows.map(({ pick }) => pick.id)).not.toContain('FB')
})
