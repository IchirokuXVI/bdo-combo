// The combo search in workers (decision 0064): the page asks here, and gets an
// answer only for its last request. The jobs of an older one that have not
// begun are dropped, and what the others find is not used.
import type { ClassSpec } from './classes.ts'
import {
  generating,
  suggesterOf,
  suggesting,
  suggestNow,
  type GenerateInput,
  type GeneratedCombos,
  type Look,
  type Made,
  type NoCombo,
  type SuggestInput,
  type Suggestion,
  type Suggestions,
} from './comboSearch.ts'
import type { SearchReply, SearchRequest, SearchTask } from './searchJobs.ts'

/** What a worker is to the pool; a test gives its own. */
export type SearchWorker = {
  postMessage: (request: SearchRequest) => void
  terminate: () => void
  onmessage: ((event: { data: SearchReply }) => void) | null
  onerror: ((event: { message: string }) => void) | null
}

const startWorker = (): SearchWorker =>
  new Worker(new URL('./comboSearch.worker.ts', import.meta.url), {
    type: 'module',
  }) as SearchWorker

/** At most 4 workers, and one core left for the page. */
const workerCount = () => Math.min(4, Math.max(1, (navigator.hardwareConcurrency || 4) - 1))
/** Jobs of the first look for each worker: short ones, so that a new request waits little for an old one. */
const PARTS_EACH = 2

type Job = {
  request: SearchRequest
  done: (reply: SearchReply) => void
  onProgress?: (share: number) => void
}

/** Workers that take the jobs in turn. They start with the first job and stay. */
function poolOf(size: number, start: () => SearchWorker) {
  type Slot = { worker: SearchWorker; job?: Job }
  const slots: Slot[] = []
  let queue: Job[] = []

  function free(slot: Slot) {
    slot.job = undefined
    give()
  }

  function open(): Slot {
    const slot: Slot = { worker: start() }
    slot.worker.onmessage = ({ data }) => {
      if (data.id !== slot.job?.request.id) return
      if (data.kind === 'progress') {
        slot.job.onProgress?.(data.share)
        return
      }
      const { done } = slot.job
      free(slot)
      done(data)
    }
    slot.worker.onerror = ({ message }) => {
      // It could not start, or broke: the next job gets a new one.
      const { job } = slot
      slot.worker.terminate()
      slots.splice(slots.indexOf(slot), 1)
      job?.done({ id: job.request.id, kind: 'failed', message })
      give()
    }
    slots.push(slot)
    return slot
  }

  function give() {
    while (queue.length > 0) {
      const slot = slots.find(({ job }) => !job) ?? (slots.length < size ? open() : undefined)
      if (!slot) return
      slot.job = queue.shift()!
      slot.worker.postMessage(slot.job.request)
    }
  }

  return {
    run(job: Job) {
      queue.push(job)
      give()
    },
    /** Drops the jobs that have not begun. */
    drop() {
      queue = []
    },
    /** Drops every job, and stops the workers in the middle of theirs. */
    stop() {
      queue = []
      for (const { worker } of slots.splice(0)) worker.terminate()
    },
  }
}

/** Asks for the suggestions of one combo; a new request takes the place of the one before. */
export type Suggest = (
  of: ClassSpec,
  input: SuggestInput,
  on: {
    /** "Best right now", before the others. */
    now: (row: Suggestion | undefined) => void
    done: (found: Suggestions) => void
    failed: () => void
  },
) => () => void

/** Asks for whole combos. */
export type Generate = (
  of: ClassSpec,
  input: GenerateInput,
  on: {
    progress: (share: number) => void
    done: (made: GeneratedCombos | NoCombo) => void
    failed: () => void
  },
) => () => void

/** `start` and `size` are for tests. */
export function searchWorkers(start = startWorker, size?: number) {
  const count = size ?? workerCount()
  const suggestions = poolOf(count, start)
  // Its own workers, which Cancel stops at once; the suggestions keep theirs.
  const generator = poolOf(count, start)
  let ids = 0
  let current = 0

  const suggest: Suggest = (of, { data, ...input }, on) => {
    const search = ++ids
    current = search
    suggestions.drop()
    const isCurrent = () => current === search
    const suggester = suggesterOf({ ...input, data })
    if (!suggester) {
      on.done({ rows: [], excluded: [] })
      return () => {}
    }
    on.now(suggestNow({ ...input, data }, suggester))
    const work = suggesting({ ...input, data }, suggester, count * PARTS_EACH)
    const goOn = (found?: Look[]) => {
      const step = found ? work.next(found) : work.next()
      if (step.done) {
        on.done(step.value)
        return
      }
      const looks: Look[][] = []
      let left = step.value.length
      // Nothing can come next: there is no job to wait for.
      if (left === 0) goOn([])
      for (const [n, job] of step.value.entries()) {
        const task: SearchTask = { kind: 'look', input, job }
        suggestions.run({
          request: { id: ++ids, search, of, learned: data.learned ?? [], task },
          done: (reply) => {
            if (!isCurrent()) return
            if (reply.kind !== 'looks') {
              current = 0
              suggestions.drop()
              on.failed()
              return
            }
            looks[n] = reply.looks
            left -= 1
            if (left === 0) goOn(looks.flat())
          },
        })
      }
    }
    goOn()
    return () => {
      if (!isCurrent()) return
      current = 0
      suggestions.drop()
    }
  }

  const generate: Generate = (of, input, on) => {
    generator.stop()
    const id = ++ids
    const { data, ...plain } = input
    const work = generating(input)
    let before = 0
    const goOn = (found?: (Made | NoCombo)[]) => {
      const step = found ? work.next(found) : work.next()
      if (step.done) {
        on.done(step.value)
        return
      }
      const { jobs, until } = step.value
      const shares = jobs.map(() => 0)
      const tell = (n: number, share: number) => {
        shares[n] = share
        const done = shares.reduce((sum, one) => sum + one, 0) / jobs.length
        on.progress(before + (until - before) * done)
      }
      const made: (Made | NoCombo)[] = []
      let left = jobs.length
      for (const [n, job] of jobs.entries()) {
        generator.run({
          request: { id: ++ids, search: id, of, learned: data.learned ?? [], task: { kind: 'make', input: plain, job } },
          onProgress: (share) => tell(n, share),
          done: (reply) => {
            if (reply.kind !== 'made') {
              generator.stop()
              on.failed()
              return
            }
            made[n] = reply.made
            tell(n, 1)
            left -= 1
            if (left > 0) return
            before = until
            goOn(made)
          },
        })
      }
    }
    goOn()
    return () => generator.stop()
  }

  return { suggest, generate }
}

/** The app's workers. */
export const SEARCH = /* @__PURE__ */ searchWorkers()
