// The rules of the combo builder, through its entry points with the real
// data files. Expected values are the hand calculations of app-screens.md
// ("Combo builder") and dps-method.md ("Where a combo breaks").
import { describe, expect, test } from 'vitest'
import kunoichiFile from '../../docs/research/kunoichi-awakening/game-skills.json'
import combosFile from '../../docs/research/ninja-succession/footage-combos.json'
import { fromSeq, keepHits, pickRow, placeWaits, scoreBuilding, toSeq } from './comboBuilder.ts'
import { methodData, sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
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

  test('a loop also gets the wait that only its second pass needs', () => {
    // Moon Dive (12 s) must wait to start again. The attack speed of Ghost Claw
    // is then still up, so the second pass is faster: Malice (4 s) starts at
    // 0.917 s and again at 4.850 s, 0.067 s too soon.
    const steps = placeWaits(fromSeq('MD CT M RR EM SM SS BM GC M'), true, data)
    expect(toSeq(steps)).toBe('~MD CT M RR EM SM SS BM GC ~M')
    const { loopProblem, steps: scored } = scoreBuilding(steps, true, data)
    expect(loopProblem).toBeUndefined()
    expect(scored.at(-1)!.wait).toBeCloseTo(4 - (4.85 - 0.917), 2)
  })

  test('a skill that cuts the last skill short shows its time less what that skill loses', () => {
    // Evasive Malice after Malice: 30 − (18 − 3) = 15 frames, usual 30.
    const row = pickRow(
      { steps: fromSeq('M'), loop: false, waits: false },
      { id: 'EM', kind: 'skill', name: 'Evasive Shuriken Malice', skills: ['EM'] },
      data,
    )
    expect(row.seconds).toBeCloseTo(15 / 60, 9)
    expect(row.usual).toBeCloseTo(30 / 60, 9)
    expect(row.fasterAfter).toBe('M')
  })
})

describe('a skill left after some of its hits (decision 0067, point 6)', () => {
  test('lands all of them again when the skill after it does not allow the number', () => {
    // Half Moon Slash (2157) can be left after 0 or 1 of its 2 hits into Halo
    // (2128), and Halo only after both of its own.
    const kunoichi = sourceData(
      gameSource(kunoichiFile as unknown as GameSkillsFile),
      'kunoichi-awakening',
    )
    const kept = (seq: string) => toSeq(keepHits(fromSeq(seq), false, kunoichi))
    expect(kept('2157:1 2128 2157')).toBe('2157:1 2128 2157')
    expect(kept('2157:1')).toBe('2157')
    expect(kept('2157:1 ~2128')).toBe('2157 ~2128')
    expect(kept('2128:1 2157:1 2128')).toBe('2128 2157:1 2128')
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

  test('a skill that another one replaces is not listed in that spec', async () => {
    // Decision 0092. The Witch's 4949 Prime: Blizzard: Domain replaces 3139 Absolute: Blizzard, which replaces 846
    // Ultimate: Blizzard: the names do not say it.
    const table = await loadSkillTable()
    const blizzards = (spec: string) =>
      classSkills(table, 'Witch', spec)
        .map((entry) => entry.no)
        .filter((no) => [846, 3139, 4949].includes(no))
    expect(blizzards('Succession')).toEqual([4949])
    expect(blizzards('Awakening')).toEqual([3139])
  })
})
