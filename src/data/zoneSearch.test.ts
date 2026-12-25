// The rules of specs/app-screens.md, "Parameters", row "Monster". The lists
// expected are those drawn on mocks 99, 100 and 102.
import { describe, expect, test } from 'vitest'
import parameters from '../../docs/research/damage/parameters.json'
import { zoneSearch, type ZoneChoice } from './zoneSearch.ts'

const TYPES: Record<string, string> = {
  edania: 'Edania',
  human: 'Human',
  demihuman: 'Demihuman',
  kamasylvia: 'Kamasylvia',
  none: 'Normal',
}

// The zones of the field: an AP Cap over 1,000, the three Dark Energy
// Floodlands as one.
const zones = parameters.zones
  .filter((zone) => zone.cap > 1000)
  .map((zone) => ({
    name: zone.name.replace(/^\(.+\) (?=Dark Energy Floodlands)/, ''),
    monsterType: TYPES[zone.monster_type],
    dp: zone.reduction,
  }))
  .filter((zone, at, all) => all.findIndex((other) => other.name === zone.name) === at)

/** The rows as the list says them: a zone's name, or the custom DP. */
const said = (choices: ZoneChoice<{ name: string }>[]) =>
  choices.map((choice) => ('custom' in choice ? `custom ${choice.custom}` : choice.zone.name))

describe('the choices of the Monster field', () => {
  test('words find the zones with them in the name', () => {
    expect(said(zoneSearch(zones, 'castle'))).toEqual([
      'Hermesia Castle',
      'Zephyros Castle',
      'Tenebraum Castle',
      'Orbita Castle',
      'Nymphamare Castle',
      'Aetherion Castle',
    ])
  })

  test('a type of monster finds its zones, and "human" no Demihuman zone', () => {
    expect(said(zoneSearch(zones, 'human'))).toEqual([
      '[Dehkia] Cadry Ruins',
      '[Dehkia] Pila Ku Jail',
    ])
  })

  test('the start of a number finds the zones whose monster DP starts with it, highest first', () => {
    expect(said(zoneSearch(zones, '16'))).toEqual([
      'Tenebraum Castle',
      'Sycraia Abyssal Ruins (Lower)',
      'Dark Energy Floodlands',
    ])
  })

  test('a number is offered as a custom DP from 100 up, not at 99', () => {
    expect(said(zoneSearch(zones, '99'))).toEqual([])
    expect(said(zoneSearch(zones, '100'))).toEqual(['custom 100'])
  })

  test('the nearest zones follow from 1,000 up, not at 999', () => {
    // No monster DP starts with 999.
    expect(said(zoneSearch(zones, '999'))).toEqual(['custom 999'])
    expect(said(zoneSearch(zones, '1000'))).toHaveLength(7)
  })

  test('a number from 1,000 up lists the six zones with the nearest monster DP, nearest first', () => {
    expect(said(zoneSearch(zones, '1900'))).toEqual([
      'custom 1900',
      'Aphrodon Temple',
      'Hermesia Castle',
      'Gavinya Coastal Cliff',
      'Zephyros Castle',
      "Star's End",
      'Magaia Temple',
    ])
  })

  test('a number typed with a thousands separator is that number', () => {
    expect(said(zoneSearch(zones, '1,900')).slice(0, 2)).toEqual(['custom 1900', 'Aphrodon Temple'])
  })
})
