// What the browser remembers and local storage cannot hold, such as the
// game's folder: IndexedDB (decision 0032, point 9).

const STORE = 'remembered'

function run<T>(
  mode: IDBTransactionMode,
  request: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return new Promise((resolve, reject) => {
    const opening = indexedDB.open('bdo-combo', 1)
    opening.onupgradeneeded = () => opening.result.createObjectStore(STORE)
    opening.onerror = () => reject(opening.error)
    opening.onsuccess = () => {
      const database = opening.result
      const transaction = database.transaction(STORE, mode)
      const asked = request(transaction.objectStore(STORE))
      transaction.oncomplete = () => {
        database.close()
        resolve(asked.result)
      }
      transaction.onabort = () => {
        database.close()
        reject(transaction.error)
      }
    }
  })
}

export async function remember(name: string, value: unknown): Promise<void> {
  try {
    await run('readwrite', (store) => store.put(value, name))
  } catch {
    // Storage turned off: the folder works until the page is closed.
  }
}

export async function recall<T>(name: string): Promise<T | undefined> {
  try {
    return await run<T | undefined>('readonly', (store) => store.get(name))
  } catch {
    return undefined
  }
}
