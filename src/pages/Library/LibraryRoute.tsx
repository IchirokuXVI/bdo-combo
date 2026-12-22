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
import { changePicked, checkPicked } from '../../data/applyLayout.ts'
import { CLASS_SPECS, CLASSES } from '../../data/classes.ts'
import { useCharacters } from '../../data/foundCharacters.ts'
import { sinceWhen } from '../../data/format.ts'
import {
  allowFolder,
  applyToGame,
  chooseFolder,
  closeDifference,
  gameCharacters,
  gameFace,
  readGame,
  retryFolder,
  useFolder,
  type FolderState,
} from '../../data/gameFolder.ts'
import type { Character } from '../../data/knownCharacters.ts'
import { keepSearch } from '../../data/lastSearch.ts'
import { lastSpacing } from '../../data/lastSpacing.ts'
import {
  createLayout,
  editSaved,
  nameCharacter,
  removeSaved,
  removeSavedCharacter,
} from '../../data/savedActions.ts'
import {
  cardsNameSkillNumbers,
  layoutToApply,
  libraryItems,
  numberClasses,
} from '../../data/savedItems.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { useSkillTable } from '../../data/skillVersions.ts'
import { useSaved } from '../../data/savedStore.ts'
import { useOpenBuilder } from '../Builder/useOpenBuilder.ts'
import { UNLOCKED } from '../Combo/openState.ts'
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
    character: characters.some(({ id, saved }) => saved && id === character) ? character : '',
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
  const folder = useFolder()
  const characters = useCharacters(records)
  // The table of every skill is large: only a card that names a skill number needs it.
  const { table } = useSkillTable(cardsNameSkillNumbers(records))
  // The icons of a card of such a class are in its tooltip data.
  const info = useSkillInfo(numberClasses(records))
  const items = useMemo(
    // `info` changes when tooltip data arrives: the items are worked out again with it.
    () => (info >= 0 ? libraryItems(records, characters, table) : []),
    [records, characters, table, info],
  )
  const filters = readFilters(params, characters)
  const builder = useOpenBuilder(records)
  const search = writeFilters(filters).toString()
  useEffect(() => keepSearch('library', search), [search])
  return (
    <LibraryPage
      items={items}
      unreadable={unreadable.length}
      characters={characters}
      classes={classes}
      classSpecs={CLASS_SPECS}
      filters={filters}
      // A filter replaces the address rather than adding a step to Back.
      onFiltersChange={(next) => setParams(writeFilters(next), { replace: true })}
      folder={{
        state: barState(folder),
        difference: folder.difference,
        unused: folder.unused,
        onCloseDifference: closeDifference,
        onChoose: chooseFolder,
        onConnectAgain: () => void (folder.kind === 'ask' ? allowFolder() : retryFolder()),
        readCharacters: gameCharacters,
        readFace: gameFace,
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
        // The browser's own screen, in the screen's pixels (decision 0041, row 4).
        startScreen: () => ({
          width: Math.round(window.screen.width * window.devicePixelRatio),
          height: Math.round(window.screen.height * window.devicePixelRatio),
          uiScale: 1,
        }),
        readGame,
        onApply: async (item, { character, account, ...choices }) => {
          const layout = layoutToApply(records, item.recordId)
          if (!layout) return { kind: 'refused', text: 'This item has no layout any more.' }
          const who = characters.find(({ id }) => id === character)
          return applyToGame({
            ...layout,
            choices,
            character: who && { account: who.account, number: who.number },
            account,
          })
        },
        onCheck: async (item, kind, file, choices) => {
          const layout = layoutToApply(records, item.recordId)
          return layout ? checkPicked(kind, file, layout, choices) : undefined
        },
        onChange: async (item, choices, files) => {
          const layout = layoutToApply(records, item.recordId)
          if (!layout) return { refused: 'This item has no layout any more.' }
          return changePicked(layout, choices, files)
        },
      }}
      onSaveCharacter={({ account, number }, values) =>
        nameCharacter({ account, number, ...values })
      }
      onRemoveCharacter={({ id }) => removeSavedCharacter(id)}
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
  )
}
