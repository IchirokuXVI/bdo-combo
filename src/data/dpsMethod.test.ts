// The worked examples of specs/dps-method.md, through the method's entry
// point with the real data files. Expected values are the spec's figures
// (worked out by scripts/research/dps_method.py) or hand calculations, never
// the code's own output.
import { describe, expect, test } from 'vitest'
import combosFile from '../../docs/research/ninja-succession/footage-combos.json'
import {
  attackSpeeds,
  methodData,
  scoreCombo,
  usedAttackSpeed,
  type ComboInput,
  type MethodOptions,
} from './dpsMethod.ts'
import type { SkillAddOn, Stats } from './parameters.ts'
import type { CombosFile } from './researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from './skillData.ts'

const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills, 'ninja-succession')
const combo = (id: string): ComboInput => file.combos.find((one) => one.id === id)!
const own = (seq: string): ComboInput => ({ seq, kind: 'combo', source: 'user, 2026-12-18' })

describe('the DPS method', () => {
  // Also fails when the skill that applies an effect gains from it, or when
  // the last skill is timed as if another followed it (Evasive Malice: 24).
  test('C1 as a whole: damage, duration and DPS of dps-method.md', () => {
    const result = scoreCombo(combo('C1'), data)
    // "The whole combo": the first four skills run at +40%.
    expect(result.damage).toBeCloseTo(1011503.08, 2)
    expect(result.duration).toBeCloseTo(9.341, 3)
    expect(Math.round(result.dps!)).toBe(108286)
  })

  test('C1 with the bonus off is the plain sum, in the same time', () => {
    // Attack speed still shortens the skills: 878113.77 / 9.341 s.
    const result = scoreCombo(combo('C1'), data, { bonus: false })
    expect(result.damage).toBeCloseTo(878113.77, 2)
    expect(Math.round(result.dps!)).toBe(94006)
  })

  test('C1 with all three effects up at the start', () => {
    // "The whole combo": 9.250 s, 1021479.29, 110430 %/s.
    const result = scoreCombo(combo('C1'), data, { effectsUp: { AS: 10, AP: 10, DP: 10 } })
    expect(result.duration).toBeCloseTo(9.25, 3)
    expect(result.damage).toBeCloseTo(1021479.29, 2)
    expect(Math.round(result.dps!)).toBe(110430)
  })

  test('a buff set as always on is up for every step', () => {
    // "The whole combo", attack speed buff always on: the first four skills
    // run at +55% too, 9.250 s and 109352 %/s. Attack speed gives no damage.
    const result = scoreCombo(combo('C1'), data, { alwaysOn: ['AS'] })
    expect(result.duration).toBeCloseTo(9.25, 3)
    expect(result.damage).toBeCloseTo(1011503.08, 2)
    expect(Math.round(result.dps!)).toBe(109352)
  })

  test('AP over the zone cap counts for 5%', () => {
    // "Worked examples", Smokescreen with the three buffs of C1's step 17
    // up and Black Spirit's Rage (C1 itself breaks before that step with
    // Rage): total 2220 + 30 + 20 = 2270, 20 over Hermesia's cap of 2250.
    // ap_gain = (2250 + 0.05 × 20 − 1955) / 245 = 1.20816, and
    // 5580 × 2.66935 × 1.20816 = 17995.56. Counted in full it would be 19150.
    const step = scoreCombo(own('BH1 M FB SS SM'), data, { rage: true }).steps[4]
    expect(step.skill).toBe('SM')
    expect(step.damage).toBeCloseTo(17995.56, 2)
  })

  test('the fixed part of Beheading the Dead does not change with attack speed', () => {
    // "Worked examples", Beheading the Dead after Fox Claw, 52 frames, 29.2
    // of them fixed. Nothing up: +40%, 29.2 + 22.8 × 1.55 / 1.40 = 54.44
    // (scaled whole it would be 57.57). Attack speed up: +55%, 52.
    const frames = (options: Parameters<typeof scoreCombo>[2]) =>
      scoreCombo(own('FC BH M'), data, options).steps[1].frames!
    expect(frames({})).toBeCloseTo(54.44, 2)
    expect(frames({ effectsUp: { AS: 10 } })).toBeCloseTo(52, 2)
  })

  test("C1 breaks on a cooldown only with Black Spirit's Rage", () => {
    // "Where a combo breaks": at +80% Shuriken Malice comes back at step 12
    // 3.895 s after step 2, inside its 4 s. The first 11 skills: 4.114 s,
    // 606446.14, 147419 %/s (`python scripts/research/dps_method.py C1 --rage`).
    expect(scoreCombo(combo('C1'), data).break).toBeUndefined()
    const result = scoreCombo(combo('C1'), data, { rage: true })
    expect(result.break).toMatchObject({ step: 12, kind: 'cooldown', skill: 'M' })
    expect(result.break!.ready).toBeCloseTo(0.105, 3)
    expect(result.counted).toBe(11)
    expect(result.duration).toBeCloseTo(4.114, 3)
    expect(result.damage).toBeCloseTo(606446.14, 2)
    expect(Math.round(result.dps!)).toBe(147419)
  })

  test('a combo that ends in Heart Aiming counts the skills before it', () => {
    // Heart Aiming has a time only before Malice or Evasive Malice, so it
    // cannot play in full: it is not counted, and Shadow Slash ends the
    // combo in full, 11 frames. It does not gain from its own attack speed
    // buff, so it runs at +40%.
    const result = scoreCombo(own('SS HA'), data)
    expect(result.counted).toBe(1)
    expect(result.break).toEqual({ step: 2, kind: 'last', skill: 'HA' })
    expect(result.duration).toBeCloseTo((11 * 1.55) / 1.4 / 60, 9)
  })

  test('a community combo has its timings off: plain damage, no duration or DPS', () => {
    // B1 is the same 21 skills as C1, and our tables could time them.
    const result = scoreCombo(combo('B1'), data)
    expect(result.damage).toBeCloseTo(878113.77, 2)
    expect(result.duration).toBeUndefined()
    expect(result.dps).toBeUndefined()
  })

  test('an effect runs out 10 s after it started', () => {
    // Attack speed up with 1.1 s left, so it started at -8.9 s.
    // Red Rain starts at 0: attack speed is up, so it runs at +55%.
    // Red Rain before Fox Claw: 71 frames = 1.1833 s, so Fox Claw starts
    // 10.0833 s after attack speed began:
    // it runs at +40%. It gets Red Rain's DP debuff:
    // (2220 − 1955) / (2220 − 1975) = 265 / 245, +8.16%.
    const steps = scoreCombo(own('RR FC'), data, { effectsUp: { AS: 1.1 } }).steps
    expect(steps[0].attackSpeed).toBeCloseTo(0.55, 9)
    expect(steps[0].gain).toBeCloseTo(0, 9)
    expect(steps[1].attackSpeed).toBeCloseTo(0.4, 9)
    expect(steps[1].gain).toBeCloseTo(265 / 245 - 1, 9)
  })

  // dps-method.md, "Where a combo breaks": the worked examples. Melee AP +20
  // is up at the start with 6 s left.
  const apUp = { effectsUp: { AP: 6 } }

  test('a combo with every skill counted', () => {
    const result = scoreCombo(own('SS FB RR SF FC BH BM GC SS M'), data, apUp)
    expect(result.counted).toBe(10)
    expect(Math.round(result.damage!)).toBe(559109)
    // 331 best frames; the first, Shadow Slash's 11, at +40%.
    expect(result.duration).toBeCloseTo(((11 * 1.55) / 1.4 + 320) / 60, 9)
    expect(Math.round(result.dps!)).toBe(100990)
  })

  test('a combo broken at step 4 counts 3 skills, the last in full', () => {
    const result = scoreCombo(own('SS FB RR SS SF FC BH BM GC M'), data, apUp)
    expect(result.counted).toBe(3)
    expect(result.break).toMatchObject({ step: 4, kind: 'cooldown', skill: 'SS' })
    expect(result.break!.ready).toBeCloseTo(3 - ((11 * 1.55) / 1.4 + 11 + 71) / 60, 9)
    expect(result.duration).toBeCloseTo(1.713, 3)
    expect(Math.round(result.damage!)).toBe(120426)
    expect(Math.round(result.dps!)).toBe(70302)
    expect(result.steps.map((step) => step.state)).toEqual([
      ...Array(3).fill('counted'),
      ...Array(7).fill('not-counted'),
    ])
  })

  test('a wait lasts from the end of the skill before, played in full', () => {
    const result = scoreCombo(own('SS FB RR ~SS SF FC BH BM GC M'), data, apUp)
    expect(result.break).toBeUndefined()
    expect(result.steps[3].wait).toBeCloseTo(1.287, 3)
    expect(Math.round(result.damage!)).toBe(559109)
    expect(result.duration).toBeCloseTo(6.967, 3)
    expect(Math.round(result.dps!)).toBe(80255)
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
    // `python scripts/research/dps_method.py --loop "<seq>"`.
    const seq = '~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'
    const result = scoreCombo({ seq, kind: 'loop', source: 'user, 2026-12-21' }, data)
    expect(result.loopProblem).toBeUndefined()
    expect(result.steps[0].wait).toBeCloseTo(5.634, 3)
    expect(result.duration).toBeCloseTo(14.817, 3)
    expect(result.damage).toBeCloseTo(952568.83, 2)
    expect(Math.round(result.dps!)).toBe(64290)
  })
})

// dps-method.md, "Parameters" (decisions 0058 and 0059): the user's stats,
// add-ons and attack speed in place of the constants.
describe('the DPS method with the stats of Parameters', () => {
  // Decision 0058, point 7, "Used": AP 2220, critical rate 63%, critical
  // damage 279.5%, back 27%, down and air 19%, each with the 19% of all
  // special attack damage in it, 75% back hits, Hermesia (reduction 1975, cap
  // 2250). Attack speed: 13% class, 20% level and 7% ticks here, and 10% from
  // the add-on that is always on, 50% in all.
  const stats: Stats = {
    ap: 2220,
    critRate: 0.63,
    critDamage: 2.795,
    attackSpeed: 0.4,
    backDamage: 0.27,
    downDamage: 0.19,
    airDamage: 0.19,
    backShare: 0.75,
    downShare: 0,
    airShare: 0,
    monster: { reduction: 1975, cap: 2250, over_cap: 0.05 },
  }
  const typical: MethodOptions = {
    stats,
    alwaysOnAddOns: [{ kind: 'attack_speed', gives: { attack_speed: 0.1 } }],
  }
  // Monster DP -20 on Shuriken Flight, a skill of tier 2: 10 s (0059, point 3).
  const onFlight: SkillAddOn[] = [
    { kind: 'monster_dp', skills: ['SF'], gives: { monster_dp: -20 }, seconds: 10 },
  ]

  test('C1 works up to an attack speed of 43%, and not at 44%', () => {
    // "Parameters", worked examples: C1 works up to 43%; at 44% Shuriken
    // Malice in step 20 comes 0.003 s too early. The typical user has 50%:
    // 0.4 + 0.1 must count as 50, not as a little more.
    expect(usedAttackSpeed(data, typical)).toBe(50)
    const highest = scoreCombo(combo('C1'), data, { ...typical, usedAttackSpeed: 43 })
    expect(highest.break).toBeUndefined()
    expect(attackSpeeds(combo('C1'), data, typical)).toEqual({ highest: 43 })
    const faster = scoreCombo(combo('C1'), data, { ...typical, usedAttackSpeed: 44 })
    expect(faster.break).toMatchObject({ step: 20, kind: 'cooldown', skill: 'M' })
    expect(faster.break!.ready).toBeCloseTo(0.003, 3)
  })

  test('an add-on does not count for its own skill, and does for the next', () => {
    // Shuriken Flight then Shuriken Malice: neither applies a buff, and both
    // always hit critically (bonus 50% and 100%, + 63%), x 2.795.
    //   SF: (7930 x 2 + 5664 x 2) x 2.795 = 27188 x 2.795 = 75990.46, no gain
    //   M:  4590 x 2 x 2.795 = 25658.10, x (2220 - 1955) / (2220 - 1975)
    //       = 25658.10 x 265 / 245 = 27752.64
    const steps = scoreCombo(own('SF M'), data, { stats, addOns: onFlight }).steps
    expect(steps[0].damage).toBeCloseTo(75990.46, 2)
    expect(steps[1].damage).toBeCloseTo(27752.64, 2)
  })

  test('an add-on is carried into the next pass of a loop, not after a combo that ends', () => {
    // Shuriken Malice then Shuriken Flight, whose add-on starts with it, at
    // 18 x 1.55 / 1.40 / 60 = 0.332 s. As a loop, a pass lasts the 7 s
    // of Flight's cooldown, so Malice starts again 6.668 s after Flight did,
    // inside the add-on's 10 s: 25658.10 x 265 / 245 = 27752.64. As a combo
    // that ends, Flight is the last skill and its add-on gives nothing: 25658.10.
    const loop: ComboInput = { seq: '~M SF', kind: 'loop', source: 'user, 2026-12-24' }
    const inLoop = scoreCombo(loop, data, { stats, addOns: onFlight })
    expect(inLoop.loopProblem).toBeUndefined()
    expect(inLoop.steps[0].damage).toBeCloseTo(27752.64, 2)
    const once = scoreCombo(own('M SF'), data, { stats, addOns: onFlight })
    expect(once.steps[0].damage).toBeCloseTo(25658.1, 2)
  })
})
