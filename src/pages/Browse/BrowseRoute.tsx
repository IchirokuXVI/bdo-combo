import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { browseItems } from '../../data/browse.ts'
import { CLASSES } from '../../data/classes.ts'
import { BrowsePage, type BrowseFilters } from './BrowsePage.tsx'
import { keepSearch } from './browseSearch.ts'

// The data does not change while the app runs: worked out once.
const items = browseItems()
const classes: readonly string[] = CLASSES

/**
 * Reads the filters from the address
 * (`#/?show=layouts&class=Ninja&loops=1&order=duration&dir=up`).
 */
function readFilters(params: URLSearchParams): BrowseFilters {
  const chosen = params.get('class') ?? ''
  return {
    show: params.get('show') === 'layouts' ? 'layouts' : 'combos',
    class: classes.includes(chosen) ? chosen : '',
    loopsOnly: params.get('loops') === '1',
    order: params.get('order') === 'duration' ? 'duration' : 'dps',
    direction: params.get('dir') === 'up' ? 'up' : 'down',
  }
}

/** Writes only what differs from the default, so Browse with no filter is `#/`. */
function writeFilters(filters: BrowseFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.show === 'layouts') params.set('show', 'layouts')
  if (filters.class !== '') params.set('class', filters.class)
  if (filters.loopsOnly) params.set('loops', '1')
  if (filters.order === 'duration') params.set('order', 'duration')
  if (filters.direction === 'up') params.set('dir', 'up')
  return params
}

/**
 * Browse with the real data and the filters kept in the address, so Back
 * and a reload keep them (decision 0029). The only part that reads either.
 */
export function BrowseRoute() {
  const [params, setParams] = useSearchParams()
  const search = writeFilters(readFilters(params)).toString()
  useEffect(() => keepSearch(search), [search])
  return (
    <BrowsePage
      items={items}
      classes={classes}
      filters={readFilters(params)}
      // A filter replaces the address rather than adding a step to Back.
      onFiltersChange={(filters) => setParams(writeFilters(filters), { replace: true })}
    />
  )
}
