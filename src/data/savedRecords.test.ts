// The rules of specs/saved-data.md. Expected results are read from its
// tables, never from the code's output.
import { describe, expect, test } from 'vitest'
import { COMBO_SOURCES, LAYOUTS } from './researchData.ts'
import {
  changeItem,
  compareRecords,
  newLayout,
  readRecord,
  removeCharacter,
  removeItem,
  saveCharacter,
  saveCombo,
  saveLayout,
  type LiveRecord,
  type Making,
  type SavedRecord,
} from './savedRecords.ts'

let ids = 0
const at = (time: string): Making => ({ now: new Date(time), newId: () => `id-${++ids}` })
const morning = '2026-12-19T10:00:00.000Z'
const noon = '2026-12-19T12:00:00.000Z'
const choices = { name: 'Mine', characters: [] }

const layout = (time: string) =>
  newLayout({ ...choices, class: 'Ninja', spec: 'Succession' }, at(time))

const c1 = {
  from: 'ninja-succession/C1',
  class: 'Ninja',
  spec: 'Succession',
  entry: COMBO_SOURCES[0].file.combos.find((entry) => entry.id === 'C1')!,
}
const c1Layout = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!

describe('comparing the browser and the folder', () => {
  test('a removed item does not come back from a side with an older version', () => {
    const item = layout(morning)
    const [removed] = removeItem([item], item.id, new Date(noon))
    expect(compareRecords([item], [removed])).toEqual({
      toBrowser: [removed],
      toFolder: [],
      replaced: [item],
    })
  })

  test('an empty side is filled, and removes nothing', () => {
    const item = layout(morning)
    expect(compareRecords([], [item])).toEqual({ toBrowser: [item], toFolder: [], replaced: [] })
    expect(compareRecords([item], [])).toEqual({ toBrowser: [], toFolder: [item], replaced: [] })
  })

  test('with the same time, the version in the folder wins', () => {
    const inFolder = layout(morning)
    const inBrowser = { ...inFolder, data: { ...inFolder.data, name: 'Other' } }
    expect(compareRecords([inBrowser], [inFolder])).toEqual({
      toBrowser: [inFolder],
      toFolder: [],
      replaced: [inBrowser],
    })
  })
})

describe('a change', () => {
  test('is later than the version it changes when the clock went back', () => {
    const item = layout(noon)
    const changed = changeItem(item, { ...choices, name: 'Renamed' }, new Date(morning))
    expect(changed.updatedAt).toBe('2026-12-19T12:00:00.001Z')
  })
})

describe('a character', () => {
  const data = { account: '1', number: '1234567', name: 'Sample Ninja A', class: 'Ninja' }

  test('is taken off its items when it is removed, and the items stay', () => {
    const character = saveCharacter([], data, new Date(morning))
    const mine = { ...choices, characters: [character.id, 'character-2'] }
    const item = changeItem(layout(morning), mine, new Date(morning))
    const changed = removeCharacter([character, item], character.id, new Date(noon))
    expect(changed).toMatchObject([
      { id: 'character-1234567', deletedAt: noon },
      { id: item.id, updatedAt: noon, data: { characters: ['character-2'] } },
    ])
  })

  test('can be named again after it was removed, also when the clock went back', () => {
    const character = saveCharacter([], data, new Date(morning))
    const removed = removeCharacter([character], character.id, new Date(noon))
    const again = saveCharacter(removed, data, new Date(morning))
    expect(compareRecords([again], removed).toFolder).toEqual([again])
  })
})

describe('the links of a saved combo', () => {
  const isLink = (record: SavedRecord): record is LiveRecord<'link'> => record.kind === 'link'

  test('are removed with it, and its layout stays', () => {
    const own = saveLayout([], c1Layout, choices, at(morning))
    const records = [...own, ...saveCombo(own, c1, LAYOUTS.links, choices, at(morning))]
    const combo = records.find((record) => record.kind === 'combo')!
    const removed = removeItem(records, combo.id, new Date(noon))
    expect(removed.map((record) => record.kind).sort()).toEqual(['combo', 'link'])
  })

  test('point at the saved layout, whichever of the two is saved first', () => {
    const layoutFirst = saveLayout([], c1Layout, choices, at(morning))
    const after = saveCombo(layoutFirst, c1, LAYOUTS.links, choices, at(noon))
    expect(after.find(isLink)!.data.layout).toEqual({ saved: layoutFirst[0].id })

    const comboFirst = saveCombo([], c1, LAYOUTS.links, choices, at(morning))
    expect(comboFirst.find(isLink)!.data.layout).toEqual({ shipped: 'ninja-succession:c1' })
    const then = saveLayout(comboFirst, c1Layout, choices, at(noon))
    expect(then.find(isLink)!.data.layout).toEqual({ saved: then[0].id })
  })
})

describe('reading a record', () => {
  test('tells one from a newer version of the app from a damaged one', () => {
    const item = layout(morning)
    expect(readRecord(JSON.stringify({ ...item, version: 2 }))).toEqual({
      ok: false,
      reason: 'newer',
    })
    expect(readRecord(JSON.stringify({ ...item, data: { name: 'Mine' } }))).toEqual({
      ok: false,
      reason: 'damaged',
    })
  })

  test('accepts what the app writes for every ready-made combo and layout', () => {
    const combos = COMBO_SOURCES[0].file.combos.filter((entry) => entry.kind !== 'string')
    const records = [
      ...combos.flatMap((entry) =>
        saveCombo(
          [],
          { ...c1, from: `ninja-succession/${entry.id}`, entry },
          LAYOUTS.links,
          choices,
          at(morning),
        ),
      ),
      ...LAYOUTS.layouts.flatMap((one) => saveLayout([], one, choices, at(morning))),
    ]
    for (const record of records) {
      expect(readRecord(JSON.stringify(record))).toEqual({ ok: true, record })
    }
  })
})
