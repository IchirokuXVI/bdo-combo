import { MemoryRouter } from 'react-router'
import preview from '../.storybook/preview'
import App from './App.tsx'

const meta = preview.meta({
  component: App,
  parameters: { layout: 'fullscreen' },
})

export const Default = meta.story({
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
})

export const Library = meta.story({
  decorators: [
    (Story) => <MemoryRouter initialEntries={['/library']}><Story /></MemoryRouter>,
  ],
})

export const Phone = meta.story({
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
  globals: { viewport: { value: 'phone' } },
})
