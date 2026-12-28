// What the page and the workers of the combo search tell each other. The data
// of a class has functions, which a message cannot hold: a worker reads the
// files of the class itself.
import type { ClassSpec } from './classes.ts'
import type {
  GenerateInput,
  Look,
  LookJob,
  Made,
  MakeJob,
  NoCombo,
  SuggestInput,
} from './comboSearch.ts'

export type SearchTask =
  | { kind: 'look'; input: Omit<SuggestInput, 'data'>; job: LookJob }
  | { kind: 'make'; input: Omit<GenerateInput, 'data'>; job: MakeJob }

/** `search`: the same for every job of one search, so a worker prepares it once. */
export type SearchRequest = {
  id: number
  search: number
  of: ClassSpec
  /** `MethodData.learned` of the page's data. */
  learned: readonly string[]
  task: SearchTask
}

export type SearchReply =
  | { id: number; kind: 'looks'; looks: Look[] }
  | { id: number; kind: 'progress'; share: number }
  | { id: number; kind: 'made'; made: Made | NoCombo }
  | { id: number; kind: 'failed'; message: string }
