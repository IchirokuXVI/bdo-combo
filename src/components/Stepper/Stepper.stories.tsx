import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Stepper, type StepperProps } from './Stepper.tsx'

// Keeps the value, as the page does, so the story shows the result.
function Controlled(props: StepperProps) {
  const [value, setValue] = useState(props.value)
  return (
    <Stepper
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: Stepper,
  render: (args) => <Controlled {...args} />,
  args: { label: 'Rows', what: 'space between rows', value: 0, onChange: fn() },
})

/** Icons touch. Minus does nothing at 0%. */
export const Touching = meta.story({
  name: '0%',
  play: async ({ args, canvas, userEvent }) => {
    const less = canvas.getByRole('button', { name: 'Less space between rows' })
    const more = canvas.getByRole('button', { name: 'More space between rows' })
    await expect(less).toBeDisabled()
    await userEvent.click(more)
    await userEvent.click(more)
    await expect(canvas.getByRole('status')).toHaveTextContent('10%')
    await userEvent.click(less)
    await expect(canvas.getByRole('status')).toHaveTextContent('5%')
    await expect(args.onChange).toHaveBeenLastCalledWith(5)
  },
})

export const Spaced = meta.story({ name: '35%', args: { value: 35 } })

/** A gap of one icon. Plus does nothing at 100%. */
export const Widest = meta.story({
  name: '100%',
  args: { label: 'Columns', what: 'space between columns', value: 100 },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'More space between columns' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Less space between columns' }))
    await expect(canvas.getByRole('status')).toHaveTextContent('95%')
  },
})
