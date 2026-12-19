import { useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { CLASS_SPECS, CLASSES } from '../../data/classes.ts'
import { keepSearch } from '../../data/lastSearch.ts'
import { createLayout, editSaved, removeSaved } from '../../data/savedActions.ts'
import { libraryItems, savedCharacters, type Character } from '../../data/savedItems.ts'
import { useSaved } from '../../data/savedStore.ts'
import { LibraryPage, type LibraryFilters } from './LibraryPage.tsx'

const classes: readonly string[] = CLASSES

/** Reads the filters from the address (`#/library?show=layouts&class=Ninja&character=<id>`). */
function readFilters(params: URLSearchParams, characters: readonly Character[]): LibraryFilters {
  const show = params.get('show')
  const chosen = params.get('class') ?? ''
  const character = params.get('character') ?? ''
  return {
    show: show === 'combos' || show === 'layouts' ? show : 'all',
    class: classes.includes(chosen) ? chosen : '',
    character: characters.some(({ id }) => id === character) ? character : '',
  }
}

/** Writes only what differs from the default, so the Library with no filter is `#/library`. */
function writeFilters(filters: LibraryFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.show !== 'all') params.set('show', filters.show)
  if (filters.class !== '') params.set('class', filters.class)
  if (filters.character !== '') params.set('character', filters.character)
  return params
}

/**
 * The Library with the saved items, and its filters kept in the address, as
 * on Browse. The only part that reads either.
 */
export function LibraryRoute() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { records, unreadable } = useSaved()
  const items = useMemo(() => libraryItems(records), [records])
  const characters = useMemo(() => savedCharacters(records), [records])
  const filters = readFilters(params, characters)
  const search = writeFilters(filters).toString()
  useEffect(() => keepSearch('library', search), [search])
  return (
    <LibraryPage
      items={items}
      unreadable={unreadable}
      characters={characters}
      classes={classes}
      classSpecs={CLASS_SPECS}
      filters={filters}
      // A filter replaces the address rather than adding a step to Back.
      onFiltersChange={(next) => setParams(writeFilters(next), { replace: true })}
      onGoToBrowse={() => navigate('/')}
      onEdit={(item, values) => editSaved(item.recordId, values)}
      onRemove={(item) => removeSaved(item.recordId)}
      onCreateLayout={({ name, characters: chosen, of }) => {
        const result = createLayout({ name, characters: chosen, ...of! })
        if ('notSaved' in result) return result.notSaved
        navigate(`/saved/${result.id}?tab=layout`)
        return undefined
      }}
    />
  )
}
