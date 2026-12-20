import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SkillTextDialog } from './SkillTextDialog.tsx'

// Black Moonlight on a copy of C1's layout (skills.json, layouts.json).
const meta = preview.meta({
  component: SkillTextDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    skill: 'Black Moonlight',
    layout: 'My map',
    text: { default: 'LMB', known: ['Shift + C', 'LMB'] },
    onUse: fn(),
    onClose: fn(),
  },
})

/** Mock 53. The input that is the default now is not listed twice. */
export const Default = meta.story()

/** A skill the app knows no input for, with a note. */
export const OwnNote = meta.story({
  name: 'Own note',
  args: { skill: 'Boss Slaughter', text: { set: 'After Crescent Slash only', known: [] } },
})

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })

export const ChooseAnInput = meta.story({
  name: 'Choose an input',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('radio', { name: /^Shift \+ C/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Use text' }))
    await expect(args.onUse).toHaveBeenCalledExactlyOnceWith('Shift + C')
  },
})

/** Typing picks the note. It stops at 50 characters, and an empty one is the default. */
export const WriteANote = meta.story({
  name: 'Write a note and clear it',
  play: async ({ args, canvas, userEvent }) => {
    const note = canvas.getByRole('textbox', { name: 'Note' })
    const use = canvas.getByRole('button', { name: 'Use text' })
    await userEvent.type(note, 'After Crescent Slash only and then Fatal Blow, then wait')
    await expect(canvas.getByRole('radio', { name: 'My own note' })).toBeChecked()
    await userEvent.click(use)
    await expect(args.onUse).toHaveBeenLastCalledWith('After Crescent Slash only and then Fatal Blow, the')
    await userEvent.clear(note)
    await userEvent.click(use)
    await expect(args.onUse).toHaveBeenLastCalledWith(undefined)
  },
})
