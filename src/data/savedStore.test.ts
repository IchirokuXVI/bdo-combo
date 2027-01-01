import { expect, test } from 'vitest'
import { changeItem, making, newLayout, saveCharacter, type SavedItem } from './savedRecords.ts'
import { savedStore } from './savedStore.ts'
import { bringIn, readSnapshot } from './snapshots.ts'
import version1 from './transformers/samples/version-1.json?raw'

/** The names of specs/saved-data.md, "Where it is kept". */
const keyOf = (id: string) => `bdo-combo:item:${id}`
const ORIGINALS = 'bdo-combo:before-version-2'
/** Items of version 1, as they were stored. */
const old: { id: string }[] = JSON.parse(version1).records

/** The browser's storage, with room for so many entries. */
function storageFor(room: number, start: readonly { id: string }[] = []): Storage {
  const entries = new Map(start.map((record) => [keyOf(record.id), JSON.stringify(record)]))
  return {
    get length() {
      return entries.size
    },
    key: (index) => [...entries.keys()][index] ?? null,
    getItem: (key) => entries.get(key) ?? null,
    removeItem: (key) => entries.delete(key),
    clear: () => entries.clear(),
    setItem(key, value) {
      if (!entries.has(key) && entries.size === room) {
        throw new DOMException('full', 'QuotaExceededError')
      }
      entries.set(key, value)
    },
  }
}

test('records that do not all fit leave nothing half saved', () => {
  const storage = storageFor(1)
  const store = savedStore(() => storage)
  const layout = () =>
    newLayout({ name: 'New layout', class: 'Ninja', spec: 'Succession', characters: [] }, making())
  expect(store.write([layout(), layout()])).toBe('full')
  expect(store.read().records).toEqual([])
})

test('an item that cannot be transformed is one damaged item, and the others are read', () => {
  const broken = { ...old[0], id: 'broken', data: { name: 'No entry' } }
  const store = savedStore(() => storageFor(10, [old[0], broken, old[1]]))
  expect(store.read().records.map(({ id }) => id)).toEqual([old[0].id, old[1].id])
  expect(store.read().unreadable).toMatchObject([{ id: 'broken', reason: 'damaged' }])
})

test('what a newer version of the app saved is never written over', () => {
  const later = old.filter(({ id }) => id === 'character-9000001' || id === 'copy-of-c1')
  const newer = later.map((record) => ({ ...record, version: 3, data: { shape: 'of later' } }))
  const storage = storageFor(10, newer)
  const store = savedStore(() => storage)
  const { records } = store.read()

  const named = saveCharacter(records, { account: '8000001', number: '9000001', name: 'B' }, new Date())
  expect(store.write([named])).toBe('newer')
  const file = readSnapshot(version1)
  if ('refused' in file) throw new Error(file.refused)
  const combo = file.records.filter(({ id }) => id === 'copy-of-c1')
  expect(store.write(bringIn(records, combo, new Date()).toWrite)).toBe('newer')
  for (const record of newer) {
    expect(storage.getItem(keyOf(record.id))).toBe(JSON.stringify(record))
  }
})

test('items of version 1 are kept as they were before the first one is changed', () => {
  const [first, second, , , character] = old
  const storage = storageFor(10, [first, second])
  const store = savedStore(() => storage)
  const rename = (id: string) => {
    const item = store.readAgain().records.find((one) => one.id === id) as SavedItem
    return store.write([changeItem(item, { name: 'Renamed', characters: [] }, new Date())])
  }
  const kept = () => JSON.parse(storage.getItem(ORIGINALS)!).records

  expect(rename(first.id)).toBeUndefined()
  expect(JSON.parse(storage.getItem(keyOf(first.id))!)).toMatchObject({ version: 2 })
  expect(kept()).toEqual([first, second])

  // An older tab saves one more, which is then changed too.
  storage.setItem(keyOf(character.id), JSON.stringify(character))
  store.write([saveCharacter(store.readAgain().records, { account: '8000001', number: '9000001' }, new Date())])
  expect(kept()).toEqual([first, second, character])
  expect(readSnapshot(storage.getItem(ORIGINALS)!)).toMatchObject({ unreadable: 0 })
})

test('with no room for the originals, nothing is changed', () => {
  const storage = storageFor(1, [old[0]])
  const store = savedStore(() => storage)
  const item = store.read().records[0] as SavedItem
  expect(store.write([changeItem(item, { name: 'Renamed', characters: [] }, new Date())])).toBe('full')
  expect(storage.getItem(keyOf(old[0].id))).toBe(JSON.stringify(old[0]))
})
