import { expect, test } from 'vitest'
import { making, newLayout } from './savedRecords.ts'
import { savedStore } from './savedStore.ts'

/** The browser's storage, with room for one entry only. */
function smallStorage(): Storage {
  const entries = new Map<string, string>()
  return {
    get length() {
      return entries.size
    },
    key: (index) => [...entries.keys()][index] ?? null,
    getItem: (key) => entries.get(key) ?? null,
    removeItem: (key) => entries.delete(key),
    clear: () => entries.clear(),
    setItem(key, value) {
      if (!entries.has(key) && entries.size === 1) {
        throw new DOMException('full', 'QuotaExceededError')
      }
      entries.set(key, value)
    },
  }
}

test('records that do not all fit leave nothing half saved', () => {
  const storage = smallStorage()
  const store = savedStore(() => storage)
  const layout = () =>
    newLayout({ name: 'New layout', class: 'Ninja', spec: 'Succession', characters: [] }, making())
  expect(store.write([layout(), layout()])).toBe('full')
  expect(store.read().records).toEqual([])
})
