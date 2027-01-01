import preview from '../../../.storybook/preview'
import redRain from '../../../docs/research/ui-layout/icons/RR.webp'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import { Popover } from './Popover.tsx'

const meta = preview.meta({ component: Popover })

/** Step 19 of C1, as the damage chart shows it. */
export const SkillDamageAndTime = meta.story({
  name: "A skill's damage and time",
  args: {
    icon: <SkillIcon code="4724" src={redRain} size="list" />,
    title: 'Red Rain',
    lines: ['96,994% damage', 'Takes 1.23 s'],
  },
})
