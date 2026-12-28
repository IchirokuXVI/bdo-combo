// The rules of app-screens.md, "Skills". Expected values are worked out by
// hand from game-skills.json with the time rule of game-files/timing.md:
// a piece takes its animation frames / its speed, and 30 of them are 60 here.
import { describe, expect, test } from 'vitest'
import agentFile from '../../docs/research/agent-awakening/game-skills.json'
import corsairFile from '../../docs/research/corsair-awakening/game-skills.json'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import kunoichiFile from '../../docs/research/kunoichi-awakening/game-skills.json'
import musaFile from '../../docs/research/musa-succession/game-skills.json'
import rangerFile from '../../docs/research/ranger-awakening/game-skills.json'
import rangerSuccessionFile from '../../docs/research/ranger-succession/game-skills.json'
import sorceressFile from '../../docs/research/sorceress-succession/game-skills.json'
import strikerFile from '../../docs/research/striker-succession/game-skills.json'
import tamerFile from '../../docs/research/tamer-awakening/game-skills.json'
import warriorFile from '../../docs/research/warrior-succession/game-skills.json'
import type { GameSkillsFile } from './gameSkills.ts'
import { leftOut } from './ourChanges.ts'
import { groupFirst, skillDetails, skillRows } from './skillPage.ts'

const agent = agentFile as unknown as GameSkillsFile
const corsair = corsairFile as unknown as GameSkillsFile
const hashashin = hashashinFile as unknown as GameSkillsFile
const ranger = rangerFile as unknown as GameSkillsFile
const kunoichi = kunoichiFile as unknown as GameSkillsFile
const musa = musaFile as unknown as GameSkillsFile
const sorceress = sorceressFile as unknown as GameSkillsFile
const rangerSuccession = rangerSuccessionFile as unknown as GameSkillsFile
const striker = strikerFile as unknown as GameSkillsFile
const tamer = tamerFile as unknown as GameSkillsFile
const warrior = warriorFile as unknown as GameSkillsFile
const HOURGLASS = '5493'

describe('the list of skills', () => {
  test('has the ones with damage first, each part by name without what is before the colon', () => {
    const names = skillRows(hashashin, (no) =>
      leftOut({ class: 'Hashashin', spec: 'Succession' }, no),
    ).map(({ name }) => name)
    expect(names.slice(0, 4)).toEqual([
      "Prime: Aal's Breath",
      "Aal's Command",
      "Prime: Aal's Dominion",
      "Aal's Mirage",
    ])
    // The left out one had damage. Aal's Protection has none: it is after
    // every skill with damage, the last of which is Twisted Authority.
    const at = names.indexOf('Succession: Hourglass of Death')
    expect(names[at - 1]).toBe('Absolute: Hourglass of Death')
    expect(names[names.indexOf("Aal's Protection") - 1]).toBe('Elvia: Twisted Authority')
  })
})

describe('a cancel into another skill', () => {
  test('that loses hits has its first frame, the hits landed by then and the frame after them all', () => {
    // Piercing Tornado: from the start of piece 3, 60 × (28.1 / 1.2 + 31.2) / 30
    // = 109.2, before both hits; or from frame 12.01 of piece 4, after both:
    // + 60 × (18 / 1.2 + 9.3 / 1.35 + 10 / 2 + 2.01 / 1.2) / 30 = 166.4.
    const { into } = skillDetails(hashashin, HOURGLASS, 0)!
    const tornado = into.find(({ name }) => name === 'Prime: Piercing Tornado')
    expect(tornado).toMatchObject({
      name: 'Prime: Piercing Tornado',
      frame: 109,
      landed: '0 of 2',
      loses: true,
      afterHits: 166,
      start: 'Start 2 of 2',
    })
  })
})

describe('a skill that loses hits at its first frame', () => {
  test('is in the group of that frame and in the one after all hits', () => {
    // Piercing Tornado: 109 and 166, worked out above. Its cancel has 109 only.
    const { into, timeline } = skillDetails(hashashin, HOURGLASS, 0)!
    const inGroup = (frame: number) =>
      groupFirst(into, timeline!.rows.find((row) => row.frame === frame)!).first.map(
        ({ name }) => name,
      )
    expect(inGroup(109)).toEqual(['Prime: Piercing Tornado'])
    expect(inGroup(166)).toEqual(['Prime: Piercing Tornado'])
  })
})

describe('an attack the files list after the end of its piece', () => {
  test('is no hit of the skill', () => {
    // Lunar Dash (2142): the second piece ends at frame 1 and has attacks at
    // 1, 6 and 11; the last has two. 3 land, as its tooltip says.
    const { hits, into } = skillDetails(kunoichi, '2142', 0)!
    expect(hits).toHaveLength(3)
    expect(into.find(({ no }) => no === '2124')).toMatchObject({ landed: '3 of 3', loses: false })
  })
})

describe('a skill whose attacks do not add up to its tooltip', () => {
  test('has its table of hits, marked as in doubt, and the damage of the tooltip', () => {
    // Absolute: Dark Split: 1298% x1, 2596% x1 and twice 3894% x1, 11682. Its
    // attacks are two of the first line, one of the second and one of the third.
    const { hits, hitsInDoubt, figures } = skillDetails(sorceress, '2878', 0)!
    expect(hits.map(({ damage }) => damage)).toEqual(['1,298%', '1,298%', '2,596%', '3,894%'])
    expect(hitsInDoubt).toBe(true)
    expect(figures[0].value).toBe('11,682%')
  })
})

describe('a skill with more hits in the files than its tooltip lists', () => {
  test('has the damage and the hits of the files, in its row too, and names both', () => {
    // Absolute: Splashin' Around (6487): six lines "2133% x1", 6 x 2133 =
    // 12798. With the key held its pieces have 8 attacks of line 1, 8 x 2133
    // = 17064.
    const { figures, inconsistent, hitsInDoubt } = skillDetails(corsair, '6487', 0)!
    expect(figures.slice(0, 2).map(({ value }) => value)).toEqual(['17,064%', '8'])
    expect(inconsistent!.text).toMatch(/12,798% in 6 hits.* 17,064% in 8/)
    expect(hitsInDoubt).toBe(false)
    const row = skillRows(corsair, () => undefined).find(({ no }) => no === '6487')!
    expect(row.line).toMatch(/^17,064%, /)
  })

  test('has those of the files too when the tooltip gives a "max" of hits', () => {
    // Violation III (9150): "3026% x1, max 4 hits" twice, so 2 x 3026 = 6052
    // without the max. Its first start has 4 attacks of each line, 8 x 3026
    // = 24208.
    const { figures, inconsistent } = skillDetails(agent, '9150', 0)!
    expect(figures.slice(0, 2).map(({ value }) => value)).toEqual(['24,208%', '8'])
    expect(inconsistent!.text).toMatch(/6,052% in 2 hits.* 24,208% in 8/)
  })
})

describe('a skill that a Succession passive adds hits to', () => {
  test('has them in its damage and hits, from the best of its starts, and in its row', () => {
    // Absolute: Deep Ground Slash (2850): 2 x 3525 = 7050. One of its starts
    // also has the 3032 of Succession: Warrior's Spirit: 10082 in 3 hits.
    const { figures } = skillDetails(warrior, '2850', 0)!
    expect(figures.slice(0, 2).map(({ value }) => value)).toEqual(['10,082%', '3'])
    const row = skillRows(warrior, () => undefined).find(({ no }) => no === '2850')!
    expect(row.line).toMatch(/^10,082%, /)
  })

  test('has what was read beside it when a class sheet gives some of them', () => {
    // Prime: Razor Wind IV (4193): 13 x 5211 + 26 x 953 = 92521 (decision
    // 0076). The files give 14 of the 26: 67743 + 14 x 953 = 81085.
    const { figures } = skillDetails(rangerSuccession, '4193', 0)!
    expect(figures.slice(0, 2).map(({ value, read }) => [value, read])).toEqual([
      ['92,521%', '81,085%'],
      ['39', '27'],
    ])
  })
})

describe('a cancel that needs several conditions', () => {
  test('names them all', () => {
    // Striker Succession, Absolute: Martial Deva (3036) into Flow: Prey Hunt
    // (2482): "sub resource(4,30,0)", the shards the app does not count, and
    // "not learned(5330)", which is Prime: Discharge Energy.
    const { into } = skillDetails(striker, '3036', 0)!
    expect(into.find(({ no }) => no === '2482')!.condition).toBe(
      'Not sure: only while Prime: Discharge Energy is not learned, needs something we could not read',
    )
  })
})

describe('the skills a skill can be cancelled from', () => {
  test('are found from every start of the others, and from their route with the key held', () => {
    // Prime: Divider IV reaches Arrow Grapple III only with the key held. The
    // other 11 do from a start (counted in the file): Absolute: Charged Stub
    // Arrow too, since its shot was read.
    const { from, fromSkills } = skillDetails(musa, '1454', 0)!
    expect(fromSkills).toBe(12)
    expect(from.filter(({ name }) => name === 'Prime: Divider IV').map((one) => one.from)).toEqual([
      'Key held',
    ])
  })
})

describe('a skill with more attacks in the files than hits on one enemy', () => {
  test('has no count of the hits landed and no table of hits', () => {
    // Absolute: Descending Current: 5 hits by our own value, more attacks in the files.
    const { hits, into } = skillDetails(ranger, '2866', 0, 'held')!
    expect(hits).toEqual([])
    expect(new Set(into.map(({ landed }) => landed))).toEqual(new Set(['None', 'All']))
  })
})

describe('a skill that its class adds hits to', () => {
  test('counts them in its figures as the combo builder does, beside what was read, with their source', () => {
    // Tamer Awakening, Allround Spinner (1921): 6 x 5309 = 31854, and 5 hits of Heuklang at 933%: 36519.
    const { figures, changes } = skillDetails(tamer, '1921', 0)!
    expect(figures.slice(0, 2)).toMatchObject([
      { value: '36,519%', read: '31,854%' },
      { value: '11', read: '6' },
    ])
    expect(changes).toMatchObject([{ title: 'Added by us: Heuklang', ours: '5 hits of 933%' }])
  })
})
