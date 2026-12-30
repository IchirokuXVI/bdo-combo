// What can start a combo or follow a wait, and skills that share their keys
// (dps-method.md, "What can start a combo", "The weapon in hand" and "Skills
// that share their keys"), through the score, the builder and the generator, with the real
// data files. Expected values are those sections' own.
import { describe, expect, test } from 'vitest'
import darkKnightFile from '../../docs/research/dark-knight-succession/game-skills.json'
import dosaFile from '../../docs/research/dosa-succession/game-skills.json'
import shaiFile from '../../docs/research/shai-talent/game-skills.json'
import sorceressFile from '../../docs/research/sorceress-awakening/game-skills.json'
import warriorFile from '../../docs/research/warrior-awakening/game-skills.json'
import { fromSeq, scoreBuilding } from './comboBuilder.ts'
import { methodOptions } from './comboFigures.ts'
import { generateCombos } from './comboSearch.ts'
import { sourceData } from './dpsMethod.ts'
import { gameSource } from './gameMethod.ts'
import type { GameSkillsFile } from './gameSkills.ts'
import { defaultParameters } from './parameters.ts'

const dataOf = (json: unknown, folder: string) =>
  sourceData(gameSource(json as GameSkillsFile), folder)
const darkKnight = dataOf(darkKnightFile, 'dark-knight-succession')
const dosa = dataOf(dosaFile, 'dosa-succession')
const shai = dataOf(shaiFile, 'shai-talent')
const sorceress = dataOf(sorceressFile, 'sorceress-awakening')
const warrior = dataOf(warriorFile, 'warrior-awakening')

const scored = (seq: string, data: typeof dosa, loop = false) => scoreBuilding(fromSeq(seq), loop, data)
/** The combos of the generator, each as its skills, from these ones only. */
const made = (skills: string, start: string, data: typeof dosa, excluded: string[] = []) => {
  const found = generateCombos({
    steps: fromSeq(start),
    skills: skills.split(' '),
    waits: true,
    style: 'most-damage',
    excluded: new Set(excluded),
    data,
    options: methodOptions(defaultParameters(), { folder: 'shai-talent', skills: {} }),
    end: { kind: 'time', seconds: 8 },
  })
  if ('problem' in found) throw new Error(found.problem)
  return found.combos.map(({ steps }) => steps.map(({ skill }) => skill))
}

// Dark Knight: Absolute: Sudden Attack is LMB after sprinting; nothing leads into it.
const SUDDEN_ATTACK = '3074'
const NOCTURNE = '4811'
// Dosa: after Fogbloom, RMB gives Rising Slash, or Cloudveil (tested in the game, 2026-12-27).
const FOGBLOOM = '8656'
const RISING_SLASH = '8719'
const CLOUDVEIL = '8714'
// Shai: Go! only follows One-Two-Three.
const GO = '4204'
const ONE_TWO_THREE = '3866'
const HOP_THREE = '3869'
// Sorceress: Cry of Darkness throws the blades that Blade of Darkness leaves.
const BLADE = '1800'
const CRY = '1801'
const DEAD_HUNT = '1788'
// Warrior: the first two need the greatsword, Heavy Strike the main weapon. Dusk Slash fits a
// Quick Slot with either and leaves the main weapon (tested in the game, 2026-12-29).
const GRAVE_DIGGING = '1762'
const SOLAR_FLARE = '1736'
const HEAVY_STRIKE = '2833'
const DUSK_SLASH = '4054'
const TAKE_DOWN = '2852'

describe('a skill that begins out of a step, a run or a jump', () => {
  test('waits 20 frames by itself, but not as the first skill', () => {
    const { steps, duration, warnings } = scored(`${NOCTURNE} ${SUDDEN_ATTACK}`, darkKnight)
    expect(steps[1].wait).toBeCloseTo(20 / 60, 9)
    expect(steps[1].start).toBeCloseTo(steps[0].seconds! + 20 / 60, 9)
    expect(duration).toBeCloseTo(steps[1].start! + steps[1].seconds!, 9)
    expect(warnings).toEqual([])
    expect(scored(SUDDEN_ATTACK, darkKnight).steps[0].wait ?? 0).toBe(0)
  })

  test('does not wait after a skill that leads into it', () => {
    expect(scored(`${FOGBLOOM} ${RISING_SLASH}`, dosa).steps[1].wait ?? 0).toBe(0)
  })
})

describe('a skill that only follows another one', () => {
  test('has a warning as the first skill and after a wait, and is counted', () => {
    const first = scored(`${GO} ${HOP_THREE}`, shai)
    expect(first.warnings).toEqual([{ step: 1, kind: 'first', skill: GO }])
    expect(first.counted).toBe(2)
    expect(scored(`${HOP_THREE} ~${GO}`, shai).warnings).toEqual([{ step: 2, kind: 'after-wait', skill: GO }])
    expect(scored(`${ONE_TWO_THREE} ${GO}`, shai).warnings).toEqual([])
  })

  test('is never first in a generated combo', () => {
    const combos = made(`${GO} ${ONE_TWO_THREE} ${HOP_THREE}`, '', shai)
    expect(combos.some((skills) => skills.includes(GO))).toBe(true)
    for (const skills of combos) {
      for (const [i, skill] of skills.entries()) if (skill === GO) expect(skills[i - 1]).toBe(ONE_TWO_THREE)
    }
  })
})

test('a skill that needs what another one leaves can come any time after it, never before', () => {
  expect(scored(`${DEAD_HUNT} ${CRY}`, sorceress).warnings).toEqual([
    { step: 2, kind: 'needs', skill: CRY, by: BLADE },
  ])
  expect(scored(`${BLADE} ${DEAD_HUNT} ~${CRY}`, sorceress).warnings).toEqual([])
})

describe('the weapon in hand', () => {
  const needsMain = { step: 2, kind: 'weapon', skill: HEAVY_STRIKE, weapon: 'main' }

  test('is kept through a wait: a skill of the other weapon has a warning, and is counted', () => {
    const { warnings, counted } = scored(`${GRAVE_DIGGING} ~${HEAVY_STRIKE}`, warrior)
    expect(warnings).toEqual([needsMain])
    expect(counted).toBe(2)
  })

  test('is settled by the first skill, whichever it is of', () => {
    expect(scored(`${GRAVE_DIGGING} ~${SOLAR_FLARE}`, warrior).warnings).toEqual([])
    expect(scored(`${HEAVY_STRIKE} ~${HEAVY_STRIKE}`, warrior).warnings).toEqual([])
  })

  test('does not matter to a Quick Slot skill allowed with both, which can change it', () => {
    expect(scored(`${GRAVE_DIGGING} ~${DUSK_SLASH}`, warrior).warnings).toEqual([])
    expect(scored(`${GRAVE_DIGGING} ~${DUSK_SLASH} ~${HEAVY_STRIKE}`, warrior).warnings).toEqual([])
  })

  test('decides which start a skill plays after a wait', () => {
    expect(scored(`${GRAVE_DIGGING} ~${TAKE_DOWN}`, warrior).steps[1].from).toBe('b')
    expect(scored(`${HEAVY_STRIKE} ~${TAKE_DOWN}`, warrior).steps[1].from).toBeUndefined()
  })

  test('is kept through the restart of a loop', () => {
    expect(scored(`~${GRAVE_DIGGING} ~${DUSK_SLASH}`, warrior, true).warnings).toEqual([
      { step: 1, kind: 'weapon', skill: GRAVE_DIGGING, weapon: 'awakening' },
    ])
  })

  test('is never the wrong one in a generated combo', () => {
    const combos = made(`${GRAVE_DIGGING} ${SOLAR_FLARE} ${HEAVY_STRIKE}`, GRAVE_DIGGING, warrior).flat()
    expect(combos).toContain(SOLAR_FLARE)
    expect(combos).not.toContain(HEAVY_STRIKE)
  })
})

describe('two skills with the same keys', () => {
  test('the one the game looks at first comes out, when the combo uses it and it is ready', () => {
    expect(scored(`${FOGBLOOM} ${CLOUDVEIL} ${RISING_SLASH}`, dosa).warnings).toEqual([
      { step: 2, kind: 'keys', skill: CLOUDVEIL, before: FOGBLOOM, by: RISING_SLASH },
    ])
    expect(scored(`${FOGBLOOM} ${CLOUDVEIL}`, dosa).warnings).toEqual([])
    // Rising Slash is still on its cooldown of 4 s.
    expect(scored(`${RISING_SLASH} ${FOGBLOOM} ${CLOUDVEIL}`, dosa).warnings).toEqual([])
  })

  test('the generator takes the other one only when the user excludes the first', () => {
    const skills = `${FOGBLOOM} ${CLOUDVEIL} ${RISING_SLASH}`
    const after = (excluded: string[]) => made(skills, FOGBLOOM, dosa, excluded).map(([, next]) => next)
    expect(after([])).not.toContain(CLOUDVEIL)
    expect(after([RISING_SLASH])).toContain(CLOUDVEIL)
  })
})
