import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { EffectsUp, type EffectUp, type EffectsUpProps } from './EffectsUp.tsx'

// The three effects of skills.json, with Melee AP +20 up for 6 s as in mock 5.
const EFFECTS: EffectUp[] = [
  { code: 'AS', name: 'Attack speed +15%', bonus: '+7% damage', up: false, seconds: '10' },
  { code: 'AP', name: 'Melee AP +20', bonus: '+4% damage', up: true, seconds: '6' },
  { code: 'DP', name: 'DP debuff', bonus: '+5% damage', up: false, seconds: '10' },
]

// Keeps the state, as the page does, so the story shows the result.
function Controlled(props: EffectsUpProps) {
  const [effects, setEffects] = useState(props.effects)
  return (
    <EffectsUp
      {...props}
      effects={effects}
      onChange={(code, up, seconds) => {
        setEffects((now) => now.map((e) => (e.code === code ? { ...e, up, seconds } : e)))
        props.onChange(code, up, seconds)
      }}
    />
  )
}

const meta = preview.meta({
  component: EffectsUp,
  render: (args) => <Controlled {...args} />,
  args: { effects: EFFECTS, onChange: fn() },
})

/** Mock 5: ticking Attack speed shows its seconds left. */
export const Up = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: /Attack speed \+15%/ }))
    await expect(args.onChange).toHaveBeenCalledWith('AS', true, '10')
    const seconds = canvas.getByRole('textbox', { name: 'Attack speed +15%: seconds left' })
    await userEvent.clear(seconds)
    await userEvent.type(seconds, '4')
    await expect(args.onChange).toHaveBeenLastCalledWith('AS', true, '4')
  },
})

/** Mock 61: not available while Loop is on. */
export const WhileLooping = meta.story({
  name: 'Not available, Loop on',
  args: { unavailable: true },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox', { name: /Melee AP \+20/ })).toBeDisabled()
    await expect(canvas.queryByRole('textbox')).toBeNull()
  },
})
