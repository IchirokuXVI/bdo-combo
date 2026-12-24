// The connection to the game's settings folder (decision 0033): choosing it,
// remembering it, and its state, which the Library shows. The copying itself
// is in `folderCopy.ts`, and the writing of a game file in `gameWrite.ts`. The
// folder's handle never leaves this module.
import { useSyncExternalStore } from 'react'
import { dataFolder, type DataFolder, type KeptSnapshot } from './dataFolder.ts'
import {
  BrowserRefused,
  copyChanges,
  matchSides,
  type Change,
  type Matched,
} from './folderCopy.ts'
import { findClass, loadSkillClasses } from './characterClass.ts'
import { keepFound } from './foundCharacters.ts'
import {
  readPlaces,
  readScreen,
  type GameLayout,
  type GamePlace,
  type Screen,
} from './accountFile.ts'
import { newTexts, type ApplyChoices, type ApplyLayout } from './applyLayout.ts'
import {
  readGameFile,
  writeGameFiles,
  type FileChange,
  type ReadGameFile,
  type WriteResult,
} from './gameWrite.ts'
import {
  accountFiles,
  characterFiles,
  gameOption,
  isGameFolder,
  readCharacters,
  readCharacterSlots,
  readFace,
  readKeys,
  readSlotKeys,
  type GameCharacter,
} from './gameCharacters.ts'
import type { FoundCharacter } from './knownCharacters.ts'
import { recall, remember } from './remembered.ts'
import type { SavedRecord } from './savedRecords.ts'
import { saved } from './savedStore.ts'

export type FolderState = {
  /**
   * `checking`: the app has just opened and compares the two sides. `none`:
   * this browser cannot do it. `off`: not connected. `ask`: the browser wants
   * a press before it gives access again. `failed`: the last copy failed.
   */
  kind: 'checking' | 'none' | 'off' | 'ask' | 'connected' | 'failed'
  /** When the two sides were last known to be the same. */
  lastCopy?: Date
  /** Why it failed, when it was the browser that had no room for the folder's items. */
  browserRefused?: boolean
  /** What the comparisons did, until the user closes the message. */
  difference?: Omit<Matched, 'unused'>
  /** Files in the folder that could not be used. */
  unused: number
}

export type ChooseResult =
  | { kind: 'connected' | 'cancelled' | 'failed' }
  /** `inside`: it is one of the folders inside the right one. */
  | { kind: 'wrong'; name: string; inside: boolean }

const DATA_FOLDER = 'bdo-combo-data'

let state: FolderState = { kind: 'checking', unused: 0 }
let game: FileSystemDirectoryHandle | undefined
const listeners = new Set<() => void>()

function change(next: Partial<FolderState>) {
  state = { ...state, ...next }
  for (const listener of listeners) listener()
}

async function openData(): Promise<DataFolder> {
  return dataFolder(await game!.getDirectoryHandle(DATA_FOLDER, { create: true }))
}

async function isAllowed(folder: FileSystemDirectoryHandle) {
  return (await folder.queryPermission({ mode: 'readwrite' })) === 'granted'
}

function add(before: FolderState['difference'], matched: Matched) {
  const { fromFolder, toFolder, replaced } = matched
  if (fromFolder + toFolder + replaced === 0) return before
  return {
    fromFolder: fromFolder + (before?.fromFolder ?? 0),
    toFolder: toFolder + (before?.toFolder ?? 0),
    replaced: replaced + (before?.replaced ?? 0),
  }
}

async function fail(error: unknown) {
  // Access can be taken back at any time, in the browser's site settings.
  const allowed = await isAllowed(game!).catch(() => false)
  change({
    kind: allowed ? 'failed' : 'ask',
    browserRefused: error instanceof BrowserRefused,
  })
}

/** Runs a copy and puts how it went in the state. */
async function attempt(copy: (folder: DataFolder) => Promise<Matched | undefined>) {
  try {
    const matched = await copy(await openData())
    const lastCopy = new Date()
    change({
      kind: 'connected',
      lastCopy,
      browserRefused: false,
      ...(matched && {
        unused: matched.unused,
        difference: add(state.difference, matched),
      }),
    })
    void remember('lastCopy', lastCopy)
  } catch (error) {
    await fail(error)
  }
}

/** Compares the two sides. A folder that is no longer the game's counts as not connected. */
async function compare() {
  const found = await isGameFolder(game!).catch(() => false)
  if (found) {
    await attempt((folder) => matchSides(saved, folder))
    // So a character can be picked before Characters was ever opened.
    void gameCharacters().catch(() => {})
  } else change({ kind: (await isAllowed(game!).catch(() => false)) ? 'off' : 'ask' })
}

let last: Promise<void> = Promise.resolve()

/** One copy after the other, so each one sees how the one before it went. */
function queue(work: () => Promise<void>): Promise<void> {
  last = last.then(work)
  return last
}

export const retryFolder = () => queue(compare)

let started = false

/** Called once, when the app opens. */
export async function startFolder() {
  if (started) return
  started = true
  if (!window.showDirectoryPicker) return change({ kind: 'none' })
  game = await recall<FileSystemDirectoryHandle>('folder')
  if (!game) return change({ kind: 'off' })
  change({ lastCopy: await recall<Date>('lastCopy') })
  if (await isAllowed(game).catch(() => false)) await retryFolder()
  else change({ kind: 'ask' })
}

/** Opens the browser's folder window. Only after a press: the browser asks for one. */
export async function chooseFolder(): Promise<ChooseResult> {
  let chosen: FileSystemDirectoryHandle
  try {
    chosen = await window.showDirectoryPicker!({
      id: 'bdo-combo',
      mode: 'readwrite',
      startIn: 'documents',
    })
  } catch (error) {
    return { kind: (error as Error)?.name === 'AbortError' ? 'cancelled' : 'failed' }
  }
  try {
    if (!(await isGameFolder(chosen))) {
      const inside = ['usercache', 'facetexture', DATA_FOLDER].includes(chosen.name.toLowerCase())
      return { kind: 'wrong', name: chosen.name, inside }
    }
  } catch {
    return { kind: 'failed' }
  }
  game = chosen
  void remember('folder', chosen)
  change({ kind: 'checking' })
  void retryFolder()
  return { kind: 'connected' }
}

/** Asks the browser for access again. Only after a press. */
export async function allowFolder() {
  const answer = await game!.requestPermission({ mode: 'readwrite' }).catch(() => 'denied')
  if (answer === 'granted') await retryFolder()
}

export const closeDifference = () => change({ difference: undefined })

/** Copies what was just saved in the browser. After a failed copy, everything is compared. */
export function copyToFolder(changes: readonly Change[]) {
  void queue(async () => {
    if (state.kind === 'connected') await attempt((folder) => copyChanges(saved, folder, changes))
    else if (state.kind === 'failed') await compare()
  })
}

/** Keeps versions that are about to be replaced; false when it could not. */
export async function keepInFolder(records: readonly SavedRecord[]): Promise<boolean> {
  try {
    await (await openData()).keepReplaced(records, new Date())
    return true
  } catch (error) {
    await fail(error)
    return false
  }
}

/**
 * Every character of the folder, with the class and spec its placed skills
 * tell (decision 0038). Worked out again at each read, and kept as the last
 * result.
 */
export async function gameCharacters(): Promise<FoundCharacter[]> {
  const [characters, table] = await Promise.all([readCharacters(game!), loadSkillClasses()])
  const found = characters.map(({ skills, ...character }) => ({
    ...character,
    ...findClass(skills, table),
  }))
  keepFound(found)
  return found
}
export const gameFace = (number: string) => readFace(game!, number)
export const gameKeys = (character: GameCharacter) => readKeys(game!, character)
/** The quick slot keys of one character, for Import my keybinds. It reads and never writes. */
export const gameSlotKeys = (character: GameCharacter) => readSlotKeys(game!, character)
/** What one character has in its slots, for the layouts from the game. It never writes. */
export const gameSlots = (character: GameCharacter) => readCharacterSlots(game!, character)

/** The layouts of one account, or why its file cannot be used. */
export type AccountLayouts = {
  account: string
  layouts: Record<GameLayout, GamePlace[]> | { refused: string }
}

/**
 * The layouts of each account, the one played last first (decision 0054). It
 * never writes, and what Apply layout read stays as it was.
 */
export async function gameLayouts(): Promise<AccountLayouts[]> {
  const option = await gameOption(game!)
  const screen = option === undefined ? undefined : readScreen(option)
  const accounts = [...(await readAccounts())].sort(([, a], [, b]) => b.modified - a.modified)
  return accounts.map(([account, { text }]) => ({
    account,
    layouts: screen
      ? readPlaces(text, screen)
      : { refused: 'GameOption.txt does not say the size of the screen.' },
  }))
}

export const keptSnapshots = async (): Promise<KeptSnapshot[]> => (await openData()).readSnapshots()

// ------------------------------------------------------ applying a layout

const BACKUPS_FOLDER = 'game-backups'

/** Where the copies of the game's files are, as a message names it. */
export const copyPath = (copy: string) => `${DATA_FOLDER}\\${BACKUPS_FOLDER}\\${copy}`

/**
 * The account files as they were when the Apply layout dialog opened. A
 * write refuses when one changed since then: the game writes its account
 * file when it closes (decision 0033, point 4).
 */
let accountsRead: Map<string, ReadGameFile> | undefined

async function readAccounts() {
  const read = new Map<string, ReadGameFile>()
  for (const [account, handle] of await accountFiles(game!)) {
    read.set(account, await readGameFile(handle))
  }
  return read
}

/** What the Apply layout dialog needs of the game's folder. */
export type GameRead = {
  /** The game's screen from `GameOption.txt`; none when it has no size. */
  screen?: Screen
  /** The numbers of the accounts that have a settings file, the one played last first. */
  accounts: readonly string[]
}

/**
 * Called when the Apply layout dialog opens: reads the account files, to
 * compare them before a write, and the game's screen.
 */
export async function readGame(): Promise<GameRead> {
  accountsRead = undefined
  accountsRead = await readAccounts()
  const option = await gameOption(game!)
  return {
    screen: option === undefined ? undefined : readScreen(option),
    // The game writes the account's file when it closes.
    accounts: [...accountsRead].sort(([, a], [, b]) => b.modified - a.modified).map(([number]) => number),
  }
}

export type ApplyRequest = ApplyLayout & {
  choices: ApplyChoices
  /** Whose slots and keys are written, when a choice asks for them. */
  character?: GameCharacter
  /** Whose layout is written, when no character says it and the folder has several accounts. */
  account?: string
}

export type Applied =
  /** `account`: whose files were written. `copy`: the folder of the copies, as `copyPath` gives it. */
  | { kind: 'applied'; account: string; copy: string }
  /** The files already hold all of it. Nothing was written. */
  | { kind: 'same'; account: string }
  /** A check refused, with the reason. Nothing was written. */
  | { kind: 'refused'; text: string }
  | Exclude<WriteResult, { kind: 'written' }>

const isAsRead = async (file: ReadGameFile) => {
  const again = await readGameFile(file.handle)
  return again.text === file.text && again.modified === file.modified
}

async function apply(request: ApplyRequest): Promise<Applied> {
  const { layout, skills, choices, character } = request
  const accounts = accountsRead ?? (await readAccounts())
  // The character's account; else the one the user chose; else the only one.
  // The app never guesses between several (decision 0041, row 22).
  const number =
    character?.account ?? request.account ?? (accounts.size === 1 ? [...accounts.keys()][0] : undefined)
  if (number === undefined) {
    return {
      kind: 'refused',
      text:
        accounts.size === 0
          ? "The game's folder has no account with a settings file."
          : 'Choose an account first.',
    }
  }
  const account = accounts.get(number)
  if (!account) {
    return {
      kind: 'refused',
      text: `The file of account ${number} was not found in the game's folder.`,
    }
  }

  let own: ReadGameFile | undefined
  if (choices.cooldown || choices.quick) {
    if (!character) return { kind: 'refused', text: 'Choose a character first.' }
    const found = await characterFiles(game!, character)
    if (found.length !== 1) {
      const text =
        found.length === 0
          ? "The file of this character was not found in the game's folder."
          : `This character has ${found.length} files in the game's folder. The app writes only when there is one.`
      return { kind: 'refused', text }
    }
    own = await readGameFile(found[0])
  }

  const texts = newTexts({ layout, skills }, choices, {
    account: account.text,
    character: own?.text,
  })
  if ('refused' in texts) return { kind: 'refused', text: texts.refused }

  const changes: FileChange[] = []
  if (texts.account !== account.text) {
    changes.push({
      file: account,
      text: texts.account,
      copyName: `account ${number} ${account.handle.name}`,
      home: `UserCache\\${number}`,
      what: "the account's file",
    })
  }
  if (own && character && texts.character !== undefined && texts.character !== own.text) {
    changes.push({
      file: own,
      text: texts.character,
      copyName: `character ${character.number} ${own.handle.name}`,
      home: `the folder of character ${character.number}, inside UserCache\\${character.account}`,
      what: "the character's file",
    })
  }
  if (changes.length === 0) {
    return (await isAsRead(account)) ? { kind: 'same', account: number } : { kind: 'changed' }
  }
  // A file with nothing to write is compared too: all of it was worked out from what was read.
  if (changes.length === 1 && own && !(await isAsRead(changes[0].file === own ? account : own))) {
    return { kind: 'changed' }
  }

  const data = await game!.getDirectoryHandle(DATA_FOLDER, { create: true })
  const backups = await data.getDirectoryHandle(BACKUPS_FOLDER, { create: true })
  const result = await writeGameFiles(changes, backups, new Date())
  if (result.kind === 'written') {
    return { kind: 'applied', account: number, copy: copyPath(result.copy) }
  }
  return result.kind === 'failed' ? { ...result, copy: copyPath(result.copy) } : result
}

/**
 * Writes a layout into the game's files: read, work out, read again and
 * refuse if a file changed, copy, write (specs/applying-a-layout.md, "The
 * write"). Called only by the Apply layout action. After it, the files are
 * read anew for the next write.
 */
export async function applyToGame(request: ApplyRequest): Promise<Applied> {
  try {
    return await apply(request)
  } catch {
    return { kind: 'refused', text: "The game's folder could not be read. Nothing was written." }
  } finally {
    accountsRead = undefined
  }
}

/** The state of the folder, drawn again whenever it changes. */
export function useFolder(): FolderState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => state,
  )
}
