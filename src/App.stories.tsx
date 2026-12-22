import { MemoryRouter } from 'react-router'
import preview from '../.storybook/preview'
import App from './App.tsx'

const meta = preview.meta({
  component: App,
  parameters: { layout: 'fullscreen' },
  // One of the app's screenshots by its resolution, so that the cards draw
  // the same picture on every machine: Automatic follows the machine's screen.
  beforeEach: () => {
    localStorage.setItem('bdo-combo:screenshot', 'app 1920x1080')
    return () => localStorage.removeItem('bdo-combo:screenshot')
  },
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
