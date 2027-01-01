import { useContext, useEffect, useRef, useState } from 'react'
import {
  Navigate,
  useBlocker,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router'
import { applyFacts, cannotApply } from '../../data/applyLayout.ts'
import { applyingOf } from '../../data/applying.ts'
import { comboOpening } from '../../data/builtCombo.ts'
import { comboPageData, layoutPageData, linkBetween } from '../../data/comboPage.ts'
import {
  allowFolder,
  chooseFolder,
  gameCharacters,
  gameFace,
  gameKeys,
  gameSlotKeys,
  retryFolder,
  useFolder,
} from '../../data/gameFolder.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { fileKeys } from '../../data/importKeys.ts'
import { useKeyCharacter } from '../../data/keyCharacter.ts'
import { pickable } from '../../data/knownCharacters.ts'
import { lastSearch } from '../../data/lastSearch.ts'
import { sourceFor } from '../../data/researchData.ts'
import { copyLayout, editSaved, saveShipped, saveSlots } from '../../data/savedActions.ts'
import {
  everyFile,
  layoutById,
  numberClasses,
  numberSpecs,
} from '../../data/savedItems.ts'
import { useGameSkills } from '../../data/gameSkills.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { useSkillTable } from '../../data/skillVersions.ts'
import { isSavedId } from '../../data/links.ts'
import { itemPath, READY_MADE_CLASSES } from '../../data/browse.ts'
import { savedCopy } from '../../data/savedRecords.ts'
import {
  APP_SCREENSHOTS,
  bestScreenshot,
  shapeOf,
  sizeText,
  userScreen,
} from '../../data/appScreenshots.ts'
import { pageShareImage, shareStats, shareTarget } from '../../data/pageShare.ts'
import { chooseScreenshot, sharePicture, useScreenshot } from '../../data/screenshot.ts'
import { downloadImage } from '../../data/shareImage.ts'
import type { SavedRecord } from '../../data/savedRecords.ts'
import { useSaved } from '../../data/savedStore.ts'
import { useParametersLater } from '../../data/useParameters.ts'
import { useKeyboard } from '../../data/userKeyboard.ts'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { ConnectedStats } from '../../components/StatsDialog/ConnectedStats.tsx'
import { OpenDialogContext } from '../../components/StatsDialog/openDialog.ts'
import { useOpenBuilder } from '../Builder/useOpenBuilder.ts'
import { keepSpacing } from '../../data/lastSpacing.ts'
import { ComboPage, type ComboPageProps, type ComboPageTab } from './ComboPage.tsx'
import { UNLOCKED, type OpenState } from './openState.ts'
import { runStep, usePageChange, type ChangeStep } from './usePageChange.ts'
import { useSavedPage } from './useSavedPage.ts'

const base = import.meta.env.BASE_URL

/** The phone layout has no picture to edit, and no Lock. */
const onPhone = () => window.matchMedia('(max-width: 767px)').matches
const NO_SPECS: readonly string[] = []

const screenshotOptions = APP_SCREENSHOTS.map((one) => ({ id: one.id, label: sizeText(one) }))
/** What Automatic uses on this screen: "3440 x 1440, 21:9". None while the app has no screenshot. */
function automaticText(): string | undefined {
  const best = bestScreenshot(APP_SCREENSHOTS, userScreen())
  return best && `${sizeText(best)}, ${shapeOf(best)}`
}

/** The page with its tab kept in the address, as `?tab=layout`. */
export function PageWithTab(
  props: Omit<
    ComboPageProps,
    | 'apply'
    | 'back'
    | 'tab'
    | 'onTabChange'
    | 'screenshot'
    | 'keyboard'
    | 'keyCharacters'
    | 'builder'
    | 'share'
    | 'onStats'
  > & {
    /** What the page is of. */
    kind: 'combo' | 'layout'
    from: 'browse' | 'library' | 'shared'
    /** The records with the changes of the page that are not saved yet. Default: the saved ones. */
    shownRecords?: readonly SavedRecord[]
    /** The characters the saved item is for. */
    characterIds?: readonly string[]
  },
) {
  const { kind, from, shownRecords, characterIds = [], ...page } = props
  const { choice, resolution, picture } = useScreenshot()
  const keyboard = useKeyboard()
  const folder = useFolder()
  const keyCharacter = useKeyCharacter()
  const { records } = useSaved()
  const pageRecords = shownRecords ?? records
  const parameters = useParametersLater()
  const known = useCharacters(records)
  const builder = useOpenBuilder(records)
  const { show } = useContext(OpenDialogContext)
  const [params, setParams] = useSearchParams()
  const tab: ComboPageTab = params.get('tab') === 'layout' ? 'layout' : 'combo'
  const comboId = page.combo?.id
  // What the page shows, with the changes that are not saved yet.
  const { layouts, links } = everyFile(pageRecords).layoutsFile
  const applied =
    page.layout &&
    layoutById(
      page.layout.id,
      layouts,
      comboId === undefined ? undefined : linkBetween(links, comboId, page.layout.id),
    )
  const { combo } = page
  const shared = { ...page, kind }
  const ownScreenshot = choice === 'own' ? picture : undefined
  return (
    <>
      <ComboPage
        {...page}
        onStats={() => show('stats')}
        onSpacingChange={keepSpacing}
        apply={
          applied
            ? {
                facts: applyFacts(applied, sourceFor(applied.layout.class, applied.layout.spec)),
                cannot: cannotApply(applied) !== undefined,
                characterIds,
                characters: known,
                folder: folder.kind,
                ...applyingOf(applied, known),
              }
            : undefined
        }
        builder={{
          unsaved: builder.unsaved,
          onOpen: () => {
            const opening = comboId && comboOpening(comboId, pageRecords)
            if (!opening) return
            // A shared combo is in no place the builder can find again.
            builder.open(from === 'shared' && isSavedId(comboId) ? { ...opening, from: undefined } : opening)
          },
        }}
        share={{
          kind,
          name: page.title,
          withOther: page.combo !== null && page.layout !== null,
          stats: shareStats(shared, parameters),
          hasOwnScreenshot: ownScreenshot !== undefined && page.layout !== null,
          link: (withStats) => shareTarget(shared, pageRecords, withStats ? parameters : undefined),
          image: ({ withStats, ownScreenshot: own }) =>
            pageShareImage(
              shared,
              pageRecords,
              own ? ownScreenshot : sharePicture(),
              withStats ? parameters : undefined,
            ),
          onDownload: (image) => downloadImage(page.title, image),
        }}
        keyboard={keyboard}
        keyCharacters={{
          ...keyCharacter,
          folder: folder.kind,
          onChooseFolder: chooseFolder,
          onConnectAgain: () => void (folder.kind === 'ask' ? allowFolder() : retryFolder()),
          readCharacters: gameCharacters,
          readKeys: gameKeys,
          readSlotKeys: gameSlotKeys,
          readFileKeys: async (file) => fileKeys(await file.text()),
          readFace: gameFace,
          known,
        }}
        back={
          from === 'browse'
            ? { href: `${base}#/${lastSearch('browse')}`, label: 'Back to Browse' }
            : from === 'library'
              ? { href: `${base}#/library${lastSearch('library')}`, label: 'Back to Library' }
              : { href: `${base}#/`, label: 'Go to Browse' }
        }
        screenshot={{
          current: choice,
          screenshots: screenshotOptions,
          automatic: automaticText(),
          resolution,
          onUse: chooseScreenshot,
          onRemove: picture && (() => void chooseScreenshot('none')),
        }}
        tab={tab}
        // The tab replaces the address rather than adding a step to Back.
        onTabChange={(next) =>
          setParams(
            (now) => {
              if (next === 'layout') now.set('tab', 'layout')
              else now.delete('tab')
              return now
            },
            { replace: true },
          )
        }
      />
      <ConnectedStats
        of={{ class: page.class, spec: page.spec }}
        combo={combo?.scored && { ...combo.scored, name: combo.name, figures: combo.figures }}
      />
    </>
  )
}

/**
 * The combo and layout page of a ready-made item, for
 * `#/combo/<folder>/<id>` or `#/layout/<layout id>` (app-screens.md), with
 * the layout or combo shown with it as `?layout=` or `?combo=`. An unknown
 * combo or layout goes to Browse.
 */
export function ComboRoute({ kind }: { kind: 'combo' | 'layout' }) {
  const { folder = '', id = '' } = useParams()
  const { records } = useSaved()
  const known = useCharacters(records)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  // The user's parameters: every figure of the page follows them (decision 0058, point 10).
  const parameters = useParametersLater()
  // The names, icons and inputs of the skills of the ready-made items.
  useSkillInfo(READY_MADE_CLASSES)
  const { sources, layoutsFile } = everyFile(records)
  const shown = params.get(kind === 'combo' ? 'layout' : 'combo') ?? undefined
  const data =
    kind === 'combo'
      ? comboPageData(folder, id, sources, layoutsFile, shown, parameters)
      : layoutPageData(id, sources, layoutsFile, shown, parameters)
  // The times of its combo are in the game's files.
  useGameSkills(data?.combo ? [`${data.class}|${data.spec}`] : NO_SPECS)
  const from = kind === 'combo' ? `${folder}/${id}` : id
  const change = usePageChange({ kind, id: from }, data, records, parameters)
  // A saved item has its own page.
  if (!data || !change || isSavedId(from)) return <Navigate to="/" replace />
  const copy = savedCopy(records, kind, from)
  /** Opens a saved layout's own page, unlocked, on the same tab. */
  function openLayout(layoutId: string, also: Record<string, string>) {
    const tab = params.get('tab')
    const search = new URLSearchParams({ ...(tab && { tab }), ...also })
    navigate(`${itemPath('layout', layoutId)}?${search}`, { state: UNLOCKED })
  }
  const { layout } = data
  return (
    <PageWithTab
      // A new combo or layout starts again: stopped, every slot in view.
      key={`${kind}:${from}:${shown}`}
      {...data}
      change={change}
      kind={kind}
      from="browse"
      saving={
        copy
          ? { onOpenSaved: () => navigate(`/saved/${copy.id}`) }
          : {
              task: { kind: 'save', item: kind, name: data.title, class: data.class },
              characters: pickable(known),
              onSave: (values) => saveShipped(kind, from, values),
            }
      }
      editing={
        !layout
          ? undefined
          : isSavedId(layout.id)
            ? {
                kind: 'elsewhere',
                onOpen: () => openLayout(layout.id, { combo: from }),
              }
            : {
                kind: 'ready-made',
                characters: pickable(known),
                onSaveCopy: (values) => {
                  const result = copyLayout(layout.id, values, kind === 'combo' ? from : undefined)
                  if ('notSaved' in result) return result.notSaved
                  openLayout(`saved:${result.id}`, kind === 'layout' && shown ? { combo: shown } : {})
                  return undefined
                },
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
  const [params] = useSearchParams()
  // Another item or another layout starts again, with no changes. Another
  // combo does not: the layout and its changes stay.
  return <SavedPage key={`${id}:${params.get('layout')}`} id={id} />
}

function SavedPage({ id }: { id: string }) {
  const { records } = useSaved()
  const parameters = useParametersLater()
  const known = useCharacters(records)
  const navigate = useNavigate()
  const { pathname, search, state } = useLocation()
  const [startUnlocked] = useState(() => (state as OpenState)?.unlocked === true && !onPhone())
  // Once only: a reload, or Back to this page, opens it locked.
  useEffect(() => {
    if (state) navigate({ pathname, search }, { replace: true, state: null })
  }, [navigate, pathname, search, state])

  const params = new URLSearchParams(search)
  const partner = params.get('layout') ?? params.get('combo') ?? undefined
  // The names of the skills, and those a slot can be given.
  const { table, onReadAgain } = useSkillTable(true)
  // What the tooltips say of those skills: icons, inputs, cooldowns.
  useSkillInfo(numberClasses(records, id))
  // The times of its combo, from the game's files.
  useGameSkills(numberSpecs(records, id))
  // Seen with the stats the combo was made with: only until the page is left
  // (decision 0094, point 5), or Stats opens, whose figures are the user's.
  const { open: openDialog, close } = useContext(OpenDialogContext)
  const [withItsStats, setWithItsStats] = useState(false)
  if (withItsStats && openDialog === 'stats') setWithItsStats(false)
  const page = useSavedPage(records, id, parameters, saveSlots, partner, table, withItsStats)
  const changed = page?.slots?.changed ?? false
  // The user said Discard, and the page still has to show it.
  const discarded = useRef(false)
  useEffect(() => {
    if (!changed) discarded.current = false
  }, [changed])
  const layoutIn = (address: { search: string }) =>
    new URLSearchParams(address.search).get('layout')
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      changed &&
      !discarded.current &&
      (currentLocation.pathname !== nextLocation.pathname ||
        layoutIn(currentLocation) !== layoutIn(nextLocation)),
  )
  // One dialog at a time: the question takes the place of Stats or Characters.
  const asksToLeave = blocker.state === 'blocked'
  useEffect(() => {
    if (asksToLeave) close()
  }, [asksToLeave, close])
  // What to do once the changes are discarded.
  const [next, setNext] = useState<ChangeStep & { refused?: NotSavedReason }>()
  const onPage =
    page?.item.kind === 'layout'
      ? ({ kind: 'layout', id: `saved:${id}` } as const)
      : ({ kind: 'combo', id: `saved/${id}` } as const)
  const change = usePageChange(onPage, page?.data, records, parameters, (step) => {
    if (!changed) return runStep(step)
    setNext(step)
    return undefined
  })
  // Closing the tab or reloading: the browser asks in its own words.
  useEffect(() => {
    if (!changed) return
    const ask = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', ask)
    return () => window.removeEventListener('beforeunload', ask)
  }, [changed])

  if (!page || !change) return <Navigate to="/library" replace />
  const { item, slots } = page
  // Until the table is read, the skills a slot can be given are not known.
  const data =
    !table && page.data.layout
      ? { ...page.data, layout: { ...page.data.layout, skills: undefined, onReadSkills: onReadAgain } }
      : page.data
  const { layout } = data
  const { name, characters } = item.data
  return (
    <PageWithTab
      {...data}
      change={change}
      kind={item.kind}
      from="library"
      shownRecords={page.records}
      characterIds={characters}
      onSeeStats={setWithItsStats}
      saving={{
        task: { kind: 'edit', item: item.kind, name, class: item.data.class, characters },
        characters: pickable(known),
        onSave: (values) => editSaved(id, values),
      }}
      editing={
        slots
          ? { kind: 'own', ...slots, startUnlocked }
          : layout
            ? {
                kind: 'ready-made',
                characters: pickable(known),
                // The page stays: its link now points at the copy.
                onSaveCopy: (values) => {
                  const result = copyLayout(layout.id, values, onPage.id)
                  if ('notSaved' in result) return result.notSaved
                  if (params.has('layout')) {
                    params.set('layout', `saved:${result.id}`)
                    navigate({ pathname, search: `?${params}` }, { replace: true, state: UNLOCKED })
                  }
                  return undefined
                },
              }
            : undefined
      }
      leaving={
        blocker.state === 'blocked'
          ? { onStay: blocker.reset, onDiscard: blocker.proceed }
          : next
            ? {
                refused: next.refused,
                onStay: () => setNext(undefined),
                onDiscard: () => {
                  // Saved first: when that fails, the changes stay.
                  const refused = next.write?.()
                  if (refused) return setNext({ ...next, refused })
                  discarded.current = true
                  slots?.onDiscard()
                  setNext(undefined)
                  next.go?.()
                },
              }
            : undefined
      }
    />
  )
}
