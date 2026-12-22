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

/** Mock 69: the question shows, and short options share a row. */
export const QuestionShownSideBySide = meta.story({
  name: 'Question shown, side by side',
  args: {
    label: 'Which game layout should it overwrite?',
    shown: true,
    beside: true,
    options: [
      { id: 'general', label: 'General (in use)' },
      { id: 'preset1', label: 'Preset 1' },
      { id: 'preset2', label: 'Preset 2' },
      { id: 'preset3', label: 'Preset 3' },
    ],
    value: 'general',
  },
})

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
