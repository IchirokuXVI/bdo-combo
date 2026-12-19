import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { DifferenceMessage } from './DifferenceMessage.tsx'

const meta = preview.meta({
  component: DifferenceMessage,
  args: {
    difference: { fromFolder: 2, toFolder: 1, replaced: 1 },
    onOpenBackups: fn(),
    onClose: fn(),
  },
})

/** Mock 41. */
export const OneReplaced = meta.story({
  name: 'One version replaced',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open Backups' }))
    await expect(args.onOpenBackups).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(args.onClose).toHaveBeenCalledOnce()
  },
})

export const NothingReplaced = meta.story({
  name: 'Nothing replaced',
  args: { difference: { fromFolder: 1, toFolder: 0, replaced: 0 } },
})

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
