import { useEffect, useMemo, useState } from 'react'
import type { GameLayoutItem } from '../../components/GameLayouts/GameLayouts.tsx'
import type { SaveClass, SaveValues } from '../../components/SaveDialog/SaveDialog.tsx'
import { gameLayoutName, type GameLayout } from '../../data/accountFile.ts'
import type { CharacterSlots } from '../../data/characterFile.ts'
import { characterLabel } from '../../data/characterGroups.ts'
import { CLASS_SPECS } from '../../data/classes.ts'
import {
  gameCharacters,
  gameFace,
  gameLayouts,
  gameSlots as readSlotsOf,
  type AccountLayouts,
  type FolderState,
} from '../../data/gameFolder.ts'
import { gameCopy, gameSlots, knownLayout, readyMadeCopy } from '../../data/gameLayouts.ts'
import { copyWords, gameDifferences, spacingWords } from '../../data/gameTexts.ts'
import type { Character } from '../../data/knownCharacters.ts'
import { useLibraryCharacter } from '../../data/libraryCharacter.ts'
import { saveGameLayout } from '../../data/savedActions.ts'
import { everyFile } from '../../data/savedItems.ts'
import type { SavedRecord } from '../../data/savedRecords.ts'
import { loadedSkillInfo, useSkillInfo, type ClassInfo } from '../../data/skillInfo.ts'
import { useSkillTable } from '../../data/skillVersions.ts'
import type { LibraryGame } from './LibraryPage.tsx'

const LAYOUT_IDS: readonly GameLayout[] = ['general', 'preset1', 'preset2', 'preset3']
const NO_CLASSES: readonly string[] = []

/** What the folder holds: each account's layouts, and the numbers of its characters. */
type Read = {
  accounts: readonly AccountLayouts[]
  characters: readonly { account: string; number: string }[]
}

/** The slots of one character, or `failed`. */
type ReadSlots = { number: string; slots: CharacterSlots | 'failed' }

/**
 * The layouts of the game's folder for the Library, read while the folder is
 * connected and none otherwise (decision 0054). It only reads the game's
 * files; saving one writes a record. `ofPage` is the class and spec the
 * Library shows, and `onOpen` opens a page by the id of a layout.
 */
export function useGameLayouts(
  folder: FolderState['kind'],
  records: readonly SavedRecord[],
  characters: readonly Character[],
  ofPage: SaveClass,
  onOpen: (layoutId: string) => void,
): { game: LibraryGame | undefined; readAgain: () => void } {
  const connected = folder === 'connected'
  const [read, setRead] = useState<Read | 'reading' | 'failed'>('reading')
  // Counts the readings, so asking again starts a new one.
  const [reading, setReading] = useState(0)
  useEffect(() => {
    if (!connected) return
    let gone = false
    Promise.all([gameLayouts(), gameCharacters()]).then(
      ([accounts, found]) => {
        if (!gone) setRead(accounts.length > 0 ? { accounts, characters: found } : 'failed')
      },
      () => {
        if (!gone) setRead('failed')
      },
    )
    return () => {
      gone = true
    }
  }, [connected, reading])
  const readAgain = () => setReading((count) => count + 1)

  const kept = useLibraryCharacter()
  const [chosenAccount, setAccount] = useState<string>()
  const all = typeof read === 'string' ? undefined : read
  const accountOf = (number: string | undefined) =>
    all?.characters.find((one) => one.number === number)?.account
  // The one the user chose, else the one of the kept character, else the one played last.
  const account =
    all?.accounts.find((one) => one.account === chosenAccount) ??
    all?.accounts.find((one) => one.account === accountOf(kept.chosen)) ??
    all?.accounts[0]
  const listed = useMemo(
    () =>
      (all?.characters ?? [])
        .filter((one) => one.account === account?.account)
        .flatMap(({ number }) => characters.find((one) => one.number === number) ?? []),
    [all, account, characters],
  )
  const only = listed.length === 1 ? listed[0].number : undefined
  const chosen =
    kept.chosen === '' || listed.some(({ number }) => number === kept.chosen) ? kept.chosen : only

  // The slots of the character chosen now, or of the one before while they are read.
  const [slotsRead, setSlotsRead] = useState<ReadSlots>()
  const number = chosen || undefined
  const owner = accountOf(number)
  useEffect(() => {
    if (!connected || number === undefined || owner === undefined) return
    let gone = false
    const show = (slots: ReadSlots['slots']) => {
      if (!gone) setSlotsRead({ number, slots })
    }
    readSlotsOf({ account: owner, number }).then(show, () => show('failed'))
    return () => {
      gone = true
    }
  }, [connected, number, owner, reading])

  const shown = number === undefined ? undefined : slotsRead
  const character = shown && characters.find((one) => one.number === shown.number)
  const slots = shown && shown.slots !== 'failed' ? shown.slots : undefined
  const classes = character?.classes ?? NO_CLASSES
  const loaded = useSkillInfo(classes)
  const { table, onReadAgain: tableFailed } = useSkillTable(number !== undefined)
  const data = useMemo(() => {
    // `loaded` changes when a class's data arrives.
    const info: ClassInfo | undefined =
      loaded >= 0
        ? Object.assign({}, ...classes.map((name) => loadedSkillInfo(name) ?? {}))
        : undefined
    return { info, table }
  }, [classes, loaded, table])

  const of: SaveClass | undefined = useMemo(
    () =>
      character?.spec && character.classes.length === 1
        ? { class: character.classes[0], spec: character.spec }
        : undefined,
    [character],
  )
  const places = account && !('refused' in account.layouts) ? account.layouts : undefined
  const found = useMemo(() => {
    if (!places) return undefined
    const { layouts } = everyFile(records).layoutsFile
    return LAYOUT_IDS.map((id) => ({
      id,
      places: places[id],
      drawn: gameSlots(places[id], slots, of, data),
      known: knownLayout(places[id], slots, layouts, data),
    }))
  }, [places, records, slots, of, data])

  if (!connected) return { game: undefined, readAgain }

  const items = found?.map(
    ({ id, drawn, known }): GameLayoutItem => ({
      id,
      name: gameLayoutName(id),
      inUse: id === 'general',
      slots: drawn,
      known: known && {
        name: known.layout.name,
        saved: known.saved,
        others: known.others,
        extra: known.extra,
      },
      nothingToSave:
        slots !== undefined && known?.saved === true && known.others + known.extra === 0,
    }),
  )
  const waiting =
    read === 'reading' || (number !== undefined && (!shown || (!table && !tableFailed)))
  const refused = account && 'refused' in account.layouts ? account.layouts.refused : undefined

  const layoutOf = (item: GameLayoutItem) => found!.find(({ id }) => id === item.id)!
  /** Whether saving it saves a copy of the ready-made layout it is: nothing of the character is lost. */
  const isCopy = ({ known }: ReturnType<typeof layoutOf>) =>
    known !== undefined && !known.saved && known.others + known.extra === 0

  const game: LibraryGame = {
    layouts: waiting ? 'reading' : (items ?? { failed: refused }),
    onReadAgain: () => {
      if (!items) setRead('reading')
      readAgain()
    },
    account:
      all && all.accounts.length > 1
        ? {
            accounts: all.accounts.map((one) => one.account),
            chosen: account!.account,
            onChoose: setAccount,
          }
        : undefined,
    character: {
      characters: listed,
      chosen,
      onChoose: (next) => {
        // The same one again: its file is read again.
        if (next === chosen) readAgain()
        kept.onChoose(next)
      },
      failed: shown?.slots === 'failed',
      readFace: gameFace,
    },
    onOpen: (item) => onOpen(layoutOf(item).known!.layout.id),
    taskOf: (item) => {
      const one = layoutOf(item)
      const { known } = one
      const who = character && slots ? { character, slots } : undefined
      const name = who && characterLabel(who.character)
      const fits = ({ class: className, spec }: SaveClass) =>
        classes.includes(className) && (!character?.spec || character.spec === spec)
      const possible = classes.length > 0 ? CLASS_SPECS.filter(fits) : CLASS_SPECS
      const differences = known
        ? gameDifferences(known, name).map((sentence) => `${sentence}.`)
        : []
      const exact = isCopy(one)
      return {
        kind: 'from game',
        layout: item.name,
        slots: one.places.length,
        known: known && {
          title: known.saved
            ? 'These places are already in your Library.'
            : 'This layout is already in the app.',
          text: exact
            ? `It is the ready-made layout "${known.layout.name}"${spacingWords(known.spacing)}. It is not in your Library.`
            : [
                `${known.saved ? '' : 'The ready-made layout '}"${known.layout.name}" has the same places.`,
                ...differences,
              ].join(' '),
          onOpen: () => onOpen(known.layout.id),
        },
        copyOf: exact ? { name: known!.layout.name, class: known!.layout.class } : undefined,
        character: who && {
          id: who.character.id,
          name: name!,
          classes: possible,
          help: (chosenOf) =>
            copyWords(
              gameCopy(one.places, chosenOf ?? possible[0], who.slots, data),
              chosenOf && `${chosenOf.class}, ${chosenOf.spec}`,
            ),
        },
        classes: CLASS_SPECS,
        start:
          of ??
          CLASS_SPECS.find((spec) =>
            classes.length === 1
              ? fits(spec)
              : spec.class === ofPage.class && spec.spec === ofPage.spec,
          ),
      }
    },
    onSave: (item, { name, characters: users, of: savedOf, part }: SaveValues) => {
      const one = layoutOf(item)
      const layout = isCopy(one)
        ? { copy: readyMadeCopy(one.known!, slots, data) }
        : {
            own: {
              ...savedOf!,
              ...gameCopy(one.places, savedOf!, part === 'skills' ? slots : undefined, data).slots,
            },
          }
      return saveGameLayout(layout, { name, characters: users })
    },
    onOpenSaved: (recordId) => onOpen(`saved:${recordId}`),
  }
  return { game, readAgain }
}
