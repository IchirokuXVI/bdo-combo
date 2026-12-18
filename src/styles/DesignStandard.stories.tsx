import preview from '../../.storybook/preview'
import { DesignStandard } from './DesignStandard.tsx'

const meta = preview.meta({
  component: DesignStandard,
  parameters: { layout: 'fullscreen' },
})

export const Values = meta.story()

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})
