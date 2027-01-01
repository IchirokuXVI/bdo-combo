import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { miniature } from '../../data/browse.ts'
import { LAYOUTS, type Layout } from '../../data/researchData.ts'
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
  args: { layout: miniature(c1), label: c1.name },
})

export const FreestyleLayout = meta.story({
  name: 'Freestyle layout',
  args: { layout: miniature(freestyle), label: freestyle.name },
})

/**
 * Made-up positions: the C1 layout with two quickslots moved to the screen's
 * corners. They are left out, and the view stays on the other icons.
 */
const farOut: Layout = {
  ...c1,
  qs: [
    ...c1.qs,
    { slot: 19, skill: '3105', dx: -900, dy: -500 },
    { slot: 20, skill: '3107', dx: 850, dy: 450 },
  ],
}

export const TwoIconsFarOut = meta.story({
  name: 'Two icons far out',
  args: { layout: miniature(farOut), label: 'C1 layout with two icons in the corners' },
})

/** The map of the skill dialog: C16 marked, C1 with no skill yet. */
export const MapWithASlotMarked = meta.story({
  name: 'Map with a slot marked',
  args: {
    label: 'Map of the layout, C16 marked',
    marked: 'C16',
    layout: {
      ...miniature(c1),
      slots: miniature(c1).slots.map((slot) =>
        slot.name === 'C1' ? { ...slot, skill: undefined } : slot,
      ),
    },
  },
})

export const NoLayout = meta.story({
  name: 'No layout',
  args: { layout: null, label: '' },
})

/** A skill number the app knows nothing of has no icon: the number is drawn. */
export const SlotWithNoIcon = meta.story({
  name: 'Slot with no icon',
  args: {
    label: 'Two slots',
    layout: miniature({
      ...c1,
      cd: [c1.cd[0], { slot: 19, skill: '999999', dx: -400, dy: -175 }],
      qs: [],
    }),
  },
})
