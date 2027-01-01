import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SlotBox } from './SlotBox.tsx'

const meta = preview.meta({
  component: SlotBox,
  args: { name: 'C1', onChangeText: fn(), onChangeKey: fn(), onChooseSkill: fn(), onChangeSlot: fn(), onRemove: fn() },
})

/** Mock 37: a slot just dropped. Both buttons work; there is no text to change yet. */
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

/** One of the longest names. Mock 54: a quick slot has its key in place of the text. */
export const QuickSlotWithSkill = meta.story({
  name: 'Quick slot with a skill',
  args: { name: 'Q10', skillName: 'Beheading the Dead', hotkey: 'ALT + F12' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'ALT + F12, change the key' }))
    await expect(args.onChangeKey).toHaveBeenCalledOnce()
    await expect(args.onChangeText).not.toHaveBeenCalled()
  },
})

/** Screen 217: the number is a button. With the focus, two arrows are over it. */
export const ChangeTheSlot = meta.story({
  name: 'Change the slot',
  args: { name: 'C20', skillName: 'Beheading the Dead', text: 'SFT+E' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'C20, change the slot' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onChangeSlot).toHaveBeenCalledOnce()
  },
})

/** The key is the slot's, so it can be set before the skill. */
export const QuickSlotWithNoKey = meta.story({
  name: 'Quick slot with no key',
  args: { name: 'Q14' },
})

/** Mock 53: the text of the skill is a button with a pencil; both open its dialog. */
export const ChangeTheText = meta.story({
  name: 'Change the text',
  args: { name: 'C16', skillName: 'Beheading the Dead', text: 'SFT+E' },
  play: async ({ args, canvas, userEvent }) => {
    const text = canvas.getByRole('button', { name: 'SFT+E, change the text' })
    await userEvent.click(canvas.getByText('SFT+E'))
    await userEvent.click(text.querySelector('svg')!)
    await expect(args.onChangeText).toHaveBeenCalledTimes(2)
  },
})

/** A text too long for the button is cut; the picture shows it whole. */
export const LongNote = meta.story({
  name: 'Long note',
  args: {
    name: 'C8',
    skillName: 'Fatal Blow',
    text: 'After Crescent Slash only and then Fatal Blow',
  },
})
