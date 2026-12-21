// Export, Import and Restore, as the Library's Backups shows them
// (decision 0032, point 8).
import { dayName } from './dataFolder.ts'
import { dayAndTime } from './format.ts'
import { keptSnapshots } from './gameFolder.ts'
import { bringBack } from './savedActions.ts'
import { saved } from './savedStore.ts'
import { bringIn, namedRecords, readSnapshot, snapshotText, type Snapshot } from './snapshots.ts'

const FILE = 'bdo-combo-data'

function download(name: string, text: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = name
  link.click()
  // After the browser has started the download.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

/** Downloads every record as one file, also without the game's folder. */
export function exportEverything() {
  const now = new Date()
  download(`${FILE} ${dayName(now)}.json`, snapshotText(saved.read().records, now))
}

export const readBackup = async (file: File) => readSnapshot(await file.text())

// A character with no name goes by its class, as elsewhere (decision 0038).
const names = (records: Snapshot['records']) =>
  namedRecords(records).map(({ kind, data }) =>
    kind === 'character'
      ? (data.name ?? ([data.class, data.spec].filter(Boolean).join(', ') || `Number ${data.number}`))
      : data.name,
  )

/** What bringing a backup back would do, by name. Links have none and are not listed. */
export function changesOf({ records, unreadable }: Snapshot) {
  const { added, changed, unchanged } = bringIn(saved.read().records, records, new Date())
  return {
    added: names(added),
    replaced: names(changed),
    unchanged: names(unchanged),
    unreadable,
  }
}

/** Makes the backup's versions the current ones. What they replace goes to the folder, or a file. */
export function restoreBackup(
  { records }: Snapshot,
  keep: { inFolder: boolean; download: boolean },
) {
  if (keep.download) {
    const now = new Date()
    const { replaced } = bringIn(saved.read().records, records, now)
    download(`${FILE} ${dayName(now)} replaced.json`, snapshotText(replaced, now))
  }
  return bringBack(records, keep.inFolder)
}

const KINDS = { day: 'Start of the day', replaced: 'Replaced versions' } as const

/** The snapshots in the game's folder that can bring something back, newest first. */
export async function earlierVersions() {
  return (await keptSnapshots())
    .filter(({ records }) => records.some(({ deletedAt }) => deletedAt === undefined))
    .map(({ name, at, kind, records, unreadable }) => ({
      id: name,
      at: dayAndTime(at),
      kind: KINDS[kind],
      items: namedRecords(records).length,
      snapshot: { records, unreadable },
    }))
}
