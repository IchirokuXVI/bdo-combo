import { useNavigate, useSearchParams } from 'react-router'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import type { ChangeItem } from '../../components/ChangeDialog/ChangeDialog.tsx'
import { itemPath } from '../../data/browse.ts'
import { changeItems, type OnPage } from '../../data/changeLists.ts'
import { isSavedId } from '../../data/links.ts'
import {
  assignLayout,
  createLayout,
  showLayoutOnCard,
  unassignLayout,
} from '../../data/savedActions.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { pickable } from '../../data/knownCharacters.ts'
import type { Parameters } from '../../data/parameters.ts'
import type { SavedRecord } from '../../data/savedRecords.ts'
import type { ComboPageData, PageChange } from './ComboPage.tsx'
import { UNLOCKED, type OpenState } from './openState.ts'

type Kind = 'combo' | 'layout'

/** What the user asked for: first it is saved, then the page shows it. */
export type ChangeStep = {
  write?: () => NotSavedReason | undefined
  go?: () => void
}

/** Does it, and returns why it could not be saved. */
export function runStep({ write, go }: ChangeStep): NotSavedReason | undefined {
  const refused = write?.()
  if (!refused) go?.()
  return refused
}

const otherOf = (kind: Kind): Kind => (kind === 'combo' ? 'layout' : 'combo')

/**
 * Changing the combo or the layout on a page. The page is one item's; what is
 * shown with it is in its address, as `?layout=` or `?combo=`, so a reload
 * and Back keep it. Choosing another item of the page's own kind opens that
 * one's page, with the same other half.
 *
 * Only on a saved item's page does using one also assign it (owner,
 * 2026-12-19). `leave` runs a step that takes the layout, and the changes to
 * it that are not saved, off the page. The cards of Change combo have their
 * numbers with `parameters`.
 *
 * The page of a shared link has its own `path`, and its items are in no
 * address but its own and are not saved: nothing is assigned to them, and
 * another item's page opens without them.
 */
export function usePageChange(
  page: { kind: Kind; id: string; path?: string; shared?: (id: string) => boolean },
  data: ComboPageData | undefined,
  records: readonly SavedRecord[],
  parameters: Parameters,
  leave: (step: ChangeStep) => NotSavedReason | undefined = runStep,
): PageChange | undefined {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const characters = useCharacters(records)
  if (!data) return undefined

  const { class: className, spec } = data
  const onPage: OnPage = { combo: data.combo?.id, layout: data.layout?.id }
  const { shared = () => false } = page
  const ownPage = isSavedId(page.id) && !shared(page.id)

  function open(kind: Kind, id: string, shown?: string, state?: OpenState) {
    const search = new URLSearchParams()
    if (state?.unlocked || params.get('tab') === 'layout') search.set('tab', 'layout')
    const path = kind === page.kind && id === page.id ? page.path : undefined
    if (shown && (path || !shared(shown))) search.set(otherOf(kind), shown)
    navigate(`${path ?? itemPath(kind, id)}${search.size > 0 ? `?${search}` : ''}`, { state })
  }

  function listOf(kind: Kind) {
    const other = onPage[otherOf(kind)]
    const canAssign = ownPage && other !== undefined && isSavedId(other)
    const pair = (id: string): [combo: string, layout: string] =>
      kind === 'combo' ? [id, other!] : [other!, id]
    return {
      canAssign,
      pair,
      items: () =>
        changeItems(records, kind, onPage, parameters).map((item) =>
          shared(item.id) ? { ...item, saved: false } : item,
        ),
      onUse: ({ id, assigned }: ChangeItem) => {
        const step: ChangeStep = {
          write: canAssign && !assigned ? () => assignLayout(...pair(id)) : undefined,
          go: () => (kind === page.kind ? open(kind, id, other) : open(page.kind, page.id, id)),
        }
        // Only another combo on a layout's own page leaves its layout there.
        return kind === 'combo' && page.kind === 'layout' ? runStep(step) : leave(step)
      },
      onUnassign: canAssign
        ? ({ id, onScreen }: ChangeItem) => {
            const step: ChangeStep = {
              write: () => unassignLayout(...pair(id)),
              // The page goes back to what it starts with.
              go: onScreen ? () => open(page.kind, page.id) : undefined,
            }
            return onScreen && page.kind === 'combo' ? leave(step) : runStep(step)
          }
        : undefined,
    }
  }

  const { canAssign, pair, ...layout } = listOf('layout')
  const { items, onUse, onUnassign } = listOf('combo')
  return {
    combo: { items, onUse, onUnassign },
    layout: {
      ...layout,
      onShowOnCard: canAssign ? ({ id }) => showLayoutOnCard(...pair(id)) : undefined,
    },
    characters: pickable(characters),
    onNewLayout: ({ name, characters }) => {
      let id = ''
      return leave({
        write: () => {
          const result = createLayout({ name, characters, class: className, spec }, onPage.combo && !shared(onPage.combo) ? onPage.combo : undefined)
          if ('notSaved' in result) return result.notSaved
          id = `saved:${result.id}`
          return undefined
        },
        // A saved combo's page stays; from any other one, the new layout's own opens.
        go: () =>
          page.kind === 'combo' && ownPage
            ? open('combo', page.id, id, UNLOCKED)
            : open('layout', id, undefined, UNLOCKED),
      })
    },
  }
}
