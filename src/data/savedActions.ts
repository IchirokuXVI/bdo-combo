// What the user does with saved items, written to the browser. Each action
// returns why it was not saved, or nothing when it was.
import { builtRecords, savedFrom, type Built } from './builtCombo.ts'
import { findCombo } from './comboPage.ts'
import { lastFound } from './foundCharacters.ts'
import { copyToFolder, keepInFolder } from './gameFolder.ts'
import { characterId } from './knownCharacters.ts'
import type { LayoutSlots } from './layoutEditing.ts'
import { keptParameters } from './parametersKept.ts'
import { LAYOUTS, type Layout } from './researchData.ts'
import {
  assign,
  changeItem,
  changeSlots,
  isLive,
  making,
  newLayout,
  removeCharacter,
  removeItem,
  saveCharacter,
  saveCombo,
  saveLayout,
  saveOwnLayout,
  saveShared,
  showOnCard,
  unassign,
  type CharacterData,
  type Choices,
  type LiveRecord,
  type SavedRecord,
} from './savedRecords.ts'
import { bringIn } from './snapshots.ts'
import { linkEnd, savedItems } from './savedItems.ts'
import { saved, type WriteRefusal } from './savedStore.ts'

/**
 * `gone`: the item was removed meanwhile, such as in another tab. `broken`:
 * a combo that is empty, has grey skills or is a loop that cannot restart.
 */
export type NotSaved = WriteRefusal | 'gone' | 'broken'

/** Writes to the browser first, then to the game's folder when it is connected. */
function keep(records: readonly SavedRecord[]): WriteRefusal | undefined {
  const before = new Map(saved.read().records.map((record) => [record.id, record]))
  const refused = saved.write(records)
  if (!refused) copyToFolder(records.map(({ id }) => ({ id, before: before.get(id) })))
  return refused
}

/**
 * Records for the chosen characters that have none yet: those the app found
 * and the user never changed. An item names its characters by record.
 */
function firstPicked(records: readonly SavedRecord[], ids: readonly string[]): SavedRecord[] {
  const saved = new Set(records.filter((record) => isLive(record, 'character')).map(({ id }) => id))
  return lastFound()
    .filter(({ number }) => ids.includes(characterId(number)) && !saved.has(characterId(number)))
    .map(({ account, number }) => saveCharacter(records, { account, number }, new Date()))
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
    return layout
      ? keep([
          ...saveLayout(records, layout, choices, making()),
          ...firstPicked(records, choices.characters),
        ])
      : 'gone'
  }
  const [folder, id] = from.split('/')
  const found = findCombo(folder, id)
  if (!found) return 'gone'
  const { source, entry } = found
  return keep([
    ...saveCombo(
      records,
      { from, class: source.class, spec: source.spec, entry },
      LAYOUTS.links,
      choices,
      making(),
    ),
    ...firstPicked(records, choices.characters),
  ])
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
  const notSaved = keep([...written, ...firstPicked(records, choices.characters)])
  return notSaved ? { notSaved } : { id: copy.saved }
}

/**
 * Saves a layout read from the game: a copy of the ready-made one it is the
 * same as (`copy`), or one of the user's own. `id` is its record's.
 */
export function saveGameLayout(
  layout: { copy: Layout } | { own: LayoutSlots & { class: string; spec: string } },
  choices: Choices,
): { id: string } | { notSaved: NotSaved } {
  const { records } = saved.read()
  const written: SavedRecord[] =
    'copy' in layout
      ? saveLayout(records, layout.copy, choices, making())
      : [saveOwnLayout(layout.own, choices, making())]
  const { id } = written[0]
  const notSaved = keep([...written, ...firstPicked(records, choices.characters)])
  return notSaved ? { notSaved } : { id }
}

/**
 * Saves the combo and the layout of a shared link together, or nothing.
 * `ids` are those of their records.
 */
export function saveFromLink(
  shared: readonly LiveRecord<'combo' | 'layout' | 'link'>[],
  named: 'combo' | 'layout',
  choices: Choices,
): { ids: { combo?: string; layout?: string } } | { notSaved: NotSaved } {
  const { write, ids } = saveShared(shared, named, choices, making())
  const notSaved = keep([...write, ...firstPicked(saved.read().records, choices.characters)])
  return notSaved ? { notSaved } : { ids }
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
  const links = combo ? assign([...records, record], linkEnd(combo), { saved: record.id }, make) : []
  const notSaved = keep([record, ...links, ...firstPicked(records, choices.characters)])
  return notSaved ? { notSaved } : { id: record.id }
}

/**
 * Saves the combo of the combo builder: into the saved combo it was opened
 * from, or as a new one with the name and characters of `choices`. `from` is
 * what the builder is opened from afterwards: the saved combo.
 */
export function saveBuiltCombo(
  built: Built,
  choices?: Choices,
): { from: string } | { notSaved: NotSaved } {
  const { records } = saved.read()
  // With the user's parameters: their add-ons can change whether a combo works at some attack speed.
  const result = builtRecords(records, built, choices, making(), undefined, keptParameters.read())
  if ('refused' in result) return { notSaved: result.refused === 'gone' ? 'gone' : 'broken' }
  const notSaved = keep([...result.write, ...firstPicked(records, choices?.characters ?? [])])
  return notSaved ? { notSaved } : { from: savedFrom(result.id) }
}

export function editSaved(id: string, choices: Choices): NotSaved | undefined {
  const { records } = saved.read()
  const item = savedItems(records).find((one) => one.id === id)
  return item
    ? keep([changeItem(item, choices, new Date()), ...firstPicked(records, choices.characters)])
    : 'gone'
}

export function removeSaved(id: string): NotSaved | undefined {
  return keep(removeItem(saved.read().records, id, new Date()))
}

/** Keeps what the user set for a character: its name, class and spec, each one or none. */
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
