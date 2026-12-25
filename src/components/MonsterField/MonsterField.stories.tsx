import { useState } from 'react'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import parameters from '../../../docs/research/damage/parameters.json'
import { MonsterField, type MonsterFieldProps, type MonsterZone } from './MonsterField.tsx'

const TYPES: Record<string, string> = {
  edania: 'Edania',
  human: 'Human',
  demihuman: 'Demihuman',
  kamasylvia: 'Kamasylvia',
  none: 'Normal',
}

// The 47 zones of the field: an AP Cap over 1,000, the three Dark Energy
// Floodlands as one.
const zones: MonsterZone[] = parameters.zones
  .filter((zone) => zone.cap > 1000)
  .map((zone) => ({
    name: zone.name.replace(/^\(.+\) (?=Dark Energy Floodlands)/, ''),
    monsterType: TYPES[zone.monster_type],
    dp: zone.reduction,
    cap: zone.cap,
  }))
  .filter((zone, at, all) => all.findIndex((other) => other.name === zone.name) === at)

// Keeps the choice, as the page does.
function Controlled(props: MonsterFieldProps) {
  const [value, setValue] = useState(props.value)
  return (
    <MonsterField
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next)
        props.onChange(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: MonsterField,
  render: (args) => <Controlled {...args} />,
  args: {
    zones,
    value: { zone: 'Hermesia Castle' },
    onChange: fn(),
    placeholder: 'Hermesia Castle, monster DP 1,975',
    line: { what: '238 AP gets through.', detail: 'The next 37 AP count in full, then 5%.' },
  },
  // The Monster panel of the Parameters view, with room for the open list.
  decorators: [
    (Story) => (
      <div style={{ minHeight: 'calc(var(--height-pressable) * 11)' }}>
        <div
          style={{
            maxWidth: 'calc(var(--width-page) / 2)',
            padding: 'var(--space-16)',
            borderRadius: 'var(--corner-panel)',
            background: 'var(--color-panel)',
          }}
        >
          <Story />
        </div>
      </div>
    ),
  ],
})

const phone = { globals: { viewport: { value: 'phone' } } }

type Typing = {
  canvas: { getByRole: (role: string) => HTMLElement }
  userEvent: { click: (element: Element) => Promise<void>; keyboard: (keys: string) => Promise<void> }
}

/** Shows the list for a text: a press on the field, then the keys. No check. */
const typing = (text: string) =>
  async function play({ canvas, userEvent }: Typing) {
    await userEvent.click(canvas.getByRole('combobox'))
    if (text) await userEvent.keyboard(text)
  }

/** Mock 98: closed, with the zone's monster DP at the right of the box. */
export const ZoneChosen = meta.story({ name: 'Zone chosen' })

/** Mock 103. */
export const ZoneChosenOnAPhone = ZoneChosen.extend({ name: 'Zone chosen, on a phone', ...phone })

/** Mock 102: only a number, so there is no AP Cap. */
export const CustomDp = meta.story({
  name: 'Custom DP',
  args: {
    value: { dp: 1900 },
    line: {
      what: '320 AP gets through.',
      detail: 'A custom DP has no AP Cap, so all your AP counts.',
    },
  },
})

/** Mock 102: the typical zone is used, and shows in quiet text. */
export const NothingChosen = meta.story({
  name: 'Nothing chosen',
  args: {
    value: undefined,
    line: { what: '142 AP gets through.', detail: 'The next 133 AP count in full, then 5%.' },
  },
})

/** Mock 102. */
export const OverTheApCap = meta.story({
  name: 'AP over the AP Cap',
  args: {
    value: { zone: 'Orbita Castle' },
    line: {
      what: '420 AP over the AP Cap.',
      detail: "More AP adds little here. Your combo's DP debuffs still count in full.",
    },
  },
})

/** Mock 102. */
export const TooWeak = meta.story({
  name: 'Too weak for the zone',
  args: {
    value: { zone: 'Magaia Temple' },
    line: {
      what: 'Too weak for this monster.',
      detail: 'You need more than 2,095 AP. Below it a hit does only about 5% of your AP.',
      problem: true,
    },
  },
})

/** Mock 102: the AP typed is the one shown on the character. */
export const CheckYourAp = meta.story({
  name: 'Check your AP',
  args: {
    line: {
      what: 'Check your AP.',
      detail: '405 looks like the AP shown on your character. Type your total AP against monsters.',
      problem: true,
    },
  },
})

/** The longest zone name. */
export const LongestZoneName = meta.story({
  name: 'Longest zone name',
  args: { value: { zone: '[Dehkia] Gyfin Rhasia Temple (Upper)' } },
})

/** At 390 px the name is cut with dots; the monster DP stays whole. */
export const LongestZoneNameOnAPhone = LongestZoneName.extend({
  name: 'Longest zone name, on a phone',
  ...phone,
})

/** Just opened: every zone, the chosen one marked and heavier. */
export const Open = meta.story({ play: typing('') })

/** Mock 99: "castle" finds six zones by name. */
export const OpenByName = meta.story({ name: 'Open, by name', play: typing('castle') })

export const OpenByNameOnAPhone = OpenByName.extend({ name: 'Open, by name, on a phone', ...phone })

/**
 * Mock 100: a number from 1,000 up is offered as a custom DP, then come the
 * six zones with the nearest monster DP. Enter takes the first row: the
 * field then holds "1,900" and says "Custom DP".
 */
export const OpenByNumber = meta.story({
  name: 'Open, by number',
  play: async ({ args, canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', {
      name: 'Select a grind zone or input a custom DP',
    })
    await userEvent.click(field)
    await userEvent.keyboard('1900')
    await expect(canvas.getAllByRole('option')).toHaveLength(7)
    await userEvent.keyboard('{Enter}')
    await expect(args.onChange).toHaveBeenCalledExactlyOnceWith({ dp: 1900 })
    await expect(canvas.queryByRole('listbox')).toBeNull()
    await expect(field).toHaveValue('1,900')
    await expect(canvas.getByText('Custom DP')).toBeVisible()
    // The state of mock 100 again, to look at.
    await userEvent.keyboard('1900')
  },
})

export const OpenByNumberOnAPhone = meta.story({
  name: 'Open, by number, on a phone',
  play: typing('1900'),
  ...phone,
})

/** Mock 102: under 1,000, every zone whose monster DP starts with the number. Under 100 it is no custom DP. */
export const StartOfANumber = meta.story({ name: 'The start of a number', play: typing('16') })

/** Mock 102: "human" finds the Human zones. */
export const TypeOfMonster = meta.story({ name: 'The type of monster', play: typing('human') })

/** Mock 102. */
export const NoMatch = meta.story({ name: 'No zone has that name', play: typing('Hermsia') })

export const NoMatchOnAPhone = NoMatch.extend({ name: 'No zone has that name, on a phone', ...phone })
