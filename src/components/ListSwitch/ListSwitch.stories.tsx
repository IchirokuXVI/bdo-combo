import { expect, fn } from 'storybook/test'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import { ListSwitch, type ListSwitchProps } from './ListSwitch.tsx'

const options = [
  { id: 'combos', label: 'Combos' },
  { id: 'layouts', label: 'Layouts' },
] as const

// Keeps the choice, as the page does, so the story shows the result.
function Controlled(props: ListSwitchProps) {
  const [value, setValue] = useState(props.value)
  return (
    <ListSwitch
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
  component: ListSwitch,
  render: (args) => <Controlled {...args} />,
  args: { label: 'Show', options, onChange: fn() },
})

export const CombosChosen = meta.story({
  name: 'Combos chosen',
  args: { value: 'combos' },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Layouts' }))
    await expect(args.onChange).toHaveBeenCalledWith('layouts')
    await expect(canvas.getByRole('button', { name: 'Layouts' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(canvas.getByRole('button', { name: 'Combos' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
})

export const LayoutsChosen = meta.story({
  name: 'Layouts chosen',
  args: { value: 'layouts' },
})

/** The Library's: the one in the middle has no round corner. */
export const ThreeLists = meta.story({
  name: 'Three lists',
  args: { options: [{ id: 'all', label: 'All' }, ...options], value: 'all' },
})
