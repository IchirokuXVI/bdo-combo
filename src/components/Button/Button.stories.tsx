import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from './Button.tsx'

const meta = preview.meta({ component: Button })

export const Main = meta.story({
  args: { kind: 'main', children: 'Save combo', onClick: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save combo' }))
    await expect(args.onClick).toHaveBeenCalledOnce()
  },
})

export const Other = meta.story({
  args: { kind: 'other', children: 'Open in combo builder' },
})

export const Pressed = meta.story({
  args: { kind: 'other', pressed: true, children: 'Combos' },
})

export const NotAvailable = meta.story({
  name: 'Not available',
  args: { kind: 'unavailable', children: 'Share (later)' },
})

export const Minor = meta.story({
  args: { kind: 'minor', children: 'Back to Browse' },
})

export const LongestLabel = meta.story({
  name: 'Longest label',
  args: { kind: 'other', children: 'Assigned to this layout (3)' },
})
