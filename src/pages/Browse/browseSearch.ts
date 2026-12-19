// Browse's filters as they were last, for the back link of a combo's page.
// The address keeps them on Browse itself (decision 0029); a combo's address
// does not carry them.

/** Where the last Browse filters are kept for the back link of a combo's page. */
const SEARCH_KEY = 'browse-search'

/** Browse's filters as they were last, as an address's search without `?`. */
export function browseSearch(): string {
  try {
    return sessionStorage.getItem(SEARCH_KEY) ?? ''
  } catch {
    return ''
  }
}

export function keepSearch(search: string) {
  try {
    sessionStorage.setItem(SEARCH_KEY, search)
  } catch {
    // Storage turned off: Back to Browse opens it with no filter.
  }
}
