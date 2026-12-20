import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComboFilters, type ComboFiltersProps } from './ComboFilters.tsx'

// Keeps what is chosen, as a page does.
function Kept({ value: start, onChange }: ComboFiltersProps) {
  const [value, setValue] = useState(start)
  return (
    <ComboFilters
      value={value}
      onChange={(next) => {
        setValue(next)
        onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: ComboFilters,
  args: { value: { loopsOnly: false, order: 'dps', direction: 'down' }, onChange: fn() },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', alignItems: 'end', gap: 'var(--space-24)' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => <Kept {...args} />,
})

export const Start = meta.story()

/** Choosing the order already chosen turns it round; another one keeps the direction. */
export const ChangeTheOrder = meta.story({
  name: 'Change the order',
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Order by' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'DPS, highest first' }))
    await expect(field).toHaveTextContent('DPS, lowest first')
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Duration, shortest first' }))
    await userEvent.click(canvas.getByRole('switch', { name: 'Loops only' }))
    await expect(args.onChange).toHaveBeenLastCalledWith({
      loopsOnly: true,
      order: 'duration',
      direction: 'up',
    })
  },
})
