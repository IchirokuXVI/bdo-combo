import { ArrowDownIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASSES } from '../../data/classes.ts'
import { SelectField, type SelectFieldProps } from './SelectField.tsx'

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

/** Mocks 60 to 67: the combo builder's Class, its label left of the box. */
export const LabelBeside = meta.story({
  name: 'Label beside',
  args: { value: 'Ninja', beside: true },
})

// Keeps the choice, as a page does.
function WithChoice(props: SelectFieldProps) {
  const [value, setValue] = useState(props.value)
  return <SelectField {...props} value={value} onChange={setValue} />
}

/** The tick and the heavier text of the chosen option have their room in every row. */
export const SameSizeForEveryOption = meta.story({
  name: 'Same size for every option',
  args: {
    label: 'Keyboard',
    options: [
      { value: 'automatic', label: 'Automatic (not found, QWERTY)' },
      { value: 'qwerty', label: 'QWERTY' },
    ],
    value: 'automatic',
  },
  // In a row, as on the pages: as wide as it needs.
  render: (args) => (
    <div style={{ display: 'flex' }}>
      <WithChoice {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Keyboard' })
    const widths = () =>
      [field, canvas.getByRole('listbox')].map((part) => part.getBoundingClientRect().width)
    await userEvent.click(field)
    const withTheLongest = widths()
    await userEvent.click(canvas.getByRole('option', { name: 'QWERTY' }))
    await userEvent.click(field)
    await expect(widths()).toEqual(withTheLongest)
  },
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

/** Not available until something else is chosen: it says what, and does not open. */
export const NotAvailable = meta.story({
  name: 'Not available',
  args: { label: 'Spec', options: [], value: '', placeholder: 'Choose a class first', disabled: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText('Choose a class first'))
    await expect(canvas.queryByRole('listbox')).toBeNull()
  },
})

/** One value that cannot change, such as the only spec of Archer. */
export const NotAvailableWithAValue = meta.story({
  name: 'Not available, with a value',
  args: {
    label: 'Spec',
    options: [{ value: 'Ascension', label: 'Ascension' }],
    value: 'Ascension',
    disabled: true,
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

/**
 * Groups with a title, as Select character. The arrow keys go from option to
 * option and skip the titles. An option can have a detail at its right.
 */
export const Groups = meta.story({
  args: {
    label: 'Select character',
    options: [
      { value: '', label: 'No character' },
      {
        group: 'Ninja',
        options: [
          { value: 'a', label: 'Sample Ninja A', detail: 'Ninja, Succession' },
          { value: 'b', label: 'Sample Ninja B', detail: 'Ninja' },
        ],
      },
      { group: 'No known class', options: [{ value: 'd', label: 'Number 2345678' }] },
      {
        group: 'Other classes',
        options: [{ value: 'w', label: 'Sample Witch', detail: 'Witch, Awakening' }],
      },
    ],
    value: 'b',
  },
  play: async ({ args, canvas, userEvent }) => {
    canvas.getByRole('combobox', { name: 'Select character' }).focus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('group', { name: 'Other classes' })).toBeVisible()
    // From Sample Ninja B, past the title "No known class".
    await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('w')
  },
})
