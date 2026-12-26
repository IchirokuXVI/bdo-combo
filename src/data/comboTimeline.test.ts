import { expect, test } from 'vitest'
import { fromSeq, scoreBuilding } from './comboBuilder.ts'
import { comboTimeline } from './comboTimeline.ts'
import { FOOTAGE_DATA, FOOTAGE_SKILLS } from './footageSamples.ts'

const timelineOf = (seq: string, loop = false) => {
  const steps = fromSeq(seq)
  return comboTimeline(scoreBuilding(steps, loop, FOOTAGE_DATA), steps, loop, FOOTAGE_SKILLS, 40)!
}

// The loop of the owner's mock: 14.817 s, `computed` with dps_method.py.
// Shadow Slash applies Attack speed +15% at 0.535 s and Ghost Claw at
// 3.033 s, for 10 s: up to 13.033 s, so nothing of it is left at the start.
// Red Rain applies the DP debuff at 7.449 s: up to 17.449 s, 2.632 s into
// the next pass.
test('a loop draws what the pass before left, and only that', () => {
  const loop = timelineOf('~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM', true)
  expect(loop.end).toBeCloseTo(14.817, 3)
  const spans = (name: string) => loop.buffs.find((buff) => buff.name === name)!.spans
  expect(spans('Attack speed +15%')[0].from).toBeCloseTo(0.535, 2)
  expect(spans('DP debuff')[0].from).toBe(0)
  expect(spans('DP debuff')[0].to).toBeCloseTo(2.632, 2)
})

// The first hit of Beheading cannot be the last skill, so alone it is not
// counted and there are no checks to take the gaps from.
test('with no skill counted, every buff is never applied', () => {
  const notes = timelineOf('BH1').buffs.map(({ note }) => note)
  expect(notes).toEqual(['Never applied', 'Never applied', 'Never applied'])
})

// Shadow Slash is ready after 3 s and Fatal Blow after 6 s (skills.json), so
// a pass lasts 6 s: Fatal Blow is just ready in the next one. Neither skill
// is used twice in one pass.
test('the closest call of a loop counts the use in the next pass', () => {
  const loop = timelineOf('~SS FB', true)
  expect(loop.end).toBeCloseTo(6, 9)
  expect(loop.closest).toMatchObject({ name: 'Fatal Blow', step: 2, nextPass: true })
  expect(loop.closest!.spare).toBeCloseTo(0, 9)
})
