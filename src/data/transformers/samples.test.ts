// Items and links as version 1 of the app wrote them, read by the app of now
// (saved-data.md, "Old formats"). The samples are made up. What is expected is
// written by hand from the tables of decision 0098: a later version adds its
// own sample, and changes what is expected here to its shape.
import { expect, test } from 'vitest'
import { zoneOf } from '../parameters.ts'
import type { LiveRecord } from '../savedRecords.ts'
import { statsInUse } from '../savedStats.ts'
import { readLink } from '../shareLink.ts'
import { readSnapshot } from '../snapshots.ts'
import version1 from './samples/version-1.json?raw'
import version1Links from './samples/version-1-links.txt?raw'

const head = { format: 'bdo-combo-item', version: 2 }
const ninja = { class: 'Ninja', spec: 'Succession' }
const typed = {
  ap: '2,310',
  critRate: '',
  critDamage: '51.5',
  attackSpeed: '',
  backDamage: '',
  downDamage: '',
  airDamage: '',
  backShare: '80',
  downShare: '',
  airShare: '',
}

test('every kind of item of version 1 is read, with nothing lost and nothing guessed', () => {
  expect(readSnapshot(version1)).toEqual({
    unreadable: 0,
    records: [
      {
        ...head,
        id: 'copy-of-c1',
        kind: 'combo',
        updatedAt: '2026-12-19T10:15:00.000Z',
        data: {
          ...ninja,
          name: 'Copy of a ready-made combo',
          from: 'ninja-succession/C1',
          characters: ['character-9000001'],
          entry: {
            kind: 'combo',
            seq: '4719 ~4711 4721:1 4704',
            source: 'computed: ninja_combo_search.py',
            about: 'Opens from far away.',
          },
        },
      },
      {
        ...head,
        id: 'built-with-stats',
        kind: 'combo',
        updatedAt: '2026-12-31T09:00:00.000Z',
        data: {
          name: 'From the builder',
          class: 'Kunoichi',
          spec: 'Awakening',
          characters: [],
          built: true,
          entry: { kind: 'loop', seq: '2142 ~2157:1 2128' },
          stats: {
            typed,
            attackSpeedLevel: 4,
            critRateLevel: 5,
            monster: { zone: 'dark-energy-floodlands' },
            ticks: ['villa-buff', 'gone-item'],
            alwaysOn: ['crit_rate'],
            addOns: [{ skill: 2124, addOns: ['crit_rate', 'back_damage'] }, { addOns: [] }],
          },
        },
      },
      {
        ...head,
        id: 'layout-with-codes',
        kind: 'layout',
        updatedAt: '2026-12-19T10:16:00.000Z',
        data: {
          ...ninja,
          name: 'My places',
          characters: ['character-9000001'],
          entry: {
            inputs: { 4720: 'my note', 4719: 'number wins' },
            keys: { 7: { keyCode: 56, alt: true } },
            spacing: { rows: 25, columns: 0 },
            cd: [
              { slot: 0, skill: '4720', dx: -450, dy: -200 },
              { slot: 1, skill: null, dx: -400, dy: -200.5 },
            ],
            qs: [
              { slot: 7, skill: '1670', dx: 250, dy: -225 },
              { slot: 14, skill: '1701' },
            ],
          },
        },
      },
      {
        ...head,
        id: 'link-with-inputs',
        kind: 'link',
        updatedAt: '2026-12-19T10:16:30.000Z',
        data: {
          combo: { saved: 'copy-of-c1' },
          layout: { saved: 'layout-with-codes' },
          inputs: { 4704: 'LMB' },
          steps: { cd0: [1, 3], qs7: [2] },
          card: true,
        },
      },
      {
        ...head,
        id: 'character-9000001',
        kind: 'character',
        updatedAt: '2026-12-19T10:00:00.000Z',
        data: { account: '8000001', number: '9000001', name: 'Sample Ninja A', spec: 'Awakening' },
      },
      {
        ...head,
        id: 'removed-combo',
        kind: 'combo',
        updatedAt: '2026-12-19T12:00:00.000Z',
        deletedAt: '2026-12-19T12:00:00.000Z',
      },
    ],
  })
})

test('links of version 1 still open, with their stats', async () => {
  const [withStats, places] = await Promise.all(version1Links.trim().split(/\s+/).map(readLink))
  if (!withStats.ok || !places.ok) throw new Error('A link was not read')
  const [combo, layout, link] = withStats.records
  expect(combo.data).toEqual({
    ...ninja,
    name: 'Shared with stats',
    characters: [],
    built: true,
    entry: { kind: 'loop', seq: '4704 ~4725 4724' },
    stats: {
      typed,
      attackSpeedLevel: 4,
      critRateLevel: 5,
      monster: { zone: 'stars-end' },
      ticks: ['villa-buff'],
      alwaysOn: ['crit_rate'],
      addOns: [{ skill: 4724, addOns: ['attack_speed'] }, { addOns: [] }],
    },
  })
  // The zone of the saved id is one the app has.
  expect(zoneOf(statsInUse((combo as LiveRecord<'combo'>).data.stats!, ninja))?.name).toBe("Star's End")
  expect(layout.data).toEqual({
    ...ninja,
    name: 'Shared places',
    characters: [],
    entry: {
      inputs: { 4704: 'LMB' },
      cd: [{ slot: 0, skill: '4704', dx: -120, dy: 40 }],
      qs: [{ slot: 1, skill: '1701' }],
    },
  })
  expect(link.data).toEqual({
    ...ninja,
    combo: { saved: combo.id },
    layout: { saved: layout.id },
    inputs: { 4724: 'RMB' },
    steps: { cd0: [1] },
  })
  expect(places.records.map(({ kind, data }) => [kind, 'name' in data && data.name])).toEqual([
    ['layout', 'Only places'],
  ])
})
