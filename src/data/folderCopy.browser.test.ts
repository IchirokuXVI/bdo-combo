// The copy in the game's folder, on the browser's private folder: the same
// kind of folder, never one of the disk's. The rules: specs/saved-data.md.
import { beforeEach, expect, test } from 'vitest'
import { dataFolder } from './dataFolder.ts'
import { copyChanges, matchSides } from './folderCopy.ts'
import { changeItem, newLayout, type SavedRecord } from './savedRecords.ts'
import { savedStore } from './savedStore.ts'
import version1 from './transformers/samples/version-1.json?raw'

const store = savedStore(() => window.localStorage)
let disk: FileSystemDirectoryHandle

beforeEach(async () => {
  window.localStorage.clear()
  store.readAgain()
  const root = await navigator.storage.getDirectory()
  for await (const name of root.keys()) await root.removeEntry(name, { recursive: true })
  disk = await root.getDirectoryHandle('bdo-combo-data', { create: true })
})

let ids = 0
const layout = (name: string) =>
  newLayout(
    { name, class: 'Ninja', spec: 'Succession', characters: [] },
    { now: new Date('2026-12-18T10:00:00.000Z'), newId: () => `layout-${++ids}` },
  )
const rename = (item: SavedRecord, name: string, time: string) =>
  changeItem(item as ReturnType<typeof layout>, { name, characters: [] }, new Date(time))

async function put(folder: 'items' | 'snapshots', name: string, text: string) {
  const to = await disk.getDirectoryHandle(folder, { create: true })
  const stream = await (await to.getFileHandle(name, { create: true })).createWritable()
  await stream.write(text)
  await stream.close()
}
async function read(folder: 'items' | 'snapshots', name: string) {
  const from = await disk.getDirectoryHandle(folder, { create: true })
  return (await (await from.getFileHandle(name)).getFile()).text()
}
async function names(folder: 'items' | 'snapshots') {
  const found: string[] = []
  for await (const name of (await disk.getDirectoryHandle(folder, { create: true })).keys()) {
    found.push(name)
  }
  return found.sort()
}
const noon = () => new Date(2026, 11, 19, 12)

test('an item only the browser has and one only the folder has end up in both', async () => {
  const [mine, theirs] = [layout('Mine'), layout('Theirs')]
  store.write([mine])
  await put('items', `${theirs.id}.json`, JSON.stringify(theirs))
  await matchSides(store, dataFolder(disk), noon)
  expect(store.read().records).toEqual(expect.arrayContaining([mine, theirs]))
  expect(JSON.parse(await read('items', `${mine.id}.json`))).toEqual(mine)
})

test('the version that loses can be found in a snapshot', async () => {
  const old = layout('Old')
  const changed = rename(old, 'Changed', '2026-12-18T11:00:00.000Z')
  store.write([old])
  await put('items', `${old.id}.json`, JSON.stringify(changed))
  await matchSides(store, dataFolder(disk), noon)
  expect(store.read().records).toEqual([changed])
  const [kept] = await dataFolder(disk).readSnapshots()
  expect(kept).toMatchObject({ kind: 'replaced', records: [old] })
})

test('a file from a newer version of the app is left as it is', async () => {
  const mine = layout('Mine')
  const newer = JSON.stringify({ ...mine, version: 3 })
  store.write([mine])
  await put('items', `${mine.id}.json`, newer)
  expect(await matchSides(store, dataFolder(disk), noon)).toMatchObject({ unused: 1 })
  const changed = rename(mine, 'Changed', '2026-12-19T11:00:00.000Z')
  store.write([changed])
  await copyChanges(store, dataFolder(disk), [{ id: mine.id, before: mine }], noon)
  expect(await read('items', `${mine.id}.json`)).toBe(newer)
})

test('a damaged file is kept in a snapshot before it is replaced', async () => {
  const mine = layout('Mine')
  store.write([mine])
  await put('items', `${mine.id}.json`, '{"format": "bdo-co')
  await put('items', 'alone.json', 'not a record')
  expect(await matchSides(store, dataFolder(disk), noon)).toMatchObject({ unused: 1 })
  expect(JSON.parse(await read('items', `${mine.id}.json`))).toEqual(mine)
  expect(await read('items', 'alone.json')).toBe('not a record')
  const snapshot = (await names('snapshots')).find((name) => name.endsWith('replaced.json'))!
  expect(JSON.parse(await read('snapshots', snapshot)).damaged).toEqual({
    [mine.id]: '{"format": "bdo-co',
  })
})

test('an ordinary change replaces nothing, and one another browser made is not lost', async () => {
  const folder = dataFolder(disk)
  const first = layout('First')
  store.write([first])
  await copyChanges(store, folder, [{ id: first.id, before: undefined }], noon)
  const second = rename(first, 'Second', '2026-12-19T11:00:00.000Z')
  store.write([second])
  await copyChanges(store, folder, [{ id: first.id, before: first }], noon)
  expect((await folder.readSnapshots()).map(({ kind }) => kind)).toEqual(['day'])

  const other = rename(second, 'Other browser', '2026-12-19T11:30:00.000Z')
  await folder.writeItem(other)
  const third = rename(second, 'Third', '2026-12-19T11:45:00.000Z')
  store.write([third])
  await copyChanges(store, folder, [{ id: first.id, before: second }], noon)
  expect(JSON.parse(await read('items', `${first.id}.json`))).toEqual(third)
  expect((await folder.readSnapshots())[0]).toMatchObject({ kind: 'replaced', records: [other] })
})

test('the first change of a day keeps what the folder held before it, once', async () => {
  const folder = dataFolder(disk)
  const item = layout('Yesterday')
  await folder.writeItem(item)
  await matchSides(store, folder, noon)
  for (const name of ['Morning', 'Evening']) {
    const before = store.read().records[0]
    store.write([rename(before, name, '2026-12-19T10:00:00.000Z')])
    await copyChanges(store, folder, [{ id: item.id, before }], noon)
  }
  expect(await folder.readSnapshots()).toMatchObject([{ kind: 'day', records: [item] }])
})

test('only the oldest snapshots of the same kind are removed, and no other file', async () => {
  const copies = ['2020-01-01 10-00-00.000 day-PC.json', 'my notes.json']
  const days = Array.from({ length: 10 }, (_, i) => `2026-11-1${i} 10-00-00.000 day.json`)
  const replaced = '2020-01-01 10-00-00.000 replaced.json'
  for (const name of [...copies, ...days, replaced]) await put('snapshots', name, '{}')
  await dataFolder(disk).keepDay(noon())
  expect(await names('snapshots')).toEqual(
    [...copies, ...days.slice(1), replaced, '2026-12-19 12-00-00.000 day.json'].sort(),
  )
})

test('files of version 1 are kept as they were, also when old snapshots are cleared', async () => {
  const folder = dataFolder(disk)
  const [first, second]: SavedRecord[] = JSON.parse(version1).records
  await put('items', `${first.id}.json`, JSON.stringify(first))
  await matchSides(store, folder, noon)
  const change = async (id: string) => {
    const before = store.readAgain().records.find((one) => one.id === id)!
    store.write([rename(before, 'Renamed', '2027-01-02T10:00:00.000Z')])
    await copyChanges(store, folder, [{ id, before }], noon)
  }
  await change(first.id)
  expect(JSON.parse(await read('items', `${first.id}.json`))).toMatchObject({ version: 2 })
  // The snapshot of the day has the record as its file had it.
  const day = (await names('snapshots')).find((name) => name.endsWith('day.json'))!
  expect(JSON.parse(await read('snapshots', day)).records).toEqual([first])

  // An older version of the app adds one more.
  await put('items', `${second.id}.json`, JSON.stringify(second))
  await matchSides(store, folder, noon)
  await change(second.id)
  for (let i = 1; i <= 11; i++) await folder.keepDay(new Date(2027, 1, i))
  const kept = JSON.parse(await read('snapshots', 'before version 2.json'))
  expect(kept.records).toEqual([first, second])
})
