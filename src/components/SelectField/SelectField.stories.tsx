import { ArrowDownIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { CLASS_SPECS, CLASSES } from '../../data/classes.ts'
import { ClassIcon } from '../ClassIcon/ClassIcon.tsx'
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

/**
 * Mock 98, the skill of an add-on row: a skill picked in another row stays in
 * the list and says "not available". A press on it does nothing, and the
 * arrow keys and typed letters pass it. The field's name is for screen
 * readers only, and its outline is amber while a skill is picked.
 */
export const OptionNotAvailable = meta.story({
  name: 'Option not available',
  args: {
    label: 'Skill 3',
    labelHidden: true,
    accent: true,
    options: [
      { value: '', label: 'Pick a skill' },
      {
        group: 'In this combo',
        options: [
          { value: 'SS', label: 'Shadow Slash, tier 1' },
          { value: 'FB', label: 'Fatal Blow, tier 2', unavailable: 'not available' },
          { value: 'RR', label: 'Red Rain, tier 2' },
          { value: 'FC', label: 'Fox Claw, tier 2' },
        ],
      },
    ],
    value: 'RR',
  },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Skill 3' })
    await userEvent.click(field)
    const taken = canvas.getByRole('option', { name: 'Fatal Blow, tier 2, not available' })
    await expect(taken).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(taken)
    await expect(canvas.getByRole('listbox')).toBeVisible()
    // Up from Red Rain: past Fatal Blow. "f" finds Fox Claw, not Fatal Blow.
    await userEvent.keyboard('{ArrowUp}')
    await expect(field).toHaveAttribute(
      'aria-activedescendant',
      canvas.getByRole('option', { name: 'Shadow Slash, tier 1' }).id,
    )
    await userEvent.keyboard('f{Enter}')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('FC')
  },
})

// The combo builder's list: every class with each of its specs, 58 options.
const classSpecs = CLASS_SPECS.map((of) => ({
  value: `${of.class}, ${of.spec}`,
  label: `${of.class}, ${of.spec}`,
  picture: <ClassIcon class={of.class} />,
}))
const searched = {
  options: classSpecs,
  value: 'Ninja, Succession',
  search: 'Search classes',
  pictures: true,
}
type Canvas = { getByRole: (role: string, options: { name: string }) => HTMLElement }
type Acting = { canvas: Canvas; userEvent: { click: (element: Element) => Promise<void> } }

/** Opens the list with the pointer, and gives its search field. */
async function openList({ canvas, userEvent }: Acting) {
  await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
  return canvas.getByRole('textbox', { name: 'Search classes' })
}

/** Mock 77, panel 1: the chosen class's icon is in the field, 24 px. */
export const ClassIcons = meta.story({ name: 'Class icons', args: searched })

/**
 * Mock 77, panels 2 and 6: the search field has the focus, the list starts on
 * the chosen class, and the arrow keys move the mark from the search field.
 */
export const SearchOpen = meta.story({
  name: 'Search, just opened',
  args: searched,
  play: async (context) => {
    const { args, canvas, userEvent } = context
    const search = await openList(context)
    await expect(search).toHaveFocus()
    await expect(canvas.getByRole('option', { name: 'Ninja, Succession' })).toBeVisible()
    await userEvent.keyboard('{ArrowDown}{Enter}')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('Ninja, Awakening')
    await expect(canvas.getByRole('combobox', { name: 'Class' })).toHaveFocus()
  },
})

/** Mock 77, panel 3: letters anywhere in the name, capitals or not; Enter chooses the first left. */
export const SearchAClass = meta.story({
  name: 'Search, typing a class',
  args: searched,
  play: async (context) => {
    const { args, canvas, userEvent } = context
    await openList(context)
    await userEvent.keyboard('KNI')
    await expect(canvas.getAllByRole('option').map((one) => one.textContent)).toEqual([
      'Dark Knight, Succession',
      'Dark Knight, Awakening',
    ])
    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith('Dark Knight, Succession')
  },
})

/** Mock 77, panel 4: "awak" lists every class with an Awakening. */
export const SearchASpec = meta.story({
  name: 'Search, typing a spec',
  args: searched,
  play: async (context) => {
    await openList(context)
    await context.userEvent.keyboard('awak')
    await expect(context.canvas.getAllByRole('option')).toHaveLength(
      CLASS_SPECS.filter((of) => of.spec === 'Awakening').length,
    )
  },
})

/** Mock 77, panel 5: nothing has those letters; Escape closes the list and keeps the class. */
export const SearchNoMatch = meta.story({
  name: 'Search, no match',
  args: searched,
  play: async (context) => {
    const { args, canvas, userEvent } = context
    await openList(context)
    await userEvent.keyboard('dragon')
    await expect(canvas.getByText('None has that name.')).toBeVisible()
    await userEvent.keyboard('{Enter}{Escape}')
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
})

/** Mock 77, panel 7: a class only, as on Browse. "All classes" has no icon and keeps the room of one. */
export const SearchClassOnly = meta.story({
  name: 'Search, class only',
  args: {
    value: '',
    search: 'Search classes',
    pictures: true,
    options: [
      { value: '', label: 'All classes' },
      ...CLASSES.map((name) => ({ value: name, label: name, picture: <ClassIcon class={name} /> })),
    ],
  },
  play: async (context) => {
    await openList(context)
  },
})

/** A letter typed on the closed field opens the list and starts the search. */
export const SearchFromTheField = meta.story({
  name: 'Search, typed on the closed field',
  args: searched,
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole('combobox', { name: 'Class' }).focus()
    await userEvent.keyboard('shai')
    await expect(canvas.getByRole('textbox', { name: 'Search classes' })).toHaveValue('shai')
    await expect(canvas.getAllByRole('option').map((one) => one.textContent)).toEqual([
      'Shai, Talent',
    ])
  },
})
