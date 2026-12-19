import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SlotBox } from './SlotBox.tsx'

const meta = preview.meta({
  component: SlotBox,
  args: { name: 'C1', onChooseSkill: fn(), onRemove: fn() },
})

/** Mock 37: a slot just dropped. Both buttons work. */
export const NoSkillYet = meta.story({
  name: 'No skill yet',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Choose skill' }))
    await expect(args.onChooseSkill).toHaveBeenCalledOnce()
    await expect(args.onRemove).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
})

/** One of the longest names. */
export const QuickSlotWithSkill = meta.story({
  name: 'Quick slot with a skill',
  args: { name: 'Q10', skillName: 'Beheading the Dead' },
})
