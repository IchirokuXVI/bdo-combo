// Saved records in the shapes of the data files, so cards and pages work them
// out with the same functions as the ready-made ones (`browseItems`,
// `comboPageData`, `layoutPageData`).
import type { LibraryItem } from '../pages/Library/LibraryPage.tsx'
import { browseItems } from './browse.ts'
import { comboPageData, layoutPageData } from './comboPage.ts'
import {
  COMBO_SOURCES,
  LAYOUTS,
  SAVED_FOLDER,
  sourceFor,
  type ComboSource,
  type LayoutsFile,
  type Link,
} from './researchData.ts'
import { isSavedId } from './links.ts'
import {
  isLive,
  type CharacterData,
  type LinkEnd,
  type SavedItem,
  type SavedRecord,
} from './savedRecords.ts'

/** A saved combo is `saved/<record id>`, as `ninja-succession/C1` is a ready-made one. */
const comboId = (end: LinkEnd) => ('saved' in end ? `${SAVED_FOLDER}/${end.saved}` : end.shipped)
/** A saved layout is `saved:<record id>`, as `ninja-succession:c1` is a ready-made one. */
const layoutId = (end: LinkEnd) => ('saved' in end ? `${SAVED_FOLDER}:${end.saved}` : end.shipped)

/** The end of a link for an id, the other way round: `saved/<record id>`, `ninja-succession:c1`. */
export const linkEnd = (id: string): LinkEnd =>
  isSavedId(id) ? { saved: id.slice(SAVED_FOLDER.length + 1) } : { shipped: id }

/** Every saved combo and layout, the one changed last first. */
export function savedItems(records: readonly SavedRecord[]): SavedItem[] {
  return records
    .filter((record) => isLive(record, 'combo', 'layout'))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

export type Character = CharacterData & { id: string }

export function savedCharacters(records: readonly SavedRecord[]): Character[] {
  return records
    .filter((record) => isLive(record, 'character'))
    .map((record) => ({ id: record.id, ...record.data }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

/**
 * The saved combos, the saved layouts and the links between them, with the
 * ready-made items they can be linked to. A link with an end that does not
 * exist, such as a ready-made layout no longer in the app, is left out.
 */
function savedFiles(records: readonly SavedRecord[]) {
  const combos = records.filter((record) => isLive(record, 'combo'))
  const bySpec = new Map<string, ComboSource>()
  for (const { id, data } of combos) {
    const key = `${data.class}, ${data.spec}`
    const source = bySpec.get(key)
    const entry = { ...data.entry, id, name: data.name }
    const own = sourceFor(data.class, data.spec)
    bySpec.set(key, {
      ...own,
      folder: SAVED_FOLDER,
      file: { skills: own.file.skills, combos: [...(source?.file.combos ?? []), entry] },
    })
  }
  const savedSources = [...bySpec.values()]
  const sources = [...savedSources, ...COMBO_SOURCES]

  const layouts = [
    ...LAYOUTS.layouts,
    ...records
      .filter((record) => isLive(record, 'layout'))
      .map(({ id, data }) => ({
        ...data.entry,
        id: layoutId({ saved: id }),
        name: data.name,
        class: data.class,
        spec: data.spec,
      })),
  ]

  const known = new Set([
    ...sources.flatMap(({ folder, file }) => file.combos.map((combo) => `${folder}/${combo.id}`)),
    ...layouts.map((layout) => layout.id),
  ])
  const links = records
    .filter((record) => isLive(record, 'link'))
    // The browser keeps them in no order: this one is the same everywhere.
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .map(({ data }): Link => ({
      ...data,
      combo: comboId(data.combo),
      layout: layoutId(data.layout),
    }))
    .filter((link) => known.has(link.combo) && known.has(link.layout))

  const layoutsFile: LayoutsFile = { layouts, links }
  return { savedSources, sources, layoutsFile }
}

/**
 * Every combo, layout and link there is, ready-made and saved, for a page
 * that shows any two of them together.
 */
export function everyFile(records: readonly SavedRecord[]) {
  const { sources, layoutsFile } = savedFiles(records)
  const links = [...LAYOUTS.links, ...layoutsFile.links]
  return { sources, layoutsFile: { ...layoutsFile, links } }
}

/** What the Library lists, the item changed last first. */
export function libraryItems(records: readonly SavedRecord[]): LibraryItem[] {
  const { savedSources, layoutsFile } = savedFiles(records)
  const linked = records
    .filter((record) => isLive(record, 'link'))
    .flatMap(({ data }) =>
      'saved' in data.combo && 'saved' in data.layout ? [data.combo.saved, data.layout.saved] : [],
    )
  const cards = new Map(
    browseItems(savedSources, layoutsFile).map((item) => [item.key, item]),
  )
  const names = new Map(savedCharacters(records).map(({ id, name }) => [id, name]))
  return savedItems(records).map(({ id, kind, data }) => {
    const key =
      kind === 'combo' ? `combo:${comboId({ saved: id })}` : `layout:${layoutId({ saved: id })}`
    return {
      ...cards.get(key)!,
      recordId: id,
      linkedSaved: linked.includes(id),
      characterIds: data.characters,
      characterNames: data.characters.flatMap((character) => names.get(character) ?? []),
    }
  })
}

/**
 * The page of a saved combo or layout, or none when there is no such item.
 * `shown` is the id of the layout or the combo shown with it, when it is not
 * the one it starts with.
 */
export function savedPageData(records: readonly SavedRecord[], id: string, shown?: string) {
  const item = savedItems(records).find((one) => one.id === id)
  if (!item) return undefined
  const { sources, layoutsFile } = everyFile(records)
  return item.kind === 'combo'
    ? comboPageData(SAVED_FOLDER, id, sources, layoutsFile, shown)
    : layoutPageData(layoutId({ saved: id }), sources, layoutsFile, shown)
}
