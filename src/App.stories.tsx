import { MemoryRouter } from 'react-router'
import { expect, waitFor, within } from 'storybook/test'
import preview from '../.storybook/preview'
import App from './App.tsx'
import { defaultParameters } from './data/parameters.ts'
import { keptParameters } from './data/parametersKept.ts'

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

/**
 * Stats from the navbar, over Browse: one set for the whole app, so the cards
 * follow the AP typed there.
 */
export const StatsOverBrowse = meta.story({
  name: 'Stats over Browse',
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
  beforeEach: () => {
    const clear = () => keptParameters.keep(defaultParameters())
    clear()
    return clear
  },
  play: async ({ canvas, userEvent }) => {
    const dps = () => canvas.getAllByText('DPS (%/s)')[0].parentElement!.textContent
    await canvas.findAllByText('DPS (%/s)', undefined, { timeout: 5000 })
    const before = dps()
    await userEvent.click(canvas.getByRole('button', { name: 'Stats' }))
    const stats = within(canvas.getByRole('dialog', { name: 'Stats' }))
    await userEvent.type(stats.getByRole('textbox', { name: /Total AP/ }), '2500')
    await userEvent.click(stats.getByRole('button', { name: 'Close' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await waitFor(() => expect(dps()).not.toBe(before))
  },
})

export const Phone = meta.story({
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
  globals: { viewport: { value: 'phone' } },
})
