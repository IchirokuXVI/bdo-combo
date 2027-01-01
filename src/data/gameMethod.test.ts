import { describe, expect, it } from 'vitest'
import archerFile from '../../docs/research/archer-ascension/game-skills.json'
import darkKnightFile from '../../docs/research/dark-knight-succession/game-skills.json'
import dosaFile from '../../docs/research/dosa-awakening/game-skills.json'
import guardianFile from '../../docs/research/guardian-awakening/game-skills.json'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import kunoichiFile from '../../docs/research/kunoichi-awakening/game-skills.json'
import kunoichiSuccessionFile from '../../docs/research/kunoichi-succession/game-skills.json'
import musaFile from '../../docs/research/musa-succession/game-skills.json'
import ninjaFile from '../../docs/research/ninja-succession/game-skills.json'
import novaFile from '../../docs/research/nova-awakening/game-skills.json'
import sageFile from '../../docs/research/sage-awakening/game-skills.json'
import sorceressFile from '../../docs/research/sorceress-succession/game-skills.json'
import tamerFile from '../../docs/research/tamer-awakening/game-skills.json'
import { methodOptions } from './comboFigures.ts'
import { buffAdds, scoreCombo, sourceData, type MethodOptions } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { examplePlayer } from './examplePlayer.ts'
import type { SkillAddOn } from './parameters.ts'

const data = (json: unknown, folder: string) =>
  sourceData(gameSource(json as GameSkillsFile), folder)
const own = (seq: string) => ({ seq, kind: 'combo' as const, source: 'user, 2026-12-24' })

describe('a class from the game\'s files', () => {
  it('scores the worked example of dps-method.md', () => {
    // dps-method.md, "A class from the game's files": Hashashin Succession,
    // Absolute: Hourglass of Death, Prime: Purge, Prime: Ridge Reaver,
    // Prime: Aal's Dominion, at attack speed +27%: +20%, and the
    // +7% of Pilgrim of the Sands, always on (decision 0060, point 6).
    //
    // 60ths of a second, file frames / speed x 2 / 1.27:
    //   5493 from `a` to its way out into 5673 (piece 3, frame 18)     139.641 (147.787 at +20%, timing.md)
    //   5673 from `c`, frame 35 to 60: (2 + 23 / 1.5) x 2 / 1.27         27.297
    //   5679 from `b`, 56 to 84: (4 / 1.15 + 20 / 1.3 + 4) x 2 / 1.27    36.004
    //   5666 from `a` to its end: (7 / 1.1 + 2 / 0.7 + 5 / 1.5 + 8 / 1.1 + 18) x 2 / 1.27
    //     + 31.2 x 2, the last piece not changed by attack speed        121.970
    //   duration = 324.912 / 60                                         = 5.415 s
    // Damage, every skill with a critical chance of 100%, x 2.795:
    //   5493: 6955 x 2 x 2.795 x 265 / 245 (its own All AP +20, with the use) = 42052.20
    //   5673: 8576 x 2.795 x (265 + 285) / 245 (its first hit gives monster
    //     DP -20, which only the second gains from)                     = 53810.03
    //   5679: 9502 x 2 x 2.795 x 285 / 245 (and monster DP -20)         = 61788.21
    //   5666: 7218 x 2 x 2.795 x 285 / 245                              = 46936.15
    const result = scoreCombo(own('5493 5673 5679 5666'), data(hashashinFile, 'hashashin-succession'))
    expect(result.steps.map((step) => step.seconds!.toFixed(3))).toEqual([
      '2.327',
      '0.455',
      '0.600',
      '2.033',
    ])
    expect(result.duration).toBeCloseTo(5.415, 3)
    expect(result.damage).toBeCloseTo(204586.58, 1)
    expect(Math.round(result.dps!)).toBe(37780)
  })

  it('gives a first step cut short at once a DPS of 0', () => {
    // Prime: Nocturne's only way out into Prime: Pervasive Darkness is at frame 0: 0 damage in 0 s.
    const [first] = scoreCombo(own('4811 4810'), data(darkKnightFile, 'dark-knight-succession')).steps
    expect(first).toMatchObject({ seconds: 0, damage: 0, dps: 0, comboDps: 0 })
  })

  it('climbs a stacking passive with each skill that sets it off', () => {
    // dps-method.md, "A passive that stacks". Guardian Awakening:
    // Dragon's Calling gives critical rate +5% a stack for 20 s; Scalding
    // Thorn (5180) and Infernal Steps (5168) give 2 stacks each, with the use.
    //   5180, 2 stacks: 4599 x 2 x (1 + 1.795 x (0.63 + 0.10)) = 21250.60
    //   5168, 4 stacks, its own critical +50%, key held, 6 hits: 1847 x 6 x 2.795 = 30974.19
    //   5123 gives 1: 5 stacks, key held, 3 hits: 1548 x 3 x (1 + 1.795 x (0.63 + 0.25)) = 11979.66
    const result = scoreCombo(own('5180 5168 5123'), data(guardianFile, 'guardian-awakening'))
    expect(result.steps[0].damage).toBeCloseTo(21250.60, 2)
    expect(result.steps[1].damage).toBeCloseTo(30974.19, 2)
    expect(result.steps[2].damage).toBeCloseTo(11979.66, 2)
  })

  it('counts an always-on passive of casting speed as attack speed', () => {
    // Decision 0060, points 3 and 6. Sage Awakening: Ancients' Wisdom gives
    // casting speed +10%, always on (class-passives.md), and no attack
    // speed: 20% + 10% = 30%.
    const result = scoreCombo(own('6172'), data(sageFile, 'sage-awakening'))
    expect(result.steps[0].attackSpeed).toBeCloseTo(0.3, 9)
  })

  it('counts a buff of casting speed from a skill as attack speed', () => {
    // Decision 0060, point 3. Sorceress Succession has no passive. Prime:
    // Claws of Darkness IV (4576) gives casting speed +15% for 10 s and no
    // attack speed, so the skill after it runs at 20% + 15% = 35%.
    const result = scoreCombo(own('4576 200'), data(sorceressFile, 'sorceress-succession'))
    expect(result.steps[0].attackSpeed).toBeCloseTo(0.2, 9)
    expect(result.steps[1].attackSpeed).toBeCloseTo(0.35, 9)
  })

  it('leaves out the damage of an extra attack that needs one more key press', () => {
    // dps-method.md: Prime: Divider IV, "2905% x2, 7547% x2". Four attacks of
    // line 1, measured by the owner: 4 x 2905 = 11620, not 20904.
    expect(gameSource(musaFile as unknown as GameSkillsFile).atEnd('4744', undefined)?.base).toBe(11620)
  })

  it('gives a line its percentage by the most hits the tooltip allows it', () => {
    // dps-method.md: Absolute: Bitter Reign, "1688% x2, 3375% x2, 451% x1, max
    // 3 hits". Its first press is the first line and the third:
    //   2 x 1688 + 3 x 451 = 4729; the second press is 2 x 3375 = 6750.
    const nova = gameSource(novaFile as unknown as GameSkillsFile)
    expect(nova.atEnd('5742', 'a')?.base).toBe(4729)
    expect(nova.atEnd('5742', 'b')?.base).toBe(6750)
  })

  it('counts the last attack of a skill whose lines on cooldown stand between the others', () => {
    // dps-method.md: Sah Spree of Sonan IV, "3865% x2, 3865% x2, 6626% x2".
    // Held to the end, measured by the owner: 4 x 3865 + 2 x 6626 = 28712.
    expect(gameSource(kunoichiFile as unknown as GameSkillsFile).atEnd('2124', undefined)?.base).toBe(28712)
  })

  it('counts a flow that applies another skill\'s damage and all effects', () => {
    // dps-method.md: Flow: Fatal Blow Combo (952) after Prime: Fatal Blow III
    // (4643, "4565% x2", critical +100%). The owner measured 4 hits of 4565%:
    //   2 x 4565 x 2.795 = 25518.35 for each of the two.
    const result = scoreCombo(own('4643 952'), data(kunoichiSuccessionFile, 'kunoichi-succession'))
    expect(result.steps[0].damage).toBeCloseTo(25518.35, 2)
    expect(result.steps[1].damage).toBeCloseTo(25518.35, 2)
  })

  it('goes on without a skill the game plays by itself with another', () => {
    // Musa: Carver: Typhoon (1278) comes with Prime: Carver, "3030% x2" and
    // critical +50%, so it is no step. The first Carver has its 2 hits of 3196%
    // (class-mechanics.md, "Musa Succession"), one with each of its own. The
    // first gives monster DP -20: (3030 + 3196) x 2.795 x (1 + 265 / 245) = 36223.88.
    const result = scoreCombo(own('4756 1278'), data(musaFile, 'musa-succession'))
    expect(result.break).toBeUndefined()
    expect(result.damage).toBeCloseTo(36223.88, 2)
    // Nor can a combo be made of it.
    expect(gameSource(musaFile as unknown as GameSkillsFile).hasTime('1278')).toBe(false)
  })

  it('counts only the hits landed when the next skill cuts a skill short', () => {
    // Archer: Double Tap (3404) is "2345% x2, 7815% x2", critical +50%. Its
    // only way out into Righteous Fire (3923) is [2, 70, "b", 2]: frame 70 of
    // its third piece, where the two attacks of 2345% have landed and those
    // of frame 71 have not (decision 0048, point 5).
    //   2345 x 2 x 2.795 = 13108.55, not (2345 x 2 + 7815 x 2) x 2.795 = 56794.4
    const result = scoreCombo(own('3404 3923'), data(archerFile, 'archer-ascension'))
    expect(result.steps[0].damage).toBeCloseTo(13108.55, 3)
  })

  it('does not count attacks the files list after the end of their piece', () => {
    // Kunoichi Awakening: Lunar Dash (2142) is "2900% x1, 2900% x2", critical
    // +50%. Its second piece ends at frame 1 and has attacks at 1, 6 and 11:
    // only the first lands, with the two of the last piece, 3 as the tooltip says.
    //   2900 x 3 x 2.795 = 24316.5, not 2900 x 5 x 2.795 = 40527.5
    const result = scoreCombo(own('2142'), data(kunoichiFile, 'kunoichi-awakening'))
    expect(result.steps[0].damage).toBeCloseTo(24316.5, 3)
  })

  it('counts a typed AP buff for the next skill of the class', () => {
    // Tamer Awakening: Moonlight Strike III (1932) gives "Magic AP +28 for
    // 10 sec when using the skill". Horror Slam (2741), "7695% x2", critical
    // +100%, played to its end after it, with 2220 AP in Hermesia (reduction
    // 1975): 7695 x 2 x 2.795 x (2220 + 28 - 1975) / (2220 - 1975)
    //   = 43015.05 x 273 / 245 = 47931.06, not 43015.05 (effects.md, "Which
    // skills a typed AP buff raises").
    const result = scoreCombo(own('1932 2741'), data(tamerFile, 'tamer-awakening'))
    expect(result.steps[1].damage).toBeCloseTo(47931.06, 1)
  })

  it('breaks where the files give no way out into the next skill', () => {
    // Hashashin Succession: Sand Tornado (6118) has no way out into Prime:
    // Sand Slicer III (5676), so that cannot follow it.
    const result = scoreCombo(own('5493 6118 5676'), data(hashashinFile, 'hashashin-succession'))
    expect(result.break).toEqual({ step: 3, kind: 'exit', skill: '5676', before: '6118' })
    expect(result.counted).toBe(2)
  })
})

describe('leaving a skill after some of its hits (decision 0067)', () => {
  const kunoichi = data(kunoichiFile, 'kunoichi-awakening')

  it('counts the hits landed by then', () => {
    // Half Moon Slash (2157), 2781% a hit, always critical: x 2.795. Halo (2128)
    // can follow after its first attack: file frames 10 to 18.01 at speed 1.5,
    // so 8.01 / 1.5 x 2 / 1.3 = 8.215 at +30%, the class's 10% in it.
    const [early] = scoreCombo(own('2157:1 2128'), kunoichi).steps
    expect(early.damage).toBeCloseTo(2781 * 2.795, 6)
    expect(early.frames).toBeCloseTo(8.215, 3)
    const [whole] = scoreCombo(own('2157 2128'), kunoichi).steps
    expect(whole.damage).toBeCloseTo(2 * 2781 * 2.795, 6)
  })

  it('says when each hit lands, and leaves out those lost to the cancel', () => {
    // The first attack of 2157 is 8 file frames in: 8 / 1.5 x 2 / 1.3 = 8.205 of 60 a second.
    const [early] = scoreCombo(own('2157:1 2128'), kunoichi).steps
    expect(early.hits!.of).toBe(2)
    expect(early.hits!.times).toEqual([expect.closeTo(8.205 / 60, 4)])
  })

  it('puts the skill on its cooldown, however many hits it lands', () => {
    // Half Moon Slash has a cooldown of 3 s, and Halo takes less.
    const result = scoreCombo(own('2157:1 2128 2157'), kunoichi)
    expect(result.break).toMatchObject({ step: 3, kind: 'cooldown', skill: '2157' })
  })

  it('gives a buff with no hit landed only when it needs no attack', () => {
    // Half Moon Slash gives attack speed +10% by its use. The monster DP -20
    // of Absolute: Ankle Cutter (3112) comes with its attack.
    const up = (seq: string) => scoreCombo(own(seq), kunoichi).steps[1].up!.map(({ code }) => code)
    expect(up('2157:0 2128')).toEqual(['attack_speed:0.1:10'])
    expect(up('3112:0 2079')).toEqual([])
    expect(up('3112 2079')).toEqual(['monster_dp:-20:5'])
  })
})

describe('the attack speed of the class buff (decision 0072)', () => {
  /** The attack speed of the second skill, with these options. */
  const second = (seq: string, of: ReturnType<typeof data>, options: MethodOptions) =>
    scoreCombo(own(seq), of, options).steps[1].attackSpeed

  it('counts the higher of the class buff and a skill\'s buff, and adds Black Spirit\'s Rage', () => {
    // The worked example of 0072. Kunoichi Succession runs at 20% + 10% of
    // her passives. Absolute: Shadow Slash gives +5%, the class buff +20%:
    // +20% together, +45% with Black Spirit's Rage.
    const kunoichi = data(kunoichiSuccessionFile, 'kunoichi-succession')
    expect(second('3123 ~945', kunoichi, {})).toBeCloseTo(0.35, 9)
    expect(second('3123 ~945', kunoichi, { classBuff: true })).toBeCloseTo(0.5, 9)
    expect(second('3123 ~945', kunoichi, { classBuff: true, rage: true })).toBeCloseTo(0.75, 9)
    // The same with the attack speed of "Used", which has the class buff in it.
    expect(second('3123 ~945', kunoichi, { classBuff: true, usedAttackSpeed: 50 })).toBeCloseTo(0.5, 9)
  })

  it('counts a skill\'s buff in full beside a class buff with no attack speed', () => {
    // Succession Ninja: 20% + 13% of the passives. Shadow Slash gives +15%,
    // Prime: Malicious Cut no attack speed.
    const ninja = data(ninjaFile, 'ninja-succession')
    expect(second('4701 ~4721', ninja, { classBuff: true })).toBeCloseTo(0.48, 9)
  })
})

describe('what a skill gains from its own buffs (decision 0099)', () => {
  const kunoichi = data(kunoichiSuccessionFile, 'kunoichi-succession')
  // dps-method.md, "A skill's own buffs": Prime: Shadow Explosion (4662), 3 hits
  // of 7030%, critical +100%; each gives monster DP -20 for 5 s. 245 net AP.
  const hit = 7030 * 2.795

  it('counts a buff for the hits after the one that gives it, and not for that hit', () => {
    const [step] = scoreCombo(own('4662'), kunoichi).steps
    expect(step.damage).toBeCloseTo(hit * (1 + 265 / 245 + 265 / 245), 2)
  })

  it('counts the higher of its own buff and one that is up, and not both', () => {
    // Ninjutsu: Ankle Splitter (4031) gives monster DP -15 for 10 s.
    const [, step] = scoreCombo(own('4031 4662'), kunoichi).steps
    expect(step.damage).toBeCloseTo((hit * (260 + 265 + 265)) / 245, 2)
  })

  it('starts the buff again with each hit that gives it', () => {
    // Its hits land 9 file frames apart: the buff starts with the first, and lasts 5 s from the last.
    const [step] = scoreCombo(own('4662'), kunoichi).steps
    const { times } = step.hits!
    const buff = step.applies!.find(({ code }) => code === 'monster_dp:-20:5')!
    expect(buff.after).toBeCloseTo(times[0], 9)
    expect(buff.renewed).toBeCloseTo(times[2] - times[0], 9)
    expect(buff.seconds).toBeCloseTo(5, 9)
  })

  it('takes the gain of its own hits away with the buff', () => {
    const adds = buffAdds(own('4662'), kunoichi, {}, { step: 0, code: 'monster_dp:-20:5' })!
    expect(adds.damage).toBeCloseTo((2 * hit * 20) / 245, 2)
  })
})

describe('what a buff counts for (decision 0070)', () => {
  /** Back attack damage +5% on a skill, for some seconds. */
  const back = (skill: string, seconds: number): SkillAddOn => ({
    kind: 'back_damage',
    skills: [skill],
    gives: { back_damage: 0.05 },
    seconds,
  })
  // The worked example of dps-method.md: 5493 at 0 s, 5673 at 2.327 s, 5679
  // at 2.782 s and 5666 at 3.382 s, at +27%. The first hit of 5493 is at
  // frame 10 of its fourth piece:
  //   (28.1 / 1.2 + 31.2 + 18 / 1.2 + 9.3 / 1.35 + 10 / 2) / 30 / 1.27 = 2.139 s
  const hashashin = data(hashashinFile, 'hashashin-succession')
  const four = own('5493 5673 5679 5666')
  // 75% of the hits from behind, own back attack damage 10%.
  const gain = (0.75 * 0.05) / (1 + 0.75 * 0.6)

  it('gives no add-on of a skill that is left before its first hit', () => {
    // Prime: Nocturne's only way out into Prime: Pervasive Darkness is at frame 0.
    const darkKnight = data(darkKnightFile, 'dark-knight-succession')
    const [, plain] = scoreCombo(own('4811 4810'), darkKnight).steps
    const [, given] = scoreCombo(own('4811 4810'), darkKnight, { addOns: [back('4811', 10)] }).steps
    expect(given.damage).toBe(plain.damage)
  })

  it('starts an add-on with the first hit of its skill, for its seconds', () => {
    // 1 s from 2.139 s: up until 3.139 s, so for 5673 and 5679 and not for 5666.
    // Of the two equal hits of 5493 only the second comes after it.
    const plain = scoreCombo(four, hashashin).steps
    const { steps } = scoreCombo(four, hashashin, { addOns: [back('5493', 1)] })
    const gains = steps.map((step, i) => step.damage! / plain[i].damage! - 1)
    for (const [i, expected] of [gain / 2, gain, gain, 0].entries()) expect(gains[i]).toBeCloseTo(expected, 9)
  })

  it('counts all special attack damage of a skill in critical and back attacks', () => {
    // Dosa Awakening: Winged Kick (8777) gives +2% for 10 s. Fire: Blaze IV
    // (8789) always hits critically (+50% and 63%). The example player: critical
    // damage 279.5%, 75% of the hits from behind at +27%.
    //   (2.815 / 2.795) x (1 + 0.75 x 0.79) / (1 + 0.75 x 0.77) = 1.016732
    // Blaze also sets off All AP +22 for itself (Elements: Generate): x 267 / 245 = 1.108031.
    const options = methodOptions(examplePlayer('dosa-awakening'), { folder: 'dosa-awakening', skills: {} })
    const result = scoreCombo(own('8777 8789'), data(dosaFile, 'dosa-awakening'), options)
    expect(result.steps[1].gain).toBeCloseTo(0.108031, 6)
  })

  it('counts a buff renewed early only from when the old one would have ended', () => {
    // 5493 gives it from 2.139 to 3.139 s, 5673 from its own first hit on. Both
    // cover the second hit of 5673 and 5679, which count for neither. 5493 adds
    // what its own second hit and the first of 5673 gain, and 5673 what 5666
    // gains (their damage in the worked example).
    const options = { addOns: [back('5493', 1), back('5673', 10)] }
    const adds = (step: number) =>
      buffAdds(four, hashashin, options, { step, code: 'addon:back_damage' })!.damage
    expect(adds(0)).toBeCloseTo((42052.2 / 2 + (8576 * 2.795 * 265) / 245) * gain, 1)
    expect(adds(1)).toBeCloseTo(46936.15 * gain, 1)
  })
})
