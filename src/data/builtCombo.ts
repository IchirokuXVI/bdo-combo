// The combo of the combo builder as a saved item: which combo it was opened
// from, whether it has changes that are not saved, and the records that
// saving it writes (app-screens.md, "Saving and opening"; saved-data.md,
// "Changing"). No storage and no component.
import type { BuilderOpening, KeptBuilder } from './builderKept.ts'
import { fromSeq, saveProblem, toSeq, type SaveProblem } from './comboBuilder.ts'
import { findCombo } from './comboPage.ts'
import { methodDataOf } from './gameMethod.ts'
import { specFolder } from './gameSkills.ts'
import { defaultParameters, type Parameters } from './parameters.ts'
import { isSavedId } from './links.ts'
import { COMBO_SOURCES, SAVED_FOLDER, sourceFor, type ComboSource } from './researchData.ts'
import {
  changeBuilt,
  isLive,
  MOST_STEPS,
  saveBuilt,
  type Choices,
  type LiveRecord,
  type Making,
  type SavedRecord,
} from './savedRecords.ts'
import { toSavedStats } from './savedStats.ts'

/** What saving needs of the combo being built. */
export type Built = Pick<KeptBuilder, 'class' | 'spec' | 'steps' | 'loop' | 'from'>

/** The id of a saved combo as the builder's `from` has it: `saved/<record id>`. */
export const savedFrom = (recordId: string) => `${SAVED_FOLDER}/${recordId}`

/** The saved combo `from` names, when there is one still. */
function savedCombo(
  from: string | undefined,
  records: readonly SavedRecord[],
): LiveRecord<'combo'> | undefined {
  if (from === undefined || !isSavedId(from)) return undefined
  const id = from.slice(SAVED_FOLDER.length + 1)
  return records.filter((record) => isLive(record, 'combo')).find((one) => one.id === id)
}

/** The combo the builder was opened from, as far as the builder shows it. */
export type OpenedCombo = {
  name: string
  seq: string
  loop: boolean
  /** A saved one: the builder saves its changes into it. */
  saved: boolean
}

/**
 * The combo the builder was opened from, ready-made (`ninja-succession/C1`)
 * or saved (`saved/<record id>`). None when it was opened from none, or the
 * combo is no longer there: the builder then holds a new combo.
 */
export function openedCombo(
  from: string | undefined,
  records: readonly SavedRecord[],
  sources: readonly ComboSource[] = COMBO_SOURCES,
): OpenedCombo | undefined {
  if (from === undefined) return undefined
  if (isSavedId(from)) {
    const saved = savedCombo(from, records)
    if (!saved) return undefined
    const { name, entry } = saved.data
    return { name, seq: entry.seq, loop: entry.kind === 'loop', saved: true }
  }
  const [folder, id] = from.split('/')
  const entry = findCombo(folder, id, sources)?.entry
  return entry && { name: entry.name, seq: entry.seq, loop: entry.kind === 'loop', saved: false }
}

/**
 * What "Open in combo builder" opens for a combo, ready-made or saved, with
 * its class and spec; none when there is no such combo.
 */
export function comboOpening(
  id: string,
  records: readonly SavedRecord[],
  sources: readonly ComboSource[] = COMBO_SOURCES,
): BuilderOpening | undefined {
  const opened = openedCombo(id, records, sources)
  if (!opened) return undefined
  const of = isSavedId(id)
    ? savedCombo(id, records)!.data
    : findCombo(...(id.split('/') as [string, string]), sources)!.source
  return { class: of.class, spec: of.spec, seq: opened.seq, loop: opened.loop, from: id }
}

/**
 * Whether the combo being built has changes that are not saved: its steps,
 * with their waits, or Loop differ from the combo it was opened from; opened
 * from none, it has a step.
 */
export function hasUnsavedChanges(
  built: Pick<Built, 'steps' | 'loop' | 'from'>,
  records: readonly SavedRecord[],
  sources: readonly ComboSource[] = COMBO_SOURCES,
): boolean {
  const opened = openedCombo(built.from, records, sources)
  if (!opened) return built.steps.length > 0
  return toSeq(built.steps) !== toSeq(fromSeq(opened.seq)) || built.loop !== opened.loop
}

/**
 * Whether replacing the combo being built asks "Replace the combo you are
 * building?" first: it has changes that are not saved. An empty combo never
 * asks, also after Reset combo of an opened one: nothing would be lost.
 */
export function asksBeforeReplacing(
  built: Pick<Built, 'steps' | 'loop' | 'from'>,
  records: readonly SavedRecord[],
  sources: readonly ComboSource[] = COMBO_SOURCES,
): boolean {
  return built.steps.length > 0 && hasUnsavedChanges(built, records, sources)
}

/**
 * Why the combo being built cannot be saved, by the skill data of its class
 * and the user's parameters: their skill add-ons can change the attack
 * speeds a combo works at (decision 0058, points 14 and 16).
 */
export function builtProblem(
  built: Pick<Built, 'class' | 'spec' | 'steps' | 'loop'>,
  sources: readonly ComboSource[] = COMBO_SOURCES,
  parameters: Parameters = defaultParameters(),
): SaveProblem | undefined {
  const source = sourceFor(built.class, built.spec, sources)
  const of = { folder: specFolder(built), skills: source.file.skills }
  return saveProblem(built.steps, built.loop, methodDataOf(source), parameters, of)
}

/**
 * The records that saving the combo being built writes, and the id of its
 * record; or why it is refused: the button is not the only guard. `parameters`
 * are the user's, for the attack speeds the combo works at, and kept with it
 * as the stats it was made with (decision 0094, point 10). A combo
 * opened from a saved one is written into that record, with no `choices`
 * needed; any other becomes a new record, which keeps the ready-made combo it
 * was opened from as `from`.
 */
export function builtRecords(
  records: readonly SavedRecord[],
  built: Built,
  choices: Choices | undefined,
  make: Making,
  sources: readonly ComboSource[] = COMBO_SOURCES,
  parameters: Parameters = defaultParameters(),
): { write: SavedRecord[]; id: string } | { refused: SaveProblem | 'gone' | 'long' } {
  const problem = builtProblem(built, sources, parameters)
  if (problem) return { refused: problem }
  if (built.steps.length > MOST_STEPS) return { refused: 'long' }
  const stats = toSavedStats(parameters, built)
  const combo = { seq: toSeq(built.steps), loop: built.loop, stats }
  const saved = savedCombo(built.from, records)
  if (saved) return { write: changeBuilt(records, saved.id, combo, make.now), id: saved.id }
  // "Save changes" of a combo removed meanwhile, such as in another tab.
  if (!choices) return { refused: 'gone' }
  const from = openedCombo(built.from, records, sources) ? built.from : undefined
  const record = saveBuilt({ ...combo, class: built.class, spec: built.spec, from }, choices, make)
  return { write: [record], id: record.id }
}
