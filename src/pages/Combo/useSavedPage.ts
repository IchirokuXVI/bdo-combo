import { useState } from 'react'
import type { LayoutSlots } from '../../data/layoutEditing.ts'
import { SAVED_FOLDER } from '../../data/researchData.ts'
import { savedItems, savedPageData } from '../../data/savedItems.ts'
import { changeSlots, isLive, same, type SavedRecord } from '../../data/savedRecords.ts'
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
 * layout and returns why it could not; the changes stay then.
 */
export function useSavedPage(
  records: readonly SavedRecord[],
  id: string,
  save: (
    layoutId: string,
    slots: LayoutSlots,
  ) => ReturnType<Extract<PageEditing, { kind: 'own' }>['onSave']>,
) {
  const [draft, setDraft] = useState<Draft>()

  // What was removed in another tab stays on the page while it has changes.
  const there =
    !draft || (layoutOf(records, draft.id) && savedItems(records).some((one) => one.id === id))
  const base = there ? records : draft.records
  const shown = draft ? withDraft(base, draft) : base
  const item = savedItems(shown).find((one) => one.id === id)
  const data = savedPageData(shown, id)
  if (!item || !data) return undefined

  const prefix = `${SAVED_FOLDER}:`
  const layoutId = data.layout?.id.startsWith(prefix) && data.layout.id.slice(prefix.length)
  const layout = layoutId ? layoutOf(shown, layoutId) : undefined
  const slots = layout && {
    slots: { cd: layout.data.entry.cd, qs: layout.data.entry.qs },
    changed: draft !== undefined,
    onChange: ({ cd, qs }: LayoutSlots) => {
      const saved = layoutOf(base, layout.id)!.data.entry
      // Back to what is saved: nothing to save.
      const back = there && same({ cd, qs }, { cd: saved.cd, qs: saved.qs })
      setDraft(back ? undefined : { id: layout.id, slots: { cd, qs }, records: base })
    },
    onSave: () => {
      if (!draft) return undefined
      const refused = save(draft.id, draft.slots)
      if (!refused) setDraft(undefined)
      return refused
    },
  }
  return { item, data, slots }
}
