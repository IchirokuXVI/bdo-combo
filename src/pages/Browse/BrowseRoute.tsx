import { useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { browseItems, READY_MADE_CLASSES, READY_MADE_SPECS } from '../../data/browse.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { keepClass, shownClass } from '../../data/lastClass.ts'
import { keepSearch } from '../../data/lastSearch.ts'
import { useGameSkills } from '../../data/gameSkills.ts'
import { saveShipped } from '../../data/savedActions.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { pickable } from '../../data/knownCharacters.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { savedCopy } from '../../data/savedRecords.ts'
import { useSaved } from '../../data/savedStore.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { useParametersLater } from '../../data/useParameters.ts'
import { ConnectedStats } from '../../components/StatsDialog/ConnectedStats.tsx'
import { BrowsePage, type BrowseFilters, type BrowseItem } from './BrowsePage.tsx'

const recordKind = (item: BrowseItem) => (item.kind === 'layout' ? 'layout' : 'combo')

/**
 * Reads the filters from the address
 * (`#/?show=layouts&class=Ninja&spec=Succession&loops=1&order=duration&dir=up`).
 */
function readFilters(params: URLSearchParams): BrowseFilters {
  const { class: name, spec } = shownClass(params)
  return {
    class: name,
    spec,
    show: params.get('show') === 'layouts' ? 'layouts' : 'combos',
    loopsOnly: params.get('loops') === '1',
    order: params.get('order') === 'duration' ? 'duration' : 'dps',
    direction: params.get('dir') === 'up' ? 'up' : 'down',
  }
}

/** Writes the class, and of the filters only what differs from the default. */
function writeFilters(filters: BrowseFilters): URLSearchParams {
  const params = new URLSearchParams({ class: filters.class, spec: filters.spec })
  if (filters.show === 'layouts') params.set('show', 'layouts')
  if (filters.loopsOnly) params.set('loops', '1')
  if (filters.order === 'duration') params.set('order', 'duration')
  if (filters.direction === 'up') params.set('dir', 'up')
  return params
}

/**
 * Browse with the real data and the filters kept in the address, so Back
 * and a reload keep them (decision 0029), and the saved items. The only part
 * that reads any of them.
 */
export function BrowseRoute() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { records } = useSaved()
  const characters = useCharacters(records)
  // The icons and the figures come once the data of their classes is fetched.
  const info = useSkillInfo(READY_MADE_CLASSES)
  const game = useGameSkills(READY_MADE_SPECS)
  // The user's parameters: every card and the order by DPS follow them (decision 0058, point 10).
  const parameters = useParametersLater()
  // `info` and `game` change when they arrive: the items are worked out again with them.
  const items = useMemo(
    () => (info + game >= 0 ? browseItems(COMBO_SOURCES, LAYOUTS, parameters) : []),
    [info, game, parameters],
  )
  const saved = useMemo(
    () =>
      new Set(
        items
          .filter((item) => savedCopy(records, recordKind(item), item.id))
          .map((item) => item.key),
      ),
    [items, records],
  )
  const filters = readFilters(params)
  const search = writeFilters(filters).toString()
  useEffect(() => keepSearch('browse', search), [search])
  const { class: name, spec } = filters
  useEffect(() => keepClass({ class: name, spec }), [name, spec])
  return (
    <>
      <BrowsePage
        items={items}
        layoutOf={({ id }) =>
          layoutPageData(id, COMBO_SOURCES, LAYOUTS, undefined, parameters)?.layout ?? undefined
        }
        filters={filters}
        // A filter replaces the address rather than adding a step to Back.
        onFiltersChange={(next) => setParams(writeFilters(next), { replace: true })}
        saved={saved}
        characters={pickable(characters)}
        onSave={(item, values) => saveShipped(recordKind(item), item.id, values)}
        onOpenSaved={(item) =>
          navigate(`/saved/${savedCopy(records, recordKind(item), item.id)!.id}`)
        }
      />
      <ConnectedStats of={filters} />
    </>
  )
}
