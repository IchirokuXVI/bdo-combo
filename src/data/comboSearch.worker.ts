// Runs parts of the combo search outside the page's own thread, so the page
// never stops answering. Started by searchWorkers.ts.
import type { ClassSpec } from './classes.ts'
import { makeCombos, suggesterOf, type Suggester } from './comboSearch.ts'
import type { MethodData } from './dpsMethod.ts'
import { methodDataOf } from './gameMethod.ts'
import { loadGameSkills } from './gameSkills.ts'
import { sourceFor } from './researchData.ts'
import type { SearchReply, SearchRequest } from './searchJobs.ts'

const reply = (message: SearchReply) => self.postMessage(message)

async function dataOf(of: ClassSpec, learned: readonly string[]): Promise<MethodData> {
  await loadGameSkills(of)
  const data = methodDataOf(sourceFor(of.class, of.spec), learned)
  if (!data) throw new Error(`No skill data for ${of.class}, ${of.spec}`)
  return data
}

/** The search of the last job: the next one is most often of the same. */
let last: { search: number; suggester: Suggester | undefined } | undefined

async function run({ id, search, of, learned, task }: SearchRequest) {
  const data = await dataOf(of, learned)
  if (task.kind === 'look') {
    if (last?.search !== search) last = { search, suggester: suggesterOf({ ...task.input, data }) }
    reply({ id, kind: 'looks', looks: last.suggester?.look(task.job) ?? [] })
    return
  }
  let told = 0
  const made = makeCombos({ ...task.input, data }, task.job, (share) => {
    // A whole percent more: a search has thousands of moments.
    if (share < told + 0.01) return
    told = share
    reply({ id, kind: 'progress', share })
  })
  reply({ id, kind: 'made', made })
}

self.addEventListener('message', ({ data }: MessageEvent<SearchRequest>) => {
  run(data).catch((error: unknown) => {
    reply({ id: data.id, kind: 'failed', message: String(error) })
  })
})
