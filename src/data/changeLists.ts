// What Change combo and Change layout list: every combo or layout of the same
// class and spec, ready-made and saved, with how each one is joined to what
// is on the page (app-screens.md, "Change combo and Change layout").
import type { ChangeItem } from '../components/ChangeDialog/ChangeDialog.tsx'
import { browseItems, FIRST_PARAMETERS } from './browse.ts'
import { cardLink, isSavedId, ownLinks } from './links.ts'
import type { Parameters } from './parameters.ts'
import { everyFile } from './savedItems.ts'
import type { SavedRecord } from './savedRecords.ts'

/** The combo and the layout on the page: `ninja-succession/C1`, `saved:<record id>`. */
export type OnPage = { combo?: string; layout?: string }

/**
 * The combos for the layout on the page, or the layouts for its combo. Saved
 * ones first. A combo's numbers are those with `parameters` (decision 0058,
 * point 10); a list of layouts shows no figure, so no combo is scored for it.
 */
export function changeItems(
  records: readonly SavedRecord[],
  kind: 'combo' | 'layout',
  onPage: OnPage,
  parameters: Parameters = FIRST_PARAMETERS,
): ChangeItem[] {
  const { sources, layoutsFile } = everyFile(records)
  const { links } = layoutsFile
  const all = browseItems(sources, layoutsFile, kind === 'combo' ? parameters : null)
  const isKind = (item: { kind: string }) => (item.kind === 'layout') === (kind === 'layout')
  // Either one says the class: they are of the same one.
  const of = all.find(({ id }) => id === onPage.layout) ?? all.find(({ id }) => id === onPage.combo)
  const other = kind === 'combo' ? 'layout' : 'combo'
  const assigned = new Set(
    links.filter((link) => link[other] === onPage[other]).map((link) => link[kind]),
  )
  const onCard =
    kind === 'layout' && onPage.combo
      ? cardLink(ownLinks(links, 'combo', onPage.combo))?.layout
      : undefined
  return all
    .filter((item) => isKind(item) && item.class === of?.class && item.spec === of.spec)
    .map((item) => ({
      ...item,
      saved: isSavedId(item.id),
      assigned: assigned.has(item.id),
      onScreen: item.id === onPage[kind],
      onCard: item.id === onCard,
    }))
    .sort((a, b) => Number(b.saved) - Number(a.saved))
}
