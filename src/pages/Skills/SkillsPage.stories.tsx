import { useState } from 'react'
import { expect, fireEvent, fn, within } from 'storybook/test'
import agentFile from '../../../docs/research/agent-awakening/game-skills.json'
import corsairFile from '../../../docs/research/corsair-awakening/game-skills.json'
import hashashinFile from '../../../docs/research/hashashin-succession/game-skills.json'
import rangerFile from '../../../docs/research/ranger-awakening/game-skills.json'
import rangerSuccessionFile from '../../../docs/research/ranger-succession/game-skills.json'
import sorceressFile from '../../../docs/research/sorceress-succession/game-skills.json'
import preview from '../../../.storybook/preview'
import type { ClassSpec } from '../../data/classes.ts'
import type { GameChanged, GameSkill, GameSkillsFile } from '../../data/gameSkills.ts'
import { SKILL_ICON_URLS } from '../../data/skillIconUrls.ts'
import { SkillsPage, type SkillsPageProps } from './SkillsPage.tsx'

const hashashin = hashashinFile as unknown as GameSkillsFile
const ranger = rangerFile as unknown as GameSkillsFile
const HASHASHIN: ClassSpec = { class: 'Hashashin', spec: 'Succession' }
const RANGER: ClassSpec = { class: 'Ranger', spec: 'Awakening' }

/** The file with values of one skill we would have changed. */
const withChange = (file: GameSkillsFile, no: string, ours: Partial<GameSkill>, changed: GameChanged) => ({
  ...file,
  skills: { ...file.skills, [no]: { ...file.skills[no], ...ours, changed: [changed] } },
})

/** Shows the skill of the last link clicked, as the address does in the app. */
function WithAddress(props: SkillsPageProps) {
  const [skill, setSkill] = useState(props.skill)
  return (
    <div
      onClick={(event) => {
        const href = (event.target as Element).closest('a')?.getAttribute('href')
        const no = href?.match(/^#skill-(\d*)$/)
        if (!no) return
        event.preventDefault()
        setSkill(no[1] || undefined)
      }}
    >
      <SkillsPage {...props} skill={skill} />
    </div>
  )
}

const meta = preview.meta({
  component: SkillsPage,
  parameters: { layout: 'fullscreen' },
  args: {
    of: HASHASHIN,
    onClassChange: fn(),
    file: hashashin,
    onRetry: fn(),
    skill: '5493',
    // The page fetches the names of the icons; here some skills show their number.
    iconOf: (no) => SKILL_ICON_URLS[`pam_skill_${no}`] ?? SKILL_ICON_URLS[`pew_skill_${no}`],
    hrefOf: (no) => `#skill-${no ?? ''}`,
    sourcesHref: '#sources',
  },
  render: (args) => <WithAddress {...args} />,
})

/** Mock 88: Absolute: Hourglass of Death. */
export const OneSkill = meta.story({
  name: 'One skill',
  play: async ({ canvas, userEvent }) => {
    const row = () => canvas.getByRole('row', { name: /^(5665 ?)?Prime: Piercing Tornado/ })
    await expect(row()).toHaveTextContent('1090 of 2166Start 2 of 2')

    // Worked example of timing.md: at +20% the end comes after 270.954.
    const slider = canvas.getByRole('slider', { name: 'Attack speed' })
    fireEvent.change(slider, { target: { value: '20' } })
    await expect(canvas.getByText(/^Start 1 takes 271 frames/)).toBeVisible()

    // The other starts take 295 and 227 frames at no attack speed.
    fireEvent.change(slider, { target: { value: '0' } })
    await userEvent.click(canvas.getByRole('button', { name: 'Start 3' }))
    await expect(canvas.getByText(/^Start 3 takes 227 frames/)).toBeVisible()

    // A skill we left out links to the one in its place, and back.
    await userEvent.click(canvas.getByRole('link', { name: 'Succession: Hourglass of Death' }))
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Succession: Hourglass of Death',
    )
  },
})

/** Mock 89. */
export const CancelsFrom = meta.story({
  name: 'Cancels from',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: /^Cancels from/ }))
    await expect(canvas.getByRole('table', { name: 'Cancels from' })).toBeVisible()
  },
})

/** Mock 90. */
export const PiecesAndBuffs = meta.story({
  name: 'Pieces and buffs',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Pieces and buffs' }))
    await expect(canvas.getByRole('table', { name: 'Buffs and debuffs' })).toBeVisible()
  },
})

/** Mocks 140 and 141: a frame pressed in the timeline puts its skills first, also from another tab. */
export const AFramePressed = meta.story({
  name: 'A frame pressed',
  play: async ({ canvas, userEvent }) => {
    const names = () =>
      within(canvas.getByRole('table', { name: 'Cancels into' }))
        .getAllByRole('rowheader')
        .map((cell) => cell.textContent)
    const usual = names()

    await userEvent.click(canvas.getByRole('tab', { name: 'Pieces and buffs' }))
    const frame = canvas.getByRole('button', { name: 'Frame 177, 6 skills' })
    await userEvent.click(frame)
    await expect(canvas.getByRole('tab', { name: /^Cancels into/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(canvas.getByText('The 6 skills that can start at frame 177 come first.')).toBeVisible()
    await expect(names()[0]).toContain('Prime: Purge III')
    await expect(names()[5]).toContain('Absolute: Tail Cutter')

    await userEvent.click(frame)
    await expect(names()).toEqual(usual)

    // Another attack speed has other frames: the group is over.
    await userEvent.click(frame)
    fireEvent.change(canvas.getByRole('slider', { name: 'Attack speed' }), {
      target: { value: '20' },
    })
    await expect(names()).toEqual(usual)
  },
})

/** Mock 91: a value we changed. An example: the app has no changed value yet. */
export const ChangedValue = meta.story({
  name: 'Changed value',
  args: {
    of: RANGER,
    skill: '2866',
    file: withChange(
      ranger,
      '2866',
      { damage: [[2360, 2], [2360, 3]] },
      {
        field: 'damage',
        game: [[2360, 2], [2360, 1]],
        kind: 'set',
        why: 'The skill hits one enemy 5 times. The automatic reading found only 3.',
        source: 'user, 2026-12-24',
      } as GameChanged,
    ),
  },
})

/** Mock 94: a value the files do not give, that we added. An example value. */
export const AddedValue = meta.story({
  name: 'Added value',
  args: {
    of: RANGER,
    skill: '2866',
    file: withChange(
      ranger,
      '2866',
      { cooldown: 12 },
      {
        field: 'cooldown',
        game: null,
        kind: 'fill',
        why: 'The automatic reading found no cooldown for this skill.',
        source: 'user, 2026-12-24',
      } as GameChanged,
    ),
  },
})

/** Prime: Razor Wind IV: a passive adds hits to it, and the damage of some is only in a class sheet. */
export const FromAClassSheet = meta.story({
  name: 'From a class sheet',
  args: {
    of: { class: 'Ranger', spec: 'Succession' },
    file: rangerSuccessionFile as unknown as GameSkillsFile,
    skill: '4193',
  },
})

/** Absolute: Dark Split: the damage of its hits does not add up to the tooltip's. */
export const HitsInDoubt = meta.story({
  name: 'Hits in doubt',
  args: {
    of: { class: 'Sorceress', spec: 'Succession' },
    file: sorceressFile as unknown as GameSkillsFile,
    skill: '2878',
  },
})

/** Absolute: Splashin' Around: the files have more hits than the tooltip lists. */
export const MoreHitsInTheFiles = meta.story({
  name: 'More hits in the files',
  args: {
    of: { class: 'Corsair', spec: 'Awakening' },
    file: corsairFile as unknown as GameSkillsFile,
    skill: '6487',
  },
})

/** Violation III: the tooltip gives "x1, max 4 hits", the files have the 4. */
export const MaxHits = meta.story({
  name: 'Max hits',
  args: {
    of: { class: 'Agent', spec: 'Awakening' },
    file: agentFile as unknown as GameSkillsFile,
    skill: '9150',
  },
})

/** Mock 92. */
export const LeftOut = meta.story({ name: 'Left out', args: { skill: '7152' } })

/** Mock 94: the skill Evasion has no frames. */
export const NoFrames = meta.story({ name: 'No frames', args: { skill: '5583' } })

/** Mock 94: seven starts, in a select. */
export const ManyStarts = meta.story({
  name: 'Many starts',
  args: {
    of: RANGER,
    file: ranger,
    skill: Object.entries(ranger.skills).find(
      ([, { name }]) => name === 'Absolute: Evasive Explosion Shot',
    )![0],
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Start' }))
    await userEvent.click(canvas.getByRole('option', { name: /^Start 3, / }))
    await expect(canvas.getByText(/^Start 3 takes /)).toBeVisible()
  },
})

export const Loading = meta.story({ args: { file: undefined } })

export const NotLoaded = meta.story({
  name: 'Not loaded',
  args: { file: undefined, failed: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Try again' }))
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
})

export const AnotherClass = meta.story({
  name: 'Another class',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('combobox', { name: 'Class' }))
    await userEvent.click(canvas.getByRole('option', { name: 'Ranger, Awakening' }))
    await expect(args.onClassChange).toHaveBeenCalledWith(RANGER)
  },
})

/** Mock 95: with no skill in the address, a phone shows the list only. */
export const PhoneList = meta.story({
  name: 'Phone, the list',
  args: { skill: undefined },
  globals: { viewport: { value: 'phone' } },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.queryByRole('heading', { level: 2 })).toBeNull()
    await userEvent.click(canvas.getByRole('link', { name: /Absolute: Hourglass of Death/ }))
    await expect(canvas.getByRole('heading', { level: 2 })).toHaveTextContent(
      'Absolute: Hourglass of Death',
    )
    await userEvent.click(canvas.getByRole('link', { name: 'Back to Hashashin, Succession' }))
    await expect(canvas.getByRole('textbox', { name: 'Search skills' })).toBeVisible()
  },
})

/** Mock 96. */
export const PhoneSkill = meta.story({
  name: 'Phone, a skill',
  globals: { viewport: { value: 'phone' } },
})

/** Mock 143. */
export const PhoneFramePressed = PhoneSkill.extend({
  name: 'Phone, a frame pressed',
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Frame 177, 6 skills' }))
    await expect(canvas.getAllByRole('listitem').find((row) => row.dataset.marked)).toHaveTextContent(
      'Prime: Purge III',
    )
  },
})

export const PhoneLeftOut = LeftOut.extend({
  name: 'Phone, left out',
  globals: { viewport: { value: 'phone' } },
})
