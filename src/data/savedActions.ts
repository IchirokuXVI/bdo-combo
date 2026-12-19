// What the user does with saved items, written to the browser. Each action
// returns why it was not saved, or nothing when it was.
import { findCombo } from './comboPage.ts'
import { LAYOUTS } from './researchData.ts'
import {
  changeItem,
  making,
  newLayout,
  removeItem,
  saveCombo,
  saveLayout,
  type Choices,
} from './savedRecords.ts'
import { savedItems } from './savedItems.ts'
import { saved, type WriteRefusal } from './savedStore.ts'

/** `gone`: the item was removed meanwhile, such as in another tab. */
export type NotSaved = WriteRefusal | 'gone'

/** Saves a ready-made combo (`ninja-succession/C1`) or layout (`ninja-succession:c1`). */
export function saveShipped(
  kind: 'combo' | 'layout',
  from: string,
  choices: Choices,
): NotSaved | undefined {
  const { records } = saved.read()
  if (kind === 'layout') {
    const layout = LAYOUTS.layouts.find((one) => one.id === from)
    return layout ? saved.write(saveLayout(records, layout, choices, making())) : 'gone'
  }
  const [folder, id] = from.split('/')
  const found = findCombo(folder, id)
  if (!found) return 'gone'
  const { source, entry } = found
  return saved.write(
    saveCombo(
      records,
      { from, class: source.class, spec: source.spec, entry },
      LAYOUTS.links,
      choices,
      making(),
    ),
  )
}

/** Creates an empty layout; `id` is its record's. */
export function createLayout(
  choices: Choices & { class: string; spec: string },
): { id: string } | { notSaved: NotSaved } {
  const record = newLayout(choices, making())
  const notSaved = saved.write([record])
  return notSaved ? { notSaved } : { id: record.id }
}

export function editSaved(id: string, choices: Choices): NotSaved | undefined {
  const item = savedItems(saved.read().records).find((one) => one.id === id)
  return item ? saved.write([changeItem(item, choices, new Date())]) : 'gone'
}

export function removeSaved(id: string): NotSaved | undefined {
  return saved.write(removeItem(saved.read().records, id, new Date()))
}
