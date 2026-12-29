import { describe, expect, it } from 'vitest'
import agentFile from '../../docs/research/agent-awakening/game-skills.json'
import corsairFile from '../../docs/research/corsair-awakening/game-skills.json'
import mysticFile from '../../docs/research/mystic-awakening/game-skills.json'
import novaFile from '../../docs/research/nova-succession/game-skills.json'
import sorceressAwakeningFile from '../../docs/research/sorceress-awakening/game-skills.json'
import sorceressFile from '../../docs/research/sorceress-succession/game-skills.json'
import tamerFile from '../../docs/research/tamer-awakening/game-skills.json'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'

const source = (json: unknown) => gameSource(json as GameSkillsFile)

describe('what a class\'s mechanic adds to a skill', () => {
  it('lands with the skill\'s own hits, a part of it when the skill is left early', () => {
    // dps-method.md, "What a class adds". Tamer Awakening, 1921 Allround Spinner: 6 x 5309, and 5 hits
    // of Heuklang, 933% each.
    //   whole: 31854 + 4665 = 36519. 3 of its 6 hits before 1927: 3 x 5309 + floor(5 x 3 / 6) x 933 = 17793.
    const tamer = source(tamerFile)
    expect(tamer.atEnd('1921', undefined)?.base).toBe(36519)
    expect(tamer.before('1921', 'a', '1927', 3)?.base).toBe(17793)
  })

  it('counts the worked examples of class-mechanics.md', () => {
    // Mystic Awakening, with a shard: 2 x 8723 + 12597 and 2 x 5038 + 2 x 5038.
    const mystic = source(mysticFile)
    const withShard = (skill: string) =>
      mystic.atEnd(skill, undefined)!.under!(new Set(['state:shards:10'])).reduce((sum, { base }) => sum + base, 0)
    expect(withShard('2802')).toBe(30043)
    expect(withShard('2790')).toBe(20152)
    // Corsair Awakening: 6703, a Patraca, 2 x 9023 + 2 x 1962; 6692, 2 x 8886 + 2 x 2632.
    const corsair = source(corsairFile)
    expect(corsair.atEnd('6703', undefined)?.base).toBe(21970)
    expect(corsair.atEnd('6692', undefined)?.base).toBe(23036)
  })

  it('makes the skill\'s own hits stronger, not those that are added', () => {
    // Sorceress Succession with a shard: 4568 2 x 5018 x 1.4; 1500 the same and one hit more of 7025.2.
    const sorceress = source(sorceressFile)
    expect(sorceress.atEnd('4568', undefined)?.base).toBeCloseTo(14050.4, 3)
    expect(sorceress.atEnd('1500', undefined)?.base).toBeCloseTo(21075.6, 3)
  })

  it('comes only with the starts that bring it', () => {
    // Nova Succession, 5967: 2 x 5034 + 2 x 9975 = 30018, 4 hits of the guards at 774%, and out of
    // start c without the 3 hits of Axian at 868%.
    const nova = source(novaFile)
    expect(nova.atEnd('5967', 'a')?.base).toBe(30018 + 3096 + 2604)
    expect(nova.atEnd('5967', 'c')?.base).toBe(30018 + 3096)
  })

  it('is lost when the skill that takes it away comes straight after', () => {
    // Sorceress Awakening, measured by the owner on 2026-12-28: 1800 hits 2 x 5187 and its blades 4 x 928,
    // 14086. With 1801 straight after no blade hits: 10374.
    const sorceress = source(sorceressAwakeningFile)
    expect(sorceress.before('1800', 'a', '1791')?.base).toBe(14086)
    expect(sorceress.before('1800', 'a', '1801')?.base).toBe(10374)
  })

  it('gives a critical bonus only to the hits that the tooltip gives it to', () => {
    // dps-method.md, "What a class adds". Agent Awakening, 9167 Wraithfire: 2 x 3942 = 7884 without it, and
    // the Realm of the Dead, 4 x 3016 + 4 x 4320 = 29344, with +100%.
    const [own, realm] = source(agentFile).crits('9167')
    expect([own.share * 37228, own.bonus]).toEqual([expect.closeTo(7884, 6), 0])
    expect([realm.share * 37228, realm.bonus]).toEqual([expect.closeTo(29344, 6), 1])
  })
})
