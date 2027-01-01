// The worked example of app-screens.md, "Spacing and the grid", and the rules
// of decision 0020.
import { describe, expect, test } from 'vitest'
import { drawnAt, duplicates, movedTogether, removeSlot, savedAt, setKey, setSkill } from './layoutEditing.ts'

describe('the position of a slot', () => {
  test('is saved with the spacing taken out', () => {
    // 20%: an icon at dx = -450 is drawn at -540 + 5 = -535.
    const spacing = { rows: 0, columns: 20 }
    expect(drawnAt({ dx: -450, dy: -200 }, spacing)).toEqual({ dx: -535, dy: -200 })
    expect(savedAt({ dx: -535, dy: -200 }, spacing, true)).toEqual({ dx: -450, dy: -200 })
    // Lines are 15 px apart: 7 px further is nearest to the same line, 8 px to the next.
    expect(savedAt({ dx: -528, dy: -200 }, spacing, true).dx).toBe(-450)
    expect(savedAt({ dx: -527, dy: -200 }, spacing, true).dx).toBe(-437.5)
  })
})

describe('slots that move together', () => {
  test('keep their distance when one of them is off the grid', () => {
    // 20%: C1 is drawn at -535 and lines are 15 px apart, so two lines and 3 px
    // further is -502. Saved, two lines are 25 px. C2 is 5 px off a line (-400).
    const slots = [
      { name: 'C1', dx: -450, dy: -200 },
      { name: 'C2', dx: -395, dy: -150 },
    ]
    const spacing = { rows: 0, columns: 20 }
    expect(movedTogether(slots, 'C1', { dx: -502, dy: -200 }, spacing, true)).toEqual([
      { name: 'C1', to: { dx: -425, dy: -200 } },
      { name: 'C2', to: { dx: -370, dy: -150 } },
    ])
  })
})

describe('a duplicate', () => {
  test('is a skill in two cooldown slots; quickslots and slots with no skill do not count', () => {
    const at = { dx: 0, dy: 0 }
    const slots = {
      cd: [
        { slot: 16, skill: 'RR', ...at },
        { slot: 0, skill: 'RR', ...at },
        { slot: 1, skill: 'BS', ...at },
        { slot: 2, skill: null, ...at },
        { slot: 3, skill: null, ...at },
      ],
      qs: [
        { slot: 1, skill: 'BS', ...at },
        { slot: 2, skill: 'M', ...at },
        { slot: 3, skill: 'M', ...at },
      ],
    }
    expect(duplicates(slots)).toEqual([{ skill: 'RR', slots: ['C1', 'C17'] }])
  })
})

describe('the text of a skill', () => {
  test('goes away with the last slot of the skill, and not before', () => {
    // app-screens.md: the text is for the skill, not for the slot.
    const at = { dx: 0, dy: 0 }
    const slots = {
      inputs: { RR: 'After Fox Claw', BS: 'Q' },
      cd: [
        { slot: 0, skill: 'RR', ...at },
        { slot: 1, skill: 'RR', ...at },
      ],
      qs: [{ slot: 1, skill: 'BS', ...at }],
    }
    const one = removeSlot(slots, 'C1')
    expect(one.inputs).toEqual({ RR: 'After Fox Claw', BS: 'Q' })
    expect(setSkill(one, 'C2', 'M').inputs).toEqual({ BS: 'Q' })
  })
})

describe('the key of a quick slot', () => {
  test('stays when its skill changes, and goes away with the slot', () => {
    // saved-data.md: the key belongs to the slot, not to its skill.
    const at = { dx: 0, dy: 0 }
    const slots = { cd: [], qs: [{ slot: 7, skill: 'BS', ...at }] }
    const set = setKey(slots, 'Q7', { keyCode: 56 })
    expect(setSkill(set, 'Q7', 'M').keys).toEqual({ 7: { keyCode: 56 } })
    expect(removeSlot(set, 'Q7').keys).toBeUndefined()
  })
})
