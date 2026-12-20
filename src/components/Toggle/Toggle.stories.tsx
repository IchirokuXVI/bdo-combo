import { expect, fn } from 'storybook/test'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { Toggle, type ToggleProps } from './Toggle.tsx'

// Keeps the state, as the page does, so the story shows the result.
function Controlled(props: ToggleProps) {
  const [checked, setChecked] = useState(props.checked)
  return (
    <Toggle
      {...props}
      checked={checked}
      onChange={(next) => {
        setChecked(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: Toggle,
  render: (args) => <Controlled {...args} />,
  args: { label: 'Loops only', onChange: fn() },
})

export const Off = meta.story({
  args: { checked: false },
  play: async ({ args, canvas, userEvent }) => {
    const toggle = canvas.getByRole('switch', { name: 'Loops only' })
    await userEvent.click(toggle)
    await expect(args.onChange).toHaveBeenCalledWith(true)
    await expect(toggle).toBeChecked()
  },
})

export const On = meta.story({
  args: { checked: true },
})

/** Mock 55: a setting that needs a warning. */
export const WithHelp = meta.story({
  name: 'With a line of help',
  args: {
    label: 'Use ALT combination',
    help: 'Not officially supported by the game',
    checked: false,
  },
})

/** Snap to grid while nothing on the page can be edited (owner, 2026-12-18). */
export const NotAvailable = meta.story({
  name: 'Not available',
  args: { label: 'Snap to grid', checked: true, unavailable: true },
})
