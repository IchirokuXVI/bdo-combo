// What the page and the workers of the combo search tell each other. The data
// of a class has functions, which a message cannot hold: a worker reads the
// files of the class itself.
import type { ClassSpec } from './classes.ts'
import type {
  End,
  GeneratedCombos,
  Look,
  LookJob,
  NoCombo,
  SearchInput,
  SuggestInput,
} from './comboSearch.ts'

export type SearchTask =
  | { kind: 'look'; input: Omit<SuggestInput, 'data'>; job: LookJob }
  | { kind: 'generate'; input: Omit<SearchInput, 'data'> & { end: End } }

/** `search`: the same for every job of one search, so a worker prepares it once. */
export type SearchRequest = { id: number; search: number; of: ClassSpec; task: SearchTask }

export type SearchReply =
  | { id: number; kind: 'looks'; looks: Look[] }
  | { id: number; kind: 'progress'; share: number }
  | { id: number; kind: 'generated'; made: GeneratedCombos | NoCombo }
  | { id: number; kind: 'failed'; message: string }
