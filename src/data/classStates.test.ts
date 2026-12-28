import { describe, expect, it } from 'vitest'
import kunoichiFile from '../../docs/research/kunoichi-succession/game-skills.json'
import musaFile from '../../docs/research/musa-succession/game-skills.json'
import { buildingOptions, fromSeq } from './comboBuilder.ts'
import { scoreCombo, sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { growerOf } from './growingCombo.ts'
import { defaultParameters } from './parameters.ts'

const dataOf = (file: unknown, folder: string) => sourceData(gameSource(file as GameSkillsFile), folder)
// The parameters of a first visit, as the worked examples of the spec.
const optionsOf = (folder: string) => ({
  ...buildingOptions(defaultParameters(), { folder, skills: {} }, {}, undefined),
  timings: true,
})
const kunoichi = dataOf(kunoichiFile, 'kunoichi-succession')
const options = optionsOf('kunoichi-succession')
const score = (seq: string, kind: 'combo' | 'loop' = 'combo') =>
  scoreCombo({ seq, kind, source: 'ours' }, kunoichi, options)

describe('what a class builds up', () => {
  it('gives the worked example of Kunoichi Succession', () => {
    // class-mechanics.md, "Kunoichi Succession", Check: two rounds of Ghost, Soul, Spirit and a release.
    // Each release: 29020 x 2.795 x 265 / 245 = 87732; the second is on cooldown.
    const { steps, duration, damage } = score('4660 4640 4643 4664 4661 4659 4662 4664')
    expect(steps[3].damage).toBeCloseTo(87732, -1)
    expect(steps[7].damage).toBeCloseTo(87732, -1)
    expect(steps[7].start).toBeCloseTo(4.18, 2)
    expect(duration).toBeCloseTo(5.78, 2)
    expect(damage).toBeCloseTo(391302, -1)
  })

  it('is used up, so the next use has none of it and waits for its cooldown', () => {
    // The release ended Soul and Spirit: 4661 gives Ghost alone.
    expect(score('4660 4640 4643 4664 4661 4664').break).toMatchObject({ step: 6, kind: 'cooldown' })
  })

  it('is given by a use off cooldown that lands no hit, and not used up by one that lands none', () => {
    // 4654 left before its first hit still gives Soul; 4664 left before its first hit leaves all three for the next.
    const given = score('4660 4654:0 4976 4643 4664').steps[4]
    expect(given.damage).toBeCloseTo(87732, -1)
    const kept = score('4660 4640 4643 4664:0 4646 4664').steps[5]
    expect(kept.damage).toBeCloseTo(87732, -1)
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
    const { steps } = scoreMusa('4756 ~4756')
    expect(steps[0].damage! / steps[1].damage!).toBeCloseTo((12452 / 6060) * (245 / 265), 4)
  })
})
