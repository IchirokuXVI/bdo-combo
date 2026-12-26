import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ClassField, type ClassFieldProps } from './ClassField.tsx'

// Keeps what is chosen, as a page does.
function Kept({ value: start, onChange, note }: ClassFieldProps) {
  const [value, setValue] = useState(start)
  return (
    <ClassField
      value={value}
      note={note}
      onChange={(of) => {
        setValue(of)
        onChange(of)
      }}
    />
  )
}

const meta = preview.meta({
  component: ClassField,
  args: { value: { class: 'Ninja', spec: 'Succession' }, onChange: fn() },
  render: (args) => <Kept {...args} />,
})

export const FieldOnly = meta.story({ name: 'Field only' })

export const WithNote = meta.story({
  name: 'With a note',
  args: { note: 'Ready to use. Save the ones you want to keep.' },
})

export const PhoneWithNote = meta.story({
  name: 'Phone, with a note',
  globals: { viewport: { value: 'phone' } },
  args: WithNote.input.args,
})

/** Choosing the class already chosen changes nothing. */
export const ChooseAClass = meta.story({
  name: 'Choose a class',
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Ninja, Succession' }))
    await expect(args.onChange).not.toHaveBeenCalled()
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Drakania, Awakening' }))
    await expect(field).toHaveTextContent('Drakania, Awakening')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith({
      class: 'Drakania',
      spec: 'Awakening',
    })
  },
})
