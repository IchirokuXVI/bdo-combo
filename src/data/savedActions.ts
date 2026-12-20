// What the user does with saved items, written to the browser. Each action
// returns why it was not saved, or nothing when it was.
import { findCombo } from './comboPage.ts'
import { copyToFolder, keepInFolder } from './gameFolder.ts'
import type { LayoutSlots } from './layoutEditing.ts'
import { LAYOUTS } from './researchData.ts'
import {
  assign,
  changeItem,
  changeSlots,
  making,
  newLayout,
  removeCharacter,
  removeItem,
  saveCharacter,
  saveCombo,
  saveLayout,
  showOnCard,
  unassign,
  type CharacterData,
  type Choices,
  type SavedRecord,
} from './savedRecords.ts'
import { bringIn } from './snapshots.ts'
import { linkEnd, savedItems } from './savedItems.ts'
import { saved, type WriteRefusal } from './savedStore.ts'

/** `gone`: the item was removed meanwhile, such as in another tab. */
export type NotSaved = WriteRefusal | 'gone'

/** Writes to the browser first, then to the game's folder when it is connected. */
function keep(records: readonly SavedRecord[]): WriteRefusal | undefined {
  const before = new Map(saved.read().records.map((record) => [record.id, record]))
  const refused = saved.write(records)
  if (!refused) copyToFolder(records.map(({ id }) => ({ id, before: before.get(id) })))
  return refused
}

/** Saves a ready-made combo (`ninja-succession/C1`) or layout (`ninja-succession:c1`). */
export function saveShipped(
  kind: 'combo' | 'layout',
  from: string,
  choices: Choices,
): NotSaved | undefined {
  const { records } = saved.read()
  if (kind === 'layout') {
    const layout = LAYOUTS.layouts.find((one) => one.id === from)
    return layout ? keep(saveLayout(records, layout, choices, making())) : 'gone'
  }
  const [folder, id] = from.split('/')
  const found = findCombo(folder, id)
  if (!found) return 'gone'
  const { source, entry } = found
  return keep(
    saveCombo(
      records,
      { from, class: source.class, spec: source.spec, entry },
      LAYOUTS.links,
      choices,
      making(),
    ),
  )
}

/**
 * Saves a copy of a ready-made layout to edit; `id` is its record's. With
 * `combo` (`ninja-succession/C1` or `saved/<record id>`), the copy is assigned
 * to that combo, with the inputs and steps of the ready-made link if any.
 */
export function copyLayout(
  from: string,
  choices: Choices,
  combo?: string,
): { id: string } | { notSaved: NotSaved } {
  const layout = LAYOUTS.layouts.find((one) => one.id === from)
  if (!layout) return { notSaved: 'gone' }
  const link = LAYOUTS.links.find((one) => one.combo === combo && one.layout === from)
  const { records } = saved.read()
  const make = making()
  const written = saveLayout(records, layout, choices, make, link)
  const copy = { saved: written[0].id }
  if (combo) {
    const changed = new Set(written.map(({ id }) => id))
    const now = [...records.filter(({ id }) => !changed.has(id)), ...written]
    written.push(...assign(now, linkEnd(combo), copy, make))
  }
  const notSaved = keep(written)
  return notSaved ? { notSaved } : { id: copy.saved }
}

/** Assigns a layout to a combo; nothing when it is already. */
export function assignLayout(combo: string, layout: string): NotSaved | undefined {
  return keep(assign(saved.read().records, linkEnd(combo), linkEnd(layout), making()))
}

/** Takes a layout off a combo. Both stay. */
export function unassignLayout(combo: string, layout: string): NotSaved | undefined {
  return keep(unassign(saved.read().records, linkEnd(combo), linkEnd(layout), new Date()))
}

/** Shows another of a saved combo's layouts on its card. */
export function showLayoutOnCard(combo: string, layout: string): NotSaved | undefined {
  const written = showOnCard(saved.read().records, linkEnd(combo), linkEnd(layout), new Date())
  return written.length > 0 ? keep(written) : 'gone'
}

/** Writes the slots of a saved layout. */
export function saveSlots(id: string, slots: LayoutSlots): NotSaved | undefined {
  const written = changeSlots(saved.read().records, id, slots, new Date())
  return written.length > 0 ? keep(written) : 'gone'
}

/** Creates an empty layout, assigned to `combo` if given; `id` is its record's. */
export function createLayout(
  choices: Choices & { class: string; spec: string },
  combo?: string,
): { id: string } | { notSaved: NotSaved } {
  const make = making()
  const record = newLayout(choices, make)
  const { records } = saved.read()
  const links = combo ? assign(records, linkEnd(combo), { saved: record.id }, make) : []
  const notSaved = keep([record, ...links])
  return notSaved ? { notSaved } : { id: record.id }
}

export function editSaved(id: string, choices: Choices): NotSaved | undefined {
  const item = savedItems(saved.read().records).find((one) => one.id === id)
  return item ? keep([changeItem(item, choices, new Date())]) : 'gone'
}

export function removeSaved(id: string): NotSaved | undefined {
  return keep(removeItem(saved.read().records, id, new Date()))
}

export function nameCharacter(data: CharacterData): NotSaved | undefined {
  return keep([saveCharacter(saved.read().records, data, new Date())])
}

/** Removes a character and takes it off its items. */
export function removeSavedCharacter(id: string): NotSaved | undefined {
  return keep(removeCharacter(saved.read().records, id, new Date()))
}

/**
 * Makes the versions of a file or a snapshot the current ones. With the
 * folder connected, what they replace is kept there first; `no copy` says
 * that failed, and then nothing has changed.
 */
export async function bringBack(
  incoming: readonly SavedRecord[],
  keepReplaced: boolean,
): Promise<NotSaved | 'no copy' | undefined> {
  const { replaced } = bringIn(saved.read().records, incoming, new Date())
  if (keepReplaced && replaced.length > 0 && !(await keepInFolder(replaced))) return 'no copy'
  return keep(bringIn(saved.read().records, incoming, new Date()).toWrite)
}
