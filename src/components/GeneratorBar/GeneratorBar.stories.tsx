import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { READY } from '../../data/generatorView.ts'
import { GeneratorBar, type GeneratorBarProps } from './GeneratorBar.tsx'

function Controlled(props: GeneratorBarProps) {
  const [value, setValue] = useState(props.value)
  return (
    <GeneratorBar
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const end = { kind: 'time', seconds: '10', pass: '40', damage: '2,000,000', monster: 'Whole pack' } as const

const meta = preview.meta({
  component: GeneratorBar,
  parameters: { layout: 'padded' },
  render: (args) => <Controlled {...args} />,
  args: {
    value: { style: 'most-damage', start: 'nothing', end, loop: false, noHits: false },
    onChange: fn(),
    builder: { text: '10 skills, 3.84 s' },
    endHelp: 'At most 30 s, with the skills it starts from.',
    endReasons: {},
    monsters: ['Whole pack', 'Priest of the End'],
    skills: '2 excluded, 1 of 3 picked',
    onSkills: fn(),
    said: READY,
    onGenerate: fn(),
    onCancel: fn(),
  },
})

/** Mocks 147 and 163: each choice is told, and so are the presses of the two buttons. */
export const Ready = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Start from' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Combo in the builder' }))
    await expect(canvas.getByText('10 skills, 3.84 s. They stay as they are.')).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'End the combo' }))
    await userEvent.click(canvas.getByRole('option', { name: 'When a monster dies' }))
    await userEvent.click(canvas.getByRole('combobox', { name: 'Monster' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Priest of the End' }))
    const cancels = canvas.getByRole('switch', { name: 'Cancels before the first hit' })
    await userEvent.click(cancels)
    await expect(cancels).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith({
      style: 'most-damage',
      start: 'builder',
      end: { ...end, kind: 'monster', monster: 'Priest of the End' },
      loop: false,
      noHits: true,
    })
    await userEvent.click(canvas.getByRole('button', { name: 'Choose skills' }))
    await expect(args.onSkills).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    await expect(args.onGenerate).toHaveBeenCalled()
  },
})

/** Decision 0077: the monsters of a pack are one choice, before the boss. */
export const WholePack = meta.story({
  args: {
    value: {
      style: 'most-damage',
      start: 'nothing',
      end: { ...end, kind: 'monster' },
      loop: false,
      noHits: false,
    },
    endHelp: 'Magaia Temple. Average HP of the pack plus 10%: about 2.73 million. From videos.',
  },
})

/** Mock 164: Low APM never leaves a skill before its first hit. The switch is off, and the user's choice is kept. */
export const LowApm = meta.story({
  name: 'Low APM',
  args: { value: { style: 'low-apm', start: 'nothing', end, loop: false, noHits: true } },
  play: async ({ canvas, userEvent }) => {
    const cancels = canvas.getByRole('switch', { name: 'Cancels before the first hit' })
    await expect(cancels).toBeDisabled()
    await expect(cancels).not.toBeChecked()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Style' }))
    await userEvent.click(canvas.getByRole('option', { name: /^Most damage/ }))
    await expect(cancels).toBeChecked()
  },
})

/**
 * Mock 171: with Loop on the value is the longest pass, kept apart from the time
 * of a combo, which comes back when Loop is turned off.
 */
export const Loop = meta.story({
  args: {
    value: { style: 'most-damage', start: 'nothing', end, loop: true, noHits: false },
    endHelp: 'The longest pass, waits included: at most 40 s.',
    endReasons: { damage: 'A loop has no end', monster: 'A loop has no end' },
  },
  play: async ({ args, canvas, userEvent }) => {
    const value = canvas.getByRole('textbox', { name: 'Seconds' })
    await expect(value).toHaveValue('40')
    await userEvent.clear(value)
    await userEvent.type(value, '20')
    await expect(args.onChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ loop: true, end: { ...end, pass: '20' } }),
    )
    await userEvent.click(canvas.getByRole('switch', { name: 'Loop' }))
    await expect(value).toHaveValue('10')
  },
})

/** Mock 151: a choice that cannot be used says why, and cannot be chosen. */
export const ChoicesNotAvailable = meta.story({
  args: {
    builder: { unavailable: 'It is empty' },
    endReasons: {
      damage: 'Set your AP in Parameters',
      monster: 'No measured HP for this zone yet',
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'End the combo' }))
    const damage = canvas.getByRole('option', {
      name: 'At a total damage, Set your AP in Parameters',
    })
    await expect(damage).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(damage)
    await expect(args.onChange).not.toHaveBeenCalled()
  },
})

/** Mock 151: progress in the place of the message. Cancel is told. */
export const Working = meta.story({
  args: { share: 0.45 },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Generate combo' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(args.onCancel).toHaveBeenCalled()
  },
})

/** The longest text. */
export const NoComboFound = meta.story({
  args: {
    said: {
      kind: 'info',
      what: 'No combo reaches 10 s.',
      text: 'The nearest one ends after 8.05 s: then every skill is on cooldown. Exclude fewer skills, or turn on Allow waits on the Combo tab.',
    },
  },
})

export const NotAvailable = meta.story({
  args: {
    off: true,
    said: {
      kind: 'info',
      what: 'No combos for this class yet.',
      text: 'Its skills have no times, so the app cannot tell what comes next.',
    },
  },
})

/** Mocks 153 and 165, with the longest text: the button to the combos stays clear of it. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { ...NoComboFound.input.args, onSee: fn() },
})
