// Keeps the browser's records and the folder's the same (decision 0032,
// points 2, 6 and 7). Both functions run under the browser's lock, so two
// tabs do not do it at once.
import type { DataFolder } from './dataFolder.ts'
import { compareRecords, same, type SavedRecord } from './savedRecords.ts'
import type { SavedStore, WriteRefusal } from './savedStore.ts'
import { namedRecords } from './snapshots.ts'

/** What a comparison did, counted in combos, layouts and characters; links are not. */
export type Matched = {
  fromFolder: number
  toFolder: number
  /** Versions kept in a `replaced` snapshot that can be restored. */
  replaced: number
  /** Files in the folder that could not be used, and were left alone. */
  unused: number
}

/** The browser had no room for what came from the folder. */
export class BrowserRefused extends Error {
  reason: WriteRefusal
  constructor(reason: WriteRefusal) {
    super(`The browser refused: ${reason}`)
    this.reason = reason
  }
}

const locked = <T>(work: () => Promise<T>): Promise<T> =>
  navigator.locks.request('bdo-combo:folder', work) as Promise<T>

const counted = (records: readonly SavedRecord[]) =>
  records.filter((record) => record.kind !== 'link').length

function compare(store: SavedStore, folder: Awaited<ReturnType<DataFolder['readItems']>>) {
  const browser = store.readAgain()
  const { toBrowser, toFolder, replaced } = compareRecords(browser.records, folder.records)
  // What a newer version of the app wrote is not touched, on either side.
  const newer = new Set([
    ...folder.newer,
    ...browser.unreadable.filter(({ reason }) => reason === 'newer').map(({ id }) => id),
  ])
  const mayWrite = ({ id }: SavedRecord) => !newer.has(id)
  const result = {
    toBrowser: toBrowser.filter(mayWrite),
    toFolder: toFolder.filter(mayWrite),
    replaced,
  }
  const damaged = new Map<string, string>()
  for (const { id } of result.toFolder) {
    const text = folder.damaged.get(id)
    if (text !== undefined) damaged.set(id, text)
  }
  for (const { id } of result.toBrowser) {
    const entry = browser.unreadable.find((one) => one.id === id)
    if (entry) damaged.set(id, entry.text)
  }
  return { ...result, damaged }
}

async function match(store: SavedStore, folder: DataFolder, now: () => Date): Promise<Matched> {
  const items = await folder.readItems()
  let work = compare(store, items)
  for (;;) {
    if (work.toFolder.length > 0) await folder.keepDay(now())
    if (work.replaced.length > 0 || work.damaged.size > 0) {
      await folder.keepReplaced(work.replaced, now(), work.damaged)
    }
    // The user may have saved something while the snapshots were written.
    const again = compare(store, items)
    if (same([again.toBrowser, again.toFolder], [work.toBrowser, work.toFolder])) break
    work = again
  }
  if (work.toBrowser.length > 0) {
    const refused = store.write(work.toBrowser)
    if (refused) throw new BrowserRefused(refused)
  }
  for (const record of work.toFolder) await folder.writeItem(record)

  const written = new Set(work.toFolder.map(({ id }) => id))
  const unused = [...items.newer, ...items.damaged.keys()].filter((id) => !written.has(id))
  return {
    fromFolder: counted(work.toBrowser),
    toFolder: counted(work.toFolder),
    replaced: namedRecords(work.replaced).length,
    unused: unused.length,
  }
}

/** Compares the two sides and makes them the same. */
export function matchSides(
  store: SavedStore,
  folder: DataFolder,
  now = () => new Date(),
): Promise<Matched> {
  return locked(() => match(store, folder, now))
}

/** The version of a record before the user changed it, or nothing when it is new. */
export type Change = { id: string; before: SavedRecord | undefined }

/**
 * Copies what the user just changed. Where the folder has another version than
 * the one that was changed, another browser wrote it: then the two sides are
 * compared, and what that did is returned.
 */
export function copyChanges(
  store: SavedStore,
  folder: DataFolder,
  changes: readonly Change[],
  now = () => new Date(),
): Promise<Matched | undefined> {
  return locked(async () => {
    for (const { id, before } of changes) {
      const file = await folder.readItem(id)
      if (file && !(file.ok && before && same(file.record, before))) {
        return match(store, folder, now)
      }
    }
    await folder.keepDay(now())
    const { records } = store.readAgain()
    for (const { id } of changes) {
      const record = records.find((one) => one.id === id)
      if (record) await folder.writeItem(record)
    }
    return undefined
  })
}
