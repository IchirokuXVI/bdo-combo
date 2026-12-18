import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import { SelectField } from './SelectField.tsx'

const allClasses = [
  { value: '', label: 'All classes' },
  ...CLASSES.map((name) => ({ value: name, label: name })),
]

const meta = preview.meta({
  component: SelectField,
  args: { label: 'Class', options: allClasses, onChange: fn() },
})

export const AllClasses = meta.story({
  name: 'All classes',
  args: { value: '' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.selectOptions(
      canvas.getByRole('combobox', { name: 'Class' }),
      'Warrior',
    )
    await expect(args.onChange).toHaveBeenCalledWith('Warrior')
  },
})

export const OneClass = meta.story({
  name: 'One class',
  args: { value: 'Ninja' },
})

export const LongestClassName = meta.story({
  name: 'Longest class name',
  args: { value: 'Dark Knight' },
})
