import { Navigate, useParams, useSearchParams } from 'react-router'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { browseSearch } from '../Browse/browseSearch.ts'
import { ComboPage, type ComboPageTab } from './ComboPage.tsx'

const base = import.meta.env.BASE_URL

/**
 * The combo and layout page with the real data, for `#/combo/<folder>/<id>`
 * or `#/layout/<layout id>`; `?tab=layout` keeps the tab (app-screens.md).
 * An unknown combo or layout goes to Browse. The only part that reads the
 * address or the data.
 */
export function ComboRoute({ kind }: { kind: 'combo' | 'layout' }) {
  const { folder = '', id = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const data = kind === 'combo' ? comboPageData(folder, id) : layoutPageData(id)
  if (!data) return <Navigate to="/" replace />
  const tab: ComboPageTab = params.get('tab') === 'layout' ? 'layout' : 'combo'
  const search = browseSearch()
  return (
    <ComboPage
      // A new combo or layout starts again: stopped, every slot in view.
      key={`${kind}:${folder}/${id}`}
      {...data}
      backHref={`${base}#/${search ? `?${search}` : ''}`}
      tab={tab}
      // The tab replaces the address rather than adding a step to Back.
      onTabChange={(next) =>
        setParams(next === 'layout' ? { tab: 'layout' } : {}, { replace: true })
      }
    />
  )
}
