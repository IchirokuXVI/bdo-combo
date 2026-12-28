import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData, playAt } from '../../data/comboPage.ts'
import { StepTable } from './StepTable.tsx'

// The real steps, worked out by the app (combos.json, dps-method.md).
const steps = (id: string) => comboPageData('ninja-succession', id)!.combo!.steps
const c1 = steps('C1')

const meta = preview.meta({ component: StepTable, args: { steps: c1 } })

/** Mock 2: every column, and the change in DPS after each step. */
export const C1 = meta.story()

/** Fox Claw is pressed at 2.40 s: its row is marked. */
export const PlayingAt240 = meta.story({
  name: 'Playing at 2.40 s',
  args: { current: playAt(c1, 2.4).current },
})

/** A community combo has its timings off: damage and the share of each step only. */
export const B1DamageAndShares = meta.story({
  name: 'B1, damage and shares only',
  args: { steps: steps('B1') },
})

/** Mock 16: step, skill with its keys under it, time and DPS so far. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})
