import { useEffect, useState } from 'react'
import {
  Navigate,
  useBlocker,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { lastSearch } from '../../data/lastSearch.ts'
import { copyLayout, editSaved, saveShipped, saveSlots } from '../../data/savedActions.ts'
import { savedCharacters } from '../../data/savedItems.ts'
import { savedCopy } from '../../data/savedRecords.ts'
import { useSaved } from '../../data/savedStore.ts'
import { ComboPage, type ComboPageProps, type ComboPageTab } from './ComboPage.tsx'
import { UNLOCKED, type OpenState } from './openState.ts'
import { useSavedPage } from './useSavedPage.ts'

const base = import.meta.env.BASE_URL

/** The phone layout has no picture to edit, and no Lock. */
const onPhone = () => window.matchMedia('(max-width: 767px)').matches

/** The page with its tab kept in the address, as `?tab=layout`. */
function PageWithTab(
  props: Omit<ComboPageProps, 'back' | 'tab' | 'onTabChange'> & { from: 'browse' | 'library' },
) {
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
  const { search } = useLocation()
  const data = kind === 'combo' ? comboPageData(folder, id) : layoutPageData(id)
  if (!data) return <Navigate to="/" replace />
  const from = kind === 'combo' ? `${folder}/${id}` : id
  const copy = savedCopy(records, kind, from)
  const { layout } = data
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
      editing={
        layout
          ? {
              kind: 'ready-made',
              characters: savedCharacters(records),
              onSaveCopy: (values) => {
                const result = copyLayout(layout.id, values, kind === 'combo' ? from : undefined)
                if ('notSaved' in result) return result.notSaved
                navigate(`/saved/${result.id}${search}`, { state: UNLOCKED })
                return undefined
              },
            }
          : undefined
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
  // Another item starts again, with no changes.
  return <SavedPage key={id} id={id} />
}

function SavedPage({ id }: { id: string }) {
  const { records } = useSaved()
  const navigate = useNavigate()
  const { pathname, search, state } = useLocation()
  const [startUnlocked] = useState(() => (state as OpenState)?.unlocked === true && !onPhone())
  // Once only: a reload, or Back to this page, opens it locked.
  useEffect(() => {
    if (state) navigate({ pathname, search }, { replace: true, state: null })
  }, [navigate, pathname, search, state])

  const page = useSavedPage(records, id, saveSlots)
  const changed = page?.slots?.changed ?? false
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      changed && currentLocation.pathname !== nextLocation.pathname,
  )
  // Closing the tab or reloading: the browser asks in its own words.
  useEffect(() => {
    if (!changed) return
    const ask = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', ask)
    return () => window.removeEventListener('beforeunload', ask)
  }, [changed])

  if (!page) return <Navigate to="/library" replace />
  const { item, data, slots } = page
  const { layout } = data
  const { name, characters } = item.data
  return (
    <PageWithTab
      {...data}
      from="library"
      saving={{
        task: { kind: 'edit', item: item.kind, name, class: item.data.class, characters },
        characters: savedCharacters(records),
        onSave: (values) => editSaved(id, values),
      }}
      editing={
        slots
          ? { kind: 'own', ...slots, startUnlocked }
          : layout
            ? {
                kind: 'ready-made',
                characters: savedCharacters(records),
                // The page stays: its link now points at the copy.
                onSaveCopy: (values) => {
                  const result = copyLayout(layout.id, values)
                  return 'notSaved' in result ? result.notSaved : undefined
                },
              }
            : undefined
      }
      leaving={
        blocker.state === 'blocked'
          ? { onStay: blocker.reset, onDiscard: blocker.proceed }
          : undefined
      }
    />
  )
}
