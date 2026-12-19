import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { comboPageData } from '../../data/comboPage.ts'
import { SkillDialog } from './SkillDialog.tsx'

// C1's layout and every Succession Ninja skill (layouts.json, combos.json).
const layout = comboPageData('ninja-succession', 'C1')!.layout!

const meta = preview.meta({
  component: SkillDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    slot: 'C1',
    slots: layout.slots,
    skills: layout.skills,
    onChoose: fn(),
    onRemove: fn(),
    onClose: fn(),
  },
})

/** Mock 30. Ankle Cutter has no icon: its code is drawn. */
export const CooldownSlot = meta.story({ name: 'Cooldown slot' })

/** Mock 33: skills that do not fit a quickslot, such as Heart Aiming, are left out. */
export const QuickSlot = meta.story({ name: 'Quick slot', args: { slot: 'Q10' } })

/** A class the app has no skills for. */
export const NoSkills = meta.story({
  name: 'No skills for the class',
  args: { skills: [], slots: [{ name: 'C1', dx: -25, dy: -25 }] },
})

export const Phone = meta.story({ globals: { viewport: { value: 'phone' } } })

/** A search that finds nothing says so, and the dialog keeps its size. */
export const SearchAndChoose = meta.story({
  name: 'Search and choose',
  play: async ({ args, canvas, userEvent }) => {
    const height = () => canvas.getByRole('dialog').scrollHeight
    const before = height()
    const search = canvas.getByRole('textbox', { name: 'Search skills' })
    await userEvent.type(search, 'zzz')
    await expect(canvas.getByRole('status')).toHaveTextContent('No skill has "zzz" in its name.')
    await expect(height()).toBe(before)
    await userEvent.clear(search)
    await userEvent.type(search, 'RAIN')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: /^Red Rain/ }))
    await expect(args.onChoose).toHaveBeenCalledWith('RR')
  },
})

export const RemoveTheSlot = meta.story({
  name: 'Remove the slot',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Remove slot' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
    await expect(args.onChoose).not.toHaveBeenCalled()
  },
})
