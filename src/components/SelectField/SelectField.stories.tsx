import { ArrowDownIcon } from '@phosphor-icons/react'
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
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Warrior' }))
    await expect(args.onChange).toHaveBeenCalledWith('Warrior')
    await expect(canvas.queryByRole('listbox')).toBeNull()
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

/** Open: the list starts on the chosen option, which is ticked. */
export const Open = meta.story({
  args: { value: 'Ninja' },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    const ninja = canvas.getByRole('option', { name: 'Ninja' })
    await expect(ninja).toHaveAttribute('aria-selected', 'true')
    await expect(field).toHaveAttribute('aria-activedescendant', ninja.id)
  },
})

/** Down opens the list, typed letters find a class, Enter chooses it. */
export const ChooseWithTheKeys = meta.story({
  name: 'Choose with the keys',
  args: { value: '' },
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('combobox', { name: 'Class' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('listbox')).toBeVisible()
    await userEvent.keyboard('dar{Enter}')
    await expect(args.onChange).toHaveBeenCalledWith('Dark Knight')
    await expect(canvas.queryByRole('listbox')).toBeNull()
  },
})

/**
 * Choosing the option already chosen is reported too, as Order by on Browse
 * does to turn the order round. Options may start with an icon.
 */
export const ChooseTheSameAgain = meta.story({
  name: 'Choose the same again',
  args: {
    label: 'Order by',
    options: [
      { value: 'dps', label: 'DPS', icon: <ArrowDownIcon weight="bold" />, hint: 'highest first' },
      {
        value: 'duration',
        label: 'Duration',
        icon: <ArrowDownIcon weight="bold" />,
        hint: 'longest first',
      },
    ],
    value: 'dps',
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Order by' }))
    await userEvent.click(canvas.getByRole('option', { name: 'DPS, highest first' }))
    await expect(args.onChange).toHaveBeenCalledWith('dps')
  },
})
