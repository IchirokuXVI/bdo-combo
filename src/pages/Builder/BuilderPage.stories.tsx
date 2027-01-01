import { useState } from 'react'
import { expect, fireEvent, fn, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ConnectedStats } from '../../components/StatsDialog/ConnectedStats.tsx'
import { OpenDialogContext, type AppDialog } from '../../components/StatsDialog/openDialog.ts'
import { NINJA_SPEC } from '../../data/ninjaLoaded.ts'
import { emptyBuilder, type KeptBuilder } from '../../data/builderKept.ts'
import type { ClassSpec } from '../../data/classes.ts'
import { fromSeq, placeWaits, scoreBuilding } from '../../data/comboBuilder.ts'
import { methodDataOf } from '../../data/gameMethod.ts'
import { loadedGameSkills, loadGameSkills } from '../../data/gameSkills.ts'
import { sourceFor } from '../../data/researchData.ts'
import { DEFAULT_SETTINGS } from '../../data/generatorKept.ts'
import type { Generate } from '../../data/searchWorkers.ts'
import { methodOptions } from '../../data/comboFigures.ts'
import { defaultParameters, type Parameters } from '../../data/parameters.ts'
import { RAGE_TICK, setTick } from '../../data/parameterTicks.ts'
import { fixedParameters } from '../../data/parametersKept.ts'
import { loadedSkillInfo, loadSkillInfo } from '../../data/skillInfo.ts'
import { loadSkillTable } from '../../data/skillVersions.ts'
import { useParametersLater } from '../../data/useParameters.ts'
import { BuilderPage, type BuilderPageProps, type BuilderSaving } from './BuilderPage.tsx'

const data = methodDataOf(sourceFor(NINJA_SPEC.class, NINJA_SPEC.spec))!
const NINJA = { folder: 'ninja-succession', skills: {} }

/** Mock 5 and the first worked example of plan 13: Melee AP +20 up for 6 s. */
const MOCK_5 = '4701 4721 4724 4715 4720 4719 4704 4038 4701 4711'
/** The code of Melee AP +20 for 10 s (`effectCode` of gameMethod.ts). */
const MELEE_AP = 'melee_ap:20:10'
const AP_UP = { [MELEE_AP]: { up: true, seconds: '6' } }
/** The community combo: it works up to 46% attack speed (dps-method.md, "Succession Ninja"). */
const C1_SEQ = '4719 4711 4721 4701 6796 4723 4707 4720 4704 4038 4715 4711 3111 2078 2811 2756 4722 4721 4724 4711 4723'
/** The loop of dps-method.md, "Succession Ninja". */
const LOOP = '~4711 4721 4701 6796 4723 4707 4720 4704 4038 4715 4711 3111 2078 2811 2756 4722 4721 4724 4711 4723'

/** The parameters of a first visit, with Black Spirit's Rage ticked: 75% attack speed for Succession Ninja. */
const withRage = (parameters = defaultParameters()): Parameters => ({
  ...parameters,
  ticks: setTick(parameters.ticks, RAGE_TICK, true),
})

/**
 * A kept Ninja combo, with its waits written as the builder writes them at
 * the parameters of a first visit.
 */
function ninja(seq: string, { loop = false, waits = false, up = true } = {}): KeptBuilder {
  let steps = fromSeq(seq)
  if (waits) {
    const extra = loop || !up ? {} : { effectsUp: { [MELEE_AP]: 6 } }
    steps = placeWaits(steps, loop, data, methodOptions(defaultParameters(), NINJA, extra))
  }
  return { ...emptyBuilder(), steps, loop, waits, effectsUp: up ? AP_UP : {} }
}

/**
 * The page as its route shows it, with the parameters, the tab and whether
 * Stats is open kept by the story: the parameters come from outside (`parameters`), never from
 * the browser's storage, so one story cannot change another.
 */
function Builder({ parameters: first, stats, tab: firstTab, onTab, ...page }: BuilderPageProps) {
  const [store] = useState(() => fixedParameters(first))
  const parameters = useParametersLater(store)
  const [tab, setTab] = useState(firstTab)
  const [open, setOpen] = useState<AppDialog | undefined>(stats.open ? 'stats' : undefined)
  const dialog = { open, show: setOpen, close: () => setOpen(undefined) }
  return (
    <OpenDialogContext value={dialog}>
      <BuilderPage
        {...page}
        parameters={parameters}
        stats={{
          open: open === 'stats',
          onOpen: () => setOpen('stats'),
          dialog: (of, combo) => <ConnectedStats of={of} combo={combo} store={store} />,
        }}
        tab={tab}
        onTab={(next) => {
          setTab(next)
          onTab(next)
        }}
      />
    </OpenDialogContext>
  )
}

/**
 * Reads what the builder fetches for another class, before the
 * story is drawn. The story then waits for the files themselves, not for a
 * text to appear, and a file that cannot be read fails it at once.
 */
const withDataOf = (of: ClassSpec) => [
  async () => {
    await Promise.all([loadSkillTable(), loadSkillInfo(of.class), loadGameSkills(of)])
    // These two keep a failed read to themselves.
    if (!loadedSkillInfo(of.class)) throw new Error(`No tooltips were read for ${of.class}`)
    if (!loadedGameSkills(of)) {
      throw new Error(`No game-file data was read for ${of.class}, ${of.spec}`)
    }
  },
]

/** The row of a string or a skill, by its name. */
function row(list: HTMLElement, name: string) {
  return within(list).getByText(name, { exact: true }).closest('button')!
}

/** The combos a story's builder can be opened from: a saved one and the ready-made C1. */
const SAVED = 'saved/test-combo'
const C1 = 'ninja-succession/C1'
const opened: BuilderSaving['opened'] = (from) =>
  from === SAVED
    ? { name: 'Test combo', saved: true }
    : from === C1
      ? { name: 'Highest DPS, single pass', saved: false }
      : undefined
type Saved = ReturnType<BuilderSaving['onSave']>

/** For what the search of the suggestions finds: it runs for real, and takes over 1 s on a slow computer. */
const SEARCHED = { timeout: 5000 }

const meta = preview.meta({
  component: BuilderPage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Builder {...args} />,
  args: {
    initial: emptyBuilder(),
    onKeep: fn(),
    parameters: defaultParameters(),
    stats: { open: false, onOpen: fn(), dialog: () => null },
    tab: 'combo',
    onTab: fn(),
    saving: {
      characters: [],
      opened,
      // With nothing saved, any step is a change that is not saved.
      unsaved: (built) => built.steps.length > 0,
      onSave: fn((): Saved => ({ from: SAVED })),
    },
  },
})

/** Mock 60: nothing added yet; Undo, Reset combo and Save combo are not available. */
export const Empty = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
    await expect(canvas.getByRole('button', { name: 'Reset combo' })).toBeDisabled()
    const save = canvas.getByRole('button', { name: 'Save combo' })
    await expect(save).toBeDisabled()
    await expect(save).toHaveAccessibleDescription('Add a skill first.')
    await expect(canvas.getByText('No skills yet')).toBeVisible()

    await userEvent.click(row(canvas.getByRole('list', { name: 'Single skills' }), 'Prime: Fatal Blow'))
    await expect(canvas.getByRole('button', { name: /^1\. Prime: Fatal Blow/ })).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('Prime: Fatal Blow added')
    await expect(args.onKeep).toHaveBeenLastCalledWith(
      expect.objectContaining({ steps: [{ skill: '4721', wait: false }] }),
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByText('No skills yet')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

/**
 * Plan 13, check of part B: mock 5 built by pressing rows, with Melee AP +20
 * up for 6 s; the second Shadow Slash moved to step 4 (mock 21); then waits
 * allowed (mock 63). The figures are those of dps-method.md, "Succession
 * Ninja", at the parameters of a first visit: 89,240 over 6.234 s; broken at
 * step 4, 45,067 over 2.882 s; with a wait of 0.118 s, 75,012 over 7.416 s.
 */
export const BuildTheWorkedExample = meta.story({
  name: 'Build the worked example',
  args: { initial: { ...emptyBuilder(), effectsUp: AP_UP } },
  play: async ({ canvas, userEvent }) => {
    const singles = canvas.getByRole('list', { name: 'Single skills' })
    for (const name of [
      'Prime: Shadow Slash III',
      'Prime: Fatal Blow',
      'Prime: Red Rain',
      'Prime: Shuriken Flight IV',
      'Prime: Fox Claw',
      'Prime: Beheading the Dead IV',
      'Prime: Black Moonlight III',
      'Ghost Claw',
      'Prime: Shadow Slash III',
      'Prime: Shuriken Malice IV',
    ]) {
      await userEvent.click(row(singles, name))
    }
    await expect(canvas.getByText('89,240')).toBeVisible()
    await expect(canvas.getByText('6.23 s')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: /^9\. Prime: Shadow Slash III/ }))
    await userEvent.keyboard('{ArrowLeft>5/}')
    await expect(canvas.getByText('45,067')).toBeVisible()
    await expect(canvas.getByText('2.88 s')).toBeVisible()
    await expect(canvas.getByText('3 of 10')).toBeVisible()
    await expect(canvas.getByText('The combo breaks at step 4.')).toBeVisible()

    await userEvent.click(canvas.getByRole('switch', { name: 'Allow waits' }))
    await expect(canvas.getByText('0.1 s')).toBeVisible()
    await expect(canvas.getByText('75,012')).toBeVisible()
    await expect(canvas.getByText('7.42 s')).toBeVisible()
    await expect(canvas.getByText('A wait was added before step 4.')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByText('45,067')).toBeVisible()
    await expect(canvas.getByRole('switch', { name: 'Allow waits' })).not.toBeChecked()
  },
})

/** Mock 5: the combo kept from an earlier visit. */
export const Combo = meta.story({ args: { initial: ninja(MOCK_5) } })

/** Reset combo empties the combo; Undo brings it back, and is then not available. */
export const ResetAndUndo = meta.story({
  name: 'Reset combo, then Undo',
  args: { initial: ninja(MOCK_5) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Reset combo' }))
    await expect(canvas.getByText('No skills yet')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Reset combo' })).toBeDisabled()

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByRole('button', { name: /^10\. Prime: Shuriken Malice IV/ })).toBeVisible()
    await expect(canvas.getByText('89,240')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

/** Changing the class asks first, then empties the combo and what Undo remembers. */
export const ChangeTheClass = meta.story({
  name: 'Change the class',
  loaders: withDataOf({ class: 'Kunoichi', spec: 'Awakening' }),
  args: { initial: ninja(MOCK_5) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^3\. Prime: Red Rain/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Kunoichi, Awakening' }))
    const dialog = canvas.getByRole('dialog', { name: 'Replace the combo you are building?' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    await expect(field).toHaveTextContent('Ninja, Succession')
    await expect(canvas.getByRole('button', { name: /^9\. Prime: Shuriken Malice IV/ })).toBeVisible()

    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Kunoichi, Awakening' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Change class' }))
    await expect(field).toHaveTextContent('Kunoichi, Awakening')
    await expect(canvas.getByText('No skills yet')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
    await expect(await canvas.findByRole('list', { name: 'Skills' })).toBeVisible()
  },
})

/**
 * The timeline is closed until the user opens it, and shares the selected
 * skill with the combo above it.
 */
export const OpenTheTimeline = meta.story({
  name: 'Open the timeline',
  args: { initial: ninja(MOCK_5), onTimeline: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const row = canvas.getByRole('button', { name: /^Timeline/ })
    await expect(row).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(row)
    await expect(args.onTimeline).toHaveBeenLastCalledWith(true)

    await userEvent.click(canvas.getByRole('button', { name: /^Step 3, Prime: Red Rain/ }))
    await expect(canvas.getByRole('button', { name: /^3\. Prime: Red Rain/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(canvas.getByRole('button', { name: /^5\. Prime: Fox Claw/ }))
    await expect(canvas.getByText('Step 5 of 10')).toBeVisible()
  },
})

/** The community combo with its timeline open, as the browser remembers it. */
export const TimelineOpen = meta.story({
  name: 'Timeline open',
  args: { initial: ninja(C1_SEQ, { up: false }), timelineOpen: true },
})

export const TimelineOpenOnAPhone = TimelineOpen.extend({
  name: 'Timeline open on a phone',
  globals: { viewport: { value: 'phone' } },
})

/** Mock 61: a loop with a wait back to the start, drawn after the last skill. */
export const LoopWithAWait = meta.story({
  name: 'Loop with a wait',
  args: { initial: ninja(MOCK_5, { loop: true, waits: true }) },
})

/**
 * A loop whose first skill has no timings: the wait back to the start is
 * written on Shadow Slash, drawn after the last skill and named as the
 * restart's (decision 0040, point 8).
 */
export const LoopStartingUntimed = meta.story({
  name: 'Loop that starts with a skill with no timings',
  args: { initial: { ...ninja(`1684 ${MOCK_5}`, { loop: true }), waits: true } },
  play: async ({ canvas, userEvent }) => {
    // Any change writes the waits: Ninja Step moved later and back.
    await userEvent.click(canvas.getByRole('button', { name: /^1\. Ninja Step III/ }))
    await userEvent.keyboard('{ArrowRight}{ArrowLeft}')
    await expect(canvas.getByText('A wait was added before the loop starts again.')).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Remove the wait before the loop starts again' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^2\. Prime: Shadow Slash III/ }))
    // 0.433 s at +65%: the 50% of a first visit and the 15% of the loop's own buff.
    await expect(canvas.getByText(/^Takes 0\.43 s.* Waits \d+\.\d s for the restart/)).toBeVisible()
  },
})

/** Mock 62: a loop that cannot start again; no skill turns grey, and it cannot be saved. */
export const LoopThatCannotRestart = meta.story({
  name: 'Loop that cannot restart',
  args: { initial: ninja('4704 4038 4701 4721 4724 4715 4720 4719 4711', { loop: true }) },
  play: async ({ canvas }) => {
    const save = canvas.getByRole('button', { name: 'Save combo' })
    await expect(save).toBeDisabled()
    await expect(save).toHaveAccessibleDescription('The loop cannot start again.')
  },
})

/** Mock 63: waits on, a wait before step 4. */
export const WaitsOn = meta.story({
  name: 'Waits on',
  args: { initial: ninja('4701 4721 4724 4701 4715 4720 4719 4704 4038 4711', { waits: true }) },
})

/** Mock 64: forty skills wrap in columns. */
export const FortySkills = meta.story({
  name: '40 skills',
  args: {
    initial: ninja(
      '4719 4711 4721 4701 6796 4723 4707 4720 4704 4038 4715 4711 3111 2078 2811 2756 4722 4721 4724 4711 4723 4701 4721 4724 4715 4720 4719 4704 4038 4701 4711 4721 4701 4711 4723 4707 4715 4038 2078 4722',
      { waits: true },
    ),
  },
})

/** Mock 65: Ninja Step and Target Chase have no timings and change no figure. */
export const SkillsWithNoTimings = meta.story({
  name: 'Skills with no timings',
  args: { initial: ninja('4701 4721 4724 4715 1684 4720 4719 4704 4038 4701 4711 1670') },
})

/**
 * Only skills with no timings: the number of skills for a figure, with
 * Buffs, Checks and "Allow waits" as in any combo. Such skills give no buff
 * to check, and Checks says nothing about the timing (decision 0063).
 */
export const OnlySkillsWithNoTimings = meta.story({
  name: 'Only skills with no timings',
  args: { initial: ninja('1684 1670', { up: false }) },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Buffs' })).toBeVisible()
    await expect(canvas.getByRole('switch', { name: 'Allow waits' })).toBeVisible()
    await expect(
      canvas.getByText('2 skills have no timings. They add no time and no damage.'),
    ).toBeVisible()
    await expect(canvas.queryByText('Never applied.')).toBeNull()
    await expect(canvas.queryByText(/^Every skill is ready/)).toBeNull()
    await expect(canvas.getByRole('button', { name: /^Timeline/ })).toBeVisible()
  },
})

/**
 * Adding the first skills moves nothing: the lists stay where they are, also
 * when a skill has no timings (decision 0063, point 4).
 */
export const FirstSkillMovesNothing = meta.story({
  name: 'The first skill moves nothing',
  play: async ({ canvas, userEvent }) => {
    const heading = canvas.getByRole('heading', { name: 'Strings' })
    const top = () => Math.round(heading.getBoundingClientRect().top + window.scrollY)
    const before = top()
    const add = (name: string) =>
      userEvent.click(row(canvas.getByRole('list', { name: 'Single skills' }), name))
    await add('Ninja Step III')
    await expect(canvas.getByRole('button', { name: /^1\. Ninja Step III/ })).toBeVisible()
    await expect(top()).toBe(before)
    await add('Prime: Shadow Slash III')
    await expect(canvas.getByText('DPS (%/s)')).toBeVisible()
    await expect(top()).toBe(before)
  },
})

/** The timeline left open, with nothing to draw: it says what it waits for. */
export const TimelineOpenWithNoTimings = OnlySkillsWithNoTimings.extend({
  name: 'Timeline open, only skills with no timings',
  args: { timelineOpen: true },
})

/**
 * Mock 66: Kunoichi has no combos.json: skills by name, only "Skills", and
 * no strings. Its times come from the game's files, so Checks is there, and
 * the skills from the first that cannot follow are grey.
 */
export const AClassWithNoData = meta.story({
  name: 'A class with no strings',
  loaders: withDataOf({ class: 'Kunoichi', spec: 'Awakening' }),
  args: {
    initial: {
      ...emptyBuilder({ class: 'Kunoichi', spec: 'Awakening' }),
      steps: fromSeq('2142 3110 2128 2127 2120'),
      loop: true,
    },
  },
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('list', { name: 'Skills' })).toBeVisible()
    await expect(canvas.queryByRole('heading', { name: 'Strings' })).toBeNull()
    await expect(canvas.getByRole('heading', { name: 'Checks' })).toBeVisible()
  },
})

/**
 * Ninja Awakening has no combos.json, and its tooltips are read: each skill
 * has its icon and its input. Its times come from the game's files, so the
 * selected skill says its time, and what its tooltip says only when it has none.
 */
export const AClassWithTooltipData = meta.story({
  name: 'A class with tooltip data',
  loaders: withDataOf({ class: 'Ninja', spec: 'Awakening' }),
  args: {
    initial: {
      ...emptyBuilder({ class: 'Ninja', spec: 'Awakening' }),
      steps: fromSeq('2095 2094 2100'),
    },
  },
  play: async ({ canvas, userEvent }) => {
    const list = await canvas.findByRole('list', { name: 'Skills' })
    // The input of the tooltip. Asura can follow the combo: a row that cannot
    // says why in place of its input.
    await expect(row(list, 'Asura')).toHaveTextContent('Shift + E')
    await userEvent.click(await canvas.findByRole('button', { name: /^1\. Flash Bondage/ }))
    const bar = canvas.getByRole('toolbar', { name: 'Selected skill' })
    await expect(bar).toHaveTextContent('Cooldown 20 s. Attack damage 1794% x2.')
    await expect(bar).toHaveTextContent('Invincible while concealed after Grapple')
    await expect(canvas.getByRole('heading', { name: 'Checks' })).toBeVisible()
  },
})

/**
 * Hashashin Succession has no footage: its times, hits and links come from
 * the game's files, once they are fetched, and Checks says so, with the
 * attack speed of "Used". At a first visit that is +44%: the 27% of the
 * level and the ticks, the 7% of its passive Pilgrim of the Sands (decision
 * 0060, point 6) and the 10% of the add-on that is always on (decision
 * 0058, point 12).
 */
export const AClassFromTheGameFiles = meta.story({
  name: "A class from the game's files",
  loaders: withDataOf({ class: 'Hashashin', spec: 'Succession' }),
  args: {
    initial: {
      ...emptyBuilder({ class: 'Hashashin', spec: 'Succession' }),
      steps: fromSeq('5493 5673 5679 5666'),
    },
  },
  play: async ({ canvas }) => {
    await expect(
      await canvas.findByText("Times are estimates from the game's files, at attack speed +44%."),
    ).toBeVisible()
    await expect(canvas.getByRole('heading', { name: 'Checks' })).toBeVisible()
    await expect(canvas.getByRole('switch', { name: 'Allow waits' })).toBeVisible()
  },
})

/** The timeline of a class from the game's files: its buffs are named by what they give. */
export const TimelineOfAClassFromTheGameFiles = AClassFromTheGameFiles.extend({
  name: 'Timeline of a class from the game files',
  args: { timelineOpen: true },
})

/**
 * A skill dragged shorter in the timeline: Half Moon Slash lands 1 of its 2
 * hits before Halo, which starts sooner. One Undo takes the drag back.
 */
export const DragASkillInTheTimeline = meta.story({
  name: 'Drag a skill in the timeline',
  loaders: withDataOf({ class: 'Kunoichi', spec: 'Awakening' }),
  args: {
    timelineOpen: true,
    initial: {
      ...emptyBuilder({ class: 'Kunoichi', spec: 'Awakening' }),
      steps: fromSeq('2157 2128 6453 2158 2152 2143 2124 2148'),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const bar = canvas.getByRole('button', { name: /^Step 1, Half Moon Slash/ })
    const next = canvas.getByRole('button', { name: /^Step 2, Halo/ })
    const startsAt = () => next.getAttribute('aria-label')
    const before = startsAt()
    await expect(bar).toHaveAccessibleName(/2 of 2 hits$/)

    // To the end of its first hit: past the middle between 1 hit and 2, short of 0 hits.
    const { x, y, width, height } = bar.getBoundingClientRect()
    const at = (clientX: number) => ({ pointerId: 1, button: 0, clientX, clientY: y + height - 12 })
    await fireEvent.pointerDown(bar, at(x + width))
    await fireEvent.pointerMove(bar, at(x + width * 0.3))
    await expect(bar).toHaveAccessibleName(/1 of 2 hits$/)
    await expect(startsAt()).not.toBe(before)
    // Not a change of the combo until it is let go.
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
    await fireEvent.pointerUp(bar, at(x + width * 0.3))
    await expect(args.onKeep).toHaveBeenLastCalledWith(
      expect.objectContaining({
        steps: expect.arrayContaining([{ skill: '2157', wait: false, hits: 1 }]),
      }),
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(bar).toHaveAccessibleName(/2 of 2 hits$/)
    await expect(startsAt()).toBe(before)
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

/**
 * The hits of the selected skill are chosen in its bar, with the timeline
 * closed: Half Moon Slash lands 1 of its 2 before Halo. The timeline then
 * shows the same.
 */
export const ChooseTheHitsOfASkill = DragASkillInTheTimeline.extend({
  name: 'Choose the hits of a skill',
  args: { timelineOpen: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^1\. Half Moon Slash/ }))
    const hits = canvas.getByRole('combobox', { name: 'Hits' })
    await expect(hits).toHaveTextContent('2 of 2')
    await userEvent.click(hits)
    await userEvent.click(canvas.getByRole('option', { name: /^1 of 2/ }))
    await expect(hits).toHaveTextContent('1 of 2')
    await userEvent.click(canvas.getByRole('button', { name: /^Timeline/ }))
    await expect(canvas.getByRole('button', { name: /^Step 1, Half Moon Slash.*1 of 2 hits$/ })).toBeVisible()
  },
})

/** Clone puts a copy right after the skill, selected, and one Undo takes it back. */
export const CloneASkill = meta.story({
  name: 'Clone a skill',
  args: { initial: ninja(MOCK_5) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^3\. Prime: Red Rain/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Clone' }))
    const copy = canvas.getByRole('button', { name: /^4\. Prime: Red Rain/ })
    await expect(copy).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: /^11\. Prime: Shuriken Malice IV/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByRole('button', { name: /^4\. Prime: Shuriken Flight IV/ })).toBeVisible()
  },
})

/** Mock 67: the longest skill name of the table, Wizard. */
export const LongestName = meta.story({
  name: 'Longest skill name',
  args: {
    initial: {
      ...emptyBuilder({ class: 'Wizard', spec: 'Succession' }),
      steps: fromSeq('5312'),
    },
  },
})

/** Mock 68: one column on a phone. */
export const Phone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { initial: ninja(MOCK_5) },
})

/**
 * Mock 20, with nothing selected: while a skill is dragged the bar shows it
 * and Remove reads "Drop here to remove"; dropped there, it is removed.
 */
export const DragASkillThatIsNotSelected = meta.story({
  name: 'Drag a skill that is not selected',
  args: { initial: ninja(MOCK_5) },
  play: async ({ canvas, userEvent }) => {
    const centre = (element: Element) => {
      const rect = element.getBoundingClientRect()
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    }
    const bar = within(canvas.getByRole('toolbar', { name: 'Selected skill' }))
    await expect(bar.getByText('No skill selected')).toBeVisible()
    const dragged = canvas.getByRole('button', { name: /^9\. Prime: Shadow Slash III/ })
    const to = centre(canvas.getByRole('button', { name: /^4\. Prime: Shuriken Flight IV/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: to },
    ])
    await expect(bar.getByText('9. Prime: Shadow Slash III')).toBeVisible()
    const remove = bar.getByRole('button', { name: 'Drop here to remove' })
    await expect(remove).toBeEnabled()
    await userEvent.pointer([{ coords: centre(remove) }, { keys: '[/MouseLeft]', coords: centre(remove) }])
    await expect(canvas.getByRole('status')).toHaveTextContent('Prime: Shadow Slash III removed')
    await expect(canvas.getByRole('button', { name: /^9\. Prime: Shuriken Malice IV/ })).toBeVisible()
  },
})

/**
 * A new combo is saved under a name. The button then says "Saved" and
 * cannot be pressed, and the builder holds the saved combo.
 */
export const SaveANewCombo = meta.story({
  name: 'Save a new combo',
  args: { initial: ninja(MOCK_5) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save combo' }))
    const dialog = within(canvas.getByRole('dialog', { name: 'Save combo' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Save to Library' }))
    await expect(args.saving.onSave).toHaveBeenCalledWith(
      expect.objectContaining({ steps: fromSeq(MOCK_5), loop: false }),
      { name: 'New combo', characters: [], of: undefined },
    )
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Saved' })).toBeDisabled()
    await expect(canvas.getByRole('status')).toHaveTextContent('Saved')
    await expect(canvas.getByText('Changing "Test combo".')).toBeVisible()
  },
})

/**
 * A saved combo opened in the builder: with no change there is nothing to
 * save, so the button says "Saved". After a change, "Save changes" writes it
 * and asks nothing.
 */
export const SaveChangesOfASavedCombo = meta.story({
  name: 'Save changes of a saved combo',
  args: {
    initial: { ...ninja(MOCK_5), from: SAVED },
    saving: {
      characters: [],
      opened,
      unsaved: (built) => built.steps.length !== 10,
      onSave: fn((): Saved => ({ from: SAVED })),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Saved' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: /^10\. Prime: Shuriken Malice IV/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(args.saving.onSave).toHaveBeenCalledWith(
      expect.objectContaining({ from: SAVED, steps: fromSeq(MOCK_5).slice(0, 9) }),
      undefined,
    )
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Saved' })).toBeDisabled()
  },
})

/** Reset combo leaves nothing to lose: another class is chosen without a question. */
export const EmptyComboNeverAsks = meta.story({
  name: 'An empty combo is replaced without a question',
  args: {
    initial: { ...ninja(MOCK_5), from: SAVED },
    saving: { characters: [], opened, unsaved: () => true, onSave: fn((): Saved => ({ from: SAVED })) },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Reset combo' }))
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Kunoichi, Awakening' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(field).toHaveTextContent('Kunoichi, Awakening')
  },
})

/** A ready-made combo opened in the builder is saved as a new one, under its own name. */
export const OpenedFromAReadyMadeCombo = meta.story({
  name: 'Opened from a ready-made combo',
  args: { initial: { ...ninja(MOCK_5), from: C1 } },
  play: async ({ args, canvas, userEvent }) => {
    await expect(canvas.getByText('Started from "Highest DPS, single pass".')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Save combo' }))
    const dialog = within(canvas.getByRole('dialog', { name: 'Save combo' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Save to Library' }))
    await expect(args.saving.onSave).toHaveBeenCalledWith(
      expect.objectContaining({ from: C1 }),
      expect.objectContaining({ name: 'Highest DPS, single pass' }),
    )
  },
})

/** A combo with grey skills cannot be saved; with its waits written it can. */
export const NotSavedWhileSkillsAreGrey = meta.story({
  name: 'Save is not available while skills are grey',
  args: { initial: ninja('4701 4721 4724 4701 4715 4720 4719 4704 4038 4711') },
  play: async ({ canvas, userEvent }) => {
    const save = canvas.getByRole('button', { name: 'Save combo' })
    await expect(save).toBeDisabled()
    await expect(save).toHaveAccessibleDescription('Some skills are not counted.')
    await userEvent.click(canvas.getByRole('switch', { name: 'Allow waits' }))
    await expect(canvas.getByRole('button', { name: 'Save combo' })).toBeEnabled()
  },
})

/** The browser refused "Save changes": the page says so, and the button stays. */
export const ChangesNotSaved = meta.story({
  name: 'Changes not saved',
  args: {
    initial: { ...ninja(MOCK_5), from: SAVED },
    saving: {
      characters: [],
      opened,
      unsaved: () => true,
      onSave: fn((): Saved => ({ notSaved: 'full' })),
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeEnabled()
  },
})

/** A saved combo with no change is replaced without a question. */
export const ChangeTheClassWithNothingToLose = meta.story({
  name: 'Change the class with nothing to lose',
  args: {
    initial: { ...ninja(MOCK_5), from: SAVED },
    saving: { characters: [], opened, unsaved: () => false, onSave: fn((): Saved => ({ from: SAVED })) },
  },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Kunoichi, Awakening' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(field).toHaveTextContent('Kunoichi, Awakening')
    await expect(canvas.getByText('No skills yet')).toBeVisible()
  },
})

/**
 * A saved combo with steps the files do not know, opened in the builder:
 * each shows what is saved, and can be moved or removed.
 */
export const OpenedWithUnknownSteps = meta.story({
  name: 'Opened with steps the files do not know',
  args: {
    initial: {
      ...emptyBuilder({ class: 'Kunoichi', spec: 'Awakening' }),
      steps: fromSeq('2142 99999999 old-code'),
      from: SAVED,
    },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByRole('list', { name: 'Skills' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^2\. 99999999/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('button', { name: /^2\. old-code/ })).toBeVisible()
  },
})

/**
 * Mock 191 over the builder: the figures are those of dps-method.md
 * ("Succession Ninja") at a first visit, 89,072 over 6.234 s, at any attack
 * speed, and no damage, since no AP is typed.
 */
export const StatsOpen = meta.story({
  name: 'Stats open',
  args: { initial: ninja(MOCK_5, { up: false }) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Set yours' }))
    const stats = within(canvas.getByRole('dialog', { name: 'Stats' }))
    await expect(stats.getByText('89,072')).toBeVisible()
    await expect(stats.getByText('6.23 s')).toBeVisible()
    await expect(stats.getByText('Any')).toBeVisible()
    await expect(stats.getByText('Your combo, with these stats')).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Set yours' })).toHaveFocus()
  },
})

/**
 * No stats set: the combo that works up to 46% has no warning about the 50% of a
 * first visit, which the user never set (decision 0094, point 12).
 */
export const NoStatsSet = meta.story({
  name: 'No stats set, no warning',
  args: { initial: ninja(C1_SEQ, { up: false }) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Up to 46%')).toBeVisible()
    await expect(canvas.getByText(/^With typical stats: Hermesia Castle, 2,220 AP/)).toBeVisible()
    await expect(canvas.queryByText('Too fast for this combo.')).toBeNull()
  },
})

/**
 * Changing tab keeps the combo and what Undo remembers: both are the
 * page's, not the Combo tab's.
 */
export const ChangeTab = meta.story({
  name: 'Change tab, then Undo',
  args: { initial: ninja(MOCK_5) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^10\. Prime: Shuriken Malice IV/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('list', { name: 'Skills of the combo' }).children).toHaveLength(9)

    await userEvent.click(canvas.getByRole('tab', { name: 'Generator' }))
    await expect(args.onTab).toHaveBeenLastCalledWith('generator')
    await expect(canvas.queryByRole('button', { name: /^9\. Prime: Shadow Slash III/ })).toBeNull()
    await expect(canvas.getByRole('list', { name: 'Skills of the combo' }).children).toHaveLength(9)

    await userEvent.click(canvas.getByRole('tab', { name: 'Combo' }))
    await expect(canvas.getByRole('button', { name: /^9\. Prime: Shadow Slash III/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByRole('button', { name: /^10\. Prime: Shuriken Malice IV/ })).toBeVisible()
  },
})

/**
 * A tick in Stats changes the panel. C1 works up to 46% attack speed.
 * With attack speed level 3 the user has 42%, and C1 fits: 91,567. With Black
 * Spirit's Rage ticked the user has 67%: the figures are those at 46% with
 * the Rage up, 99,816, and the panel says so (dps-method.md, "Succession Ninja"). The tick is the
 * Stats dialog's own.
 */
export const ATickChangesTheFigures = meta.story({
  name: 'A tick changes the figures',
  args: {
    initial: ninja(C1_SEQ, { up: false }),
    parameters: { ...defaultParameters(), attackSpeedLevel: 3 },
  },
  play: async ({ canvas, userEvent }) => {
    const panel = within(canvas.getByRole('region', { name: 'Your combo' }))
    await expect(panel.getByText('91,567')).toBeVisible()
    await expect(panel.queryByText('Too fast for this combo.')).toBeNull()
    await userEvent.click(panel.getByRole('button', { name: 'Change' }))
    await userEvent.click(canvas.getByRole('checkbox', { name: "Black Spirit's Rage" }))
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(await panel.findByText('99,816')).toBeVisible()
    await expect(panel.getByText('Too fast for this combo.')).toBeVisible()
  },
})

/**
 * Mock 112, too fast: C1 with Black Spirit's Rage ticked. The user has 75%,
 * Shuriken Malice in step 20 is not ready, and the figures are for 46%. No
 * step is grey, and the combo can still be saved (decision 0058, points 15
 * and 16).
 */
export const TooFast = meta.story({
  name: 'Too fast for the combo',
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: withRage() },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Too fast for this combo.')).toBeVisible()
    await expect(
      canvas.getByText(
        'At your 75% attack speed, Prime: Shuriken Malice IV in step 20 is not ready yet. The figures are for 46%.',
      ),
    ).toBeVisible()
    await expect(canvas.getByText('Up to 46%')).toBeVisible()
    await expect(canvas.getByText('10.95 s')).toBeVisible()
    await expect(canvas.queryByText('Skills counted')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Save combo' })).toBeEnabled()
  },
})

export const TooFastOnAPhone = meta.story({
  name: 'Too fast for the combo, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: withRage() },
})

/**
 * Mock 112, a loop: the repeating pass, then the first pass. The figures of
 * dps-method.md ("Succession Ninja"): 63,117 over 14.840 s, the first pass
 * 93,121, at 17% to 46% attack speed.
 */
export const LoopWithItsFirstPass = meta.story({
  name: 'Loop with its first pass',
  args: { initial: ninja(LOOP, { loop: true }) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('63,117')).toBeVisible()
    await expect(canvas.getByText('DPS (%/s), repeating')).toBeVisible()
    await expect(canvas.getByText('93,121')).toBeVisible()
    await expect(canvas.getByText('DPS (%/s), first pass')).toBeVisible()
    await expect(canvas.getByText('14.84 s')).toBeVisible()
    await expect(canvas.getByText('17% to 46%')).toBeVisible()
  },
})

/** The parameters of a first visit with the AP typed and a zone chosen: the same stats, now the user's own. */
const typedAndChosen = (): Parameters => {
  const parameters = defaultParameters()
  return {
    ...parameters,
    typed: { ...parameters.typed, ap: '2117' },
    monster: { zone: 'Hermesia Castle' },
  }
}

/**
 * Mock 98: with the AP typed and a zone chosen, the damage shows beside the
 * skill percent. C1, at the 46% it works up to:
 * 93,855 / 100 x (2,220 - 1,975) x 1.75375 = 403,264 a second, and 4,414,467
 * over its 10.947 s (dps-method.md, "Succession Ninja").
 */
export const DamageShown = meta.story({
  name: 'Damage shown',
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: typedAndChosen() },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('93,855')).toBeVisible()
    await expect(canvas.getByText('403,264')).toBeVisible()
    await expect(canvas.getByText('Damage per second')).toBeVisible()
    await expect(canvas.getByText('4,414,467')).toBeVisible()
    await expect(canvas.getByText('Damage of one pass')).toBeVisible()
  },
})

export const DamageShownOnAPhone = meta.story({
  name: 'Damage shown, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: typedAndChosen() },
})

/** The combo of mock 144. */
const MOCK_144 = '4719 4711 4721 4701 6796 4723 4707 4720 4704 4038'
/** Where a part is on the page, however far it is scrolled. */
const topOf = (part: HTMLElement) => part.getBoundingClientRect().top + window.scrollY

/**
 * Mocks 144 and 146: adding a suggestion adds its first skill and keeps the
 * rest of its sequence first. "Add all" is one change, which one Undo takes
 * back. Nothing under the suggestions
 * moves.
 */
export const AddSuggestions = meta.story({
  name: 'Add suggestions',
  args: { initial: ninja(MOCK_144, { up: false }) },
  play: async ({ args, canvas, userEvent }) => {
    const steps = () => canvas.getByRole('list', { name: 'Skills of the combo' }).children.length
    const lists = canvas.getByRole('heading', { name: 'Strings' })
    const top = topOf(lists)
    const [first] = await canvas.findAllByRole('button', { name: /Best over the next 4 s/ }, SEARCHED)
    await expect(topOf(lists)).toBe(top)

    await userEvent.click(first)
    await expect(steps()).toBe(11)
    await canvas.findByRole('button', { name: /Next in the sequence you started/ }, SEARCHED)
    await expect(topOf(lists)).toBe(top)

    await userEvent.click(canvas.getAllByRole('button', { name: /^Show what follows/ })[0])
    await userEvent.click(canvas.getByRole('button', { name: 'Add all 3' }))
    await expect(steps()).toBe(14)
    await expect(args.onKeep).toHaveBeenCalled()
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(steps()).toBe(11)
  },
})

/** An empty combo has suggestions to start with, and the lists under them stay in place. */
export const StartFromASuggestion = meta.story({
  name: 'Start from a suggestion',
  play: async ({ canvas, userEvent }) => {
    const lists = canvas.getByRole('heading', { name: 'Strings' })
    const [first] = await canvas.findAllByRole('button', { name: /Best over the first 4 s/ }, SEARCHED)
    await expect(canvas.getByText('Start with')).toBeVisible()
    const room = topOf(lists)
    await userEvent.click(first)
    await canvas.findByRole('button', { name: /^1\. / })
    await canvas.findByRole('button', { name: /Next in the sequence you started|Best over the next/ }, SEARCHED)
    await expect(topOf(lists)).toBe(room)
  },
})

/** Skills that cannot be learned together: no suggestions until one is removed. */
export const NoSuggestionsUntilFixed = meta.story({
  name: 'No suggestions until the skills are fixed',
  args: {
    initial: {
      ...emptyBuilder({ class: 'Wizard', spec: 'Succession' }),
      // Meteor Shower: Areal and Meteor Shower: Focus.
      steps: [
        { skill: '4944', wait: false },
        { skill: '4945', wait: false },
      ],
    },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(await canvas.findByText('Fix the skills of the combo first')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^2\. Prime: Meteor Shower: Focus/ }))
    await userEvent.click(canvas.getByRole('button', { name: /^Remove/ }))
    await canvas.findByRole('button', { name: /Best over the next 4 s/ }, SEARCHED)
  },
})

/** "Do not suggest again" takes a skill out, for this class, until "Suggest again". */
export const DoNotSuggestAgain = meta.story({
  name: 'Do not suggest again',
  args: { initial: ninja(MOCK_144, { up: false }), onSettings: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const best = await canvas.findByRole('button', { name: /Best right now/ }, SEARCHED)
    const name = /^Add (.+?) Best/.exec(best.textContent)![1]
    await canvas.findByRole('button', { name: /Best over the next 4 s/ }, SEARCHED)
    await userEvent.click(canvas.getByRole('button', { name: `Show what follows ${name}` }))
    await userEvent.click(canvas.getByRole('button', { name: 'Do not suggest again' }))
    await expect(args.onSettings).toHaveBeenLastCalledWith(
      expect.objectContaining({
        excluded: { 'ninja-succession': expect.objectContaining({ added: [expect.any(String)] }) },
      }),
    )
    const excluded = await canvas.findByRole('button', { name: /excluded skill/ }, SEARCHED)
    await expect(canvas.queryByRole('button', { name: `Show what follows ${name}` })).toBeNull()

    await userEvent.click(excluded)
    await userEvent.click(canvas.getByRole('button', { name: `Suggest again: ${name}` }))
    await canvas.findByRole('button', { name: `Show what follows ${name}` }, SEARCHED)
  },
})

/** A loop has no suggestions, and says so in their place. */
export const NoSuggestionsForALoop = meta.story({
  name: 'No suggestions for a loop',
  args: { initial: ninja(MOCK_144, { up: false }) },
  play: async ({ canvas, userEvent }) => {
    const lists = canvas.getByRole('heading', { name: 'Strings' })
    const top = topOf(lists)
    await canvas.findByRole('button', { name: /Best over the next 4 s/ }, SEARCHED)
    await userEvent.click(canvas.getByRole('switch', { name: 'Loop' }))
    await expect(canvas.getByText('Not available with Loop on')).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /Best over the next 4 s/ })).toBeNull()
    await expect(topOf(lists)).toBe(top)
  },
})

/** Mock 152: on a phone, before the lists. */
export const SuggestionsOnAPhone = meta.story({
  name: 'Suggestions on a phone',
  args: { initial: ninja(MOCK_144, { up: false }) },
  globals: { viewport: { value: 'phone' } },
})

/**
 * A search that finds the community combo and mock 5, or what it is given, and waits for the story
 * before it is done: the search itself takes seconds, and has its own tests.
 */
function searchUntilTold(finds: readonly string[] = [C1_SEQ, MOCK_5]) {
  let finish = () => {}
  const generate = fn<Generate>((_of, input, { progress, done }) => {
    progress(0.45)
    finish = () =>
      done({
        reached: true,
        combos: finds.map((seq) => {
          const steps = [...input.steps, ...fromSeq(seq)]
          const result = scoreBuilding(steps, input.end.kind === 'loop', input.data, input.options)
          return { steps, result, skillsPerSecond: 2, flows: 4, givesUp: 0 }
        }),
      })
    return () => {}
  })
  return { generate, finish: () => finish() }
}

/** Where the settings and the three places of the combos are, and how high the page is. */
const places = (canvasElement: HTMLElement) =>
  [
    within(canvasElement).getByRole('region', { name: 'Settings of the generator' }),
    ...canvasElement.querySelectorAll('section > ol[aria-busy] > li'),
    canvasElement.ownerDocument.documentElement,
  ].map((element) => {
    const { top, height } = element.getBoundingClientRect()
    return [Math.round(top + window.scrollY), Math.round(height)]
  })

const search = searchUntilTold()

/**
 * Mocks 147 and 148: nothing moves while combos are looked for or when they are
 * found. The figures of the first are those the panel shows once it is used, and
 * one Undo brings back what was there.
 */
export const GenerateAndUse = meta.story({
  args: { tab: 'generator', initial: ninja(MOCK_5, { up: false }), generate: search.generate },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const before = places(canvasElement)
    await expect(before).toHaveLength(5)
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    await expect(canvas.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '45')
    await expect(places(canvasElement)).toEqual(before)

    search.finish()
    await expect(await canvas.findByRole('heading', { name: '2 combos' })).toBeVisible()
    await expect(places(canvasElement)).toEqual(before)
    await expect(canvas.getByText('Only 2 combos were found for these settings.')).toBeVisible()

    const panel = within(canvas.getByRole('region', { name: 'Your combo' }))
    // C1 with the parameters of a first visit (dps-method.md, "Succession Ninja").
    await expect(panel.queryByText('93,855')).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Use this combo: combo 1' }))
    await expect(panel.getByText('93,855')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'In the builder' })).toBeDisabled()
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(panel.queryByText('93,855')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Use this combo: combo 1' })).toBeEnabled()
  },
})

const phoneSearch = searchUntilTold()

/** Mock 153: the same on a phone, where a button goes to the combos. */
export const GenerateOnAPhone = meta.story({
  globals: { viewport: { value: 'phone' } },
  args: { tab: 'generator', generate: phoneSearch.generate },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const before = places(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    await expect(places(canvasElement)).toEqual(before)
    phoneSearch.finish()
    const see = await canvas.findByRole('button', { name: 'See the combos' })
    await expect(places(canvasElement)).toEqual(before)
    await userEvent.click(see)
    await expect(canvas.getByRole('heading', { name: '2 combos' })).toHaveFocus()
  },
})

const pickSearch = searchUntilTold()

/** Decision 0066, point 5: a pick leaves the other skill of its choice out of what the search may use. */
export const PickASkillToLearn = meta.story({
  args: { tab: 'generator', generate: pickSearch.generate },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Choose skills' }))
    await userEvent.click(canvas.getByRole('button', { name: /^Ghost Slash/ }))
    await expect(canvas.getByText('You learn Ghost Slash')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await expect(canvas.getByText('1 excluded, 1 of 3 picked')).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    const { excluded } = pickSearch.generate.mock.lastCall![1]
    // Ghost Claw is out, Ghost Slash is not.
    await expect(['4038', '4039'].filter((skill) => excluded.has(skill))).toEqual(['4038'])
  },
})

/**
 * A learned skill that changes others (mocks 177 and 179): with no pick the
 * better one for the combo counts, and a pick counts in the Combo tab too.
 */
export const PickARound = meta.story({
  loaders: withDataOf({ class: 'Agent', spec: 'Succession' }),
  args: {
    initial: {
      ...emptyBuilder({ class: 'Agent', spec: 'Succession' }),
      steps: fromSeq('7988 7967 7975 7971'),
    },
  },
  play: async ({ canvas, userEvent }) => {
    await expect(
      await canvas.findByText(/^Counts Piercing Round, the better one for this combo\. /),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('tab', { name: 'Generator' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Choose skills' }))
    await userEvent.click(canvas.getByRole('button', { name: /^Explosive Round/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Close' }))
    await userEvent.click(canvas.getByRole('tab', { name: 'Combo' }))
    await expect(
      canvas.getByText('Counts Explosive Round, your pick in Skills of the generator.'),
    ).toBeVisible()
  },
})

const loopSearch = searchUntilTold([LOOP])

/**
 * Mock 169: a loop is asked for with the generator's own switch, and nothing
 * moves. "Use this combo" turns Loop on in the builder, whose figures are then
 * those of the result (dps-method.md, "Succession Ninja"), and one Undo takes
 * back both the skills and the switch.
 */
export const GenerateAndUseALoop = meta.story({
  args: { tab: 'generator', initial: ninja(MOCK_5, { up: false }), generate: loopSearch.generate },
  play: async ({ canvas, canvasElement, userEvent }) => {
    const before = places(canvasElement)
    await userEvent.click(canvas.getByRole('switch', { name: 'Loop' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    await expect(loopSearch.generate.mock.lastCall![1].end).toEqual({ kind: 'loop', seconds: 40 })
    loopSearch.finish()
    await expect(await canvas.findByRole('heading', { name: '1 loop' })).toBeVisible()
    await expect(places(canvasElement)).toEqual(before)

    const panel = within(canvas.getByRole('region', { name: 'Your combo' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Use this combo: loop 1' }))
    await expect(panel.getByText('DPS (%/s), repeating')).toBeVisible()
    await expect(canvas.getAllByText('63,117')).toHaveLength(2)
    await expect(canvas.getByRole('button', { name: 'In the builder' })).toBeDisabled()

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(panel.queryByText('DPS (%/s), repeating')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Use this combo: loop 1' })).toBeEnabled()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

const startSearch = searchUntilTold()

/**
 * Decision 0074, point 1: the Loop switch of the Combo tab does not matter to the
 * generator. A loop can be the start of a combo that ends, without its wait back to the start.
 */
export const StartFromALoop = meta.story({
  args: {
    tab: 'generator',
    initial: ninja(LOOP, { loop: true }),
    generate: startSearch.generate,
    settings: { ...DEFAULT_SETTINGS, start: 'builder' },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Generate combo' }))
    const { steps } = startSearch.generate.mock.lastCall![1]
    await expect(steps).toHaveLength(20)
    await expect(steps.filter(({ wait }) => wait)).toEqual([])
  },
})
