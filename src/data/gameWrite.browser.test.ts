// Writing a game file, on the browser's private folder with made-up files:
// never a folder of the disk, and never a real game file. The rules:
// specs/applying-a-layout.md, "The write".
import { beforeEach, expect, test } from 'vitest'
import { readGameFile, writeGameFiles } from './gameWrite.ts'

let root: FileSystemDirectoryHandle
let backups: FileSystemDirectoryHandle

beforeEach(async () => {
  root = await navigator.storage.getDirectory()
  for await (const name of root.keys()) await root.removeEntry(name, { recursive: true })
  backups = await root.getDirectoryHandle('game-backups', { create: true })
})

// Not a real file: two lines in the form of format.md, with a byte that is not UTF-8.
const BEFORE = [0x3c, 0x41, 0x20, 0x4e, 0x3d, 0x22, 0xe9, 0x22, 0x2f, 0x3e, 0x0d, 0x0a]
const AFTER = [0x3c, 0x41, 0x20, 0x4e, 0x3d, 0x22, 0x31, 0x22, 0x2f, 0x3e, 0x0d, 0x0a]
const GAME_WROTE = [0x3c, 0x42, 0x2f, 0x3e, 0x0d, 0x0a]
const text = (bytes: readonly number[]) => String.fromCharCode(...bytes)

async function put(folder: FileSystemDirectoryHandle, name: string, bytes: readonly number[]) {
  const handle = await folder.getFileHandle(name, { create: true })
  const stream = await handle.createWritable()
  await stream.write(new Uint8Array(bytes))
  await stream.close()
  return handle
}
async function bytesOf(folder: FileSystemDirectoryHandle, name: string) {
  const file = await (await folder.getFileHandle(name)).getFile()
  return [...new Uint8Array(await file.arrayBuffer())]
}
async function names(folder: FileSystemDirectoryHandle) {
  const found: string[] = []
  for await (const name of folder.keys()) found.push(name)
  return found.sort()
}
const change = async (handle: FileSystemFileHandle) => ({
  file: await readGameFile(handle),
  text: text(AFTER),
  copyName: 'account 1000001 gamevariable.xml',
  home: 'UserCache\\1000001',
  what: "the account's file",
})
const night = new Date(2026, 11, 22, 21, 14, 5)

test('a file that changed since it was read is not written, and no copy is made', async () => {
  const handle = await put(root, 'gamevariable.xml', BEFORE)
  const planned = await change(handle)
  await put(root, 'gamevariable.xml', GAME_WROTE)
  expect(await writeGameFiles([planned], backups, night)).toEqual({ kind: 'changed' })
  expect(await bytesOf(root, 'gamevariable.xml')).toEqual(GAME_WROTE)
  expect(await names(backups)).toEqual([])
})

test('the copy holds the bytes the file had before the write', async () => {
  const handle = await put(root, 'gamevariable.xml', BEFORE)
  const result = await writeGameFiles([await change(handle)], backups, night)
  expect(result).toEqual({ kind: 'written', copy: '2026-12-22 21-14-05' })
  const copy = await backups.getDirectoryHandle('2026-12-22 21-14-05')
  expect(await bytesOf(copy, 'account 1000001 gamevariable.xml')).toEqual(BEFORE)
  expect(await bytesOf(root, 'gamevariable.xml')).toEqual(AFTER)
})

test('only the oldest copies are removed, and no other folder', async () => {
  const mine = 'my own copies'
  const old = Array.from({ length: 10 }, (_, i) => `2026-11-1${i} 10-00-00`)
  for (const name of [mine, ...old]) await backups.getDirectoryHandle(name, { create: true })
  const handle = await put(root, 'gamevariable.xml', BEFORE)
  await writeGameFiles([await change(handle)], backups, night)
  expect(await names(backups)).toEqual([...old.slice(1), '2026-12-22 21-14-05', mine].sort())
})

test('the copy of this write stays when the clock was set back and older names sort after it', async () => {
  const later = Array.from({ length: 10 }, (_, i) => `2027-01-1${i} 10-00-00`)
  for (const name of later) await backups.getDirectoryHandle(name, { create: true })
  const handle = await put(root, 'gamevariable.xml', BEFORE)
  await writeGameFiles([await change(handle)], backups, night)
  expect(await names(backups)).toEqual(['2026-12-22 21-14-05', ...later.slice(1)])
})
