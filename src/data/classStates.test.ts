import { describe, expect, it } from 'vitest'
import deadeyeFile from '../../docs/research/deadeye-ascension/game-skills.json'
import dosaFile from '../../docs/research/dosa-awakening/game-skills.json'
import drakaniaFile from '../../docs/research/drakania-awakening/game-skills.json'
import drakaniaSuccessionFile from '../../docs/research/drakania-succession/game-skills.json'
import kunoichiFile from '../../docs/research/kunoichi-succession/game-skills.json'
import maeguFile from '../../docs/research/maegu-awakening/game-skills.json'
import maehwaFile from '../../docs/research/maehwa-succession/game-skills.json'
import musaFile from '../../docs/research/musa-succession/game-skills.json'
import mysticFile from '../../docs/research/mystic-succession/game-skills.json'
import strikerFile from '../../docs/research/striker-succession/game-skills.json'
import wizardFile from '../../docs/research/wizard-succession/game-skills.json'
import woosaFile from '../../docs/research/woosa-succession/game-skills.json'
import wukongFile from '../../docs/research/wukong-ascension/game-skills.json'
import { buildingOptions, fromSeq } from './comboBuilder.ts'
import { scoreCombo, sourceData } from './dpsMethod.ts'
import { examplePlayer } from './examplePlayer.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { growerOf } from './growingCombo.ts'

const dataOf = (file: unknown, folder: string) => sourceData(gameSource(file as GameSkillsFile), folder)
const optionsOf = (folder: string) => ({
  ...buildingOptions(examplePlayer(folder), { folder, skills: {} }, {}, undefined),
  timings: true,
})
const kunoichi = dataOf(kunoichiFile, 'kunoichi-succession')
const options = optionsOf('kunoichi-succession')
const score = (seq: string, kind: 'combo' | 'loop' = 'combo') =>
  scoreCombo({ seq, kind, source: 'ours' }, kunoichi, options)

describe('what a class builds up', () => {
  it('gives the worked example of Kunoichi Succession', () => {
    // class-mechanics.md, "Kunoichi Succession", Check: two rounds of Ghost, Soul, Spirit and a release.
    // Each release, with Assassin's Mark up: 29020 x 2.795 x 285 / 245 = 94353; the second is on cooldown.
    const { steps, duration, damage } = score('4660 4640 4643 4664 4661 4659 4662 4664')
    expect(steps[3].damage).toBeCloseTo(94353, -1)
    expect(steps[7].damage).toBeCloseTo(94353, -1)
    expect(steps[7].start).toBeCloseTo(4.18, 2)
    expect(duration).toBeCloseTo(5.78, 2)
    expect(damage).toBeCloseTo(420372, -1)
  })

  it('is used up, so the next use has none of it and waits for its cooldown', () => {
    // The release ended Soul and Spirit: 4661 gives Ghost alone.
    expect(score('4660 4640 4643 4664 4661 4664').break).toMatchObject({ step: 6, kind: 'cooldown' })
  })

  it('is given by a use off cooldown that lands no hit, and not used up by one that lands none', () => {
    // 4654 left before its first hit still gives Soul; 4664 left before its first hit leaves all three for the next.
    const given = score('4660 4654:0 4976 4643 4664').steps[4]
    // No hit has landed, so no Assassin's Mark: 29020 x 2.795 x 265 / 245.
    expect(given.damage).toBeCloseTo(87732, -1)
    const kept = score('4660 4640 4643 4664:0 4646 4664').steps[5]
    expect(kept.damage).toBeCloseTo(94353, -1)
  })

  it('counts the same in the search, which works a combo out one skill at a time', () => {
    const seq = '4660 4640 4643 4664 4661 4659 4662 4664 ~4646 4654 4650 4664'
    const shown = score(seq)
    const skills = Object.keys((kunoichiFile as unknown as GameSkillsFile).skills)
    const grown = growerOf(kunoichi, options, skills).addAll(undefined, fromSeq(seq))
    expect(shown.break).toBeUndefined()
    expect(grown?.end?.damage).toBeCloseTo(shown.damage!, 6)
    expect(grown?.end?.duration).toBeCloseTo(shown.duration!, 9)
  })
})

describe('a use on cooldown', () => {
  // class-mechanics.md, "Musa Succession", Check.
  const musa = dataOf(musaFile, 'musa-succession')
  const scoreMusa = (seq: string) =>
    scoreCombo({ seq, kind: 'combo', source: 'ours' }, musa, optionsOf('musa-succession'))

  it('does its share of the damage, once for each state that allows it', () => {
    // Carver gives Serene Mind, off cooldown only: Blooming can be used on cooldown once.
    const { steps, break: broken } = scoreMusa('4756 4758 4756 4758 4756 4758')
    expect(steps[3].damage! / steps[1].damage!).toBeCloseTo(0.42, 4)
    expect(broken).toMatchObject({ step: 6, kind: 'cooldown', skill: '4758' })
  })

  it('has the hits with a cooldown of their own only when that is over', () => {
    // Typhoon is ready every 8 s, Carver every 6 s: 12452%, then 6060% with the first one's DP -20 (265 / 245).
    // The second half of the first one comes after the hit that gives it.
    const { steps } = scoreMusa('4756 ~4756')
    expect(steps[0].damage! / steps[1].damage!).toBeCloseTo((6226 * (245 + 265)) / (6060 * 265), 4)
  })
})

const deadeye = dataOf(deadeyeFile, 'deadeye-ascension')
const scoreDeadeye = (seq: string, kind: 'combo' | 'loop' = 'combo') =>
  scoreCombo({ seq, kind, source: 'ours' }, deadeye, optionsOf('deadeye-ascension'))

describe('a form', () => {
  // class-mechanics.md, "Drakania Awakening": 7024 and 7036 are Dragonblood, 7013 is Hexeblood, 7019 leads into it.
  const drakania = dataOf(drakaniaFile, 'drakania-awakening')
  const scoreDrakania = (seq: string, kind: 'combo' | 'loop' = 'combo') =>
    scoreCombo({ seq, kind, source: 'ours' }, drakania, optionsOf('drakania-awakening'))

  it('lets a skill out only while it is on, and the combo starts in the one its skills ask for', () => {
    expect(scoreDrakania('7024 7013').break).toEqual({ step: 2, kind: 'form', skill: '7013', form: 'Hexeblood' })
    // Combo A of the class.
    expect(scoreDrakania('7024 7036 7019 7013 7002 6996 7008 7014 7063 7020 7040').break).toBeUndefined()
    expect(scoreDrakania('7013 7019').break).toBeUndefined()
  })

  it('must be the same at the end of a loop as at its start', () => {
    // One use of 8990 leaves Marni Rounds loaded, two put Regular Ammo back. Every skill comes out with both.
    expect(scoreDeadeye('~8953 8990', 'loop').loopProblem).toMatchObject({ kind: 'form', form: 'Regular Ammo' })
    expect(scoreDeadeye('~8953 8990 8953 ~8990', 'loop')).toMatchObject({ break: undefined, loopProblem: undefined })
  })
})

describe('a cooldown that another skill ends', () => {
  // class-mechanics.md, "Deadeye", Check.
  it('ends only for the skill it comes straight after', () => {
    const { steps, break: broken } = scoreDeadeye('8953 8990 8953')
    expect(broken).toBeUndefined()
    // It swapped the ammunition too: 4775% a hit for 5258%.
    expect(steps[2].damage! / steps[0].damage!).toBeCloseTo(4775 / 5258, 3)
    expect(scoreDeadeye('8953 8961 8990 8953').break).toMatchObject({ step: 4, kind: 'cooldown', skill: '8953' })
  })

  it('ends sooner by each use, also by those of the next pass of a loop', () => {
    // class-mechanics.md, "Wizard Succession": Lightning 4 s and Voltaic Pulse 6 s off the 30 s of Voltaic Discharge.
    const wizard = dataOf(wizardFile, 'wizard-succession')
    const passOf = (seq: string) =>
      scoreCombo({ seq, kind: 'loop', source: 'ours' }, wizard, optionsOf('wizard-succession')).duration
    expect(passOf('~4999 4963 5308')).toBeCloseTo(30 - 6 - 4, 6)
    expect(passOf('~4963 4999 5308')).toBeCloseTo(30 - 6 - 4, 6)
  })
})

describe('a state that may never run out', () => {
  // class-mechanics.md, "Wukong", Check: each skill takes 2.5% of the Do energy, the gourd (9618) gives 10% a hit.
  const wukong = dataOf(wukongFile, 'wukong-ascension')
  const scoreWukong = (seq: string, kind: 'combo' | 'loop' = 'combo') =>
    scoreCombo({ seq, kind, source: 'ours' }, wukong, optionsOf('wukong-ascension'))
  const pass = '~9544 ~9553 ~9557 ~9608'

  it('breaks the combo at the skill that takes the last of it, unless it is filled again', () => {
    expect(scoreWukong(Array(10).fill(pass).join(' ')).break).toEqual({
      step: 40,
      kind: 'empty',
      skill: '9608',
      state: 'Do energy',
    })
    expect(scoreWukong(`${pass} ~9618 ${Array(10).fill(pass).join(' ')}`).break).toMatchObject({ step: 45 })
  })

  it('lets a loop start again only when each pass gives back what it takes', () => {
    expect(scoreWukong(pass, 'loop').loopProblem).toMatchObject({ kind: 'empty', state: 'Do energy' })
    expect(scoreWukong(`${pass} ~9618`, 'loop')).toMatchObject({ break: undefined, loopProblem: undefined })
  })
})

describe('the shards of Striker', () => {
  // class-mechanics.md, "Striker Succession", Check.
  const striker = dataOf(strikerFile, 'striker-succession')
  const scoreStriker = (seq: string) =>
    scoreCombo({ seq, kind: 'combo', source: 'ours' }, striker, optionsOf('striker-succession'))

  it('are all taken by Prey Hunt, so Roaring Tiger straight after it is the plain one', () => {
    const { steps } = scoreStriker('2482 ~5357')
    expect(steps[1].damage).toBeCloseTo(20203 * 2.795, -1)
  })

  it('must be 3 for Prey Hunt, or the combo breaks there', () => {
    expect(scoreStriker('2482 ~2482').break).toEqual({
      step: 2,
      kind: 'empty',
      skill: '2482',
      state: 'Martial Spirit fragment',
      needed: 30,
    })
  })

  it('fill by the fragments of each hit: 5 uses of Adamantine for all 3, as the owner counted', () => {
    const uses = (times: number) => `2482${' ~5356'.repeat(times)} ~2482`
    expect(scoreStriker(uses(4)).break).toMatchObject({ skill: '2482', kind: 'empty' })
    expect(scoreStriker(uses(5)).break).toBeUndefined()
  })

  it('are 3 again after Savage Fang, which takes one and gives one back', () => {
    expect(scoreStriker('~2490 ~2482').break).toBeUndefined()
  })
})

describe('the arrows of Stub Arrow', () => {
  // class-mechanics.md, "Maehwa Succession", Check: recorded by the owner, 2026-12-28.
  it('are three charged shots, and the last one starts the cooldown', () => {
    const maehwa = dataOf(maehwaFile, 'maehwa-succession')
    const scoreMaehwa = (seq: string) =>
      scoreCombo({ seq, kind: 'combo', source: 'ours' }, maehwa, optionsOf('maehwa-succession'))
    expect(scoreMaehwa('3183 4244 4244 4244 4244').break).toMatchObject({ step: 5, kind: 'form', skill: '4244' })
    const { steps } = scoreMaehwa('3183 4244 4244 4244 ~3183')
    expect(steps[4].start! - steps[3].start!).toBeCloseTo(14, 6)
  })
})

describe('the AP of Red Blade', () => {
  // class-mechanics.md, "Maehwa Succession", Check: 2 x 3194 x 2.795 x (245 + 24) / 245, as Stub Arrow is always critical.
  const maehwa = dataOf(maehwaFile, 'maehwa-succession')
  const options = optionsOf('maehwa-succession')

  it('is up from the first skill of a combo', () => {
    const { steps } = scoreCombo({ seq: '3183', kind: 'combo', source: 'ours' }, maehwa, options)
    expect(steps[0].damage).toBeCloseTo(19603, -1)
  })

  it('is up from the first skill in the search too', () => {
    const grown = growerOf(maehwa, options, ['3183']).addAll(undefined, fromSeq('3183'))
    expect(grown?.end?.damage).toBeCloseTo(19603, -1)
  })
})

describe('states of which only two can be up', () => {
  // class-mechanics.md, "Dosa Awakening", Check: combo A of the class in a loop sets off 8 circles of 9725%.
  it('ends the oldest, and each is set off once by the skill it feeds', () => {
    const dosa = dataOf(dosaFile, 'dosa-awakening')
    const combo = '~8801 8803 8809 8808 8806 8797 8804 8793 8807 8789 8785 8806 8805'
    const options = optionsOf('dosa-awakening')
    const { steps } = scoreCombo({ seq: combo, kind: 'loop', source: 'ours' }, dosa, options)
    const plain = scoreCombo(
      { seq: combo, kind: 'loop', source: 'ours' },
      { ...dosa, source: { ...dosa.source, states: () => undefined } },
      options,
    )
    // The usual critical hits of a skill with no bonus: 63%, dps-method.md. All AP +22 of Elements: Generate is up at
    // each, (245 + 22) / 245 = 1.090: the first was not reached by the last one, but gives it itself.
    const circle = 9725 * 2.13085
    const setOff = steps.flatMap(({ damage }, i) => {
      const more = damage! - plain.steps[i].damage!
      return more > 1 ? [[i + 1, Number((more / circle).toFixed(3))]] : []
    })
    expect(setOff).toEqual([1, 3, 4, 5, 8, 10, 11, 13].map((step) => [step, 1.09]))

    // Water, earth and wood leave three circles, none of which the next feeds: metal then finds no water.
    const last = (seq: string, data = dosa) =>
      scoreCombo({ seq, kind: 'combo', source: 'ours' }, data, options).steps.at(-1)!.damage!
    const without = { ...dosa, source: { ...dosa.source, states: () => undefined } }
    // 8810 gives the All AP +22 before it.
    expect(last('8810 8797') - last('8810 8797', without)).toBeCloseTo((circle * 267) / 245, 0)
    expect(last('8810 8808 8785 8797') - last('8810 8808 8785 8797', without)).toBe(0)
  })
})

describe('a skill left before its first hit', () => {
  // class-mechanics.md, "Woosa Succession": the cloud of Cloudrise, 7 x 5202% = 36 414%, goes on alone.
  it('leaves behind what comes only then', () => {
    const woosa = dataOf(woosaFile, 'woosa-succession')
    const damageOf = (seq: string) =>
      scoreCombo({ seq, kind: 'combo', source: 'ours' }, woosa, optionsOf('woosa-succession')).steps[0]
        .damage!
    // Its critical hits are certain: 2.79500 times as much, dps-method.md.
    expect(damageOf('7633:0 7585')).toBeCloseTo(36414 * 2.795, 0)
    expect(damageOf('7633:7 7585')).toBeCloseTo((5 * 4370 + 2 * 7283) * 2.795, 0)
  })
})

describe('a stronger start', () => {
  // class-mechanics.md, "Maegu Awakening", Check: Encore 14 860% plain, 18 575% out of an Emberclaw skill.
  it('counts only when the skill before leads into it', () => {
    const maegu = dataOf(maeguFile, 'maegu-awakening')
    const encore = (seq: string) =>
      scoreCombo({ seq, kind: 'combo', source: 'ours' }, maegu, optionsOf('maegu-awakening')).steps.at(-1)!
        .damage!
    expect(encore('7340 7341')).toBeCloseTo(14860 * 2.13085, 0)
    expect(encore('7350 7340 7341')).toBeCloseTo(18575 * 2.13085, 0)
  })
})

describe('a counter', () => {
  // class-mechanics.md, "Drakania Succession", Check: 18 ions pay for six skills, and Skewer and Abyssal Fang give 18 again.
  it('runs dry after what it can pay for, and is filled again', () => {
    const drakania = dataOf(drakaniaSuccessionFile, 'drakania-succession')
    const lastOf = (seq: string) =>
      scoreCombo({ seq, kind: 'combo', source: 'ours' }, drakania, optionsOf('drakania-succession')).steps.at(-1)!
        .damage!
    // Its critical hits are certain: 2.79500 times as much, dps-method.md.
    expect(lastOf('6981 6917 6980 6904 6908 6900 ~6917')).toBeCloseTo(2 * 6844 * 2.795, 0)
    expect(lastOf('6981 6917 6980 6904 6908 6900 6921 6923 ~6917')).toBeCloseTo(2 * 14226 * 2.795, 0)
  })

  // class-mechanics.md, "Mystic Succession", Check: the loop of a player has four strong spenders.
  // 30 fragments make it strong. S219, a player: two skills fill them after a spender, not from nothing.
  it('fills by the fragments of each hit, more in a row, and a wait ends the row and not the fragments', () => {
    const mystic = dataOf(mysticFile, 'mystic-succession')
    const plain = { ...mystic, source: { ...mystic.source, states: () => undefined } }
    const damageOf = (seq: string, kind: 'combo' | 'loop', data = mystic) =>
      scoreCombo({ seq, kind, source: 'ours' }, data, optionsOf('mystic-succession')).steps.map(
        ({ damage }) => damage!,
      )
    // With nothing built up each does its lower damage.
    const loop = '~5403 5394:6 5404 2787 5384 5408 5402 5394 5404 5390 5398 5406'
    const [counted, lower] = [damageOf(loop, 'loop'), damageOf(loop, 'loop', plain)]
    expect([2, 5, 8, 11].map((n) => counted[n] / lower[n])).toEqual(
      [13556 / 6259, 17137 / 6552, 13556 / 6259, 14081 / 6226].map((share) => expect.closeTo(share, 6)),
    )
    const share = (seq: string) => damageOf(seq, 'combo').at(-1)! / damageOf(seq, 'combo', plain).at(-1)!
    // Hurricane Kick has 4 hits of 3, in a row of 6; Tornado Kick 2 hits of the same.
    const strong = 13556 / 6259
    expect(share('2787 5384 5404')).toBeCloseTo(1, 6) // 12 + 12
    expect(share('5406 2787 5384 5404')).toBeCloseTo(strong, 6) // 24 + 12
    expect(share('5403 5384 ~5403 5404')).toBeCloseTo(1, 6) // 6 + 12, a wait, 6; in a row 12
    expect(share('5406 2787 5384 5403 ~5384 5404')).toBeCloseTo(strong, 6) // full before the wait
  })
})
