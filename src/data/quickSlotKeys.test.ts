// The rules of decision 0037. The codes are Windows key codes (format.md):
// 56 is 8, 65 is A, 81 is Q.
import { describe, expect, test } from 'vitest'
import { drawnKeyboard } from './keyboard.ts'
import { keyUse, slotWithKey, withKey } from './quickSlotKeys.ts'

describe('the key of a quick slot', () => {
  test('8 and ALT + 8 are two keys; the same key is taken from the other slot', () => {
    const eight = { keyCode: 56 }
    const altEight = { keyCode: 56, alt: true } as const
    const both = withKey({ 7: eight }, 8, altEight)
    expect(both).toEqual({ 7: eight, 8: altEight })
    expect(slotWithKey(both, eight, 8)).toBe(7)
    expect(slotWithKey(both, altEight, 8)).toBeUndefined()
    expect(withKey(both, 8, eight)).toEqual({ 8: eight })
  })
})

describe('the keys a character uses', () => {
  test('a key it uses with ALT is in use only with ALT', () => {
    const help = [{ keyCode: 120, alt: true, action: 'Help' }] as const
    expect(keyUse({}, { keyCode: 120 }, 7, help)).toBeUndefined()
    expect(keyUse({}, { keyCode: 120, alt: true }, 7, help)).toEqual({ actions: ['Help'] })
  })
})

describe('the drawn keyboard', () => {
  test('gives a letter the code of its character, not of its place', () => {
    // On AZERTY the key beside Tab types A.
    const besideTab = drawnKeyboard('azerty', undefined)
      .flat()
      .find((key) => 'code' in key && key.code === 'KeyQ')
    expect(besideTab).toMatchObject({ label: 'A', keyCode: 65 })
  })
})
