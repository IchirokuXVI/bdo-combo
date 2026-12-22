// The only code that writes a game file (decision 0033, point 2). It is given
// the handles of the files and of `bdo-combo-data\game-backups`, and writes
// nowhere else. The sequence: specs/applying-a-layout.md, "The write".
import { dayName } from './dataFolder.ts'
import { fromBytes, toBytes } from './gameFileText.ts'

/** A game file as it was read: its text, one character for each byte, and when it changed last. */
export type ReadGameFile = { handle: FileSystemFileHandle; text: string; modified: number }

export async function readGameFile(handle: FileSystemFileHandle): Promise<ReadGameFile> {
  const file = await handle.getFile()
  return {
    handle,
    text: fromBytes(new Uint8Array(await file.arrayBuffer())),
    modified: file.lastModified,
  }
}

/** One game file to write: as it was read, its new text, and the name of its copy. */
export type FileChange = {
  file: ReadGameFile
  /** The new text, one character for each byte. */
  text: string
  /** What it is, its number, then the file's own name: `account 1000001 gamevariable.xml`. */
  copyName: string
  /** Where the file is, for putting its copy back: `UserCache\1000001`. */
  home: string
  /** What the file is, for a message: "the account's file". */
  what: string
}

export type WriteResult =
  /** Every file was written. `copy`: the folder of the copies, in `game-backups`. */
  | { kind: 'written'; copy: string }
  /** A file is not as it was read. Nothing was written. */
  | { kind: 'changed' }
  /** The copies could not be made. No game file was written. */
  | { kind: 'no copy' }
  /**
   * A game file could not be written, or was written and could not be read
   * back as it was meant (`unchecked`). `written`: those written and checked
   * before it.
   */
  | {
      kind: 'failed'
      failed: string
      unchecked: boolean
      written: readonly string[]
      copy: string
      /** The copy of the file that failed, and where that file is, to put it back. */
      copyName: string
      home: string
    }

/** The newest folders of copies kept (decision 0041, row 8). */
const KEPT = 10

const COPY_NAME = /^\d{4}-\d{2}-\d{2} \d{2}-\d{2}-\d{2}$/

const two = (value: number) => String(value).padStart(2, '0')

/** `2026-12-22 21-14-05`, in the computer's own time. */
const copyName = (at: Date) =>
  `${dayName(at)} ${two(at.getHours())}-${two(at.getMinutes())}-${two(at.getSeconds())}`

/** The file was put in place, and reading it back failed or gave something else. */
class Unchecked extends Error {}

/**
 * Writes a file and reads it back. Throws `Unchecked` when the write went
 * through and the file is not known to hold what was meant; anything else
 * thrown means the file is as it was: the browser puts a file in place only
 * when all of it is written.
 */
async function write(handle: FileSystemFileHandle, text: string) {
  const bytes = toBytes(text)
  const stream = await handle.createWritable()
  try {
    await stream.write(bytes.buffer as ArrayBuffer)
    await stream.close()
  } catch (error) {
    await stream.abort().catch(() => {})
    throw error
  }
  const back = await readGameFile(handle).catch(() => undefined)
  if (back?.text !== text) throw new Unchecked(`${handle.name} could not be checked`)
}

async function copyFolders(backups: FileSystemDirectoryHandle): Promise<string[]> {
  const names: string[] = []
  for await (const [name, handle] of backups.entries()) {
    if (handle.kind === 'directory' && COPY_NAME.test(name)) names.push(name)
  }
  return names.sort()
}

/** A new folder for the copies, named for now; a second later when that one is there. */
async function newCopyFolder(backups: FileSystemDirectoryHandle, now: Date) {
  const taken = new Set(await copyFolders(backups))
  let at = now
  while (taken.has(copyName(at))) at = new Date(at.getTime() + 1000)
  const name = copyName(at)
  return { name, folder: await backups.getDirectoryHandle(name, { create: true }) }
}

/** One write at a time, in every tab: each gets a folder of copies of its own. */
const locked = <T>(work: () => Promise<T>): Promise<T> =>
  navigator.locks.request('bdo-combo:game-backups', work) as Promise<T>

/**
 * Writes game files, each after a copy of what it held. Nothing is written
 * when a file changed since it was read, or when a copy could not be made
 * and read back. Only folders named as a date and time are ever removed, the
 * oldest first, only after a write that went well, and never the copy of
 * that write.
 */
export function writeGameFiles(
  changes: readonly FileChange[],
  backups: FileSystemDirectoryHandle,
  now: Date,
): Promise<WriteResult> {
  // Under the lock the folder of the copies is always a new one, so a copy
  // that fails only ever removes a folder this write made.
  return locked(() => writeFiles(changes, backups, now))
}

async function writeFiles(
  changes: readonly FileChange[],
  backups: FileSystemDirectoryHandle,
  now: Date,
): Promise<WriteResult> {
  for (const { file } of changes) {
    const again = await readGameFile(file.handle).catch(() => undefined)
    if (again?.text !== file.text || again.modified !== file.modified) return { kind: 'changed' }
  }

  let copy: string | undefined
  try {
    const { name, folder } = await newCopyFolder(backups, now)
    copy = name
    for (const { file, copyName: as } of changes) {
      await write(await folder.getFileHandle(as, { create: true }), file.text)
    }
  } catch {
    // A copy that is not whole is not kept: it would count among the newest 10.
    if (copy) await backups.removeEntry(copy, { recursive: true }).catch(() => {})
    return { kind: 'no copy' }
  }

  const written: string[] = []
  for (const { file, text, what, copyName: as, home } of changes) {
    try {
      await write(file.handle, text)
    } catch (error) {
      const unchecked = error instanceof Unchecked
      return { kind: 'failed', failed: what, unchecked, written, copy, copyName: as, home }
    }
    written.push(what)
  }

  // Not being able to remove an old copy is no reason to call the write failed.
  try {
    // The copy of this write always stays, whatever its name sorts as: the
    // computer's clock may have been set back.
    const others = (await copyFolders(backups)).filter((name) => name !== copy)
    for (const name of others.slice(0, Math.max(0, others.length - (KEPT - 1)))) {
      await backups.removeEntry(name, { recursive: true })
    }
  } catch {
    // The old copies stay.
  }
  return { kind: 'written', copy }
}
