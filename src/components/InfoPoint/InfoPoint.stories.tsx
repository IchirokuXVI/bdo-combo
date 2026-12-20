import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Toggle } from '../Toggle/Toggle.tsx'
import { InfoPoint } from './InfoPoint.tsx'

// The ALT option of the key picker.
const meta = preview.meta({
  component: InfoPoint,
  args: {
    label: 'About ALT combinations',
    title: 'The game does not offer keys with ALT',
    lines: [
      'You can set one here, but not in the game.',
      'Its quick slot in the game shows only the key: 8, not ALT + 8.',
    ],
    children: (
      <Toggle
        label="Use ALT combination"
        help="Not officially supported by the game"
        checked={false}
        onChange={fn()}
      />
    ),
  },
})

export const Closed = meta.story({})

/** With the pointer over the icon, or the focus on it. */
export const OpenAndClose = meta.story({
  name: 'Open and close',
  play: async ({ canvas, userEvent }) => {
    const icon = canvas.getByRole('button', { name: 'About ALT combinations' })
    await userEvent.hover(icon)
    await expect(canvas.getByRole('tooltip')).toBeVisible()
    await userEvent.unhover(icon)
    await expect(canvas.queryByRole('tooltip')).toBeNull()
    await userEvent.tab()
    await userEvent.tab()
    await expect(icon).toHaveFocus()
    await expect(canvas.getByRole('tooltip')).toBeVisible()
  },
})
