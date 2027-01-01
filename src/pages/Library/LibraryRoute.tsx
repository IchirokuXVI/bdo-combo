import { useEffect, useMemo } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import type { FolderBarState } from '../../components/FolderBar/FolderBar.tsx'
import {
  changesOf,
  earlierVersions,
  exportEverything,
  readBackup,
  restoreBackup,
} from '../../data/backups.ts'
import { applyingOf, startScreen } from '../../data/applying.ts'
import { CLASS_SPECS } from '../../data/classes.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { sinceWhen } from '../../data/format.ts'
import {
  allowFolder,
  chooseFolder,
  closeDifference,
  readGame,
  retryFolder,
  useFolder,
  type FolderState,
} from '../../data/gameFolder.ts'
import type { Character } from '../../data/knownCharacters.ts'
import { addressClass, keepClass, shownClass } from '../../data/lastClass.ts'
import { keepSearch } from '../../data/lastSearch.ts'
import { lastSpacing } from '../../data/lastSpacing.ts'
import {
  createLayout,
  editSaved,
  removeSaved,
} from '../../data/savedActions.ts'
import {
  cardsNameSkillNumbers,
  layoutToApply,
  libraryItems,
  numberClasses,
  numberSpecs,
} from '../../data/savedItems.ts'
import { useGameSkills } from '../../data/gameSkills.ts'
import { itemPath } from '../../data/browse.ts'
import { savedPageData } from '../../data/savedItems.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { useSkillTable } from '../../data/skillVersions.ts'
import { useSaved } from '../../data/savedStore.ts'
import { useParametersLater } from '../../data/useParameters.ts'
import { ConnectedStats } from '../../components/StatsDialog/ConnectedStats.tsx'
import { useOpenBuilder } from '../Builder/useOpenBuilder.ts'
import { UNLOCKED } from '../Combo/openState.ts'
import { useGameLayouts } from './useGameLayouts.ts'
import { LibraryPage, type LibraryFilters, type LibraryItem } from './LibraryPage.tsx'

/** Reads the filters from the address (`#/library?show=layouts&class=Ninja&spec=Succession&character=<id>`). */
function readFilters(params: URLSearchParams, characters: readonly Character[]): LibraryFilters {
  const show = params.get('show')
  const of = addressClass(params)
  const character = params.get('character') ?? ''
  return {
    of,
    show: show === 'combos' || show === 'layouts' ? show : 'all',
    character: characters.some(
      (one) => one.saved && one.id === character && (!of || one.classes.includes(of.class)),
    )
      ? character
      : '',
  }
}

/** Writes only what differs from the default, which is all classes. */
function writeFilters(filters: LibraryFilters): URLSearchParams {
  const params = new URLSearchParams(filters.of)
  if (filters.show !== 'all') params.set('show', filters.show)
  if (filters.character !== '') params.set('character', filters.character)
  return params
}

function barState({ kind, lastCopy, browserRefused }: FolderState): FolderBarState {
  return {
    kind,
    lastCopy: lastCopy && sinceWhen(lastCopy, new Date()),
    browserRefused,
  }
}

/**
 * The Library with the saved items, and its filters kept in the address, as
 * on Browse, and the copy in the game's folder. The only part that reads any
 * of them.
 */
export function LibraryRoute() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { records, unreadable } = useSaved()
  // The cards show no figure (app-screens.md, mock 4); the combo a layout is played with has them.
  const parameters = useParametersLater()
  const folder = useFolder()
  const characters = useCharacters(records)
  // The table of every skill is large: only a card that names a skill number needs it.
  const { table } = useSkillTable(cardsNameSkillNumbers(records))
  // The icons of a card of such a class are in its tooltip data.
  const info = useSkillInfo(numberClasses(records))
  // The times of a combo of such a class are in its game-file data.
  const times = useGameSkills(numberSpecs(records))
  const items = useMemo(
    // `info` and `times` change when data arrives: the items are worked out again with it.
    () => (info >= 0 && times >= 0 ? libraryItems(records, characters, table) : []),
    [records, characters, table, info, times],
  )
  const filters = readFilters(params, characters)
  // What asks for one class, such as Stats, has the one shown last while all are shown.
  const oneClass = shownClass(params)
  const builder = useOpenBuilder(records)
  const { game, readAgain } = useGameLayouts(
    folder.kind,
    records,
    characters,
    oneClass,
    (id) => navigate(itemPath('layout', id)),
  )
  const applying = ({ recordId }: LibraryItem) =>
    applyingOf(layoutToApply(records, recordId), characters)
  const search = writeFilters(filters).toString()
  useEffect(() => keepSearch('library', search), [search])
  const { class: name, spec } = oneClass
  useEffect(() => keepClass({ class: name, spec }), [name, spec])
  return (
    <>
      <LibraryPage
        items={items}
        layoutOf={({ recordId }) =>
          savedPageData(records, recordId, undefined, table, parameters)?.layout ?? undefined
        }
        game={game}
        unreadable={unreadable.length}
        characters={characters}
        classSpecs={CLASS_SPECS}
        filters={filters}
        oneClass={oneClass}
        // A filter replaces the address rather than adding a step to Back.
        onFiltersChange={(next) => setParams(writeFilters(next), { replace: true })}
        folder={{
          state: barState(folder),
          difference: folder.difference,
          unused: folder.unused,
          onCloseDifference: closeDifference,
          onChoose: chooseFolder,
          onConnectAgain: () => void (folder.kind === 'ask' ? allowFolder() : retryFolder()),
          readVersions: earlierVersions,
        }}
        backups={{
          onExport: exportEverything,
          onReadFile: readBackup,
          changesOf,
          onBringBack: (backup, { download }) =>
            restoreBackup(backup, { inFolder: folder.kind === 'connected', download }),
        }}
        applying={{
          startSpacing: lastSpacing,
          startScreen,
          readGame,
          onApply: async (item, ...args) => {
            const result = await applying(item).onApply(...args)
            // The layouts from the game show what was written.
            readAgain()
            return result
          },
          onCheck: (item, ...args) => applying(item).onCheck(...args),
          onChange: (item, ...args) => applying(item).onChange(...args),
        }}
        onGoToBrowse={() => navigate('/')}
        onEdit={(item, values) => editSaved(item.recordId, values)}
        onRemove={(item) => removeSaved(item.recordId)}
        newCombo={{
          unsaved: builder.unsaved,
          onOpen: (of) => builder.open({ ...of, seq: '', loop: false }),
        }}
        onCreateLayout={({ name, characters: chosen, of }) => {
          const result = createLayout({ name, characters: chosen, ...of! })
          if ('notSaved' in result) return result.notSaved
          navigate(`/saved/${result.id}?tab=layout`, { state: UNLOCKED })
          return undefined
        }}
      />
      <ConnectedStats of={oneClass} />
    </>
  )
}
