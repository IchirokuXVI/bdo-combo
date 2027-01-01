// The only code that writes to the disk. It is given the `bdo-combo-data`
// folder and nothing above it, so it cannot reach a game file (decision 0033,
// point 2). The names and the rules: specs/saved-data.md.
import { readRecord, type ReadResult, type SavedRecord } from './savedRecords.ts'
import {
  BEFORE_THIS_VERSION,
  olderRecord,
  readSnapshot,
  snapshotText,
  withOriginals,
  type Snapshot,
} from './snapshots.ts'

export type SnapshotKind = 'day' | 'replaced'

export type KeptSnapshot = Snapshot & { name: string; kind: SnapshotKind; at: Date }

export type FolderItems = {
  records: SavedRecord[]
  /** The same records as their files have them, maybe of an older version. */
  stored: unknown[]
  /** The ids of files a newer version of the app wrote: never touched. */
  newer: Set<string>
  /** The text of files that could not be read, or whose name is not the id inside, by name. */
  damaged: Map<string, string>
}

/** The newest snapshots kept, of each kind. */
const KEPT = 10

/** The records as older versions wrote them. It is no `SNAPSHOT_NAME`, so clearing old snapshots never removes it. */
const ORIGINALS = `${BEFORE_THIS_VERSION}.json`

const SNAPSHOT_NAME =
  /^(\d{4})-(\d{2})-(\d{2}) (\d{2})-(\d{2})-(\d{2})\.(\d{3}) (day|replaced)\.json$/

const two = (value: number) => String(value).padStart(2, '0')

/** `2026-12-19`, in the computer's own time. */
export const dayName = (at: Date) =>
  `${at.getFullYear()}-${two(at.getMonth() + 1)}-${two(at.getDate())}`

const snapshotName = (at: Date, kind: SnapshotKind) =>
  `${dayName(at)} ${two(at.getHours())}-${two(at.getMinutes())}-${two(at.getSeconds())}.${String(
    at.getMilliseconds(),
  ).padStart(3, '0')} ${kind}.json`

function readSnapshotName(name: string): { kind: SnapshotKind; at: Date } | undefined {
  const match = SNAPSHOT_NAME.exec(name)
  if (!match) return undefined
  const [year, month, day, hour, minute, second, ms] = match.slice(1, 8).map(Number)
  return {
    kind: match[8] as SnapshotKind,
    at: new Date(year, month - 1, day, hour, minute, second, ms),
  }
}

const isMissing = (error: unknown) => (error as Error)?.name === 'NotFoundError'

/** Writes a file and reads it back: a copy that is not there must not count as one. */
async function writeFile(folder: FileSystemDirectoryHandle, name: string, text: string) {
  const file = await folder.getFileHandle(name, { create: true })
  const stream = await file.createWritable()
  try {
    await stream.write(text)
    await stream.close()
  } catch (error) {
    await stream.abort().catch(() => {})
    throw error
  }
  if ((await (await file.getFile()).text()) !== text) throw new Error(`${name} was not written`)
}

export function dataFolder(folder: FileSystemDirectoryHandle) {
  const itemsFolder = () => folder.getDirectoryHandle('items', { create: true })
  const snapshotsFolder = () => folder.getDirectoryHandle('snapshots', { create: true })

  /** The app's own snapshots, newest first. Any other file is left out. */
  async function snapshotFiles() {
    const files: { name: string; kind: SnapshotKind; at: Date }[] = []
    for await (const name of (await snapshotsFolder()).keys()) {
      const read = readSnapshotName(name)
      if (read) files.push({ name, ...read })
    }
    return files.sort((a, b) => b.name.localeCompare(a.name))
  }

  async function keep(
    kind: SnapshotKind,
    records: readonly unknown[],
    now: Date,
    damaged?: ReadonlyMap<string, string>,
  ) {
    const before = await snapshotFiles()
    let at = now
    while (before.some(({ name }) => name === snapshotName(at, kind))) {
      at = new Date(at.getTime() + 1)
    }
    const to = await snapshotsFolder()
    await writeFile(to, snapshotName(at, kind), snapshotText(records, at, damaged))
    const old = (await snapshotFiles()).filter((file) => file.kind === kind).slice(KEPT)
    for (const { name } of old) await to.removeEntry(name)
  }

  async function readItems(): Promise<FolderItems> {
    const items: FolderItems = { records: [], stored: [], newer: new Set(), damaged: new Map() }
    for await (const [name, handle] of (await itemsFolder()).entries()) {
      if (handle.kind !== 'file' || !name.endsWith('.json')) continue
      const id = name.slice(0, -'.json'.length)
      const text = await (await (handle as FileSystemFileHandle).getFile()).text()
      const result = readRecord(text)
      if (result.ok && result.record.id === id) {
        items.records.push(result.record)
        items.stored.push(JSON.parse(text))
      } else if (!result.ok && result.reason === 'newer') items.newer.add(id)
      else items.damaged.set(id, text)
    }
    return items
  }

  /** The text of a file, or nothing when it is not there. */
  async function textOf(from: FileSystemDirectoryHandle, name: string): Promise<string | null> {
    try {
      return await (await (await from.getFileHandle(name)).getFile()).text()
    } catch (error) {
      if (isMissing(error)) return null
      throw error
    }
  }

  /** Before a file of an older version is written over: keeps it and every other one of the folder as they are. */
  async function keepOriginals(now: Date) {
    const from = await itemsFolder()
    const older: { id: string }[] = []
    for await (const name of from.keys()) {
      const record = name.endsWith('.json') && olderRecord(await textOf(from, name))
      if (record) older.push(record)
    }
    const to = await snapshotsFolder()
    const text = withOriginals(await textOf(to, ORIGINALS), older, now)
    if (text) await writeFile(to, ORIGINALS, text)
  }

  return {
    readItems,

    /** One item, or nothing when the folder does not have it. */
    async readItem(id: string): Promise<ReadResult | undefined> {
      const text = await textOf(await itemsFolder(), `${id}.json`)
      if (text === null) return undefined
      const result = readRecord(text)
      return result.ok && result.record.id !== id ? { ok: false, reason: 'damaged' } : result
    },

    async writeItem(record: SavedRecord) {
      const to = await itemsFolder()
      const name = `${record.id}.json`
      if (olderRecord(await textOf(to, name))) await keepOriginals(new Date())
      await writeFile(to, name, JSON.stringify(record, null, 1))
    },

    /** Before the first change of a day: everything the folder holds, as it is. */
    async keepDay(now: Date) {
      const today = dayName(now)
      const files = await snapshotFiles()
      if (files.some(({ name, kind }) => kind === 'day' && name.startsWith(today))) return
      await keep('day', (await readItems()).stored, now)
    },

    /** Versions that are about to be replaced. */
    async keepReplaced(
      records: readonly SavedRecord[],
      now: Date,
      damaged?: ReadonlyMap<string, string>,
    ) {
      await keep('replaced', records, now, damaged)
    },

    /** Every snapshot that can be read, newest first. */
    async readSnapshots(): Promise<KeptSnapshot[]> {
      const from = await snapshotsFolder()
      const kept: KeptSnapshot[] = []
      for (const file of await snapshotFiles()) {
        const text = await (await (await from.getFileHandle(file.name)).getFile()).text()
        const snapshot = readSnapshot(text)
        if (!('refused' in snapshot)) kept.push({ ...file, ...snapshot })
      }
      return kept
    },
  }
}

export type DataFolder = ReturnType<typeof dataFolder>
