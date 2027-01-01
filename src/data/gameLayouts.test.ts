// The layouts from the game (specs/app-screens.md, "Layouts from the game").
// Skill numbers are those of docs/research/ninja-succession/combos.json.
import { expect, test, vi } from 'vitest'
import type { GamePlace } from './accountFile.ts'
import type { CharacterSlots } from './characterFile.ts'
import { gameCopy, gameSlots, knownLayout, readyMadeCopy, samePlaces } from './gameLayouts.ts'
import type { Layout, LayoutSlot } from './researchData.ts'
import { loadSkillInfo } from './skillInfo.ts'

// The thousands of icon addresses are slow to list, and no test here needs one.
vi.mock('./skillIconUrls.ts', () => ({ SKILL_ICON_URLS: {} }))
// The usual inputs are in the tooltips.
await loadSkillInfo('Ninja')

const NINJA = { class: 'Ninja', spec: 'Succession' }

const cooldown = (skill: string | null, ...places: number[]): LayoutSlot[] =>
  places.map((dy, slot) => ({ slot, skill, dx: 0, dy }))
const inGame = (...places: number[]): GamePlace[] =>
  places.map((dy, slot) => ({ kind: 'cd', slot, dx: 0, dy }))

const slotsOf = (slots: Partial<CharacterSlots>): CharacterSlots => ({
  cd: new Map(),
  qs: new Map(),
  notes: new Map(),
  keys: {},
  ...slots,
})

const layout = (id: string, cd: LayoutSlot[], qs: LayoutSlot[] = []): Layout => ({
  id,
  name: id,
  ...NINJA,
  cd,
  qs,
})

// The table of "When two layouts are the same".
test.each([
  [[-175, -125, -75], 0],
  [[-212, -150, -87], 25],
  [[-175, -125, -72], undefined],
])('slots at %j in the game are the layout at rows %s', (places, rows) => {
  const app = { cd: cooldown('4720', -175, -125, -75), qs: [] }
  expect(samePlaces(inGame(...places), app)?.spacing.rows).toBe(rows)
})

test('the game may show quick slots the layout does not have, and no other cooldown slot', () => {
  const app = { cd: cooldown('4720', 0), qs: [] }
  const quick: GamePlace = { kind: 'qs', slot: 1, dx: 300, dy: 0 }
  expect(samePlaces([...inGame(0), quick], app)?.extra).toBe(1)
  expect(samePlaces(inGame(0, 50), app)).toBeUndefined()
})

test('a slot of the layout with no skill may be hidden in the game', () => {
  const app = { cd: [...cooldown('4720', 0), { slot: 9, skill: null, dx: 400, dy: 0 }], qs: [] }
  expect(samePlaces(inGame(0), app)).toBeDefined()
})

test('a cooldown slot that is not shown on the layout is not compared', () => {
  const app = { cd: [...cooldown('4720', 0), { slot: 9, skill: '4719' }], qs: [] }
  expect(samePlaces(inGame(0), app)).toBeDefined()
})

test('one of the Library comes first, then the one with the fewest other skills', () => {
  const character = slotsOf({ cd: new Map([[0, 4720]]) }) // Fox Claw
  const known = (...layouts: Layout[]) => knownLayout(inGame(0), character, layouts, {})
  const same = layout('ninja-succession:same', cooldown('4720', 0))
  const other = layout('ninja-succession:other', cooldown('4719', 0))
  const saved = layout('saved:other', cooldown('4719', 0))
  expect(known(other, same)).toMatchObject({ layout: same, saved: false, others: 0 })
  expect(known(same, saved)).toMatchObject({ layout: saved, saved: true, others: 1 })
})

test('a copy has the skills, notes and keys of the character, and keeps every place', () => {
  const places: GamePlace[] = [
    ...inGame(-212, -150),
    { kind: 'qs', slot: 3, dx: 300, dy: 0 },
    { kind: 'qs', slot: 4, dx: 300, dy: 200 },
  ]
  const character = slotsOf({
    // Fox Claw, whose note the game keeps under 958; and a number the app does not know.
    cd: new Map([[0, 4720], [1, 999999]]),
    qs: new Map<number, number | 'item'>([[3, 4720], [4, 'item']]),
    notes: new Map([[958, 'my note']]),
    keys: { 3: { keyCode: 51 }, 4: { keyCode: 52 } },
  })
  expect(gameCopy(places, NINJA, character, {})).toEqual({
    slots: {
      inputs: { 4720: 'my note' },
      keys: { 3: { keyCode: 51 } },
      spacing: { rows: 25, columns: 0 },
      cd: [
        { slot: 0, skill: '4720', dx: 0, dy: -174.6 },
        { slot: 1, skill: '999999', dx: 0, dy: -125 },
      ],
      qs: [
        { slot: 3, skill: '4720', dx: 300, dy: -5 },
        { slot: 4, skill: null, dx: 300, dy: 155 },
      ],
    },
    items: ['Q4'],
  })
})

test('a copy of a ready-made layout has the spacing of the game, and no note that says the same', () => {
  // Beheading the Dead, whose usual input is "Shift + E" and whose note the game keeps under 1698.
  const ready = { ...layout('ninja-succession:x', cooldown('4719', -175, -125)), inputs: { 4719: 'Shift + E' } }
  const places = inGame(-212, -150)
  const copyWith = (note: string) => {
    const character = slotsOf({ cd: new Map([[0, 4719], [1, 4719]]), notes: new Map([[1698, note]]) })
    return readyMadeCopy(knownLayout(places, character, [ready], {})!, character, {})
  }
  // The layout's text as the picture draws it, and as Apply layout writes it.
  expect(copyWith('SFT+E')).toEqual({ ...ready, spacing: { rows: 25, columns: 0 } })
  expect(copyWith('mine').inputs).toEqual({ 4719: 'mine' })
})

test('a slot shows its note as the user wrote it, and an item and an empty slot no skill', () => {
  const places: GamePlace[] = [
    ...inGame(0, 50),
    { kind: 'qs', slot: 14, dx: 0, dy: 200 },
  ]
  const character = slotsOf({
    cd: new Map([[0, 4720]]),
    qs: new Map([[14, 'item']]),
    notes: new Map([[958, 'Shift + E']]),
  })
  const slots = gameSlots(places, character, NINJA, {})
  expect(slots.map(({ name, skill, text, tile }) => [name, skill, text, tile?.label])).toEqual([
    ['C1', '4720', 'Shift + E', undefined],
    ['C2', undefined, undefined, 'Empty'],
    ['Q14', undefined, undefined, 'Item'],
  ])
})
