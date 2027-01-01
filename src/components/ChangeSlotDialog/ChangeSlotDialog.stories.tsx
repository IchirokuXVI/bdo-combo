import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SKILL_TABLE } from '../../data/ninjaLoaded.ts'
import { LAYOUTS } from '../../data/researchData.ts'
import { savedPageData } from '../../data/savedItems.ts'
import { saveLayout } from '../../data/savedRecords.ts'
import { ChangeSlotDialog } from './ChangeSlotDialog.tsx'

// C1's layout, saved, as its page shows it. Story data: Q1 to Q5 have 1 to 5,
// and Q6 to Q8 have F1 to F3 (screen 217).
const c1 = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const keys = { 1: 49, 2: 50, 3: 51, 4: 52, 5: 53, 6: 112, 7: 113, 8: 114 }
const [copy] = saveLayout(
  [],
  {
    ...c1,
    keys: Object.fromEntries(Object.entries(keys).map(([slot, keyCode]) => [slot, { keyCode }])),
  },
  { name: c1.name, characters: [] },
  { now: new Date('2026-12-22T10:00:00.000Z'), newId: () => 'c1-copy' },
)
const { quickSlots, cooldownSlots } = savedPageData([copy], copy.id, undefined, SKILL_TABLE)!.layout!

const meta = preview.meta({
  component: ChangeSlotDialog,
  parameters: { layout: 'fullscreen' },
  args: { slot: 'Q8', quickSlots, cooldownSlots, onMove: fn(), onClose: fn() },
})

/** Screen 217: nothing is chosen yet, and nothing can be moved. */
export const QuickSlot = meta.story({ name: 'Quick slot' })

/** Screen 217: Prime: Heart Aiming does not work from a quick slot, so none can be chosen. */
export const NotFromAQuickSlot = meta.story({
  name: 'A skill that does not work from a quick slot',
  args: { slot: 'C6' },
})

/** A slot just dropped. */
export const NoSkillYet = meta.story({
  name: 'No skill yet',
  args: {
    slot: 'Q14',
    quickSlots: quickSlots.map((slot) => (slot.name === 'Q14' ? { ...slot, placed: true } : slot)),
  },
})

// Story data: Oni Shadow in Q14, which is not on the layout.
const withQ14 = quickSlots.map((slot) =>
  slot.name === 'Q14' ? { ...slot, skill: { code: '1', name: 'Ninjutsu: Oni Shadow' } } : slot,
)

/** Its skill stays off the layout: only the number changes. */
export const NotShown = meta.story({
  name: 'A slot not shown on the layout',
  args: { slot: 'Q14', quickSlots: withQ14 },
})

/** The other slot is not on the layout. */
export const ToASlotNotShown = meta.story({
  name: 'To a slot not shown on the layout',
  args: { quickSlots: withQ14 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '1, Q14, Ninjutsu: Oni Shadow' }))
    await expect(canvas.getByRole('status')).toHaveTextContent(
      'Ninjutsu: Oni Shadow is still not shown on the layout.',
    )
  },
})

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })

/** A free slot, then one that is taken; the dialog keeps its size. C6 would bring Heart Aiming to a quick slot. */
export const ChooseAndMove = meta.story({
  name: 'Choose and move',
  play: async ({ args, canvas, userEvent }) => {
    const press = (name: string | RegExp) => userEvent.click(canvas.getByRole('button', { name }))
    const height = () => canvas.getByRole('dialog').scrollHeight
    const before = height()
    const status = canvas.getByRole('status')
    await expect(canvas.getByRole('button', { name: 'Move skill' })).toBeDisabled()

    await press(/^C6, Prime: Heart Aiming, cannot be chosen: Prime: Heart Aiming does not work/)
    await expect(status).toHaveTextContent('No slot chosen')
    await press('Q14, No skill')
    await expect(status).toHaveTextContent(
      'Q14 is freeNinja Step III moves to Q14. Q8 is left with no skill and leaves the layout.',
    )
    await press('Q6, F1, Prime: Malicious Cut')
    await expect(status).toHaveTextContent(
      'The two skills change places: Ninja Step III gets Q6 and the key F1, Prime: Malicious Cut gets Q8 and the key F3.',
    )
    await expect(height()).toBe(before)
    await press('Move skill')
    await expect(args.onMove).toHaveBeenCalledExactlyOnceWith('Q6')
  },
})
