import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { lastSearch } from '../../data/lastSearch.ts'
import { editSaved, saveShipped } from '../../data/savedActions.ts'
import { savedCharacters, savedItems, savedPageData } from '../../data/savedItems.ts'
import { savedCopy, type SavedItem } from '../../data/savedRecords.ts'
import { useSaved } from '../../data/savedStore.ts'
import { ComboPage, type ComboPageData, type ComboPageTab, type PageSaving } from './ComboPage.tsx'

const base = import.meta.env.BASE_URL

/** The page with its tab kept in the address, as `?tab=layout`. */
function PageWithTab(props: ComboPageData & { from: 'browse' | 'library'; saving: PageSaving }) {
  const { from, ...page } = props
  const [params, setParams] = useSearchParams()
  const tab: ComboPageTab = params.get('tab') === 'layout' ? 'layout' : 'combo'
  return (
    <ComboPage
      {...page}
      back={
        from === 'browse'
          ? { href: `${base}#/${lastSearch('browse')}`, label: 'Back to Browse' }
          : { href: `${base}#/library${lastSearch('library')}`, label: 'Back to Library' }
      }
      tab={tab}
      // The tab replaces the address rather than adding a step to Back.
      onTabChange={(next) =>
        setParams(next === 'layout' ? { tab: 'layout' } : {}, { replace: true })
      }
    />
  )
}

/**
 * The combo and layout page of a ready-made item, for
 * `#/combo/<folder>/<id>` or `#/layout/<layout id>` (app-screens.md). An
 * unknown combo or layout goes to Browse.
 */
export function ComboRoute({ kind }: { kind: 'combo' | 'layout' }) {
  const { folder = '', id = '' } = useParams()
  const { records } = useSaved()
  const navigate = useNavigate()
  const data = kind === 'combo' ? comboPageData(folder, id) : layoutPageData(id)
  if (!data) return <Navigate to="/" replace />
  const from = kind === 'combo' ? `${folder}/${id}` : id
  const copy = savedCopy(records, kind, from)
  return (
    <PageWithTab
      // A new combo or layout starts again: stopped, every slot in view.
      key={`${kind}:${from}`}
      {...data}
      from="browse"
      saving={
        copy
          ? { onOpenSaved: () => navigate(`/saved/${copy.id}`) }
          : {
              task: { kind: 'save', item: kind, name: data.title, class: data.class },
              characters: savedCharacters(records),
              onSave: (values) => saveShipped(kind, from, values),
            }
      }
    />
  )
}

/**
 * The same page for a saved item, `#/saved/<record id>`, with Edit in place
 * of Save. An unknown id goes to the Library.
 */
export function SavedRoute() {
  const { id = '' } = useParams()
  const { records } = useSaved()
  const item: SavedItem | undefined = savedItems(records).find((one) => one.id === id)
  const data = savedPageData(records, id)
  if (!item || !data) return <Navigate to="/library" replace />
  const { name, characters } = item.data
  return (
    <PageWithTab
      key={id}
      {...data}
      from="library"
      saving={{
        task: { kind: 'edit', item: item.kind, name, class: item.data.class, characters },
        characters: savedCharacters(records),
        onSave: (values) => editSaved(id, values),
      }}
    />
  )
}
