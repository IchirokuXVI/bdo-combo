import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { comboPageData, layoutPageData, playAt } from '../../data/comboPage.ts'
import type { MiniatureView } from '../LayoutMiniature/LayoutMiniature.tsx'
import { LayoutView, type LayoutViewProps } from './LayoutView.tsx'

// The real layouts (layouts.json) and C1 played on its own (combos.json).
const c1 = comboPageData('ninja-succession', 'C1')!
const freestyle = layoutPageData('ninja-succession:freestyle')!

// Keeps the view, as the page does, so zooming shows its result.
function Controlled(props: LayoutViewProps) {
  const [view, setView] = useState<MiniatureView | null>(props.view)
  return (
    <LayoutView
      {...props}
      view={view}
      onViewChange={(next) => {
        setView(next)
        props.onViewChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: LayoutView,
  render: (args) => <Controlled {...args} />,
  args: {
    label: c1.layout!.name,
    slots: c1.layout!.slots,
    view: null,
    onViewChange: fn(),
  },
  // The width of the layout on the page at 1440 px.
  decorators: [(Story) => <div style={{ width: 'var(--width-page)', maxWidth: '100%' }}><Story /></div>],
})

/** Every slot of C1's layout is in the view (decision 0030). */
export const C1 = meta.story()

/** 33 slots spread wider than the middle half of the screen: all of them shown. */
export const Freestyle = meta.story({
  args: { label: freestyle.layout!.name, slots: freestyle.layout!.slots },
})

/**
 * C1 at 2.40 s, as mock 2: Fox Claw is pressed; Beheading the Dead shows 8
 * seconds of cooldown left and Shuriken Malice 2.
 */
export const PlayingAt240 = meta.story({
  name: 'Playing at 2.40 s',
  args: { play: playAt(c1.combo!.steps, 2.4).slots },
})

/** Mock 10: the grid, with 20% between rows and between columns. */
export const GridWith20PercentSpacing = meta.story({
  name: 'Grid with 20% spacing',
  args: { grid: true, spacing: { rows: 20, columns: 20 } },
})

/** Story data: Boss Slaughter's icon taken away. A skill with no icon shows its code. */
export const SlotWithNoIcon = meta.story({
  name: 'A slot with no icon',
  args: {
    slots: c1.layout!.slots.map((slot) =>
      slot.skill === 'BO' ? { ...slot, icon: undefined } : slot,
    ),
  },
})

/** The scroll wheel zooms in around the pointer; slots left outside are counted. */
export const ZoomIn = meta.story({
  name: 'Zoom in',
  play: async ({ args, canvas }) => {
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    await expect(canvas.queryByText(/outside$/)).toBeNull()
    const rect = view.getBoundingClientRect()
    view.dispatchEvent(
      new WheelEvent('wheel', {
        deltaY: -600,
        clientX: rect.left + rect.width * 0.25,
        clientY: rect.top + rect.height * 0.5,
        bubbles: true,
        cancelable: true,
      }),
    )
    await expect(await canvas.findByText(/^\+\d+ outside$/)).toBeVisible()
    await expect(args.onViewChange).toHaveBeenCalled()
  },
})
