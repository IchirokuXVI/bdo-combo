// The worked examples of specs/dps-method.md and the C1 table of
// specs/ninja-succession-strings.md, through the method's entry point with
// the real data files. Expected values are the specs' figures or hand
// calculations, never the code's own output.
import { describe, expect, test } from 'vitest'
import combosFile from '../../docs/research/ninja-succession/combos.json'
import { methodData, scoreCombo, type ComboInput } from './dpsMethod.ts'
import type { CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills)
const combo = (id: string): ComboInput => file.combos.find((one) => one.id === id)!
const own = (seq: string): ComboInput => ({ seq, kind: 'combo', source: 'user, 2026-12-18' })

describe('the DPS method', () => {
  // Also fails when the skill that applies an effect gains from it, or when
  // the last skill is timed as if another followed it (Evasive Malice: 24).
  test('C1 as a whole: damage, duration and DPS of dps-method.md', () => {
    const result = scoreCombo(combo('C1'), data)
    expect(result.damage).toBeCloseTo(1006927.84, 2)
    expect(result.duration).toBeCloseTo(9.62, 3)
    expect(Math.round(result.dps!)).toBe(104670)
  })

  test('C1 with the bonus off is the plain sum', () => {
    const result = scoreCombo(combo('C1'), data, { bonus: false })
    expect(result.damage).toBeCloseTo(878113.77, 2)
    expect(Math.round(result.dps!)).toBe(91280)
  })

  test('C1 with all three effects up at the start (strings spec: 105885)', () => {
    const result = scoreCombo(combo('C1'), data, { effectsUp: { AS: 10, AP: 10, DP: 10 } })
    expect(Math.round(result.dps!)).toBe(105885)
  })

  test('a combo that ends in Heart Aiming counts the skills before it', () => {
    // Heart Aiming has a time only before Malice or Evasive Malice, so it
    // cannot play in full: it is not counted, and Shadow Slash ends the
    // combo in full, 11 frames.
    const result = scoreCombo(own('SS HA'), data)
    expect(result.counted).toBe(1)
    expect(result.break).toEqual({ step: 2, kind: 'last', skill: 'HA' })
    expect(result.duration).toBeCloseTo((11 * 1.04) / 60, 9)
  })

  test('a community combo has its timings off: plain damage, no duration or DPS', () => {
    // B1 is the same 21 skills as C1, and our tables could time them.
    const result = scoreCombo(combo('B1'), data)
    expect(result.damage).toBeCloseTo(878113.77, 2)
    expect(result.duration).toBeUndefined()
    expect(result.dps).toBeUndefined()
  })

  test('an effect runs out 10 s of counted time after it started', () => {
    // Attack speed up with 1.2 s left, so it started at -8.8 s.
    // Red Rain starts at 0: attack speed is up, +7%.
    // Red Rain before Fox Claw: 71 best frames × 1.04 = 73.84 counted
    // = 1.2307 s, so Fox Claw starts 10.0307 s after attack speed began:
    // no attack speed. It gets Red Rain's DP debuff, +5%.
    // (In best frames, 71 / 60 = 1.1833 s, attack speed would still be up.)
    const steps = scoreCombo(own('RR FC'), data, { effectsUp: { AS: 1.2 } }).steps
    expect(steps[0].bonus).toBeCloseTo(0.07, 9)
    expect(steps[1].bonus).toBeCloseTo(0.05, 9)
  })

  // dps-method.md, "Where a combo breaks": the worked examples. Melee AP +20
  // is up at the start with 6 s left.
  const apUp = { effectsUp: { AP: 6 } }

  test('a combo with every skill counted', () => {
    const result = scoreCombo(own('SS FB RR SF FC BH BM GC SS M'), data, apUp)
    expect(result.counted).toBe(10)
    expect(Math.round(result.damage!)).toBe(560513)
    expect(result.duration).toBeCloseTo((331 * 1.04) / 60, 9)
    expect(Math.round(result.dps!)).toBe(97696)
  })

  test('a combo broken at step 4 counts 3 skills, the last in full', () => {
    const result = scoreCombo(own('SS FB RR SS SF FC BH BM GC M'), data, apUp)
    expect(result.counted).toBe(3)
    expect(result.break).toMatchObject({ step: 4, kind: 'cooldown', skill: 'SS' })
    expect(result.break!.ready).toBeCloseTo(3 - (93 * 1.04) / 60, 9)
    expect(result.duration).toBeCloseTo(1.761, 3)
    expect(Math.round(result.damage!)).toBe(123061)
    expect(Math.round(result.dps!)).toBe(69879)
    expect(result.steps.map((step) => step.state)).toEqual([
      ...Array(3).fill('counted'),
      ...Array(7).fill('not-counted'),
    ])
  })

  test('a wait lasts from the end of the skill before, played in full', () => {
    const result = scoreCombo(own('SS FB RR ~SS SF FC BH BM GC M'), data, apUp)
    expect(result.break).toBeUndefined()
    expect(result.steps[3].wait).toBeCloseTo(1.239, 3)
    expect(Math.round(result.damage!)).toBe(560513)
    expect(result.duration).toBeCloseTo(7.125, 3)
    expect(Math.round(result.dps!)).toBe(78665)
  })

  test('Black Moonlight does not start after a wait', () => {
    // Fox Claw may come before it, but not with a wait between them.
    const result = scoreCombo(own('FC ~BM'), data)
    expect(result.break).toEqual({ step: 2, kind: 'entry-wait', skill: 'BM' })
  })

  test('a skill with no time is left out of every check and every time', () => {
    // Ninja Step has no data: Malice is cut short by Evasive Malice (3
    // frames), and Fox Claw still cannot follow Malice.
    const withStep = scoreCombo(own('M NS EM'), data)
    expect(withStep.duration).toBeCloseTo(scoreCombo(own('M EM'), data).duration!, 9)
    expect(withStep.untimed).toBe(1)
    expect(withStep.steps[1].state).toBe('no-timings')
    expect(scoreCombo(own('M NS FC'), data).break).toEqual({
      step: 3,
      kind: 'entry',
      skill: 'FC',
      before: 'M',
    })
  })

  test('a skill with damage and no time adds no damage', () => {
    // Ankle Cutter has hits and no time.
    const withIt = scoreCombo(own('SS FB AC RR'), data)
    const without = scoreCombo(own('SS FB RR'), data)
    expect(withIt.damage).toBeCloseTo(without.damage!, 6)
    expect(withIt.dps).toBeCloseTo(without.dps!, 6)
  })

  test('a loop whose first skill is on cooldown at the restart is a problem', () => {
    // One pass of Shadow Slash then Fatal Blow works; it restarts after
    // 22 frames, inside Fatal Blow's 6 s cooldown.
    const result = scoreCombo({ seq: 'SS FB', kind: 'loop', source: 'user, 2026-12-21' }, data)
    expect(result.break).toBeUndefined()
    expect(result.loopProblem).toMatchObject({ step: 1, kind: 'cooldown' })
  })

  test('a loop is scored in its steady state, with the wait back to the start', () => {
    // dps-method.md, Window: the same figures as
    // `python scripts/research/ninja_loop_search.py --check "<seq>"`.
    const seq = '~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'
    const result = scoreCombo({ seq, kind: 'loop', source: 'user, 2026-12-21' }, data)
    expect(result.loopProblem).toBeUndefined()
    expect(result.steps[0].wait).toBeCloseTo(5.648, 3)
    expect(result.duration).toBeCloseTo(15.129, 3)
    expect(result.damage).toBeCloseTo(955630.9, 1)
    expect(Math.round(result.dps!)).toBe(63164)
  })
})
