import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { comboPageData } from '../../data/comboPage.ts'
import { savedPageData } from '../../data/savedItems.ts'
import { changeSlots, newLayout, type Making } from '../../data/savedRecords.ts'
import { loadSkillTable } from '../../data/skillVersions.ts'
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

const make: Making = { now: new Date('2026-12-22T10:00:00.000Z'), newId: () => 'new-layout' }

/**
 * A saved layout of a class the app has no research for, with one cooldown
 * slot and one quick slot, as its page shows it: its skills come from the
 * table of every skill (skill-classes.json).
 */
async function withNoResearch(className: string, spec: string) {
  const layout = newLayout({ name: 'New layout', class: className, spec, characters: [] }, make)
  const slots = {
    cd: [{ slot: 0, skill: null, dx: -75, dy: -25 }],
    qs: [{ slot: 1, skill: null, dx: 25, dy: -25 }],
  }
  const records = changeSlots([layout], layout.id, slots, make.now)
  return savedPageData(records, layout.id, undefined, await loadSkillTable())!.layout!
}

/** Mock 30. Ankle Cutter has no icon: its code is drawn. */
export const CooldownSlot = meta.story({ name: 'Cooldown slot' })

/** Mock 33: skills that do not fit a quickslot, such as Heart Aiming, are left out. */
export const QuickSlot = meta.story({ name: 'Quick slot', args: { slot: 'Q10' } })

/** A class the app has no skills for. */
export const NoSkills = meta.story({
  name: 'No skills for the class',
  args: { skills: [], slots: [{ name: 'C1', dx: -25, dy: -25 }] },
})

/**
 * Kunoichi, Awakening: every skill of the class by name, one row for each
 * skill, with its number where a researched skill has its icon.
 */
export const NoResearch = meta.story({
  name: 'Class with no research',
  loaders: [async () => ({ layout: await withNoResearch('Kunoichi', 'Awakening') })],
  render: (args, { loaded }) => (
    <SkillDialog {...args} slots={loaded.layout.slots} skills={loaded.layout.skills} />
  ),
})

/** The app does not know which of these skills fit a quick slot: it lists them all and says so. */
export const NoResearchQuickSlot = meta.story({
  name: 'Quick slot, class with no research',
  args: { slot: 'Q1' },
  loaders: NoResearch.input.loaders,
  render: NoResearch.input.render,
})

/** The table of every skill is not read yet. */
export const ReadingSkills = meta.story({
  name: 'Skills still being read',
  args: { skills: undefined, slots: [{ name: 'C1', dx: -25, dy: -25 }] },
})

/** The same for a quick slot: the line about quick slots waits for the skills. */
export const ReadingSkillsQuickSlot = meta.story({
  name: 'Quick slot, skills still being read',
  args: { slot: 'Q1', skills: undefined, slots: [{ name: 'Q1', dx: -25, dy: -25 }] },
})

/** The table of every skill could not be read, as with no connection. */
export const SkillsNotRead = meta.story({
  name: 'Skills could not be read',
  args: { skills: undefined, onReadAgain: fn(), slots: [{ name: 'C1', dx: -25, dy: -25 }] },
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

/**
 * A slot of a class with no research saves the skill's number, at the
 * version and rank of its spec: for Ninja, Awakening, Black Moonlight is
 * Absolute: Black Moonlight, 3121 (app-screens.md, "Which skills a class and
 * spec has").
 */
export const ChooseByName = meta.story({
  name: 'Choose by name, class with no research',
  loaders: [async () => ({ layout: await withNoResearch('Ninja', 'Awakening') })],
  render: NoResearch.input.render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Search skills' }), 'black moonlight')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: /Absolute: Black Moonlight/ }))
    await expect(args.onChoose).toHaveBeenCalledWith('3121')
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
