// One file with many records: what Export downloads, and the snapshots the
// app keeps in the game's folder. Also what happens when such a file comes
// back. The rules: specs/saved-data.md.
import {
  isLive,
  later,
  readRecord,
  same,
  type LiveRecord,
  type SavedRecord,
} from './savedRecords.ts'

const SNAPSHOT_FORMAT = 'bdo-combo-snapshot'
const SNAPSHOT_VERSION = 1

export type Snapshot = {
  records: SavedRecord[]
  /** How many of its records could not be read. */
  unreadable: number
}

/** `newer`: made by a newer version of the app. `other`: not a file of this app. */
export type SnapshotRefusal = 'newer' | 'other'

/**
 * The text of a snapshot. `damaged` holds the texts of entries that could not
 * be read and are about to be replaced, by id, so nothing is lost.
 */
export function snapshotText(
  records: readonly SavedRecord[],
  now: Date,
  damaged: ReadonlyMap<string, string> = new Map(),
): string {
  return JSON.stringify(
    {
      format: SNAPSHOT_FORMAT,
      version: SNAPSHOT_VERSION,
      createdAt: now.toISOString(),
      records,
      ...(damaged.size > 0 && { damaged: Object.fromEntries(damaged) }),
    },
    null,
    1,
  )
}

/** Reads a snapshot, or says why it cannot. One newer record refuses the whole file. */
export function readSnapshot(text: string): Snapshot | { refused: SnapshotRefusal } {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    return { refused: 'other' }
  }
  const { format, version, records } = (value ?? {}) as Record<string, unknown>
  if (format !== SNAPSHOT_FORMAT || !Number.isInteger(version)) return { refused: 'other' }
  if ((version as number) > SNAPSHOT_VERSION) return { refused: 'newer' }
  if (!Array.isArray(records)) return { refused: 'other' }
  const read = records.map((record) => readRecord(JSON.stringify(record)))
  if (read.some((one) => !one.ok && one.reason === 'newer')) return { refused: 'newer' }
  const good = read.flatMap((one) => (one.ok ? [one.record] : []))
  return { records: good, unreadable: read.length - good.length }
}

/** The records the user knows as items: they have a name. Links are not counted. */
export function namedRecords(records: readonly SavedRecord[]) {
  return records.filter((record) => isLive(record, 'combo', 'layout', 'character'))
}

export type BringingIn = {
  added: LiveRecord[]
  /** The file's versions of records that differ now. */
  changed: LiveRecord[]
  unchanged: LiveRecord[]
  /** The versions of now that `changed` takes the place of. */
  replaced: LiveRecord[]
  /** What to write: the added and the changed ones, with a new time. */
  toWrite: SavedRecord[]
}

const live = (record: SavedRecord): record is LiveRecord => record.deletedAt === undefined

/**
 * What importing a file or restoring a snapshot does: its version of each
 * item becomes the current one. Items it does not have stay, and its removals
 * are ignored (decision 0032, point 8).
 */
export function bringIn(
  current: readonly SavedRecord[],
  incoming: readonly SavedRecord[],
  now: Date,
): BringingIn {
  const result: BringingIn = { added: [], changed: [], unchanged: [], replaced: [], toWrite: [] }
  const here = new Map(current.map((record) => [record.id, record]))
  for (const record of incoming.filter(live)) {
    const mine = here.get(record.id)
    if (mine && live(mine)) {
      if (mine.kind === record.kind && same(mine.data, record.data)) {
        result.unchanged.push(record)
        continue
      }
      result.changed.push(record)
      result.replaced.push(mine)
    } else {
      result.added.push(record)
    }
    result.toWrite.push({ ...record, updatedAt: later(mine ?? record, now) })
  }
  return result
}
