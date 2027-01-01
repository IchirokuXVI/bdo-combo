// Saving the combo of the combo builder (saved-data.md, "Changing").
// Expected results are read from the specs, never from the code's output.
import { expect, test } from 'vitest'
import { builtRecords, savedFrom } from './builtCombo.ts'
import { fromSeq } from './comboBuilder.ts'
import { loadGameSkills } from './gameSkills.ts'
import { defaultParameters } from './parameters.ts'
import { RAGE_TICK, setTick } from './parameterTicks.ts'
import { changeItem, type LiveRecord, type Making, type SavedRecord } from './savedRecords.ts'

// The times of Succession Ninja are in the game's files.
await loadGameSkills({ class: 'Ninja', spec: 'Succession' })

let ids = 0
const at = (time: string): Making => ({ now: new Date(time), newId: () => `id-${++ids}` })
const morning = '2026-12-22T10:00:00.000Z'
const noon = '2026-12-22T12:00:00.000Z'
const choices = { name: 'Test combo', characters: [] }

test('saving a changed combo drops a step from the slot whose skill it no longer holds', () => {
  // Kunoichi has no skill data, so nothing is checked: the steps are skill numbers.
  const kunoichi = { class: 'Kunoichi', spec: 'Awakening', loop: false }
  const first = builtRecords([], { ...kunoichi, steps: fromSeq('2142 3110 2128') }, choices, at(morning))
  if ('refused' in first) throw new Error(first.refused)
  const combo = first.write[0]
  // A layout lights C1 at step 1, C2 at step 2 and C3 at step 3.
  const link: LiveRecord<'link'> = {
    format: 'bdo-combo-item',
    version: 2,
    id: 'link-1',
    kind: 'link',
    updatedAt: morning,
    data: {
      combo: { saved: combo.id },
      layout: { shipped: 'ninja-succession:c1' },
      steps: { cd0: [1], cd1: [2], cd2: [3] },
    },
  }

  // Steps 2 and 3 change places: 3110 is now step 3, where C3 would light for it.
  const changed = builtRecords(
    [combo, link],
    { ...kunoichi, steps: fromSeq('2142 2128 3110'), from: savedFrom(combo.id) },
    undefined,
    at(noon),
  )
  if ('refused' in changed) throw new Error(changed.refused)
  const written = changed.write.find((record): record is LiveRecord<'link'> => record.id === 'link-1')
  expect(written?.data.steps).toEqual({ cd0: [1] })
})

test('a combo with a grey skill is refused by the save function, not only by the button', () => {
  // dps-method.md, worked example "SS FB RR SS", as skill numbers: waits off,
  // Shadow Slash (4701, cooldown 3 s) is not ready again at step 4.
  const records: SavedRecord[] = []
  const broken = {
    class: 'Ninja',
    spec: 'Succession',
    steps: fromSeq('4701 4721 4724 4701 4715 4720 4719 4704 4038 4711'),
    loop: false,
  }
  expect(builtRecords(records, broken, choices, at(morning))).toEqual({ refused: 'grey' })
})

test('a combo that is too fast for the user is saved all the same', () => {
  // dps-method.md, "Succession Ninja": C1 works up to 46% attack speed. With
  // Black Spirit's Rage ticked a Succession Ninja has 75%, and Shuriken Malice
  // in step 20 is not ready. Decision 0058, point 16: it works at some attack
  // speed, so it can be saved.
  const first = defaultParameters()
  const parameters = { ...first, ticks: setTick(first.ticks, RAGE_TICK, true) }
  const c1 = {
    class: 'Ninja',
    spec: 'Succession',
    steps: fromSeq(
      '4719 4711 4721 4701 6796 4723 4707 4720 4704 4038 4715 4711 3111 2078 2811 2756 4722 4721 4724 4711 4723',
    ),
    loop: false,
  }
  const saved = builtRecords([], c1, choices, at(morning), undefined, parameters)
  expect('write' in saved && saved.write).toHaveLength(1)
})

test('a saved combo keeps the stats it was made with, until its steps are saved again', () => {
  // Decision 0094, point 10: all of them, with the add-ons of its own class and spec only.
  const kunoichi = { class: 'Kunoichi', spec: 'Awakening', loop: false }
  const own = { 'kunoichi-awakening': [{ skill: 2124, addOns: ['crit_rate' as const] }] }
  const first = defaultParameters()
  const withAp = (ap: string) => ({
    ...first,
    typed: { ...first.typed, ap },
    addOns: { ...own, 'ninja-succession': [{ skill: 1662, addOns: ['monster_dp' as const] }] },
  })
  const save = (records: SavedRecord[], seq: string, ap: string, from?: string) => {
    const built = { ...kunoichi, steps: fromSeq(seq), from }
    const result = builtRecords(records, built, choices, at(noon), undefined, withAp(ap))
    if ('refused' in result) throw new Error(result.refused)
    return result.write[0] as LiveRecord<'combo'>
  }
  const saved = save([], '2142 3110', '2,310')
  expect(saved.data.stats).toEqual({ ...withAp('2,310'), addOns: own['kunoichi-awakening'] })

  // "Edit" changes the name only; the builder's next save has the stats of that day.
  const renamed = changeItem(saved, { name: 'Another name', characters: [] }, new Date(noon))
  expect(renamed.data).toMatchObject({ name: 'Another name', stats: { typed: { ap: '2,310' } } })
  const again = save([renamed], '2142 3110 2128', '2,400', savedFrom(saved.id))
  expect(again.data).toMatchObject({ name: 'Another name', stats: { typed: { ap: '2,400' } } })
})
