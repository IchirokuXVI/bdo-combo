import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SelectedSkillBar } from './SelectedSkillBar.tsx'

const meta = preview.meta({
  component: SelectedSkillBar,
  args: {
    title: '7. Black Moonlight',
    text: 'Takes 0.62 s, cut short by Ghost Claw (0.96 s in full)',
    canEarlier: true,
    canLater: true,
    onEarlier: fn(),
    onLater: fn(),
    onRemove: fn(),
  },
})

/** Mock 5: Black Moonlight selected. */
export const Selected = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Earlier' }))
    await expect(args.onEarlier).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Later' }))
    await expect(args.onLater).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
})

/** Mock 60: nothing selected, so nothing can be moved or removed. */
export const NothingSelected = meta.story({
  name: 'Nothing selected',
  args: { title: undefined, text: undefined },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('No skill selected')).toBeVisible()
    for (const name of ['Earlier', 'Later', 'Remove']) {
      await expect(canvas.getByRole('button', { name })).toBeDisabled()
    }
  },
})

/** The first skill cannot go earlier. */
export const FirstSkill = meta.story({
  name: 'First skill',
  args: { title: '1. Shadow Slash', text: 'Takes 0.19 s', canEarlier: false },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button', { name: 'Earlier' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Later' })).toBeEnabled()
  },
})

/** Mock 20: while a skill is dragged, Remove is where it can be dropped. */
export const DropHere = meta.story({
  name: 'Drop here to remove',
  args: { title: '9. Shadow Slash', text: 'Takes 0.19 s', drop: 'ready' },
})

/** Mock 67: the longest name of the skill table is cut with dots; the buttons do not move. */
export const LongestName = meta.story({
  name: 'Longest name',
  args: {
    title: '1. Prime: Residual Lightning: High Voltage III',
    text: 'No timings for this class yet. It adds no time and no damage.',
  },
})

/** Mock 68: on a phone the text is above, and the three buttons share the row. */
export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
