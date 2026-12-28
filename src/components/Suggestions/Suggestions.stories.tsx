import { useState } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { skillIcon } from '../../data/icons.ts'
import type { SuggestionItem } from './SuggestionRow.tsx'
import { Suggestions, type SuggestionsProps } from './Suggestions.tsx'

/** Skills of Succession Ninja, with the times of mock 144. */
const SKILLS: Record<string, [name: string, input: string, seconds: number]> = {
  DC: ['Decapitation', 'Shift + Z', 0.89],
  MD: ['Moon Dive', 'Shift + X', 0.59],
  CT: ['Cut Throat', 'F', 0.27],
  SF: ['Shuriken Flight', 'S + Q, then LMB or RMB', 0.66],
  M: ['Shuriken Malice', 'Q', 0.2],
  ST: ['Shadow Stomp', 'S + E', 0.33],
  SM: ['Smokescreen', 'Space', 0.23],
}

const icon = (code: string) => ({ code, src: skillIcon(code) })

/** A row of mock 144: the skills of `sequence`, of which the first `count` are its own. */
function item(
  name: string,
  sequence: string,
  dps: number,
  adds: SuggestionItem['adds'],
  { count = 1, ...about }: Partial<Pick<SuggestionItem, 'label' | 'reason' | 'count'>> = {},
): SuggestionItem {
  const codes = sequence.split(' ')
  return {
    id: name,
    name,
    icons: codes.slice(0, count).map(icon),
    sequence: codes.map((code) => {
      const [skill, input, seconds] = SKILLS[code]
      return { ...icon(code), name: skill, input, seconds }
    }),
    count,
    dps,
    adds,
    ...about,
  }
}

const DECAPITATION = item(
  'Decapitation',
  'DC MD CT SF',
  136064,
  { seconds: 2.41, damage: 821390, dps: 137492 },
  { label: 'Best over the next 4 s', reason: 'Renews the DP debuff' },
)
const CUT_THROAT = item(
  'Cut Throat',
  'CT SF M ST',
  132011,
  { seconds: 1.46, damage: 408017, dps: 141856 },
  { label: 'Best right now' },
)
const ITEMS = [
  DECAPITATION,
  CUT_THROAT,
  item(
    'Reposition chain',
    'CT DC MD SM',
    133973,
    { seconds: 2.04, damage: 454545, dps: 131881 },
    { count: 4, reason: 'Renews the DP debuff and Melee AP +20' },
  ),
  item(
    'Shuriken Flight',
    'SF MD CT M',
    129880,
    { seconds: 1.8, damage: 517012, dps: 137123 },
    { reason: 'S + Q, then LMB or RMB' },
  ),
  item(
    'Moon Dive',
    'MD CT SF M',
    129880,
    { seconds: 1.8, damage: 517012, dps: 137123 },
    { reason: 'Renews Melee AP +20' },
  ),
]
const RED_RAIN = {
  id: 'RR',
  name: 'Red Rain',
  icons: [icon('RR')],
  line: 'Cooldown 8 s. DPS: 134,481',
}

function Controlled({ open: first, onOpen, style: firstStyle, onStyle, ...props }: SuggestionsProps) {
  const [open, setOpen] = useState(first)
  const [style, setStyle] = useState(firstStyle)
  return (
    <Suggestions
      {...props}
      open={open}
      onOpen={(next) => {
        setOpen(next)
        onOpen(next)
      }}
      style={style}
      onStyle={(next) => {
        setStyle(next)
        onStyle(next)
      }}
    />
  )
}

const meta = preview.meta({
  component: Suggestions,
  render: (args) => <Controlled {...args} />,
  args: {
    open: true,
    onOpen: fn(),
    style: 'most-damage',
    onStyle: fn(),
    state: { kind: 'found', items: ITEMS },
    onAdd: fn(),
    onAddAll: fn(),
    onExclude: fn(),
    onSuggestAgain: fn(),
  },
  decorators: [
    (Story) => (
      // As wide as beside the side column of the builder, which leaves room for the details.
      <div style={{ maxWidth: 800 }}>
        <Story />
      </div>
    ),
  ],
})

/** Mock 144: a press on a row adds it; the button at its end opens what follows. */
export const Found = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^Add Cut Throat/ }))
    await expect(args.onAdd).toHaveBeenLastCalledWith('Cut Throat')

    const more = canvas.getByRole('button', { name: 'Show what follows Decapitation' })
    await userEvent.click(more)
    const details = canvas.getByRole('group', { name: 'Details of Decapitation' })
    await expect(details).toBeVisible()
    await expect(canvas.getByText('Decapitation, then 3 more')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Add all 4' }))
    await expect(args.onAddAll).toHaveBeenLastCalledWith('Decapitation')
    await expect(details).not.toBeInTheDocument()

    await userEvent.click(more)
    await userEvent.click(canvas.getByRole('button', { name: 'Do not suggest again' }))
    await expect(args.onExclude).toHaveBeenLastCalledWith('Decapitation')

    await userEvent.click(more)
    await userEvent.tab()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('group')).toBeNull()
    await expect(more).toHaveFocus()
  },
})

/** Mock 145: the details of a string have only its own skills, and one button to add it. */
export const DetailsOfAString = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show the skills of Reposition chain' }),
    )
    await expect(canvas.getByRole('button', { name: 'Add Reposition chain' })).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^Add all/ })).toBeNull()
  },
})

/** The pointer on a row opens its details, and closes them when it leaves both. */
export const OpenedByPointing = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.hover(canvas.getByRole('button', { name: /^Add Decapitation/ }))
    const details = await canvas.findByRole('group', { name: 'Details of Decapitation' })
    await userEvent.hover(details)
    await expect(details).toBeVisible()
    await userEvent.hover(canvas.getByText('Add next'))
    await waitFor(() => expect(details).not.toBeInTheDocument())
  },
})

/**
 * The pointer on the button at the end of a row opens nothing; on details that
 * are open already it leaves them open, since it is on the way to them.
 */
export const PointerOnTheButton = meta.story({
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole('button', { name: 'Show what follows Decapitation' })
    await userEvent.hover(button)
    await new Promise((done) => setTimeout(done, 500))
    await expect(canvas.queryByRole('group', { name: 'Details of Decapitation' })).toBeNull()

    await userEvent.hover(canvas.getByRole('button', { name: /^Add Decapitation/ }))
    const details = await canvas.findByRole('group', { name: 'Details of Decapitation' })
    await userEvent.hover(button)
    await new Promise((done) => setTimeout(done, 300))
    await expect(details).toBeVisible()
  },
})

/** An empty combo: what to start it with, strings too. */
export const StartOfACombo = meta.story({
  args: {
    starts: true,
    state: {
      kind: 'found',
      items: [
        item(
          'Malice weave',
          'M ST CT SF',
          112450,
          { seconds: 1.46, damage: 164177, dps: 112450 },
          { count: 2, label: 'Best over the first 4 s' },
        ),
        ...ITEMS.slice(1, 2),
      ],
    },
  },
})

/** Mock 146: the best right now is there at once, and the others have their places. */
export const Working = meta.story({
  args: { state: { kind: 'working', text: 'Looking 4 s ahead', now: CUT_THROAT } },
})

/** Mock 146: after Decapitation was added, the rest of its sequence is first. */
export const SequenceStarted = meta.story({
  args: {
    state: {
      kind: 'found',
      items: [
        item(
          'Moon Dive',
          'MD CT SF',
          136064,
          { seconds: 1.52, damage: 621390, dps: 137492 },
          { label: 'Next in the sequence you started', reason: 'Renews Melee AP +20' },
        ),
        ...ITEMS.slice(1, 4),
      ],
    },
  },
})

/** Mock 146: what is left out, what it would give, and the way back. */
export const ExcludedSkills = meta.story({
  args: { excluded: [RED_RAIN] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: '1 excluded skill would be here' }))
    await expect(canvas.getByText('Cooldown 8 s. DPS: 134,481')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Suggest again: Red Rain' }))
    await expect(args.onSuggestAgain).toHaveBeenLastCalledWith('RR')
    await userEvent.click(canvas.getByRole('button', { name: 'Add Red Rain' }))
    await expect(args.onAdd).toHaveBeenLastCalledWith('RR')
  },
})

/** Closed, it says what it has. Pressing it opens it. */
export const Closed = meta.story({
  args: { open: false },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Up to 5 skills or strings to add next')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^Suggestions/ }))
    await expect(args.onOpen).toHaveBeenLastCalledWith(true)
    await expect(canvas.getByRole('button', { name: /^Add Cut Throat/ })).toBeVisible()
  },
})

export const StyleChanged = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Style' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Low APM' }))
    await expect(args.onStyle).toHaveBeenLastCalledWith('low-apm')
    await expect(canvas.getByRole('combobox', { name: 'Style' })).toHaveTextContent('Low APM')
  },
})

/** A row that is two things is there once, with both labels. */
export const TwoLabels = meta.story({
  args: {
    state: {
      kind: 'found',
      items: [
        item(
          'Shuriken Flight',
          'SF DC MD SM',
          133802,
          { seconds: 2.38, damage: 690120, dps: 135210 },
          { label: 'Best over the next 4 s, and best right now' },
        ),
      ],
    },
  },
})

/** No rows: why, and what to do. The block is as high as with rows. */
export const NothingCanFollow = meta.story({
  args: {
    state: {
      kind: 'none',
      title: 'No skill can follow Ghost Claw now',
      text: 'Everything is on cooldown or excluded. Turn on Allow waits to see what comes next.',
    },
  },
})

/** A class whose times come from the game's files. */
export const EstimatedTimes = meta.story({ args: { estimated: true, excluded: [RED_RAIN] } })

/** Mock 152: the details open under the row. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { excluded: [RED_RAIN] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Show what follows Decapitation' }),
    )
    await expect(canvas.getByRole('button', { name: 'Add all 4' })).toBeVisible()
  },
})
