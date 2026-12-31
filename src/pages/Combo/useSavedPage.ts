import { useState } from 'react'
import type { LayoutSlots } from '../../data/layoutEditing.ts'
import { withSpacing } from '../../data/layoutSpacing.ts'
import type { Parameters } from '../../data/parameters.ts'
import { SAVED_FOLDER } from '../../data/researchData.ts'
import { savedItems, savedPageData } from '../../data/savedItems.ts'
import { changeSlots, isLive, same, type SavedRecord } from '../../data/savedRecords.ts'
import type { SkillTable } from '../../data/skillVersions.ts'
import type { PageEditing } from './ComboPage.tsx'

/** Changes to a saved layout that are not saved yet. */
type Draft = {
  /** The layout's record. */
  id: string
  slots: LayoutSlots
  /** The records when it was last changed, for when an item is removed in another tab. */
  records: readonly SavedRecord[]
}

const layoutOf = (records: readonly SavedRecord[], id: string) =>
  records.filter((record) => isLive(record, 'layout')).find((record) => record.id === id)

/**
 * What editing changes of a saved layout. Its spacing is beside its places,
 * worked out when it was not saved, so moving a slot does not change it.
 */
function slotsOf(layout: LayoutSlots): LayoutSlots {
  const { cd, qs, inputs, keys, spacing } = withSpacing(layout)
  return { ...(inputs && { inputs }), ...(keys && { keys }), spacing, cd, qs }
}

/** The records as they would be with the changes saved, in the same order. */
function withDraft(records: readonly SavedRecord[], { id, slots }: Draft) {
  const changed = new Map(
    // The time is not shown, so any will do.
    changeSlots(records, id, slots, new Date(0)).map((record) => [record.id, record]),
  )
  return records.map((record) => changed.get(record.id) ?? record)
}

/**
 * The page of a saved combo or layout, with the changes to its layout that
 * are not saved yet: the picture, the list and the combo played on it all
 * show them. None when there is no such item. `save` writes the slots of a
 * layout and returns why it could not; the changes stay then. `partner` is the
 * id of the layout or combo shown with it, when not the one it starts with.
 * `table` names the skills. The combo's figures
 * are those with `parameters`, or with the stats it was made with while
 * `withItsStats`.
 */
export function useSavedPage(
  records: readonly SavedRecord[],
  id: string,
  parameters: Parameters,
  save: (
    layoutId: string,
    slots: LayoutSlots,
  ) => ReturnType<Extract<PageEditing, { kind: 'own' }>['onSave']>,
  partner?: string,
  table?: SkillTable,
  withItsStats = false,
) {
  const [draft, setDraft] = useState<Draft>()

  // What was removed in another tab stays on the page while it has changes.
  const there =
    !draft || (layoutOf(records, draft.id) && savedItems(records).some((one) => one.id === id))
  const base = there ? records : draft.records
  const shown = draft ? withDraft(base, draft) : base
  const item = savedItems(shown).find((one) => one.id === id)
  const data = savedPageData(shown, id, partner, table, parameters, withItsStats)
  if (!item || !data) return undefined

  const prefix = `${SAVED_FOLDER}:`
  const layoutId = data.layout?.id.startsWith(prefix) && data.layout.id.slice(prefix.length)
  const layout = layoutId ? layoutOf(shown, layoutId) : undefined
  const slots = layout && {
    slots: slotsOf(layout.data.entry),
    changed: draft !== undefined,
    onChange: (slots: LayoutSlots) => {
      const saved = layoutOf(base, layout.id)!.data.entry
      // Back to what is saved: nothing to save.
      const back = there && same(slotsOf(slots), slotsOf(saved))
      setDraft(back ? undefined : { id: layout.id, slots: slotsOf(slots), records: base })
    },
    onSave: () => {
      if (!draft) return undefined
      const refused = save(draft.id, draft.slots)
      if (!refused) setDraft(undefined)
      return refused
    },
    onDiscard: () => setDraft(undefined),
  }
  // `records` with those changes: Apply layout writes what the page shows.
  return { item, data, slots, records: shown }
}
