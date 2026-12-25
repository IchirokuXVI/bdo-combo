import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { SkillIcon } from '../SkillIcon/SkillIcon.tsx'
import {
  AddOnRows,
  type AddOnRow,
  type AddOnRowsProps,
  type AddOnSkillOption,
} from './AddOnRows.tsx'

const codeIcons = import.meta.glob<string>('../../../docs/research/ui-layout/icons/*.webp', {
  eager: true,
  import: 'default',
})

/**
 * The 21 skills of Succession Ninja that take add-ons, with their tiers, in
 * the order of mock 98's list. The app's skill numbers stand in for the
 * planner's: here they only tell the skills apart.
 */
const skills: AddOnSkillOption[] = (
  [
    [4701, 'SS', 'Shadow Slash', 1, true],
    [4721, 'FB', 'Fatal Blow', 2, true],
    [4724, 'RR', 'Red Rain', 2, true],
    [4715, 'SF', 'Shuriken Flight', 2, true],
    [4720, 'FC', 'Fox Claw', 2, true],
    [4719, 'BH', 'Beheading the Dead', 2, true],
    [4704, 'BM', 'Black Moonlight', 2, true],
    [4711, 'M', 'Shuriken Malice', 1, true],
    [5322, 'AC', 'Ankle Cutter', 2, false],
    [4707, 'BS', 'Blade Spin', 2, false],
    [3113, 'CS', 'Crescent Slash', 2, false],
    [2078, 'CT', 'Cut Throat', 2, false],
    [4725, 'DF', 'Dark Frenzy', 2, false],
    [3106, 'FS', 'Floor Sweeping', 1, false],
    [3117, 'GG', 'Ghost Greeting', 2, false],
    [3118, 'GT', 'Ground Thrust', 2, false],
    [3119, 'SH', 'Shackles', 2, false],
    [3116, 'SC', 'Shadow Clone', 2, false],
    [3111, 'ST', 'Shadow Stomp', 2, false],
    [4722, 'SM', 'Smokescreen', 2, false],
    [3105, 'TK', 'Throwing Kick', 1, false],
  ] as const
).map(([no, code, name, tier, inCombo]) => ({
  no,
  name,
  tier,
  inCombo,
  icon: (
    <SkillIcon
      code={code}
      src={
        codeIcons[`../../../docs/research/ui-layout/icons/${code}.webp`] ??
        SKILL_ICON_URLS[`pnw_skill_${no}`]
      }
      size="fill"
    />
  ),
}))

const no = (name: string) => skills.find((skill) => skill.name === name)!.no

/** Decision 0059, point 3, in the order of mock 98's lists. */
const addOns: AddOnRowsProps['addOns'] = [
  { kind: 'critical_damage', label: 'Critical hit damage +5%', seconds: [5, 7, 10] },
  { kind: 'critical_rate', label: 'Critical hit rate +30%', seconds: [7, 12, 20] },
  { kind: 'back', label: 'Back attack damage +5%', seconds: [5, 7, 10] },
  { kind: 'down', label: 'Down attack damage +5%', seconds: [5, 7, 10] },
  { kind: 'air', label: 'Air attack damage +5%', seconds: [5, 7, 10] },
  { kind: 'attack_speed', label: 'Attack speed +10%', seconds: [7, 12, 20] },
  { kind: 'monster_dp', label: 'Monster DP -20', seconds: [7, 10, 12] },
]

/** Mock 98: five skills, the fifth one not in the combo, and an empty row. */
const rows: AddOnRow[] = [
  { skill: no('Shadow Slash'), addOns: ['back', 'critical_damage'], adds: '+2.4%' },
  { skill: no('Fatal Blow'), addOns: ['critical_rate', 'critical_damage'], adds: '+0.4%' },
  { skill: no('Beheading the Dead'), addOns: ['monster_dp'], adds: '+2.7%' },
  { skill: no('Shuriken Malice'), addOns: ['back', 'critical_damage'], adds: '+0.0%' },
  { skill: no('Blade Spin'), addOns: ['critical_rate', 'critical_damage'] },
  { addOns: [] },
]
const emptyRows: AddOnRow[] = Array.from({ length: 6 }, () => ({ addOns: [] }))

const alwaysOn: AddOnRowsProps['alwaysOn'] = [
  { kind: 'monster_dp', label: 'Monster DP -20', ticked: false, adds: '+4.5%' },
  { kind: 'attack_speed', label: 'Attack speed +10%', ticked: true, adds: '+5.9%' },
  { kind: 'critical_rate', label: 'Critical hit rate +30%', ticked: false, adds: '+0.3%' },
  { kind: 'critical_damage', label: 'Critical hit damage +5%', ticked: false, adds: '+0.0%' },
  { kind: 'back', label: 'Back attack damage +5%', ticked: false, adds: '+0.0%' },
  { kind: 'down', label: 'Down attack damage +5%', ticked: false, adds: '+0.0%' },
  { kind: 'air', label: 'Air attack damage +5%', ticked: false, adds: '+0.0%' },
]
const withoutFigures = <Item extends { adds?: string }>(items: readonly Item[]) =>
  items.map((item) => ({ ...item, adds: undefined }))

// Keeps the rows and the ticks, as the page does. A changed row has no
// figure until the page works it out again.
function Kept(props: AddOnRowsProps) {
  const [kept, setKept] = useState(props.rows)
  const [ticks, setTicks] = useState(props.alwaysOn)
  return (
    <AddOnRows
      {...props}
      rows={kept}
      alwaysOn={ticks}
      onChange={(index, row) => {
        setKept(kept.map((old, at) => (at === index ? row : old)))
        props.onChange(index, row)
      }}
      onAlwaysOn={(kind, ticked) => {
        setTicks(ticks.map((one) => (one.kind === kind ? { ...one, ticked } : one)))
        props.onAlwaysOn(kind, ticked)
      }}
    />
  )
}

const meta = preview.meta({
  component: AddOnRows,
  render: (args) => <Kept {...args} />,
  args: { rows, skills, addOns, alwaysOn, onChange: fn(), onAlwaysOn: fn() },
  // The panel "Skill add-ons": its width on mock 98, and its padding on a phone.
  decorators: [
    (Story, { globals }) => (
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 574,
          padding: globals.viewport?.value === 'phone' ? 'var(--space-16)' : 'var(--space-24)',
          borderRadius: 'var(--corner-panel)',
          background: 'var(--color-panel)',
        }}
      >
        <Story />
      </section>
    ),
  ],
})

/** Mock 98. The fourth row adds nothing, the fifth skill is not in the combo, the sixth row is empty. */
export const FiveSkillsAndAnEmptyRow = meta.story({ name: 'Five skills and an empty row' })

/** Mock 103: the add-ons under each other, and one tick a row. */
export const Phone = FiveSkillsAndAnEmptyRow.extend({
  globals: { viewport: { value: 'phone' } },
})

/** Its add-ons count once the combo uses it: until then the row says so in place of a figure. */
export const SkillNotInThisCombo = meta.story({
  name: 'Skill not in this combo',
  args: {
    rows: [
      { skill: no('Blade Spin'), addOns: ['critical_rate', 'critical_damage'] },
      ...emptyRows.slice(1),
    ],
  },
})

/** An empty combo builder: no skill is in the combo, and nothing has a figure. */
export const EmptyBuilder = meta.story({
  name: 'Empty builder, no figures',
  args: {
    rows: withoutFigures(rows),
    skills: skills.map((skill) => ({ ...skill, inCombo: false })),
    alwaysOn: withoutFigures(alwaysOn),
  },
})

/** Before the user picks anything: the add-on fields wait for a skill. */
export const NothingPicked = meta.story({
  name: 'Nothing picked',
  args: {
    rows: emptyRows,
    alwaysOn: alwaysOn.map((one) => ({ ...one, ticked: false })),
  },
})

/**
 * The longest name of a skill in use in `skill-classes.json`. Its tier is
 * not a fact of the game: it is here for the length, and for the seconds of
 * tier 3. The field keeps its width and cuts the name.
 */
const longest: AddOnSkillOption = {
  no: 9845,
  name: 'Black Spirit: Grave Sundering & Bursting Rancor III',
  tier: 3,
  inCombo: true,
  icon: <SkillIcon code="9845" size="fill" />,
}
export const LongestSkillName = meta.story({
  name: 'Longest skill name',
  args: {
    skills: [longest, ...skills],
    rows: [
      { skill: longest.no, addOns: ['critical_rate', 'attack_speed'], adds: '+12.4%' },
      ...rows.slice(1),
    ],
  },
})

export const LongestSkillNamePhone = LongestSkillName.extend({
  name: 'Longest skill name, phone',
  globals: { viewport: { value: 'phone' } },
})

/**
 * The empty sixth row: a skill of another row cannot be picked; a skill,
 * then an add-on in the second field, which goes to the first; another skill
 * keeps the add-on, with the seconds of its own tier.
 */
export const PickASkillThenAnAddOn = meta.story({
  name: 'Pick a skill, then an add-on',
  play: async ({ args, canvas, userEvent }) => {
    const second = canvas.getByRole('combobox', { name: 'Skill 6, add-on 2' })
    await expect(second).toHaveAttribute('aria-disabled', 'true')

    const skill = canvas.getByRole('combobox', { name: 'Skill 6' })
    await userEvent.click(skill)
    await userEvent.click(canvas.getByRole('option', { name: 'Fatal Blow, tier 2, not available' }))
    await expect(args.onChange).not.toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('option', { name: 'Red Rain, tier 2' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(5, { skill: no('Red Rain'), addOns: [] })

    await userEvent.click(second)
    await userEvent.click(canvas.getByRole('option', { name: 'Monster DP -20, 10 s' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(5, {
      skill: no('Red Rain'),
      addOns: ['monster_dp'],
    })

    await userEvent.click(skill)
    await userEvent.click(canvas.getByRole('option', { name: 'Floor Sweeping, tier 1' }))
    await expect(args.onChange).toHaveBeenLastCalledWith(5, {
      skill: no('Floor Sweeping'),
      addOns: ['monster_dp'],
    })
    await expect(args.onChange).toHaveBeenCalledTimes(3)

    // The one add-on shows in the first field, and the second cannot take it too.
    await userEvent.click(canvas.getByRole('combobox', { name: 'Skill 6, add-on 1' }))
    await expect(canvas.getByRole('option', { name: 'Monster DP -20, 7 s' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await userEvent.click(second)
    await expect(
      canvas.getByRole('option', { name: 'Monster DP -20, 7 s, not available' }),
    ).toHaveAttribute('aria-disabled', 'true')
    await userEvent.keyboard('{Escape}')
  },
})
