// The rules of app-screens.md, "Skills". Expected values are worked out by
// hand from game-skills.json with the time rule of game-files/timing.md:
// a piece takes its animation frames / its speed, and 30 of them are 60 here.
import { describe, expect, test } from 'vitest'
import hashashinFile from '../../docs/research/hashashin-succession/game-skills.json'
import rangerFile from '../../docs/research/ranger-awakening/game-skills.json'
import type { GameSkillsFile } from './gameSkills.ts'
import { leftOut } from './ourChanges.ts'
import { skillDetails, skillRows } from './skillPage.ts'

const hashashin = hashashinFile as unknown as GameSkillsFile
const ranger = rangerFile as unknown as GameSkillsFile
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
    const tornado = skillDetails(hashashin, HOURGLASS, 0)!.into[0]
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

describe('the skills a skill can be cancelled from', () => {
  test('are found from every start of the others, and from their route with the key held', () => {
    // Sand Tornado reaches Hourglass of Death only with the key held. The
    // other 25 do from a start (counted in the file).
    const { from, fromSkills } = skillDetails(hashashin, HOURGLASS, 0)!
    expect(fromSkills).toBe(26)
    expect(from.filter(({ name }) => name === 'Sand Tornado').map((one) => one.from)).toEqual([
      'Key held',
    ])
  })
})

describe('a skill with more attacks in the files than hits on one enemy', () => {
  test('has no count of the hits landed and no table of hits', () => {
    // Absolute: Descending Current: 3 hits in its tooltip, more attacks in the files.
    const { hits, into } = skillDetails(ranger, '2866', 0, 'held')!
    expect(hits).toEqual([])
    expect(new Set(into.map(({ landed }) => landed))).toEqual(new Set(['None', 'All']))
  })
})
