import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { StableLabel } from './StableLabel.tsx'

const meta = preview.meta({
  component: StableLabel,
  args: { options: ['Save', 'Saved'], value: 'Save' },
  render: (args) => (
    <Button kind="other">
      <StableLabel {...args} />
    </Button>
  ),
})

export const Shorter = meta.story()

/** The same width as the shorter one. */
export const Longer = meta.story({ args: { value: 'Saved' } })

/** Sentences of a message: the room of the longer one, which wraps here. */
export const Text = meta.story({
  args: {
    text: true,
    options: [
      'At your 50% attack speed, Prime: Shuriken Malice IV in step 20 is not ready yet.',
      'At your 50% attack speed, Prime: Shuriken Malice IV in step 20 is not ready yet. The figures are for 46%.',
    ],
    value: 'At your 50% attack speed, Prime: Shuriken Malice IV in step 20 is not ready yet.',
  },
  render: (args) => (
    <div style={{ width: 300, outline: '1px solid var(--color-line)' }}>
      <StableLabel {...args} />
    </div>
  ),
})
