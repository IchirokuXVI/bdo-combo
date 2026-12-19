// Where saved records are kept in the browser (decision 0032, point 1): one
// local storage entry per record, so two tabs saving different items do not
// overwrite each other.
import { useSyncExternalStore } from 'react'
import { readRecord, type SavedRecord } from './savedRecords.ts'

/** All sites under the same address share one storage (decision 0032, point 11). */
const PREFIX = 'bdo-combo:item:'

/** An entry the check refused, with its text as it is. */
export type Unreadable = { id: string; reason: 'newer' | 'damaged'; text: string }

export type SavedSnapshot = {
  records: readonly SavedRecord[]
  /** Entries the check refused. They are kept as they are. */
  unreadable: readonly Unreadable[]
}

/** `full`: no room left. `off`: the browser keeps nothing for this site. */
export type WriteRefusal = 'full' | 'off'

const EMPTY: SavedSnapshot = { records: [], unreadable: [] }

/**
 * The records in a storage. `storage` is a function because a browser with
 * storage turned off throws when it is only looked at.
 */
export function savedStore(storage: () => Storage) {
  let snapshot: SavedSnapshot | undefined
  const listeners = new Set<() => void>()

  function load(): SavedSnapshot {
    try {
      const from = storage()
      const records: SavedRecord[] = []
      const unreadable: Unreadable[] = []
      for (let i = 0; i < from.length; i++) {
        const key = from.key(i)
        if (!key?.startsWith(PREFIX)) continue
        const id = key.slice(PREFIX.length)
        const text = from.getItem(key) ?? ''
        const result = readRecord(text)
        if (result.ok && id === result.record.id) records.push(result.record)
        else unreadable.push({ id, reason: result.ok ? 'damaged' : result.reason, text })
      }
      return { records, unreadable }
    } catch {
      return EMPTY
    }
  }

  function reload() {
    snapshot = load()
    for (const listener of listeners) listener()
  }

  function onStorage(event: StorageEvent) {
    // No key: another tab cleared the whole storage.
    if (event.key === null || event.key.startsWith(PREFIX)) reload()
  }

  return {
    read: (): SavedSnapshot => (snapshot ??= load()),

    /** What is in the storage now, also when another tab's change was not announced yet. */
    readAgain: (): SavedSnapshot => (snapshot = load()),

    /** Calls `listener` after every change, also one made in another tab. */
    subscribe(listener: () => void) {
      if (listeners.size === 0) {
        window.addEventListener('storage', onStorage)
        // What changed while nobody was listening.
        snapshot = undefined
      }
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
        if (listeners.size === 0) window.removeEventListener('storage', onStorage)
      }
    },

    /** Writes every record, or none of them and says why. */
    write(records: readonly SavedRecord[]): WriteRefusal | undefined {
      const before: [key: string, text: string | null][] = []
      let refusal: WriteRefusal | undefined
      try {
        const to = storage()
        try {
          for (const record of records) {
            const key = PREFIX + record.id
            const old = to.getItem(key)
            to.setItem(key, JSON.stringify(record))
            before.push([key, old])
          }
        } catch (error) {
          // First what was added goes, so there is room for what was there.
          for (const [key] of before) to.removeItem(key)
          for (const [key, old] of before) if (old !== null) to.setItem(key, old)
          throw error
        }
      } catch (error) {
        refusal = (error as Error)?.name === 'QuotaExceededError' ? 'full' : 'off'
      }
      reload()
      return refusal
    },
  }
}

export type SavedStore = ReturnType<typeof savedStore>

/** The app's saved records. */
export const saved = savedStore(() => window.localStorage)

/** The saved records, drawn again whenever they change, in this tab or another. */
export function useSaved(): SavedSnapshot {
  return useSyncExternalStore(saved.subscribe, saved.read)
}
