import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { Button } from '../Button/Button.tsx'
import { comboPageData } from '../../data/comboPage.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { setSkill } from '../../data/layoutEditing.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { SlotList } from './SlotList.tsx'

// C1's layout, with the inputs of its link (layouts.json, skills.json).
const layout = comboPageData('ninja-succession', 'C1')!.layout!

const meta = preview.meta({
  component: SlotList,
  args: { title: 'Cooldown slots', slots: layout.cooldownSlots },
})

/** 18 of 20 used; C4 and C18 are hidden in game. */
export const CooldownSlotsOfC1 = meta.story({ name: 'Cooldown slots of C1' })

/**
 * 13 of 20 used. Shadow Clone and the other skills with no skill data show
 * their name only (decision 0027). No key column until keys can be set.
 */
export const QuickSlotsOfC1 = meta.story({
  name: 'Quick slots of C1',
  args: {
    title: 'Quick slots',
    slots: layout.quickSlots,
    action: <Button kind="unavailable">Import my keybinds</Button>,
  },
})

// Story data: C1's layout with Red Rain also in C1, and no skill yet in C2.
const c1 = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const changed = layoutPageData(c1.id, COMBO_SOURCES, {
  layouts: [
    {
      ...c1,
      ...setSkill(c1, 'C1', 'RR'),
      cd: setSkill(c1, 'C1', 'RR').cd.map((slot) =>
        slot.slot === 1 ? { ...slot, skill: null } : slot,
      ),
    },
  ],
  links: [],
})!.layout!

/** Mocks 31 and 37: pressing a slot on the layout chooses its skill; C4 is not on it. */
export const Unlocked = meta.story({
  args: {
    slots: changed.cooldownSlots,
    editing: { selected: 'C2', onPress: fn() },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^C1 Red Rain Also in slot C/ }))
    await expect(args.editing!.onPress).toHaveBeenCalledWith('C1')
    await expect(canvas.getByRole('button', { name: /^C2 Choose a skill/ })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^C4/ })).toBeNull()
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { title: 'Quick slots', slots: layout.quickSlots },
})
