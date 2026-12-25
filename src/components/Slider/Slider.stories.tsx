import { useState } from 'react'
import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Slider, type SliderProps } from './Slider.tsx'

// Keeps the value, as a page does.
function WithValue(props: SliderProps) {
  const [value, setValue] = useState(props.value)
  return (
    <Slider
      {...props}
      value={value}
      text={`+${value}%`}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: Slider,
  args: { label: 'Attack speed', value: 0, min: 0, max: 80, step: 1, text: '+0%', onChange: fn() },
  render: (args) => <WithValue {...args} />,
})

export const AttackSpeed = meta.story({
  name: 'Attack speed',
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole('slider', { name: 'Attack speed' })
    fireEvent.change(slider, { target: { value: '20' } })
    await expect(args.onChange).toHaveBeenLastCalledWith(20)
    await expect(slider).toHaveAttribute('aria-valuetext', '+20%')
    await expect(canvas.getByText('+20%')).toBeVisible()
  },
})
