// The filters Browse and the Library had last in this browser tab, for the
// back link of a combo's page, and the skill the Skills page showed, for
// "Back to skills". The address keeps them on the list itself
// (decision 0029); a combo's address does not carry them.

export type ListPage = 'browse' | 'library' | 'skills'

const key = (page: ListPage) => `bdo-combo:search:${page}`

/** The filters as they were last, as an address's search: `?class=Ninja`, or nothing. */
export function lastSearch(page: ListPage): string {
  try {
    const search = sessionStorage.getItem(key(page))
    return search ? `?${search}` : ''
  } catch {
    return ''
  }
}

export function keepSearch(page: ListPage, search: string) {
  try {
    sessionStorage.setItem(key(page), search)
  } catch {
    // Storage turned off: the back link opens the list with no filter.
  }
}
