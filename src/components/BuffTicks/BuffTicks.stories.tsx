import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { BuffTicks, type BuffTickGroup, type BuffTicksProps } from './BuffTicks.tsx'

type Tick = [label: string, gives: string, adds: string, ticked?: true]
const group = (title: string, rule: string | undefined, ticks: Tick[]): BuffTickGroup => ({
  id: title,
  title,
  rule,
  ticks: ticks.map(([label, gives, adds, ticked]) => ({
    id: label,
    label,
    gives,
    adds,
    ticked: ticked ?? false,
  })),
})

/** Every group of mock 183, with its texts, figures and ticks. */
const groups: BuffTickGroup[] = [
  group(
    "Black Spirit's Rage and class buff",
    'Counted all the time. The class buff is up 30 s of every 180 s',
    [
      ["Black Spirit's Rage", 'AP +30, Attack speed +25%, Critical hit rate +30%', '+19.9%'],
      [
        'Prime: Malicious Cut',
        'AP +20, Critical hit rate +30%, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
        '+9.6%',
      ],
    ],
  ),
  group('Meal', 'One at a time', [
    [
      'Simple Cron Meal',
      'AP +30, Critical hit damage +5%, Back attack damage +5%, Critical hit level +2, Attack speed level +2',
      '+16.1%',
      true,
    ],
    [
      'Exquisite Cron Meal',
      'AP +8, Critical hit damage +5%, Back attack damage +5%, Critical hit level +2, Attack speed level +2',
      '+7.2%',
    ],
  ]),
  group('Draught', 'One at a time', [
    [
      'Harmony Draught',
      'AP +13, All special attack damage +18%, Critical hit level +5, Attack speed level +5',
      '+21.4%',
    ],
    ['Harmony Draught - Edania', 'As Harmony Draught, AP in Edania +17', '+29.0%', true],
    ['Harmony Draught - Demihuman', 'As Harmony Draught, AP against demihumans +15', '+21.4%'],
    ['Harmony Draught - Human', 'As Harmony Draught, AP against humans +11', '+21.4%'],
    ['Harmony Draught - Kamasylvia', 'As Harmony Draught, AP against Kamasylvians +17', '+21.4%'],
    ['Frenzy Draught', 'AP +30, Critical hit damage +10%', '+15.9%'],
    ['Frenzy Draught of Corruption', 'AP +35, Critical hit damage +10%', '+17.9%'],
  ]),
  group('Perfume', 'One at a time', [
    ['Perfume of Envy', 'AP +25, Attack speed level +5', '+9.6%', true],
    ['Perfume of Courage', 'AP +20, Attack speed level +5', '+7.6%'],
    [
      'Perfume of Tenacity',
      'AP +15, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
      '+10.2%',
    ],
    [
      'Perfume of Deep Sea',
      'AP +10, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
      '+8.2%',
    ],
  ]),
  group('Villa, church and furniture', undefined, [
    ['Villa buff', 'AP +10', '+3.6%', true],
    ['Church buff', 'AP +8', '+2.9%', true],
    ['AP furniture', 'AP +15', '+3.7%'],
  ]),
  group('Alchemy stone', 'One at a time', [
    ["Vell's Heart", 'Attack speed +5%', '+2.9%', true],
    ["Resplendent Vell's Heart", 'Attack speed +6%', '+3.4%'],
    ["Splendid Vell's Heart", 'Attack speed +8%', '+4.6%'],
    ["Shining Vell's Heart", 'Attack speed +10%', '+5.7%'],
  ]),
  group('Weapons and rings', undefined, [
    ['Sovereign main weapon', 'Critical hit damage +2%, Attack speed level +3', '+0.7%', true],
    ['Sovereign sub-weapon', 'All special attack damage +10%', '+8.2%', true],
    ['Fiery awakening weapon', 'Critical hit damage +3%', '+1.1%', true],
    ['2 Sunstarved Ekleta Rings', 'Critical hit damage +6%', '+2.2%', true],
  ]),
  group('Reforge stones', 'Three of a kind, one in each weapon', [
    ['3 stones of critical hit damage', 'Critical hit damage +3%', '+1.1%', true],
    ['3 stones of back attack damage', 'Back attack damage +6%', '+2.6%', true],
    ['3 stones of critical hit rate', 'Critical hit rate +15%', '+0.9%'],
  ]),
  group('Damage crystals', 'One pair at a time', [
    ['2 Corrupted Magic Crystals', 'Critical hit damage +22%', '+8.5%', true],
    ['2 Covert Dark Crystals', 'Back attack damage +24%', '+10.1%'],
  ]),
  group('Other crystals', undefined, [
    ["2 Crystals of Void - Ah'krad", 'Attack speed +2%', '+1.1%', true],
    ['2 Glorious Crystals of Gallantry - Olucas', 'Attack speed +2%', '+1.1%'],
    ['2 Fused Crystals of Decimation', 'Back attack damage +3%', '+1.3%', true],
    ["Girin's Tear", 'All special attack damage +1%', '+0.8%', true],
  ]),
  group('Lightstone set', 'One at a time. The set and its amplified lightstones together', [
    ['Vicious Shadows', 'Back attack damage +6.5%, Critical hit damage +3.5%', '+4.1%', true],
    ['All-Out-Attack', 'Critical hit damage +6%', '+2.2%'],
    ['Deathblow', 'Critical hit rate +16%', '+0.9%'],
    ['Target Openings', 'Critical hit damage +6.5%', '+2.3%'],
    ['Crocodiles Tooth', 'Down attack damage +6.5%, Critical hit damage +3.5%', '+1.3%'],
  ]),
]

const changed = (change: (tick: BuffTickGroup['ticks'][number]) => object) =>
  groups.map((one) => ({ ...one, ticks: one.ticks.map((tick) => ({ ...tick, ...change(tick) })) }))

// Keeps the ticks, as the page does. The page also takes the other tick of
// a "One at a time" group away; this does not.
function Kept(props: BuffTicksProps) {
  const [kept, setKept] = useState(props.groups)
  const set = (change: (tick: BuffTickGroup['ticks'][number]) => boolean) =>
    setKept(
      kept.map((one) => ({
        ...one,
        ticks: one.ticks.map((tick) => ({ ...tick, ticked: change(tick) })),
      })),
    )
  const on = kept.flatMap((one) => one.ticks).filter((tick) => tick.ticked).length
  return (
    <BuffTicks
      {...props}
      groups={kept}
      // The heading and the paragraph are the page's: here as mock 183 has them.
      heading={
        <h2
          style={{
            margin: 0,
            font: 'var(--weight-600) var(--text-22) / 1.2 var(--font-title)',
          }}
        >
          Equipment and buffs <span style={{ color: 'var(--color-quiet-text)' }}>({on} on)</span>
        </h2>
      }
      onTick={(id, ticked) => {
        set((tick) => (tick.id === id ? ticked : tick.ticked))
        props.onTick(id, ticked)
      }}
      onUntickAll={() => {
        set(() => false)
        props.onUntickAll()
      }}
    >
      <p
        style={{
          margin: 'var(--space-4) 0 0',
          color: 'var(--color-quiet-text)',
          fontSize: 'var(--text-14)',
          lineHeight: 1.35,
        }}
      >
        Tick what you have. The figure at the end of a row is what it adds to the damage per
        second. Gear and crystals show no AP, because your total AP already has it. "In yours"
        means a stat you typed already has it.
      </p>
    </BuffTicks>
  )
}

const meta = preview.meta({
  component: BuffTicks,
  render: (args) => <Kept {...args} />,
  args: {
    groups,
    onTick: fn(),
    onUntickAll: fn(),
    note: "Attack speed and critical hit levels come from the choice under Your stats, so a consumable's levels do not change the figure at the end of its row.",
  },
  // The panel "Equipment and buffs": its width on mock 183, and its padding on a phone.
  decorators: [
    (Story, { globals }) => (
      <section
        style={{
          boxSizing: 'border-box',
          maxWidth: 682,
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

/** Mock 183: the 17 ticks of a first visit, two rows side by side. */
export const EveryGroup = meta.story({ name: 'Every group' })

/** Mock 185: one tick a row. */
export const Phone = EveryGroup.extend({ globals: { viewport: { value: 'phone' } } })

/** Mock 184: the stats are typed, so the game's window has what gear and crystals give, ticked or not. */
export const InYours = meta.story({
  name: 'In yours',
  args: {
    groups: groups.map((one, index) => ({
      ...one,
      ticks: one.ticks.map((tick) => ({ ...tick, adds: index > 5 ? 'In yours' : tick.adds })),
    })),
  },
})

export const NothingTicked = meta.story({
  name: 'Nothing ticked',
  args: { groups: changed(() => ({ ticked: false })) },
})

/** An empty combo builder: no tick has a figure. */
export const NoFigures = meta.story({
  name: 'Empty builder, no figures',
  args: { groups: changed(() => ({ adds: undefined })) },
})

/**
 * A tick of a "One at a time" group is cleared, which a radio button could
 * not be, and "Untick all" asks the page once.
 */
export const ClearATickThenUntickAll = meta.story({
  name: 'Clear a tick, then untick all',
  play: async ({ args, canvas, userEvent }) => {
    const meal = canvas.getByRole('checkbox', { name: 'Simple Cron Meal' })
    await expect(meal).toBeChecked()
    await userEvent.click(meal)
    await expect(meal).not.toBeChecked()
    await expect(args.onTick).toHaveBeenCalledExactlyOnceWith('Simple Cron Meal', false)

    await userEvent.click(canvas.getByRole('button', { name: 'Untick all' }))
    await expect(args.onUntickAll).toHaveBeenCalledTimes(1)
    await expect(args.onTick).toHaveBeenCalledTimes(1)
    await expect(canvas.queryAllByRole('checkbox', { checked: true })).toHaveLength(0)
  },
})
