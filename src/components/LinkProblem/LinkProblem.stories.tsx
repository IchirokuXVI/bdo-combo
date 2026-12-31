import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { LinkProblem } from './LinkProblem.tsx'

const meta = preview.meta({
  component: LinkProblem,
  args: { reason: 'damaged', onBrowse: fn() },
})

/** Screen 190: cut short in a chat, or changed. */
export const NotComplete = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Go to Browse' }))
    await expect(args.onBrowse).toHaveBeenCalledOnce()
  },
})

/** Screen 190: made by a version this one does not know. */
export const NewerVersion = meta.story({ args: { reason: 'newer' } })
