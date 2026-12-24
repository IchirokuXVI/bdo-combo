import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { StatRows, type StatGroup, type StatRowsProps } from './StatRows.tsx'

// Mock 98: Succession Ninja with the ticks of the start (decision 0058, point 7).
const typed: readonly StatGroup[] = [
  {
    rows: [
      {
        id: 'ap',
        label: 'Total AP',
        note: 'With your gear and crystals, before consumables',
        typed: '2,110',
        typical: '2,117',
        added: '+103',
        used: '2,213',
      },
      {
        id: 'criticalRate',
        label: 'Critical hit rate',
        note: 'Without the level above',
        unit: '%',
        typed: '45',
        typical: '45',
        added: '+18',
        used: '63%',
      },
      {
        id: 'criticalDamage',
        label: 'Critical hit damage',
        unit: '%',
        typed: '249.5',
        typical: '233.5',
        added: '+27',
        used: '276.5%',
      },
      {
        id: 'attackSpeed',
        label: 'Attack speed',
        note: 'Without the level above. Your class adds 13%',
        unit: '%',
        typed: '0',
        typical: '0',
        added: '+50',
        used: '50%',
      },
    ],
  },
  {
    title: 'Special attacks',
    rows: [
      {
        id: 'backDamage',
        label: 'Back attack damage',
        unit: '%',
        typed: '5',
        typical: '0',
        added: '+8',
        used: '13%',
      },
      {
        id: 'downDamage',
        label: 'Down attack damage',
        unit: '%',
        typed: '10',
        typical: '0',
        added: '0',
        used: '10%',
      },
      {
        id: 'airDamage',
        label: 'Air attack damage',
        unit: '%',
        typed: '10',
        typical: '0',
        added: '0',
        used: '10%',
      },
      {
        id: 'specialDamage',
        label: 'All special attack damage',
        unit: '%',
        typed: '0',
        typical: '0',
        added: '+19',
        used: '19%',
      },
    ],
  },
  {
    title: 'Share of hits that are special attacks',
    rows: [
      { id: 'backShare', label: 'Back attack', unit: '%', typed: '75', typical: '75', used: '75%' },
      { id: 'downShare', label: 'Down attack', unit: '%', typed: '0', typical: '0', used: '0%' },
      { id: 'airShare', label: 'Air attack', unit: '%', typed: '0', typical: '0', used: '0%' },
    ],
  },
]

// Mock 101: "Used" with every field empty.
const usedWhenEmpty: Readonly<Record<string, string>> = {
  ap: '2,220',
  criticalRate: '63%',
  criticalDamage: '260.5%',
  attackSpeed: '50%',
  backDamage: '8%',
  downDamage: '0%',
  airDamage: '0%',
  specialDamage: '19%',
  backShare: '75%',
  downShare: '0%',
  airShare: '0%',
}

const empty: readonly StatGroup[] = typed.map((group) => ({
  ...group,
  rows: group.rows.map((row) => ({ ...row, typed: '', used: usedWhenEmpty[row.id] })),
}))

// Keeps what is typed, as the page does. "Used" stays as given: the page works it out.
function Controlled(props: StatRowsProps) {
  const [texts, setTexts] = useState<Readonly<Record<string, string>>>({})
  return (
    <StatRows
      {...props}
      groups={props.groups.map((group) => ({
        ...group,
        rows: group.rows.map((row) => ({ ...row, typed: texts[row.id] ?? row.typed })),
      }))}
      onChange={(id, text) => {
        setTexts((before) => ({ ...before, [id]: text }))
        props.onChange(id, text)
      }}
    />
  )
}

const meta = preview.meta({
  component: StatRows,
  args: { label: 'Your stats', groups: typed, onChange: fn() },
  render: (args) => <Controlled {...args} />,
  // The panel of "Your stats", about as wide as on mock 98, and as on mock 103 on a phone.
  decorators: [
    (Story) => (
      <div
        style={{
          boxSizing: 'content-box',
          maxWidth: 'var(--width-dialog-small)',
          padding: 'clamp(var(--space-16), 4vw, var(--space-24))',
          borderRadius: 'var(--corner-panel)',
          background: 'var(--color-panel)',
        }}
      >
        <Story />
      </div>
    ),
  ],
})

/** Mock 98: the three groups. The last one has no "Added". */
export const Typed = meta.story({})

/**
 * Mock 101: each field shows its typical value in grey. What is typed is
 * reported with its row, as typed.
 */
export const NothingTyped = meta.story({
  name: 'Nothing typed',
  args: { groups: empty },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Critical hit damage Yours' })
    await userEvent.type(field, '249,50 ')
    await expect(field).toHaveValue('249,50 ')
    await expect(args.onChange).toHaveBeenLastCalledWith('criticalDamage', '249,50 ')
    await expect(canvas.getByRole('textbox', { name: 'Total AP Yours' })).toHaveValue('')
  },
})

/** Story text: a long name and note wrap beside the field, and the figures keep their place. */
export const LongNameAndNote = meta.story({
  name: 'Long name and note',
  args: {
    groups: [
      {
        rows: [
          {
            ...typed[0].rows[0],
            label: 'Total AP against monsters of the zone chosen above',
            note: 'With your gear and crystals, before consumables. Not the AP shown on your character, which is much lower',
          },
          typed[0].rows[1],
        ],
      },
    ],
  },
})

/** Mock 103: the name over the field, and each value with its name over it. */
export const TypedOnAPhone = meta.story({
  name: 'Typed, on a phone',
  globals: { viewport: { value: 'phone' } },
})

export const NothingTypedOnAPhone = meta.story({
  name: 'Nothing typed, on a phone',
  args: { groups: empty },
  globals: { viewport: { value: 'phone' } },
})

export const LongNameAndNoteOnAPhone = meta.story({
  name: 'Long name and note, on a phone',
  args: LongNameAndNote.input.args,
  globals: { viewport: { value: 'phone' } },
})
