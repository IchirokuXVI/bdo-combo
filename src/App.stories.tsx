import preview from '../.storybook/preview'
import App from './App.tsx'

const meta = preview.meta({
  component: App,
  parameters: { layout: 'fullscreen' },
})

export const Default = meta.story()

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
})
