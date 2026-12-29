import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { StatRows, type StatGroup, type StatRowsProps } from './StatRows.tsx'

type Row = StatGroup['rows'][number]
const percent = (id: string, label: string, typed: string, empty: string, added: string | undefined, used: string, note?: string): Row => ({
  id,
  label,
  note,
  unit: '%',
  typed,
  empty,
  added,
  used,
})
const WITHOUT_LEVEL = 'Without the level above'

// Mock 184: Succession Ninja with the ticks of the start (decision 0084).
const typed: readonly StatGroup[] = [
  {
    rows: [
      {
        id: 'ap',
        label: 'Total AP',
        note: 'With your gear and crystals, before consumables',
        typed: '2,117',
        empty: '2,117',
        added: '+103',
        used: '2,220',
      },
      percent('criticalRate', 'Critical hit rate', '0', '0', '+48', '48%', WITHOUT_LEVEL),
      percent('criticalDamage', 'Critical hit extra damage', '48.5', '51.5', '+23', '71.5%'),
      percent('attackSpeed', 'Attack speed', '18', '15', '+35', '53%', WITHOUT_LEVEL),
    ],
  },
  {
    title: 'Special attacks',
    rows: [
      percent('backDamage', 'Back attack extra damage', '20', '27.5', '+23', '43%'),
      percent('downDamage', 'Down attack extra damage', '12', '12', '+18', '30%'),
      percent('airDamage', 'Air attack extra damage', '12', '12', '0', '12%'),
    ],
  },
  {
    title: 'Share of hits that are special attacks',
    rows: [
      percent('backShare', 'Back attack', '75', '75', undefined, '75%'),
      percent('downShare', 'Down attack', '0', '0', undefined, '0%'),
      percent('airShare', 'Air attack', '0', '0', undefined, '0%'),
    ],
  },
]

// Mock 183: "Used" with every field empty.
const usedWhenEmpty: Readonly<Record<string, string>> = {
  ap: '2,220',
  criticalRate: '48%',
  criticalDamage: '74.5%',
  attackSpeed: '50%',
  backDamage: '50.5%',
  downDamage: '30%',
  airDamage: '12%',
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
  // The panel of "Your stats", about as wide as on mock 184, and as on mock 185 on a phone.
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

/** Mock 184: the three groups. The last one has no "Added". Story data: nothing is added to air attacks. */
export const Typed = meta.story({})

/**
 * Mock 183: each field shows in grey what the stat is with nothing typed. What is typed is
 * reported with its row, as typed.
 */
export const NothingTyped = meta.story({
  name: 'Nothing typed',
  args: { groups: empty },
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('textbox', { name: 'Critical hit extra damage Yours' })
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

/** Mock 185: the name over the field, and each value with its name over it. */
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
