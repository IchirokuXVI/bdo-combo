import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { fromSeq, scoreBuilding } from '../../data/comboBuilder.ts'
import { comboPageData } from '../../data/comboPage.ts'
import { methodData } from '../../data/dpsMethod.ts'
import type { CombosFile } from '../../data/researchData.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { ComboFigures } from './ComboFigures.tsx'

// The real figures, worked out by the app (dps-method.md).
const figures = (id: string) => comboPageData('ninja-succession', id)!.combo!.figures

const meta = preview.meta({ component: ComboFigures })

/** 104,121 %/s over 9.71 s, 1,011,503% in 21 skills. */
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

// Mock 21: the second Shadow Slash is still on cooldown at step 4, waits off.
const broken = scoreBuilding(
  fromSeq('SS FB RR SS SF FC BH BM GC M'),
  false,
  methodData(NINJA_SUCCESSION_SKILLS, (combosFile as CombosFile).skills),
  { effectsUp: { AP: 6 } },
)

/** Mock 21: broken at step 4, 67,598 over 1.78 s, "3 of 10" skills counted. */
export const Broken = meta.story({
  name: 'Broken, in the combo builder',
  args: {
    figures: {
      dps: broken.dps,
      duration: broken.duration,
      damage: broken.damage,
      timed: true,
      skills: broken.steps.length,
      counted: broken.counted,
    },
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { figures: figures('C1') },
})
