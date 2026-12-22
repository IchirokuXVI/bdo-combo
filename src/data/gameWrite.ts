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
  /** `account gamevariable.xml`, or the character's number and the file's own name. */
  copyName: string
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
  /** A game file could not be written. `written`: those written before it. */
  | { kind: 'failed'; failed: string; written: readonly string[]; copy: string }

/** The newest folders of copies kept (decision 0041, row 8). */
const KEPT = 10

const COPY_NAME = /^\d{4}-\d{2}-\d{2} \d{2}-\d{2}-\d{2}$/

const two = (value: number) => String(value).padStart(2, '0')

/** `2026-12-22 21-14-05`, in the computer's own time. */
const copyName = (at: Date) =>
  `${dayName(at)} ${two(at.getHours())}-${two(at.getMinutes())}-${two(at.getSeconds())}`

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
  // Read back: a file that is not what was meant must not count as written.
  if ((await readGameFile(handle)).text !== text) throw new Error(`${handle.name} was not written`)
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

/**
 * Writes game files, each after a copy of what it held. Nothing is written
 * when a file changed since it was read, or when a copy could not be made
 * and read back. Only the app's own folders of copies are ever removed, the
 * oldest first, and only after a write that went well.
 */
export async function writeGameFiles(
  changes: readonly FileChange[],
  backups: FileSystemDirectoryHandle,
  now: Date,
): Promise<WriteResult> {
  for (const { file } of changes) {
    const again = await readGameFile(file.handle).catch(() => undefined)
    if (again?.text !== file.text || again.modified !== file.modified) return { kind: 'changed' }
  }

  let copy: string
  try {
    const { name, folder } = await newCopyFolder(backups, now)
    copy = name
    for (const { file, copyName: as } of changes) {
      await write(await folder.getFileHandle(as, { create: true }), file.text)
    }
  } catch {
    return { kind: 'no copy' }
  }

  const written: string[] = []
  for (const { file, text, what } of changes) {
    try {
      await write(file.handle, text)
    } catch {
      return { kind: 'failed', failed: what, written, copy }
    }
    written.push(what)
  }

  // Not being able to remove an old copy is no reason to call the write failed.
  try {
    const old = (await copyFolders(backups)).slice(0, -KEPT)
    for (const name of old) await backups.removeEntry(name, { recursive: true })
  } catch {
    // The old copies stay.
  }
  return { kind: 'written', copy }
}
