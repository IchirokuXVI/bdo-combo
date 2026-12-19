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
