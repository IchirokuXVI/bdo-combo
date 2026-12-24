import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { LevelPicker, type LevelPickerProps } from './LevelPicker.tsx'

// What each level adds (decision 0058, point 4).
const attackSpeed = ['Adds 0%', 'Adds 5%', 'Adds 9%', 'Adds 12%', 'Adds 15%', 'Adds 20%']
const criticalHitRate = ['Adds 0%', 'Adds 5%', 'Adds 9%', 'Adds 12%', 'Adds 15%', 'Adds 18%']

// Keeps the level and says what it adds, as the page does.
function Controlled({ notes, ...props }: LevelPickerProps & { notes: readonly string[] }) {
  const [value, setValue] = useState(props.value)
  return (
    <LevelPicker
      {...props}
      value={value}
      note={notes[value]}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: LevelPicker,
  args: { label: 'Attack speed level', note: attackSpeed[5], value: 5, onChange: fn() },
  render: (args) => <Controlled {...args} notes={attackSpeed} />,
  // The panel of "Your stats", about as wide as on mock 98, and as on mock 103 on a phone.
  decorators: [
    (Story) => (
      <div
        style={{
          boxSizing: 'content-box',
          maxWidth: 'var(--width-dialog-small)',
          padding: 'clamp(var(--space-16), 4vw, var(--space-24))',
          borderRadius: 'var(--corner-panel)',
          background: 'var(--color-panel)',
        }}
      >
        <Story />
      </div>
    ),
  ],
})

/** The level at the start. The arrow keys move and choose; past the last level they go on from the first. */
export const Level5 = meta.story({
  name: 'Level 5',
  play: async ({ args, canvas, userEvent }) => {
    const levels = canvas.getByRole('radiogroup', { name: 'Attack speed level' })
    await expect(canvas.getByRole('radio', { name: '5' })).toBeChecked()
    await userEvent.click(canvas.getByRole('radio', { name: '3' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(3)
    await expect(levels).toHaveAccessibleDescription('Adds 12%')
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('radio', { name: '4' })).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith(4)
    await expect(canvas.getAllByRole('radio', { checked: true })).toHaveLength(1)
  },
})

export const Level4 = meta.story({ name: 'Level 4', args: { value: 4 } })

export const Level3 = meta.story({ name: 'Level 3', args: { value: 3 } })

export const Level2 = meta.story({ name: 'Level 2', args: { value: 2 } })

export const Level1 = meta.story({ name: 'Level 1', args: { value: 1 } })

/** Adds nothing. */
export const Level0 = meta.story({ name: 'Level 0', args: { value: 0 } })

/** Mock 98: its highest level adds 18%, not 20%. */
export const CriticalHitRate = meta.story({
  name: 'Critical hit rate',
  args: { label: 'Critical hit rate level' },
  render: (args) => <Controlled {...args} notes={criticalHitRate} />,
})

/** Mock 103: with no room beside the name, the levels go under it. */
export const OnAPhone = meta.story({
  name: 'On a phone',
  args: { label: 'Critical hit rate level' },
  render: (args) => <Controlled {...args} notes={criticalHitRate} />,
  globals: { viewport: { value: 'phone' } },
})

/** Story text: a long name and note wrap beside the levels, which keep their place and size. */
export const LongNameAndNote = meta.story({
  name: 'Long name and note',
  args: { label: 'Attack speed level of the character that plays this combo' },
  render: (args) => (
    <Controlled
      {...args}
      notes={attackSpeed.map((adds) => `${adds} to the attack speed of every skill of the combo`)}
    />
  ),
})
