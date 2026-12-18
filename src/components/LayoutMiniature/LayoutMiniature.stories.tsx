import preview from '../../../.storybook/preview'
import { miniatureSlots } from '../../data/browse.ts'
import { LAYOUTS } from '../../data/researchData.ts'
import { LayoutMiniature } from './LayoutMiniature.tsx'

const c1 = LAYOUTS.layouts.find((layout) => layout.id === 'ninja-succession:c1')!
const freestyle = LAYOUTS.layouts.find(
  (layout) => layout.id === 'ninja-succession:freestyle',
)!

const meta = preview.meta({
  component: LayoutMiniature,
  // The width of a card on the desktop.
  decorators: [(Story) => <div style={{ width: 'var(--width-card-min)' }}><Story /></div>],
})

export const C1Layout = meta.story({
  name: 'C1 layout',
  args: { slots: miniatureSlots(c1), label: c1.name },
})

/** Some slots of this layout sit outside the middle half of the screen. */
export const FreestyleLayout = meta.story({
  name: 'Freestyle layout',
  args: { slots: miniatureSlots(freestyle), label: freestyle.name },
})

export const NoLayout = meta.story({
  name: 'No layout',
  args: { slots: null, label: '' },
})

/** Ankle Cutter (`AC`) has no icon in the app: its code is drawn. */
export const SlotWithNoIcon = meta.story({
  name: 'Slot with no icon',
  args: {
    label: 'Two slots',
    slots: [
      ...miniatureSlots(c1).slice(0, 1),
      { name: 'C20', skill: 'AC', dx: -400, dy: -175 },
    ],
  },
})
