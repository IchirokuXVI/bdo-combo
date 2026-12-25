// Saving the combo of the combo builder (saved-data.md, "Changing").
// Expected results are read from the specs, never from the code's output.
import { expect, test } from 'vitest'
import { builtRecords, savedFrom } from './builtCombo.ts'
import { fromSeq } from './comboBuilder.ts'
import { defaultParameters } from './parameters.ts'
import { RAGE_TICK, setTick } from './parameterTicks.ts'
import type { LiveRecord, Making, SavedRecord } from './savedRecords.ts'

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
    version: 1,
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
  // dps-method.md, worked example: waits off, Shadow Slash is ready in 1.39 s at step 4.
  const records: SavedRecord[] = []
  const broken = {
    class: 'Ninja',
    spec: 'Succession',
    steps: fromSeq('SS FB RR SS SF FC BH BM GC M'),
    loop: false,
  }
  expect(builtRecords(records, broken, choices, at(morning))).toEqual({ refused: 'grey' })
})

test('a combo that is too fast for the user is saved all the same', () => {
  // dps-method.md, "Parameters": C1 works up to 43% attack speed. With Black
  // Spirit's Rage ticked a Succession Ninja has 75%, and Shuriken Malice in
  // step 12 is not ready. Decision 0058, point 16: it works at some attack
  // speed, so it can be saved.
  const first = defaultParameters()
  const parameters = { ...first, ticks: setTick(first.ticks, RAGE_TICK, true) }
  const c1 = {
    class: 'Ninja',
    spec: 'Succession',
    steps: fromSeq('BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'),
    loop: false,
  }
  const saved = builtRecords([], c1, choices, at(morning), undefined, parameters)
  expect('write' in saved && saved.write).toHaveLength(1)
})
