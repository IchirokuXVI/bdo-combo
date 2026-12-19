import preview from '../../../.storybook/preview'
import { comboPageData } from '../../data/comboPage.ts'
import { ComboFigures } from './ComboFigures.tsx'

// The real figures, worked out by the app (dps-method.md).
const figures = (id: string) => comboPageData('ninja-succession', id)!.combo!.figures

const meta = preview.meta({ component: ComboFigures })

/** 104,670 %/s over 9.62 s, 1,006,928% in 21 skills. */
export const C1 = meta.story({ args: { figures: figures('C1') } })

/** A community combo has its timings off: total damage without buffs, and skills. */
export const B1NoTimes = meta.story({
  name: 'B1, no times',
  args: { figures: figures('B1') },
})

/** Loops are not scored yet: their damage and skills only. */
export const B3Loop = meta.story({
  name: 'B3, loop',
  args: { figures: figures('B3') },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { figures: figures('C1') },
})
