import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { TextField, type TextFieldProps } from './TextField.tsx'

// Keeps the text, as a dialog does.
function Controlled(props: TextFieldProps) {
  const [value, setValue] = useState(props.value)
  return (
    <TextField
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: TextField,
  render: (args) => <Controlled {...args} />,
  args: { label: 'Name (optional)', value: '', onChange: fn() },
  // The width of a small dialog.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--width-dialog-small)' }}>
        <Story />
      </div>
    ),
  ],
})

export const Empty = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    const box = canvas.getByRole('textbox', { name: 'Name (optional)' })
    await userEvent.type(box, 'Grind')
    await expect(box).toHaveValue('Grind')
    await expect(args.onChange).toHaveBeenLastCalledWith('Grind')
  },
})

export const Filled = meta.story({ args: { value: 'Community combo' } })

export const WithHelp = meta.story({
  name: 'With help',
  args: { help: 'Leave it empty to keep the name "Community combo".' },
})

/** Story text, longer than the box: it scrolls inside it. */
export const LongestText = meta.story({
  name: 'Longest text',
  args: {
    value:
      'Freestyle: strings in rows, grouped by role, with the ones for single targets at the right side',
  },
})

/** Mock 148: a number with what it counts, under the heading of its row. */
export const WithAUnit = meta.story({
  name: 'With a unit',
  args: { label: 'Seconds', labelHidden: true, unit: 's', value: '10' },
})

/** Mock 151: it keeps its value. */
export const NotAvailable = meta.story({
  name: 'Not available',
  args: { label: 'Seconds', unit: 's', value: '10', disabled: true },
})
