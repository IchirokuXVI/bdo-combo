import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { WrongFolderDialog } from './WrongFolderDialog.tsx'

const meta = preview.meta({
  component: WrongFolderDialog,
  parameters: { layout: 'fullscreen' },
  args: { chosen: 'UserCache', inside: true, onChooseAgain: fn(), onClose: fn() },
})

/** Mock 40. */
export const FolderInside = meta.story({
  name: 'A folder inside the right one',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Choose again' }))
    await expect(args.onChooseAgain).toHaveBeenCalledOnce()
  },
})

export const AnyOther = meta.story({
  name: 'Any other folder',
  args: { chosen: 'Downloads', inside: false },
})

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
