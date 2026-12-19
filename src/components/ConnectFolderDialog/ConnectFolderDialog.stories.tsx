import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ConnectFolderDialog } from './ConnectFolderDialog.tsx'

const meta = preview.meta({
  component: ConnectFolderDialog,
  parameters: { layout: 'fullscreen' },
  args: { onChoose: fn(), onClose: fn() },
})

/** Mock 39. */
export const Explains = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Choose folder' }))
    await expect(args.onChoose).toHaveBeenCalledOnce()
  },
})

export const CouldNotOpen = meta.story({ name: 'Could not open', args: { failed: true } })
