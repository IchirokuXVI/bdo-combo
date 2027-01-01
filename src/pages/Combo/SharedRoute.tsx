import { useContext, useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { LinkProblem } from '../../components/LinkProblem/LinkProblem.tsx'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import type { SaveValues } from '../../components/SaveDialog/SaveDialog.tsx'
import { OpenDialogContext } from '../../components/StatsDialog/openDialog.ts'
import { itemPath } from '../../data/browse.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { useGameSkills } from '../../data/gameSkills.ts'
import { pickable } from '../../data/knownCharacters.ts'
import { isSavedId } from '../../data/links.ts'
import { copyLayout, saveFromLink } from '../../data/savedActions.ts'
import { linkEnd, numberClasses, numberSpecs, savedPageData } from '../../data/savedItems.ts'
import { useSaved } from '../../data/savedStore.ts'
import { readLink, type ReadLink, type SharedRecords } from '../../data/shareLink.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { useSkillTable } from '../../data/skillVersions.ts'
import { useParametersLater } from '../../data/useParameters.ts'
import { PageWithTab } from './ComboRoute.tsx'
import styles from './ComboPage.module.scss'
import { UNLOCKED } from './openState.ts'
import { usePageChange } from './usePageChange.ts'

/**
 * The combo and layout page of a shared link, `#/shared/<version>.<data>`
 * (decision 0093, point 8). Its items are kept here only, until Save.
 */
export function SharedRoute() {
  const text = useParams()['*'] ?? ''
  return <SharedLink key={text} text={text} />
}

function SharedLink({ text }: { text: string }) {
  const navigate = useNavigate()
  const [read, setRead] = useState<ReadLink>()
  useEffect(() => {
    let current = true
    void readLink(text).then((result) => {
      if (current) setRead(result)
    })
    return () => {
      current = false
    }
  }, [text])

  // It takes a moment too short to say anything about.
  if (!read) return null
  if (!read.ok) {
    return (
      <main className={styles.page}>
        <LinkProblem reason={read.reason} onBrowse={() => navigate('/')} />
      </main>
    )
  }
  return <SharedPage shared={read.records} />
}

function SharedPage({ shared }: { shared: SharedRecords }) {
  const { records: saved } = useSaved()
  const records = [...saved, ...shared]
  const parameters = useParametersLater()
  const known = useCharacters(saved)
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const params = new URLSearchParams(search)
  const item = shared.find(({ kind }) => kind === 'combo') ?? shared[0]
  const kind = item.kind === 'combo' ? 'combo' : 'layout'
  const { table, onReadAgain } = useSkillTable(true)
  useSkillInfo(numberClasses(records, item.id))
  useGameSkills(numberSpecs(records, item.id))
  // The page starts with the shared stats (0094, point 11); Stats shows the user's.
  const { open: openDialog } = useContext(OpenDialogContext)
  const [withItsStats, setWithItsStats] = useState(true)
  if (withItsStats && openDialog === 'stats') setWithItsStats(false)

  const isShared = (id: string) => {
    const end = linkEnd(id)
    return 'saved' in end && shared.some((one) => one.id === end.saved)
  }
  const other = kind === 'combo' ? 'layout' : 'combo'
  const partner = params.get(other) ?? undefined
  const page = savedPageData(records, item.id, partner, table, parameters, withItsStats, true)!
  const id = kind === 'combo' ? `saved/${item.id}` : `saved:${item.id}`
  const change = usePageChange(
    { kind, id, path: pathname, shared: isShared },
    page,
    records,
    parameters,
  )!

  /** The tab, and what the user chose to show with the item, unless it is of the link too. */
  function searchOf() {
    const next = new URLSearchParams()
    if (params.has('tab')) next.set('tab', params.get('tab')!)
    if (partner && !isShared(partner)) next.set(other, partner)
    return next.size > 0 ? `?${next}` : ''
  }

  /** Saves what is in the link, and opens its saved page in place of this one. */
  function save(
    named: 'combo' | 'layout',
    values: SaveValues,
    unlocked = false,
  ): NotSavedReason | undefined {
    const result = saveFromLink(shared, named, values)
    if ('notSaved' in result) return result.notSaved
    navigate(`/saved/${result.ids[kind]}${searchOf()}`, {
      replace: true,
      state: unlocked ? UNLOCKED : null,
    })
    return undefined
  }

  const layout = page.layout && {
    ...page.layout,
    // Until the table is read, the skills a slot can be given are not known.
    ...(!table && { skills: undefined, onReadSkills: onReadAgain }),
  }
  function openLayout(layoutId: string) {
    const tab = params.get('tab')
    navigate(`${itemPath('layout', layoutId)}${tab ? `?tab=${tab}` : ''}`, { state: UNLOCKED })
  }
  return (
    <PageWithTab
      // Another layout or combo starts again: stopped, every slot in view.
      key={partner}
      {...page}
      layout={layout}
      details={`${page.details}. Shared with you, not saved`}
      kind={kind}
      change={change}
      from="shared"
      shownRecords={records}
      onSeeStats={setWithItsStats}
      saving={{
        task: { kind: 'save', item: kind, name: page.title, class: page.class },
        characters: pickable(known),
        onSave: (values) => save(kind, values),
      }}
      editing={
        !layout
          ? undefined
          : isShared(layout.id)
            ? {
                kind: 'ready-made',
                shared: true,
                characters: pickable(known),
                onSaveCopy: (values) => save('layout', values, true),
              }
            : isSavedId(layout.id)
              ? { kind: 'elsewhere', onOpen: () => openLayout(layout.id) }
              : {
                  kind: 'ready-made',
                  characters: pickable(known),
                  onSaveCopy: (values) => {
                    const result = copyLayout(layout.id, values)
                    if ('notSaved' in result) return result.notSaved
                    openLayout(`saved:${result.id}`)
                    return undefined
                  },
                }
      }
    />
  )
}
