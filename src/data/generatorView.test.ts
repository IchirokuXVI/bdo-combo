import { expect, it } from 'vitest'
import { DEFAULT_SETTINGS } from './generatorKept.ts'
import { endView } from './generatorView.ts'
import { defaultParameters } from './parameters.ts'

// Decision 0077, worked example: Nymphamaré Castle, 2,400,000 x 1.10. The
// chosen monster is one the browser may still have from before that decision.
it('asks for the HP of the toughest monster of a pack, plus 10%', () => {
  const start = defaultParameters()
  const parameters = {
    ...start,
    typed: { ...start.typed, ap: '1797' },
    monster: { zone: 'Nymphamare Castle' },
  }
  const { end, text } = endView(
    { ...DEFAULT_SETTINGS.end, kind: 'monster', monster: 'Coral Nagas' },
    parameters,
    false,
  )
  expect(end).toEqual({ kind: 'damage', hitPoints: 2_640_000 })
  expect(text).toBe('until the whole pack dies')
})
