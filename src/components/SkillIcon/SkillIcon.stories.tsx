import preview from '../../../.storybook/preview'
import beheading from '../../../docs/research/ui-layout/icons/BH.webp'
import { SkillIcon } from './SkillIcon.tsx'

const meta = preview.meta({ component: SkillIcon })

export const Icon = meta.story({
  args: { code: 'BH', src: beheading, size: 'list' },
})

export const InTheStrip = meta.story({
  name: 'In the strip',
  args: { code: 'BH', src: beheading, size: 'strip' },
})

/** The app has no icon for Ankle Cutter (`AC`): its code is shown. */
export const NoIcon = meta.story({
  name: 'No icon',
  args: { code: 'AC', size: 'list' },
})
