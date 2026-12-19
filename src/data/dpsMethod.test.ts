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

  test('a step with no time leaves damage, and no duration or DPS', () => {
    // Heart Aiming has a time only before Malice or Evasive Malice.
    // Damage by hand, skills.md Table 2: 43803.24 + 20481.76.
    const result = scoreCombo(own('HA FB'), data)
    expect(result.damage).toBeCloseTo(64285.0, 2)
    expect(result.duration).toBeUndefined()
    expect(result.dps).toBeUndefined()
    expect(result.gaps).toContainEqual({ kind: 'no-time', step: 1 })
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
})
