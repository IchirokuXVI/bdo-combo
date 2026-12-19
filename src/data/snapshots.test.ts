// What bringing back a file does (specs/saved-data.md, "Files with many
// records"). Expected results are read from its table.
import { expect, test } from 'vitest'
import { newLayout, removeItem, changeItem } from './savedRecords.ts'
import { bringIn, readSnapshot, snapshotText } from './snapshots.ts'

let ids = 0
const layout = (name: string) =>
  newLayout(
    { name, class: 'Ninja', spec: 'Succession', characters: [] },
    { now: new Date('2026-12-19T10:00:00.000Z'), newId: () => `id-${++ids}` },
  )
const noon = new Date('2026-12-19T12:00:00.000Z')

test('the versions of the file win, what it lacks stays and its removals are ignored', () => {
  const [item, removedHere, removedThere, onlyHere, untouched] = [
    layout('Item'),
    layout('Removed here'),
    layout('Removed in the file'),
    layout('Only here'),
    layout('Untouched'),
  ]
  const changed = changeItem(item, { name: 'Changed', characters: [] }, noon)
  const [gone] = removeItem([removedHere], removedHere.id, noon)
  const [goneThere] = removeItem([removedThere], removedThere.id, noon)
  const result = bringIn(
    [changed, gone, removedThere, onlyHere, untouched],
    [item, removedHere, goneThere, untouched],
    noon,
  )
  expect(result.replaced).toEqual([changed])
  expect(result.unchanged).toEqual([untouched])
  // Later than the versions they replace, so they also win in the folder.
  expect(result.toWrite).toEqual([
    { ...item, updatedAt: '2026-12-19T12:00:00.001Z' },
    { ...removedHere, updatedAt: '2026-12-19T12:00:00.001Z' },
  ])
})

test('a file with a record from a newer version of the app is refused whole', () => {
  const newer = { ...layout('Newer'), version: 2 } as never
  expect(readSnapshot(snapshotText([layout('Mine'), newer], noon))).toEqual({ refused: 'newer' })
})
