import { expect, fireEvent, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { savedPageData } from '../../data/savedItems.ts'
import { making, newLayout } from '../../data/savedRecords.ts'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { ComboPage } from './ComboPage.tsx'

// The real combos and layouts (combos.json, layouts.json), worked out by the app.
const combo = (id: string) => comboPageData('ninja-succession', id)!
const c1 = combo('C1')

const meta = preview.meta({
  component: ComboPage,
  parameters: { layout: 'fullscreen' },
  args: {
    ...c1,
    back: { href: '#/', label: 'Back to Browse' },
    saving: {
      task: { kind: 'save', item: 'combo', name: c1.title, class: 'Ninja' },
      characters: [],
      onSave: fn((): NotSavedReason | undefined => undefined),
    },
    tab: 'combo',
    onTabChange: fn(),
  },
})

/** Mock 2, stopped: 104,670 %/s, 9.62 s, 1,006,928%, 21 skills; every slot in view. */
export const C1ComboTab = meta.story({ name: 'C1, Combo tab' })

/** Mock 3: C1 to C20 and Q1 to Q20, with no key column yet. */
export const C1LayoutTab = meta.story({ name: 'C1, Layout tab', args: { tab: 'layout' } })

/** Mock 2 at 2.40 s: Fox Claw lit, its row marked, the cooldowns of the skills before. */
export const PlayingAt240 = meta.story({ name: 'Playing at 2.40 s', args: { startTime: 2.4 } })

/**
 * Mock 13: no layout, so the placeholder of the same size. Its timings are
 * off: it cannot be played, and shows its damage and shares.
 */
export const B1NoLayoutNoTimes = meta.story({
  name: 'B1, no layout and no times',
  args: { ...combo('B1') },
})

/** A loop: damage and shares only, loops are not scored yet. */
export const B3Loop = meta.story({ name: 'B3, loop', args: { ...combo('B3') } })

/** Mock 36, locked: a layout with no combo has no Play. */
export const FreestyleLayout = meta.story({
  name: 'Freestyle layout, no combo',
  args: { ...layoutPageData('ninja-succession:freestyle')!, tab: 'combo' },
})

/** Mock 16: only the tabs. */
export const PhoneComboTab = meta.story({
  name: 'Phone, Combo tab',
  globals: { viewport: { value: 'phone' } },
})

/** Mock 25: View full screen under the layout's name. */
export const PhoneLayoutTab = meta.story({
  name: 'Phone, Layout tab',
  globals: { viewport: { value: 'phone' } },
  args: { tab: 'layout' },
})

/** A ready-made combo already in the Library: the button opens the saved one. */
export const AlreadySaved = meta.story({
  name: 'Already saved',
  args: { saving: { onOpenSaved: fn() } },
})

const empty = newLayout(
  { name: 'New layout', class: 'Warrior', spec: 'Awakening', characters: [] },
  making(),
)

/** A new layout of a class with no data in the app: no slots, no combo, no error. */
export const SavedEmptyLayout = meta.story({
  name: 'Saved layout with no slots',
  args: {
    ...savedPageData([empty], empty.id)!,
    back: { href: '#/library', label: 'Back to Library' },
    saving: {
      task: { kind: 'edit', item: 'layout', name: 'New layout', class: 'Warrior', characters: [] },
      characters: [],
      onSave: fn((): NotSavedReason | undefined => undefined),
    },
    tab: 'layout',
  },
})

/** Moving the position to a step lights its slot and marks its row. */
export const MoveToAStep = meta.story({
  name: 'Move to a step',
  play: async ({ canvas }) => {
    // Step 9, Black Moonlight, starts at 2.69 s and is in C10 (`cd9`).
    fireEvent.change(canvas.getByRole('slider', { name: 'Position in the combo' }), {
      target: { value: '2.8' },
    })
    await expect(canvas.getByRole('img', { name: 'C10, Black Moonlight, pressed now' })).toBeVisible()
    const rows = canvas.getAllByRole('row').filter((row) => row.getAttribute('aria-current') === 'step')
    await expect(rows).toHaveLength(1)
    await expect(rows[0]).toHaveTextContent('Black Moonlight')
  },
})

/** Zooming in leaves slots outside and says how many; the reset button shows them all again. */
export const ZoomAndReset = meta.story({
  name: 'Zoom in and back',
  play: async ({ canvas, userEvent }) => {
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    const rect = view.getBoundingClientRect()
    view.dispatchEvent(
      new WheelEvent('wheel', {
        deltaY: -800,
        clientX: rect.left + rect.width * 0.3,
        clientY: rect.top + rect.height * 0.5,
        bubbles: true,
        cancelable: true,
      }),
    )
    await expect(await canvas.findByText(/^\+\d+ outside$/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show every slot' }))
    await expect(canvas.queryByText(/outside$/)).toBeNull()
  },
})

/** Full screen keeps the time; Escape goes back to the page. */
export const FullScreenAndBack = meta.story({
  name: 'Full screen and back',
  args: { startTime: 2.4 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Full screen' }))
    const dialog = canvas.getByRole('dialog', { name: `${c1.layout!.name}, full screen` })
    await expect(dialog).toHaveTextContent('2.40 / 9.62 s')
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Full screen' })).toHaveFocus()
  },
})
