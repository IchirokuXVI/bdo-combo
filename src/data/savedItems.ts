// Saved records in the shapes of the data files, so cards and pages work them
// out with the same functions as the ready-made ones (`browseItems`,
// `comboPageData`, `layoutPageData`).
import type { LibraryItem } from '../pages/Library/LibraryPage.tsx'
import { browseItems, FIRST_PARAMETERS } from './browse.ts'
import { comboPageData, drawnInputs, layoutPageData } from './comboPage.ts'
import {
  COMBO_SOURCES,
  isResearched,
  LAYOUTS,
  SAVED_FOLDER,
  sourceFor,
  type ComboSource,
  type LayoutsFile,
  type Link,
} from './researchData.ts'
import { applyFacts, cannotApply, type ApplyLayout } from './applyLayout.ts'
import { specKey, withoutIgnored } from './gameSkills.ts'
import { duplicates } from './layoutEditing.ts'
import { ownSpacing, withSpacing } from './layoutSpacing.ts'
import type { Parameters } from './parameters.ts'
import { cardLink, isSavedId, ownLinks } from './links.ts'
import { nameOrClass, type Character } from './knownCharacters.ts'
import { classSkills, skillNames, slotSeq, type SkillTable } from './skillVersions.ts'
import {
  isLive,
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

/**
 * The saved combos, the saved layouts and the links between them, with the
 * ready-made items they can be linked to. A link with an end that does not
 * exist, such as a ready-made layout no longer in the app, is left out.
 */
function savedFiles(records: readonly SavedRecord[], table?: SkillTable) {
  const combos = records.filter((record) => isLive(record, 'combo'))
  const savedLayouts = records.filter((record) => isLive(record, 'layout'))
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
  if (table) {
    // A layout of a class with no combos.json and no saved combo: its
    // skills are in the table too.
    for (const { data } of savedLayouts) {
      const key = `${data.class}, ${data.spec}`
      const own = sourceFor(data.class, data.spec)
      if (!bySpec.has(key) && !isResearched(own)) bySpec.set(key, { ...own, folder: SAVED_FOLDER })
    }
  }
  // A class with no combos.json saves skill numbers: their names, and the
  // skills a slot can be given, are in the table.
  const savedSources = [...bySpec.values()].map((source) => {
    if (!table || isResearched(source)) return source
    const ofClass = savedLayouts.filter(
      ({ data }) => data.class === source.class && data.spec === source.spec,
    )
    const seqs = [
      ...source.file.combos.map(({ seq }) => seq),
      ...ofClass.map(({ data }) => slotSeq(data.entry)),
    ]
    return {
      ...source,
      names: skillNames(table, seqs),
      listed: withoutIgnored(classSkills(table, source.class, source.spec), source.game),
    }
  })
  const sources = [...savedSources, ...COMBO_SOURCES]

  const layouts = [
    ...LAYOUTS.layouts,
    ...savedLayouts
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
 * that shows any two of them together. With `table`, the skill numbers of
 * saved combos have their names.
 */
export function everyFile(records: readonly SavedRecord[], table?: SkillTable) {
  const { sources, layoutsFile } = savedFiles(records, table)
  const links = [...LAYOUTS.links, ...layoutsFile.links]
  return { sources, layoutsFile: { ...layoutsFile, links } }
}

/** The layout a saved item applies: its own, or the one on a combo's card. */
function layoutOf(
  { id, kind }: SavedItem,
  { layouts, links }: LayoutsFile,
): ApplyLayout | undefined {
  const layoutIs =
    kind === 'layout'
      ? layoutId({ saved: id })
      : cardLink(ownLinks(links, 'combo', comboId({ saved: id })))?.layout
  return layoutIs === undefined ? undefined : layoutById(layoutIs, layouts)
}

/**
 * A ready-made or saved layout as Apply layout needs it, such as the one a
 * page shows: its texts are those the picture draws (decision 0052), and its
 * places have no spacing in them: the user chooses it there.
 */
export function layoutById(id: string, layouts: LayoutsFile['layouts']): ApplyLayout | undefined {
  const layout = layouts.find((one) => one.id === id)
  return (
    layout && {
      layout: { ...withSpacing(layout), inputs: drawnInputs(layout) },
      skills: sourceFor(layout.class, layout.spec).file.skills,
    }
  )
}

/** What Apply layout writes for a saved item, or nothing when it has no layout. */
export function layoutToApply(
  records: readonly SavedRecord[],
  recordId: string,
): ApplyLayout | undefined {
  const item = savedItems(records).find((one) => one.id === recordId)
  return item && layoutOf(item, savedFiles(records).layoutsFile)
}

/**
 * What the Library lists, the item changed last first. `characters` are
 * those the app knows: a card says who an item is for. `table` names the
 * skills of a class with no research, where a card names one. Its cards
 * show no figure (app-screens.md, mock 4), so no combo is scored.
 */
export function libraryItems(
  records: readonly SavedRecord[],
  characters: readonly Character[],
  table?: SkillTable,
): LibraryItem[] {
  const { savedSources, layoutsFile } = savedFiles(records, table)
  const linked = records
    .filter((record) => isLive(record, 'link'))
    .flatMap(({ data }) =>
      'saved' in data.combo && 'saved' in data.layout ? [data.combo.saved, data.layout.saved] : [],
    )
  const cards = new Map(
    browseItems(savedSources, layoutsFile, null).map((item) => [item.key, item]),
  )
  const names = new Map(characters.map((one) => [one.id, nameOrClass(one)]))
  return savedItems(records).map((item) => {
    const { id, kind, data } = item
    const key =
      kind === 'combo' ? `combo:${comboId({ saved: id })}` : `layout:${layoutId({ saved: id })}`
    const applied = layoutOf(item, layoutsFile)
    const own = applied && layoutsFile.layouts.find((one) => one.id === applied.layout.id)
    return {
      ...cards.get(key)!,
      recordId: id,
      apply: applied && {
        layout: applied.layout.name,
        ...(kind === 'combo' && { from: data.name }),
        facts: applyFacts(applied),
        spacing: own && ownSpacing(own),
        cannot: cannotApply(
          applied,
          sourceFor(applied.layout.class, applied.layout.spec, savedSources).names,
        ),
      },
      linkedSaved: linked.includes(id),
      characterIds: data.characters,
      characterNames: data.characters.flatMap((character) => names.get(character) ?? []),
    }
  })
}

/**
 * The page of a saved combo or layout, or none when there is no such item.
 * `shown` is the id of the layout or the combo shown with it, when it is not
 * the one it starts with. `table` names the skills of a class with no
 * research; before it is loaded they show their numbers. The figures are
 * those with `parameters` (decision 0058, point 10).
 */
export function savedPageData(
  records: readonly SavedRecord[],
  id: string,
  shown?: string,
  table?: SkillTable,
  parameters: Parameters = FIRST_PARAMETERS,
) {
  const item = savedItems(records).find((one) => one.id === id)
  if (!item) return undefined
  const { sources, layoutsFile } = everyFile(records, table)
  return item.kind === 'combo'
    ? comboPageData(SAVED_FOLDER, id, sources, layoutsFile, shown, parameters)
    : layoutPageData(layoutId({ saved: id }), sources, layoutsFile, shown, parameters)
}

/**
 * Whether a card of the Library names a skill number, so it needs the table
 * of every skill: a layout of a class with no combos.json that has the same
 * skill in two cooldown slots.
 */
export function cardsNameSkillNumbers(records: readonly SavedRecord[]): boolean {
  return records
    .filter((record) => isLive(record, 'layout'))
    .some(
      ({ data }) =>
        !isResearched(sourceFor(data.class, data.spec)) && duplicates(data.entry).length > 0,
    )
}

/**
 * The classes with no combos.json among the saved combos and layouts, or
 * that of the one item `id`: the classes whose tooltip data a page needs
 * (`useSkillInfo`).
 */
export function numberClasses(records: readonly SavedRecord[], id?: string): string[] {
  const classes = savedItems(records)
    .filter((item) => id === undefined || item.id === id)
    .map((item) => item.data)
    .filter((data) => !isResearched(sourceFor(data.class, data.spec)))
    .map((data) => data.class)
  return [...new Set(classes)].sort()
}

/**
 * The classes and specs with no combos.json among the saved combos, each as
 * `class|spec`, or that of the one item `id`, combo or layout: those whose
 * game-file data gives a combo its times (`useGameSkills`).
 */
export function numberSpecs(records: readonly SavedRecord[], id?: string): string[] {
  const specs = savedItems(records)
    .filter((item) => (id === undefined ? item.kind === 'combo' : item.id === id))
    .map((item) => item.data)
    .filter((data) => !isResearched(sourceFor(data.class, data.spec)))
    .map((data) => specKey(data))
  return [...new Set(specs)].sort()
}

/**
 * Whether the page of a saved item shows skill numbers, so it needs the
 * table of every skill: an item of a class with no combos.json.
 */
export function showsSkillNumbers(records: readonly SavedRecord[], id: string): boolean {
  const item = savedItems(records).find((one) => one.id === id)
  return item !== undefined && !isResearched(sourceFor(item.data.class, item.data.spec))
}
