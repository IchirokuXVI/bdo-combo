import preview from '../../../.storybook/preview'
import { WarningLine } from './WarningLine.tsx'

const meta = preview.meta({
  component: WarningLine,
  args: { children: '2 more slots have a skill but are not shown on the layout' },
})

/** Screen 218: under the name of a layout. */
export const Default = meta.story()

/** Screen 220: on a phone the text goes on beside the icon. */
export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })
