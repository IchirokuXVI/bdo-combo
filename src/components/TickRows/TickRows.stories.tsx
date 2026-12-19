import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { TickRows, type TickRowsProps } from './TickRows.tsx'

// Keeps the ticks, as a dialog does.
function Controlled(props: TickRowsProps) {
  const [ticked, setTicked] = useState(props.ticked)
  return (
    <TickRows
      {...props}
      ticked={ticked}
      onChange={(next) => {
        setTicked(next)
        props.onChange(next)
      }}
    />
  )
}

// Made-up characters, as in the mocks.
const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
const ninjas = letters.map((letter) => ({ id: letter, label: `Sample Ninja ${letter}` }))

const meta = preview.meta({
  component: TickRows,
  render: (args) => <Controlled {...args} />,
  args: {
    question: 'Which characters will use it?',
    options: ninjas.slice(0, 3),
    ticked: [],
    onChange: fn(),
    help: 'Only Ninja characters are listed, because this combo is for Ninja.',
  },
  // The width of a small dialog.
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 'var(--width-dialog-small)' }}>
        <Story />
      </div>
    ),
  ],
})

export const OneRow = meta.story({
  name: 'One row',
  args: { options: ninjas.slice(0, 1), ticked: ['A'] },
})

export const ManyRows = meta.story({ name: 'Many rows', args: { options: ninjas } })

export const TwoTicked = meta.story({ name: 'Two ticked', args: { ticked: ['A', 'C'] } })

/** None ticked at the start; ticked with the pointer and the keys, then unticked. */
export const TickAndUntick = meta.story({
  name: 'Tick and untick',
  play: async ({ args, canvas, userEvent }) => {
    const a = canvas.getByRole('checkbox', { name: 'Sample Ninja A' })
    const b = canvas.getByRole('checkbox', { name: 'Sample Ninja B' })
    await userEvent.click(a)
    await userEvent.tab()
    await expect(b).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(a).toBeChecked()
    await expect(b).toBeChecked()
    await userEvent.click(a)
    await expect(a).not.toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith(['B'])
  },
})
