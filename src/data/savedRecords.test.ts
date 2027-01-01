// The rules of specs/saved-data.md. Expected results are read from its
// tables, never from the code's output.
import { describe, expect, test } from 'vitest'
import { withSpacing } from './layoutSpacing.ts'
import type { SlotKeys } from './quickSlotKeys.ts'
import { defaultParameters } from './parameters.ts'
import { COMBO_SOURCES, LAYOUTS, type LayoutSlot } from './researchData.ts'
import {
  assign,
  changeItem,
  changeSlots,
  compareRecords,
  newLayout,
  readRecord,
  removeCharacter,
  removeItem,
  saveBuilt,
  saveCharacter,
  saveCombo,
  savedCopy,
  saveLayout,
  saveShared,
  showOnCard,
  unassign,
  type LiveRecord,
  type Making,
  type SavedRecord,
} from './savedRecords.ts'
import { statsInUse, toSavedStats } from './savedStats.ts'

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

test('saving a shared combo and layout replaces nothing, and joins the two copies', () => {
  const layouts = saveLayout([], c1Layout, choices, at(morning))
  // The user has the very items of the link: they shared them themselves.
  const mine = [...layouts, ...saveCombo(layouts, c1, LAYOUTS.links, choices, at(morning))]
  const shared = mine as Parameters<typeof saveShared>[0]
  const { write, ids } = saveShared(shared, 'combo', { name: 'Theirs', characters: ['me'] }, at(noon))

  expect(write.map(({ id }) => id).filter((id) => mine.some((one) => one.id === id))).toEqual([])
  const link = write.find((record): record is LiveRecord<'link'> => record.kind === 'link')!
  expect(link.data).toMatchObject({ combo: { saved: ids.combo }, layout: { saved: ids.layout } })
  const names = write.flatMap((record) =>
    record.kind === 'combo' || record.kind === 'layout'
      ? [[record.kind, (record as LiveRecord<'combo'>).data.name]]
      : [],
  )
  expect(names).toEqual([['layout', 'Mine'], ['combo', 'Theirs']])
})

describe('the layout on the card of a saved combo', () => {
  const combo = { saved: 'mine' }
  const [first, second] = [{ shipped: 'ninja-succession:c1' }, { shipped: 'ninja-succession:freestyle' }]
  const withId = (id: string): Making => ({ now: new Date(morning), newId: () => id })
  const written = (records: readonly SavedRecord[], changed: readonly SavedRecord[]) => [
    ...new Map([...records, ...changed].map((record) => [record.id, record])).values(),
  ]
  const marked = (records: readonly SavedRecord[]) =>
    records
      .filter((record): record is LiveRecord<'link'> => record.kind === 'link' && !record.deletedAt)
      .filter(({ data }) => data.card)
      .map(({ data }) => data.layout)

  test('stays when another layout is assigned, whatever its id', () => {
    const { card: _, ...data } = (assign([], combo, first, withId('b'))[0] as LiveRecord<'link'>).data
    // A link from before the mark existed: the lowest id shows.
    const old = { ...assign([], combo, first, withId('b'))[0], data } as SavedRecord
    expect(marked(written([old], assign([old], combo, second, withId('a'))))).toEqual([first])
  })

  test('is one at a time when the user shows another', () => {
    const one = assign([], combo, first, withId('a'))
    const two = written(one, assign(one, combo, second, withId('b')))
    const after = written(two, showOnCard(two, combo, second, new Date(noon)))
    expect(marked(after)).toEqual([second])
    const [gone] = unassign(after, combo, second, new Date(noon))
    expect(gone).toMatchObject({ id: 'b', kind: 'link', deletedAt: '2026-12-19T12:00:00.001Z' })
  })
})

describe('changing the slots of a saved layout', () => {
  test('drops the steps of a slot that is gone or holds another skill, and keeps the others', () => {
    const at = { dx: 0, dy: 0 }
    const item = layout(morning)
    const before = {
      cd: [
        { slot: 0, skill: 'BH', ...at },
        { slot: 1, skill: 'M', ...at },
        { slot: 2, skill: 'FC', ...at },
      ],
      qs: [],
    }
    const [own] = changeSlots([item], item.id, before, new Date(morning))
    const link: SavedRecord = {
      ...item,
      id: 'link',
      kind: 'link',
      data: {
        combo: { shipped: 'ninja-succession/C1' },
        layout: { saved: item.id },
        steps: { cd0: [1], cd1: [2], cd2: [8] },
      },
    }
    // C1 gets another skill, C2 is removed, C3 is only moved.
    const after = {
      cd: [
        { slot: 0, skill: 'RR', ...at },
        { slot: 2, skill: 'FC', dx: 50, dy: 0 },
      ],
      qs: [],
    }
    const written = changeSlots([own, link], item.id, after, new Date(noon))
    expect(written).toMatchObject([{ data: { entry: after } }, { id: 'link', updatedAt: noon }])
    expect((written[1] as LiveRecord<'link'>).data.steps).toEqual({ cd2: [8] })
  })

  test('takes the steps of a skill to its new slot', () => {
    const at = { dx: 0, dy: 0 }
    const item = layout(morning)
    const slots = (bh: number, m: number) => ({
      cd: [{ slot: bh, skill: 'BH', ...at }],
      qs: [
        { slot: m, skill: 'M', ...at },
        { slot: 9, skill: 'FC', ...at },
      ],
    })
    const [own] = changeSlots([item], item.id, slots(0, 4), new Date(morning))
    const link: SavedRecord = {
      ...item,
      id: 'link',
      kind: 'link',
      data: {
        combo: { shipped: 'ninja-succession/C1' },
        layout: { saved: item.id },
        steps: { cd0: [1], qs4: [2, 5], qs9: [8] },
      },
    }
    const written = changeSlots([own, link], item.id, slots(3, 6), new Date(noon))
    expect((written[1] as LiveRecord<'link'>).data.steps).toEqual({ cd3: [1], qs6: [2, 5], qs9: [8] })
  })
})

describe('reading a record', () => {
  test('accepts a slot with no skill yet, and refuses one with an empty skill', () => {
    const item = layout(morning)
    const slots = (skill: string | null) => ({ cd: [{ slot: 0, skill, dx: 0, dy: 0 }], qs: [] })
    const [empty] = changeSlots([item], item.id, slots(null), new Date(noon))
    const [wrong] = changeSlots([item], item.id, slots(''), new Date(noon))
    expect(readRecord(JSON.stringify(empty)).ok).toBe(true)
    expect(readRecord(JSON.stringify(wrong)).ok).toBe(false)
  })

  test('refuses a slot that is there twice, and a step that is no number', () => {
    // Decision 0098, point 8.
    const item = layout(morning)
    const place = { dx: 0, dy: 0 }
    const withSlots = (...slots: number[]) => {
      const cd = slots.map((slot) => ({ slot, skill: null, ...place }))
      return changeSlots([item], item.id, { cd, qs: [] }, new Date(noon))[0]
    }
    const withSteps = (seq: string) =>
      saveBuilt({ class: 'Ninja', spec: 'Succession', loop: false, seq }, choices, at(morning))
    const reads = (record: SavedRecord) => readRecord(JSON.stringify(record)).ok
    expect([withSlots(3, 4), withSlots(3, 3)].map(reads)).toEqual([true, false])
    expect(['4719 ~4711:2', '4719 BH'].map(withSteps).map(reads)).toEqual([true, false])
  })

  test('accepts a slot with a skill and no place, and refuses half a place or no skill', () => {
    const item = layout(morning)
    const reads = (slot: object) => {
      const slots = { cd: [slot as LayoutSlot], qs: [] }
      const [changed] = changeSlots([item], item.id, slots, new Date(noon))
      return readRecord(JSON.stringify(changed)).ok
    }
    expect(reads({ slot: 3, skill: '4720' })).toBe(true)
    expect(reads({ slot: 3, skill: '4720', dx: 0 })).toBe(false)
    expect(reads({ slot: 3, skill: null })).toBe(false)
  })

  test('reads a layout with a slot with no place again, once its spacing was worked out', () => {
    const item = layout(morning)
    const slots = withSpacing({
      cd: [{ slot: 0, skill: '4724', dx: 0, dy: 0 }, { slot: 3, skill: '4720' }],
      qs: [],
    })
    const [changed] = changeSlots([item], item.id, slots, new Date(noon))
    expect(readRecord(JSON.stringify(changed)).ok).toBe(true)
  })

  test('accepts keys of quick slots, and refuses one the game does not offer or used twice', () => {
    const item = layout(morning)
    const reads = (keys: SlotKeys) => {
      const [changed] = changeSlots([item], item.id, { cd: [], qs: [], keys }, new Date(noon))
      return readRecord(JSON.stringify(changed)).ok
    }
    const eight = { keyCode: 56 }
    expect(reads({ 7: eight, 20: { ...eight, alt: true } })).toBe(true)
    expect(reads({ 7: eight, 8: eight })).toBe(false)
    // 27 is Escape; 115 is F4, which closes the window with ALT.
    expect(reads({ 7: { keyCode: 27 } })).toBe(false)
    expect(reads({ 7: { keyCode: 115, alt: true } })).toBe(false)
  })

  test('keeps the spacing of a layout, also 0%, and refuses one the app cannot set', () => {
    const item = layout(morning)
    const reads = (rows: number) => {
      const slots = { cd: [], qs: [], spacing: { rows, columns: 0 } }
      const [changed] = changeSlots([item], item.id, slots, new Date(noon))
      const result = readRecord(JSON.stringify(changed))
      return result.ok && (result.record as LiveRecord<'layout'>).data.entry.spacing
    }
    expect(reads(25)).toEqual({ rows: 25, columns: 0 })
    expect(reads(0)).toEqual({ rows: 0, columns: 0 })
    expect(reads(24)).toBe(false)
    expect(reads(105)).toBe(false)
  })

  test('reads another number of a skill as the one the app lists, for the class it is of', () => {
    // skill-versions.json: 5368 Succession: Flow: Savage Fang is 2490. Prime: Voltaic Pulse is 4964 for the Witch, 4963 for the Wizard.
    const seqRead = (seq: string, className: string) => {
      const saved = saveBuilt(
        { seq, loop: false, class: className, spec: 'Succession' },
        choices,
        at(morning),
      )
      const result = readRecord(JSON.stringify(saved))
      return result.ok && (result.record as LiveRecord<'combo'>).data.entry.seq
    }
    expect(seqRead('5368 5348', 'Striker')).toBe('2490 5348')
    expect(seqRead('4963', 'Witch')).toBe('4964')
    expect(seqRead('4963', 'Wizard')).toBe('4963')
  })

  test('keeps the number of hits of a skill left early', () => {
    // saved-data.md, `seq`: `2157:1` is 2157 left after 1 hit.
    const read = (seq: string) => {
      const making = { class: 'Kunoichi', spec: 'Awakening', loop: false }
      const result = readRecord(JSON.stringify(saveBuilt({ ...making, seq }, choices, at(morning))))
      return result.ok && (result.record as LiveRecord<'combo'>).data.entry.seq
    }
    expect(read('2157:1 2128 ~2157')).toBe('2157:1 2128 ~2157')
  })

  test('a combo whose zone is gone keeps it, also when it is renamed', () => {
    // Decision 0098, point 6: it is only left out of the figures.
    const of = { class: 'Kunoichi', spec: 'Awakening' }
    const start = defaultParameters()
    const stats = {
      ...toSavedStats({ ...start, typed: { ...start.typed, ap: '2,310' } }, of),
      monster: { zone: 'a-zone-the-game-removed' },
    }
    const record = saveBuilt({ ...of, loop: false, seq: '2142', stats }, choices, at(morning))
    const read = (one: SavedRecord) => {
      const result = readRecord(JSON.stringify(one))
      if (!result.ok) throw new Error(result.reason)
      return result.record as LiveRecord<'combo'>
    }
    const renamed = changeItem(read(record), { ...choices, name: 'Renamed' }, new Date(noon))
    const again = read(renamed)
    expect(again.data).toMatchObject({ name: 'Renamed', stats: { monster: stats.monster } })
    const used = statsInUse(again.data.stats!, of)
    expect(used).toMatchObject({ typed: { ap: '2,310' } })
    expect(used.monster).toBeUndefined()
  })

  test('tells one from a newer version of the app from a damaged one', () => {
    const item = layout(morning)
    expect(readRecord(JSON.stringify({ ...item, version: 3 }))).toEqual({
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

describe('the saved copy of a ready-made combo', () => {
  test('is never a combo saved from the combo builder, which keeps `from`', () => {
    // C1 opened in the builder, cut down and saved: C1 itself is still not saved.
    const built = saveBuilt(
      { seq: 'BH1 M FB', loop: false, class: 'Ninja', spec: 'Succession', from: c1.from },
      { name: 'My short', characters: [] },
      at(morning),
    )
    expect(savedCopy([built], 'combo', c1.from)).toBeUndefined()
    const [copy] = saveCombo([built], c1, LAYOUTS.links, choices, at(noon))
    expect(savedCopy([built, copy], 'combo', c1.from)?.id).toBe(copy.id)
  })
})
