// The data in a link (specs/saved-data.md; decision 0093, points 3 to 5):
// what comes back from it, and what must never be in it.
import { expect, test, vi } from 'vitest'
import { shareTarget, type SharedPage } from './pageShare.ts'
import { defaultParameters, type Parameters } from './parameters.ts'
import { savedPageData } from './savedItems.ts'
import type { LiveRecord, SavedRecord } from './savedRecords.ts'
import { statsInUse, toSavedStats } from './savedStats.ts'
import { readLink, writeLink, type Shared } from './shareLink.ts'

vi.mock('./skillIconUrls.ts', () => ({ SKILL_ICON_URLS: {} }))

const updatedAt = '2026-12-31T10:00:00.000Z'
const common = { format: 'bdo-combo', version: 2, updatedAt, class: 'Ninja', spec: 'Succession' }
const of = { class: 'Ninja', spec: 'Succession' }

const stats: Parameters = {
  ...defaultParameters(),
  typed: {
    ap: '2,413',
    critRate: '11',
    critDamage: '12',
    attackSpeed: '13',
    backDamage: '14',
    downDamage: '15',
    airDamage: '16',
    backShare: '50',
    downShare: '20',
    airShare: '10',
  },
  attackSpeedLevel: 3,
  critRateLevel: 4,
  monster: { zone: 'Hermesia Castle' },
  addOns: {
    'ninja-succession': [
      { skill: 4724, addOns: ['attack_speed', 'crit_rate'] },
      { addOns: [] },
      { skill: 4725, addOns: ['crit_rate'] },
      { addOns: ['attack_speed'] },
      { addOns: [] },
      { addOns: [] },
    ],
    'wizard-awakening': [{ skill: 1, addOns: ['crit_rate'] }],
  },
}

const combo: LiveRecord<'combo'> = {
  ...record('combo-record'),
  kind: 'combo',
  data: {
    ...of,
    name: 'Mine, 닌자',
    from: 'ninja-succession/C1',
    characters: ['character-7001'],
    entry: { kind: 'loop', seq: '4724 ~4725 4724', about: 'For Hermesia.' },
    client: 3569,
    built: true,
    stats: toSavedStats(stats, of),
  },
}
const layout: LiveRecord<'layout'> = {
  ...record('layout-record'),
  kind: 'layout',
  data: {
    ...of,
    name: 'My places',
    from: 'ninja-succession:c1',
    characters: ['character-7001'],
    client: 3501,
    entry: {
      inputs: { 4724: 'Shift + F' },
      keys: { 1: { keyCode: 49 }, 2: { keyCode: 50, alt: true } },
      spacing: { rows: 20, columns: 10 },
      cd: [{ slot: 0, skill: '4724', dx: -120, dy: 40 }],
      qs: [{ slot: 1, skill: null, dx: 0, dy: 8 }],
    },
  },
}
const link: LiveRecord<'link'> = {
  ...record('link-record'),
  kind: 'link',
  data: {
    combo: { saved: 'combo-record' },
    layout: { saved: 'layout-record' },
    ...of,
    inputs: { 4724: 'LMB' },
    steps: { cd0: [1, 3] },
  },
}
const records: SavedRecord[] = [combo, layout, link]

function record(id: string) {
  const { format, version } = common
  return { format, version, id, updatedAt } as Pick<SavedRecord, 'format' | 'version' | 'id' | 'updatedAt'>
}

/** What Share writes for the page of the combo. */
function sharedOf(withStats?: Parameters): Shared {
  const page = savedPageData(records, 'combo-record')!
  const target = shareTarget({ ...page, kind: 'combo' } satisfies SharedPage, records, withStats)
  if (!('shared' in target)) throw new Error('A saved combo has no address of its own')
  return target.shared
}

async function read(text: string) {
  const result = await readLink(text)
  if (!result.ok) throw new Error(result.reason)
  const one = <K extends 'combo' | 'layout' | 'link'>(kind: K) =>
    result.records.find((each) => each.kind === kind) as LiveRecord<K>
  return { combo: one('combo'), layout: one('layout'), link: one('link') }
}

/** The text packed in a link. */
function unpacked(text: string): Promise<string> {
  const base64 = text.slice(text.indexOf('.') + 1).replaceAll('-', '+').replaceAll('_', '/')
  const bytes = Uint8Array.from(atob(base64), (one) => one.charCodeAt(0))
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw'))
  return new Response(stream).text()
}

test('a saved combo and layout come back from their link the same, with nothing private', async () => {
  const text = await writeLink(sharedOf())
  const back = await read(text)

  const { from: _a, stats: _b, ...comboData } = combo.data
  const { from: _c, ...layoutData } = layout.data
  expect(back.combo.data).toEqual({ ...comboData, characters: [] })
  expect(back.layout.data).toEqual({ ...layoutData, characters: [] })
  expect(back.link.data).toEqual({
    ...link.data,
    combo: { saved: back.combo.id },
    layout: { saved: back.layout.id },
  })

  const packed = await unpacked(text)
  for (const secret of ['character', 'from', '-record', 'ninja-succession', 'stats', '2,413']) {
    expect(packed).not.toContain(secret)
  }
})

test('the shared stats come back the same, with the add-ons of the class and spec only', async () => {
  const { combo: back } = await read(await writeLink(sharedOf(stats)))
  expect(back.data.stats).toEqual({
    ...stats,
    monster: { zone: 'hermesia-castle' },
    addOns: stats.addOns['ninja-succession'],
  })
})

test('a tick the app no longer has drops alone where the stats are used', async () => {
  const older = { ...stats, ticks: ['gone-item', ...stats.ticks] }
  const { combo: back } = await read(await writeLink(sharedOf(older)))
  const used = statsInUse(back.data.stats!, of)
  expect(used).toMatchObject({ typed: stats.typed, monster: stats.monster })
  expect(used.ticks).toEqual(stats.ticks)
})

test('a link cut short anywhere, or empty, is damaged', async () => {
  const text = await writeLink(sharedOf(stats))
  for (let length = 0; length < text.length; length += 7) {
    expect(await readLink(text.slice(0, length))).toEqual({ ok: false, reason: 'damaged' })
  }
})

test('a link with a changed letter gives an answer and never fails', async () => {
  const text = await writeLink(sharedOf(stats))
  let damaged = 0
  for (let at = 2; at < text.length; at += 5) {
    const other = text[at] === 'A' ? 'B' : 'A'
    const result = await readLink(text.slice(0, at) + other + text.slice(at + 1))
    if (!result.ok) damaged += Number(result.reason === 'damaged')
  }
  expect(damaged).toBeGreaterThan(0)
})

test('a link of a newer version says so, whatever is in it', async () => {
  expect(await readLink('999.not-packed-like-ours')).toEqual({ ok: false, reason: 'newer' })
})
