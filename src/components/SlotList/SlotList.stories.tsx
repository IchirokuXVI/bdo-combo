import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import '../../data/ninjaLoaded.ts'
import { comboPageData } from '../../data/comboPage.ts'
import { layoutPageData } from '../../data/comboPage.ts'
import { setSkill } from '../../data/layoutEditing.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import { Button } from '../Button/Button.tsx'
import { SlotList } from './SlotList.tsx'

// C1's layout, with the inputs of its link (layouts.json, skills.json).
const layout = comboPageData('ninja-succession', 'C1')!.layout!

const hotkeys: Readonly<Record<string, string>> = {
  Q1: '1',
  Q2: '2',
  Q3: '3',
  Q6: 'F4',
  Q7: '8',
  Q8: 'ALT + 8',
  Q12: 'ALT + F12',
}
const quickSlots = layout.quickSlots.map((slot) => ({ ...slot, hotkey: hotkeys[slot.name] }))

const meta = preview.meta({
  component: SlotList,
  args: { title: 'Cooldown slots', slots: layout.cooldownSlots },
})

/** 18 of 20 used; C4 and C18 are hidden in game. */
export const CooldownSlotsOfC1 = meta.story({ name: 'Cooldown slots of C1' })

/**
 * 13 of 20 used. Shadow Clone and the other skills with no skill data show
 * their name only (decision 0027). Story data: seven of them have a key (mock 54).
 */
export const QuickSlotsOfC1 = meta.story({
  name: 'Quick slots of C1',
  args: { title: 'Quick slots', slots: quickSlots },
})

/** Mock 54 and screen 218: the key is a button of its own, also on a slot that is not on the layout. */
export const QuickSlotsUnlocked = meta.story({
  name: 'Quick slots, unlocked',
  args: {
    title: 'Quick slots',
    slots: quickSlots,
    editing: { selected: ['Q8'], onPress: fn(), onPressKey: fn() },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'ALT + 8, change the key of Q8' }))
    await expect(args.editing!.onPressKey).toHaveBeenLastCalledWith('Q8')
    await userEvent.click(canvas.getByRole('button', { name: 'Set key of Q11' }))
    await expect(args.editing!.onPressKey).toHaveBeenLastCalledWith('Q11')
    await userEvent.click(canvas.getByRole('button', { name: 'Set key of Q20' }))
    await expect(args.editing!.onPressKey).toHaveBeenLastCalledWith('Q20')
    await expect(args.editing!.onPress).not.toHaveBeenCalled()
  },
})

/** Mock 28: a button for the whole list, right of its title; under it on a phone. */
export const WithAnAction = meta.story({
  name: 'With a button for the whole list',
  args: {
    title: 'Quick slots',
    slots: quickSlots,
    editing: { onPress: fn(), onPressKey: fn() },
    action: <Button kind="other">Import my keybinds</Button>,
  },
})

// Story data: C1's layout with Red Rain also in C1, and no skill yet in C2.
const c1 = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const changed = layoutPageData(c1.id, COMBO_SOURCES, {
  layouts: [
    {
      ...c1,
      ...setSkill(c1, 'C1', '4724'),
      cd: setSkill(c1, 'C1', '4724').cd.map((slot) =>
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
    editing: { selected: ['C2'], onPress: fn(), onPressKey: fn() },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^C1 Prime: Red Rain Also in slot C/ }))
    await expect(args.editing!.onPress).toHaveBeenCalledWith('C1')
    await expect(canvas.getByRole('button', { name: /^C2 Choose a skill/ })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^C4/ })).toBeNull()
  },
})

/**
 * Story data: no skill has its icon. The number is drawn, and the button's
 * name says it before the skill's name.
 */
export const UnlockedWithNoIcons = meta.story({
  name: 'Unlocked, skills with no icon',
  args: {
    slots: changed.cooldownSlots.map((slot) =>
      slot.skill ? { ...slot, skill: { ...slot.skill, icon: undefined } } : slot,
    ),
    editing: { onPress: fn(), onPressKey: fn() },
  },
})

/**
 * Story data: Red Rain has no name and no icon, as a skill number the table
 * of every skill does not have. Its number stands as its name, once: the box is
 * empty, and the button is "C1 4724 Also in slot C17".
 */
export const UnlockedWithNoName = meta.story({
  name: 'Unlocked, a skill with no name',
  args: {
    slots: changed.cooldownSlots.map((slot) =>
      slot.skill?.code === '4724'
        ? { ...slot, skill: { ...slot.skill, name: '4724', icon: undefined } }
        : slot,
    ),
    editing: { onPress: fn(), onPressKey: fn() },
  },
})

export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { title: 'Quick slots', slots: quickSlots },
})
