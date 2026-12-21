// The connection to the game's settings folder (decision 0033): choosing it,
// remembering it, and its state, which the Library shows. The copying itself
// is in `folderCopy.ts`.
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
  isGameFolder,
  readCharacters,
  readFace,
  readKeys,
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
export const keptSnapshots = async (): Promise<KeptSnapshot[]> => (await openData()).readSnapshots()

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
