import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { NotSavedReason } from '../NotSavedMessage/NotSavedMessage.tsx'
import { RemoveDialog } from './RemoveDialog.tsx'

const meta = preview.meta({
  component: RemoveDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    name: 'Community combo',
    stays: 'Its layouts stay in the Library.',
    onRemove: fn((): NotSavedReason | undefined => undefined),
    onClose: fn(),
  },
})

export const Asks = meta.story()

export const RemoveIt = meta.story({
  name: 'Remove it',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

/** The browser refused the change: the dialog stays open and says so. */
export const NotRemoved = meta.story({
  name: 'Not removed',
  args: { onRemove: fn((): NotSavedReason | undefined => 'off') },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
    await expect(args.onClose).not.toHaveBeenCalled()
  },
})

export const LongestName = meta.story({
  name: 'Longest name',
  args: {
    name: 'Freestyle: strings in rows, grouped by role',
    stays: 'Nothing else is removed.',
  },
})
