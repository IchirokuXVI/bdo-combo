// Which links between combos and layouts an item has, and which of them its
// card and its page start from. The rules: specs/saved-data.md, "Which link
// comes first". No storage and no component.
import { SAVED_FOLDER, type Link } from './researchData.ts'

/** Whether `saved/<record id>` or `saved:<record id>`, not a ready-made item. */
export function isSavedId(id: string): boolean {
  return id.startsWith(`${SAVED_FOLDER}/`) || id.startsWith(`${SAVED_FOLDER}:`)
}

/**
 * The links of one combo or layout. A ready-made item never changes: what the
 * user linked to it is left out.
 */
export function ownLinks(
  links: readonly Link[],
  end: 'combo' | 'layout',
  id: string,
): readonly Link[] {
  const other = end === 'combo' ? 'layout' : 'combo'
  return links.filter((link) => link[end] === id && (isSavedId(id) || !isSavedId(link[other])))
}

/** The link whose layout a combo's card shows: the marked one, else the first. */
export function cardLink<T extends { card?: true }>(links: readonly T[]): T | undefined {
  return links.find((link) => link.card) ?? links[0]
}
