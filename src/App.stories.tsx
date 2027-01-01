import { MemoryRouter } from 'react-router'
import { expect, waitFor, within } from 'storybook/test'
import preview from '../.storybook/preview'
import App from './App.tsx'
import { defaultParameters } from './data/parameters.ts'
import { keptParameters } from './data/parametersKept.ts'
import { COMBO_SOURCES } from './data/researchData.ts'
import { savedEntry } from './data/savedRecords.ts'
import { toSavedStats } from './data/savedStats.ts'
import { writeLink } from './data/shareLink.ts'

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

// A link with 2,413 AP: `ap` 2310, as the game shows it.
const sharedStats = {
  ...defaultParameters(),
  typed: { ...defaultParameters().typed, ap: '2310' },
  monster: { zone: 'Hermesia Castle' },
}
const c1 = COMBO_SOURCES[0].file.combos.find(({ id }) => id === 'C1')!

/**
 * A shared link with stats opens with the figures of those stats. Back to my
 * stats gives the user's, whose own set stays as it was.
 */
export const SharedLinkWithStats = meta.story({
  name: 'A shared link with stats',
  loaders: [
    async () => ({
      path: `/shared/${await writeLink({
        combo: { name: 'Their combo', class: 'Ninja', spec: 'Succession', entry: savedEntry(c1) },
        stats: toSavedStats(sharedStats, { class: 'Ninja', spec: 'Succession' }),
      })}`,
    }),
  ],
  decorators: [
    (Story, { loaded }) => (
      <MemoryRouter initialEntries={[loaded.path as string]}><Story /></MemoryRouter>
    ),
  ],
  beforeEach: () => {
    keptParameters.keep({ ...sharedStats, typed: { ...sharedStats.typed, ap: '2117' } })
    return () => keptParameters.keep(defaultParameters())
  },
  play: async ({ canvas, userEvent }) => {
    const kept = structuredClone(keptParameters.read())
    await canvas.findByText(/With the shared stats: Hermesia Castle, 2,413 AP/, undefined, { timeout: 5000 })
    await expect(canvas.getByText(/Shared with you, not saved/)).toBeVisible()
    const dps = () => canvas.getByText('DPS (%/s)').parentElement!.textContent
    const theirs = dps()
    await userEvent.click(canvas.getByRole('button', { name: 'Back to my stats' }))
    await expect(canvas.getByText(/With your stats: Hermesia Castle, 2,220 AP/)).toBeVisible()
    await expect(dps()).not.toBe(theirs)
    await expect(keptParameters.read()).toEqual(kept)
  },
})

/** A link cut short: the message takes the place of the page. */
export const SharedLinkCutShort = meta.story({
  name: 'A shared link cut short',
  decorators: [
    (Story) => <MemoryRouter initialEntries={['/shared/1.q1ZK']}><Story /></MemoryRouter>,
  ],
})

export const Phone = meta.story({
  decorators: [(Story) => <MemoryRouter><Story /></MemoryRouter>],
  globals: { viewport: { value: 'phone' } },
})
