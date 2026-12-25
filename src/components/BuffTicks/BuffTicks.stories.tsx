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

/** Every group of mock 98, with its texts, figures and ticks. */
const groups: BuffTickGroup[] = [
  group(
    "Black Spirit's Rage and class buff",
    'Counted all the time. The class buff is up 30 s of every 180 s',
    [
      ["Black Spirit's Rage", 'AP +30, Attack speed +25%, Critical hit rate +30%', '+21.6%'],
      [
        'Prime: Malicious Cut',
        'AP +20, Critical hit rate +30%, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
        '+11.5%',
      ],
    ],
  ),
  group('Meal', 'One at a time', [
    [
      'Simple Cron Meal',
      'AP +30, Critical hit damage +5%, Back attack damage +5%, Critical hit level +2, Attack speed level +2',
      '+16.5%',
      true,
    ],
    [
      'Exquisite Cron Meal',
      'AP +8, Critical hit damage +5%, Back attack damage +5%, Critical hit level +2, Attack speed level +2',
      '+7.4%',
    ],
  ]),
  group('Draught', 'One at a time', [
    [
      'Harmony Draught',
      'AP +13, All special attack damage +18%, Critical hit level +5, Attack speed level +5',
      '+21.8%',
    ],
    ['Harmony Draught - Edania', 'As Harmony Draught, AP in Edania +17', '+29.7%', true],
    ['Harmony Draught - Demihuman', 'As Harmony Draught, AP against demihumans +15', '+21.8%'],
    ['Harmony Draught - Human', 'As Harmony Draught, AP against humans +11', '+21.8%'],
    ['Harmony Draught - Kamasylvia', 'As Harmony Draught, AP against Kamasylvians +17', '+21.8%'],
    ['Frenzy Draught', 'AP +30, Critical hit damage +10%', '+16.0%'],
    ['Frenzy Draught of Corruption', 'AP +35, Critical hit damage +10%', '+18.0%'],
  ]),
  group('Perfume', 'One at a time', [
    ['Perfume of Envy', 'AP +25, Attack speed level +5', '+9.8%', true],
    ['Perfume of Courage', 'AP +20, Attack speed level +5', '+7.8%'],
    [
      'Perfume of Tenacity',
      'AP +15, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
      '+10.7%',
    ],
    [
      'Perfume of Deep Sea',
      'AP +10, Back attack damage +10%, Down attack damage +10%, Air attack damage +10%',
      '+8.6%',
    ],
  ]),
  group('Villa, church and furniture', undefined, [
    ['Villa buff', 'AP +10', '+3.7%', true],
    ['Church buff', 'AP +8', '+2.9%', true],
    ['AP furniture', 'AP +15', '+5.4%'],
  ]),
  group('Alchemy stone', 'One at a time', [
    ["Vell's Heart", 'Attack speed +5%', '+2.9%', true],
    ["Resplendent Vell's Heart", 'Attack speed +6%', '+3.5%'],
    ["Splendid Vell's Heart", 'Attack speed +8%', '+4.6%'],
    ["Shining Vell's Heart", 'Attack speed +10%', '+5.7%'],
  ]),
  group('Damage crystals', 'One pair at a time', [
    ['2 Corrupted Magic Crystals', 'Critical hit damage +22%', '+7.9%', true],
    ['2 Covert Dark Crystals', 'Back attack damage +24%', '+10.9%'],
  ]),
  group('Other crystals', undefined, [
    ["2 Crystals of Void - Ah'krad", 'Attack speed +2%', '+1.2%', true],
    ['2 Glorious Crystals of Gallantry - Olucas', 'Attack speed +2%', '+1.1%'],
    ['2 Fused Crystals of Decimation', 'Back attack damage +3%', '+1.4%', true],
    ["Girin's Tear", 'All special attack damage +1%', '+0.8%', true],
  ]),
  group('Lightstone set', 'One at a time. The set and its amplified lightstones together', [
    ['Vicious Shadows', 'Back attack damage +6.5%, Critical hit damage +3.5%', '+4.1%'],
    ['All-Out-Attack', 'Critical hit damage +6%', '+2.0%'],
    ['Deathblow', 'Critical hit rate +16%', '+0.3%'],
    ['Target Openings', 'Critical hit damage +6.5%', '+2.2%'],
    ['Crocodiles Tooth', 'Down attack damage +6.5%, Critical hit damage +3.5%', '+1.2%'],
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
      // The heading and the paragraph are the page's: here as mock 98 has them.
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
        second. Gear and crystals show no AP, because your total AP already has it.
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
  // The panel "Equipment and buffs": its width on mock 98, and its padding on a phone.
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

/** Mock 98: the ten ticks of a first visit, two rows side by side. */
export const EveryGroup = meta.story({ name: 'Every group' })

/** Mock 103: one tick a row. */
export const Phone = EveryGroup.extend({ globals: { viewport: { value: 'phone' } } })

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
