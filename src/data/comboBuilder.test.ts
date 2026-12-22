// The rules of the combo builder, through its entry points with the real
// data files. Expected values are the hand calculations of app-screens.md
// ("Combo builder") and dps-method.md ("Where a combo breaks").
import { describe, expect, test } from 'vitest'
import combosFile from '../../docs/research/ninja-succession/combos.json'
import { fromSeq, pickRow, placeWaits, toSeq } from './comboBuilder.ts'
import { methodData } from './dpsMethod.ts'
import type { CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'
import { classSkills, loadSkillTable } from './skillVersions.ts'

const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills)

describe('the combo builder', () => {
  test('with waits allowed, a wait is written where it fixes the combo', () => {
    // The second Shadow Slash is on cooldown at step 4 (dps-method.md).
    const steps = placeWaits(fromSeq('SS FB RR SS SF FC BH BM GC M'), false, data)
    expect(toSeq(steps)).toBe('SS FB RR ~SS SF FC BH BM GC M')
  })

  test('a skill that cuts the last skill short shows its time less what that skill loses', () => {
    // Evasive Malice after Malice: 30 − (18 − 3) = 15 frames, usual 30.
    const row = pickRow(
      { steps: fromSeq('M'), loop: false, waits: false },
      { id: 'EM', kind: 'skill', name: 'Evasive Shuriken Malice', skills: ['EM'] },
      data,
    )
    expect(row.seconds).toBeCloseTo((15 * 1.04) / 60, 9)
    expect(row.usual).toBeCloseTo((30 * 1.04) / 60, 9)
    expect(row.fasterAfter).toBe('M')
  })
})

describe('the skills of a class with no research', () => {
  test('one row for each skill, in the version of its spec', async () => {
    // skill-classes.json, read 2026-12-20: Prime: Black Moonlight III is
    // 4704; Absolute: Black Moonlight is 3121; Ninja Step III is 1684.
    const table = await loadSkillTable()
    const named = (spec: string, name: string) =>
      classSkills(table, 'Ninja', spec)
        .filter((entry) => entry.name.replace(/^(Prime|Absolute|Ninjutsu): /, '').replace(/ [IVX]+$/, '') === name)
        .map((entry) => entry.no)
    expect(named('Succession', 'Black Moonlight')).toEqual([4704])
    expect(named('Awakening', 'Black Moonlight')).toEqual([3121])
    expect(named('Succession', 'Ninja Step')).toEqual([1684])
  })
})
