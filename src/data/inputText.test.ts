// Decision 0051, point 2. The inputs are real ones of the skill tooltips.
import { expect, test } from 'vitest'
import { shortInput } from './inputText.ts'

test('an input has no spaces around its plus signs, and Shift is short', () => {
  expect(shortInput('S + LMB')).toBe('S+LMB')
  expect(shortInput('Shift + S + RMB')).toBe('SFT+S+RMB')
  expect(shortInput('Hold Shift')).toBe('Hold SFT')
})

test('Shift in the name of a skill stays', () => {
  expect(shortInput('Shift + A or D after Stratus Shift')).toBe('SFT+A or D after Stratus Shift')
})
