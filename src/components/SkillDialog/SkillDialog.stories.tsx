import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SKILL_TABLE } from '../../data/ninjaLoaded.ts'
import { LAYOUTS } from '../../data/researchData.ts'
import { savedPageData } from '../../data/savedItems.ts'
import { changeSlots, newLayout, saveLayout, type Making } from '../../data/savedRecords.ts'
import { loadSkillTable } from '../../data/skillVersions.ts'
import { SkillDialog } from './SkillDialog.tsx'

// C1's layout, saved, and every Succession Ninja skill, as its page shows them.
const c1 = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const [copy] = saveLayout([], c1, { name: c1.name, characters: [] }, {
  now: new Date('2026-12-22T10:00:00.000Z'),
  newId: () => 'c1-copy',
})
const layout = savedPageData([copy], copy.id, undefined, SKILL_TABLE)!.layout!

const meta = preview.meta({
  component: SkillDialog,
  parameters: { layout: 'fullscreen' },
  args: {
    slot: 'C1',
    slots: layout.slots,
    skills: layout.skills,
    onChoose: fn(),
    onChangeSlot: fn(),
    onRemove: fn(),
    onClose: fn(),
  },
})

const make: Making = { now: new Date('2026-12-22T10:00:00.000Z'), newId: () => 'new-layout' }

/**
 * A saved layout of another class, with one cooldown
 * slot and one quick slot, as its page shows it: its skills come from the
 * table of every skill (skill-classes.json).
 */
async function ofClass(className: string, spec: string) {
  const layout = newLayout({ name: 'New layout', class: className, spec, characters: [] }, make)
  const slots = {
    cd: [{ slot: 0, skill: null, dx: -75, dy: -25 }],
    qs: [{ slot: 1, skill: null, dx: 25, dy: -25 }],
  }
  const records = changeSlots([layout], layout.id, slots, make.now)
  return savedPageData(records, layout.id, undefined, await loadSkillTable())!.layout!
}

/** Mock 30: every skill of the class by name, with its icon. */
export const CooldownSlot = meta.story({ name: 'Cooldown slot' })

/** Mock 33: skills that do not fit a quickslot, such as Heart Aiming, are left out. */
export const QuickSlot = meta.story({ name: 'Quick slot', args: { slot: 'Q10' } })

// Story data: Dark Frenzy in C4 and Oni Shadow in Q14, which are not on the layout.
const codeOf = (name: string) => layout.skills!.find((skill) => skill.name === name)!.code
const notShown = [
  { name: 'C4', skill: codeOf('Prime: Dark Frenzy') },
  { name: 'Q14', skill: codeOf('Ninjutsu: Oni Shadow') },
]

/** Screen 219: the slot has a skill and is not on the layout. */
export const NotShown = meta.story({
  name: 'Not shown on the layout',
  args: { slot: 'C4', notShown, onShow: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: /^Ninjutsu: Oni Shadow/ })).toHaveTextContent(
      'In slot Q14, not shown',
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Show on the layout' }))
    await expect(args.onShow).toHaveBeenCalledOnce()
    await userEvent.click(canvas.getByRole('button', { name: 'Remove skill' }))
    await expect(args.onRemove).toHaveBeenCalledOnce()
  },
})

/** A slot with no skill that is not on the layout: it can only be shown, or given a skill. */
export const NotUsed = meta.story({ name: 'Not used', args: { slot: 'Q14', onShow: fn() } })

/** A class the app has no skills for. */
export const NoSkills = meta.story({
  name: 'No skills for the class',
  args: { skills: [], slots: [{ name: 'C1', dx: -25, dy: -25 }] },
})

/**
 * Kunoichi, Awakening: every skill of the class by name, one row for each
 * skill.
 */
export const AnotherClass = meta.story({
  name: 'Another class',
  loaders: [async () => ({ layout: await ofClass('Kunoichi', 'Awakening') })],
  render: (args, { loaded }) => (
    <SkillDialog {...args} slots={loaded.layout.slots} skills={loaded.layout.skills} />
  ),
})

/** The app does not know which of these skills fit a quick slot: it lists them all and says so. */
export const AnotherClassQuickSlot = meta.story({
  name: 'Quick slot of another class',
  args: { slot: 'Q1' },
  loaders: AnotherClass.input.loaders,
  render: AnotherClass.input.render,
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
    await userEvent.type(search, 'RED RAIN')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: /^Prime: Red Rain/ }))
    await expect(args.onChoose).toHaveBeenCalledWith('4724')
  },
})

/**
 * A slot saves the skill's number, at the
 * version and rank of its spec: for Ninja, Awakening, Black Moonlight is
 * Absolute: Black Moonlight, 3121 (app-screens.md, "Which skills a class and
 * spec has").
 */
export const ChooseByName = meta.story({
  name: 'Choose by name, another class',
  loaders: [async () => ({ layout: await ofClass('Ninja', 'Awakening') })],
  render: AnotherClass.input.render,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Search skills' }), 'black moonlight')
    await expect(canvas.getAllByRole('listitem')).toHaveLength(1)
    await userEvent.click(canvas.getByRole('button', { name: /Absolute: Black Moonlight/ }))
    await expect(args.onChoose).toHaveBeenCalledWith('3121')
  },
})

/** Screen 218: the way to the slots, for a window opened from the list. */
export const MoveToAnotherSlot = meta.story({
  name: 'Move to another slot',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Move to another slot' }))
    await expect(args.onChangeSlot).toHaveBeenCalledOnce()
    await expect(args.onRemove).not.toHaveBeenCalled()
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
