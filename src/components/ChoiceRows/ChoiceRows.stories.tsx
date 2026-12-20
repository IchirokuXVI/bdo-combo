import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ChoiceRows, type ChoiceRowsProps } from './ChoiceRows.tsx'

// Keeps the choice, as a dialog does.
function Kept(props: ChoiceRowsProps) {
  const [value, setValue] = useState(props.value)
  return (
    <ChoiceRows
      {...props}
      value={value}
      onChange={(id) => {
        setValue(id)
        props.onChange(id)
      }}
    />
  )
}

const meta = preview.meta({
  component: ChoiceRows,
  render: (args) => <Kept {...args} />,
  args: {
    label: 'Screenshot',
    options: [
      { id: 'automatic', label: 'Automatic', help: 'The best fit for your screen.' },
      { id: 'other', label: 'Pick another resolution', help: 'None yet.', unavailable: true },
      { id: 'own', label: 'My own image' },
    ],
    value: 'automatic',
    onChange: fn(),
  },
})

/** The second one is not available. */
export const OneChosen = meta.story({ name: 'One chosen' })

export const ChooseAnother = meta.story({
  name: 'Choose another',
  play: async ({ args, canvas, userEvent }) => {
    const own = canvas.getByRole('radio', { name: 'My own image' })
    await userEvent.click(own)
    await expect(own).toBeChecked()
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('own')
    await expect(canvas.getByRole('radio', { name: /^Pick another/ })).toBeDisabled()
  },
})
