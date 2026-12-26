import { useState } from 'react'
import { expect, fn, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import combosFile from '../../../docs/research/ninja-succession/combos.json'
import { emptyBuilder, type KeptBuilder } from '../../data/builderKept.ts'
import type { ClassSpec } from '../../data/classes.ts'
import { fromSeq, placeWaits } from '../../data/comboBuilder.ts'
import { methodData } from '../../data/dpsMethod.ts'
import { loadedGameSkills, loadGameSkills } from '../../data/gameSkills.ts'
import type { CombosFile } from '../../data/researchData.ts'
import { methodOptions } from '../../data/comboFigures.ts'
import { defaultParameters, type Parameters } from '../../data/parameters.ts'
import { RAGE_TICK, setTick } from '../../data/parameterTicks.ts'
import { fixedParameters } from '../../data/parametersKept.ts'
import { NINJA_SUCCESSION_SKILLS } from '../../data/skillData.ts'
import { loadedSkillInfo, loadSkillInfo } from '../../data/skillInfo.ts'
import { loadSkillTable } from '../../data/skillVersions.ts'
import { useParameters } from '../../data/useParameters.ts'
import { BuilderPage, type BuilderPageProps, type BuilderSaving } from './BuilderPage.tsx'

const file = combosFile as CombosFile
const data = methodData(NINJA_SUCCESSION_SKILLS, file.skills, 'ninja-succession')
const NINJA = { folder: 'ninja-succession', skills: file.skills }

/** Mock 5 and the first worked example of plan 13: Melee AP +20 up for 6 s. */
const MOCK_5 = 'SS FB RR SF FC BH BM GC SS M'
const AP_UP = { AP: { up: true, seconds: '6' } }
/** The community combo: it works up to 43% attack speed (dps-method.md, "Parameters"). */
const C1_SEQ = 'BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'
/** The loop of dps-method.md, "Parameters". */
const LOOP = '~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM'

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
    const extra = loop || !up ? {} : { effectsUp: { AP: 6 } }
    steps = placeWaits(steps, loop, data, methodOptions(defaultParameters(), NINJA, extra))
  }
  return { ...emptyBuilder(), steps, loop, waits, effectsUp: up ? AP_UP : {} }
}

/**
 * The page as its route shows it, with the parameters and the tab kept by
 * the story: the parameters come from outside (`parameters`), never from
 * the browser's storage, so one story cannot change another.
 */
function Builder({ parameters: first, onParameters, tab: firstTab, onTab, ...page }: BuilderPageProps) {
  const [store] = useState(() => fixedParameters(first))
  const [parameters, keep] = useParameters(store)
  const [tab, setTab] = useState(firstTab)
  return (
    <BuilderPage
      {...page}
      parameters={parameters}
      onParameters={(next) => {
        keep(next)
        onParameters(next)
      }}
      tab={tab}
      onTab={(next) => {
        setTab(next)
        onTab(next)
      }}
    />
  )
}

/**
 * Reads what the builder fetches for a class with no combos.json, before the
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

const meta = preview.meta({
  component: BuilderPage,
  parameters: { layout: 'fullscreen' },
  render: (args) => <Builder {...args} />,
  args: {
    initial: emptyBuilder(),
    onKeep: fn(),
    parameters: defaultParameters(),
    onParameters: fn(),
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

    await userEvent.click(row(canvas.getByRole('list', { name: 'Single skills' }), 'Fatal Blow'))
    await expect(canvas.getByRole('button', { name: /^1\. Fatal Blow/ })).toBeVisible()
    await expect(canvas.getByRole('status')).toHaveTextContent('Fatal Blow added')
    await expect(args.onKeep).toHaveBeenLastCalledWith(
      expect.objectContaining({ steps: [{ skill: 'FB', wait: false }] }),
    )

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByText('No skills yet')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

/**
 * Plan 13, check of part B: mock 5 built by pressing rows, with Melee AP +20
 * up for 6 s; the second Shadow Slash moved to step 4 (mock 21); then waits
 * allowed (mock 63). The figures are those of the worked examples of
 * dps-method.md ("Where a combo breaks") at the parameters of a first visit
 * (decision 0058: attack speed 50% in place of 40%), `computed` on
 * 2026-12-25 with `python scripts/research/dps_method.py "<combo>"
 * --parameters --have AP=6`: 106,924 over 5.229 s; broken at step 4, 74,895
 * over 1.608 s; with a wait of 1.392 s, 82,760 over 6.756 s.
 */
export const BuildTheWorkedExample = meta.story({
  name: 'Build the worked example',
  args: { initial: { ...emptyBuilder(), effectsUp: AP_UP } },
  play: async ({ canvas, userEvent }) => {
    const singles = canvas.getByRole('list', { name: 'Single skills' })
    for (const name of [
      'Shadow Slash',
      'Fatal Blow',
      'Red Rain',
      'Shuriken Flight',
      'Fox Claw',
      'Beheading the Dead',
      'Black Moonlight',
      'Ghost Claw',
      'Shadow Slash',
      'Shuriken Malice',
    ]) {
      await userEvent.click(row(singles, name))
    }
    await expect(canvas.getByText('106,924')).toBeVisible()
    await expect(canvas.getByText('5.23 s')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: /^9\. Shadow Slash/ }))
    for (let i = 0; i < 5; i++) {
      await userEvent.click(canvas.getByRole('button', { name: 'Earlier' }))
    }
    await expect(canvas.getByText('74,895')).toBeVisible()
    await expect(canvas.getByText('1.61 s')).toBeVisible()
    await expect(canvas.getByText('3 of 10')).toBeVisible()
    await expect(canvas.getByText('The combo breaks at step 4.')).toBeVisible()

    await userEvent.click(canvas.getByRole('switch', { name: 'Allow waits' }))
    await expect(canvas.getByText('1.4 s')).toBeVisible()
    await expect(canvas.getByText('82,760')).toBeVisible()
    await expect(canvas.getByText('6.76 s')).toBeVisible()
    await expect(canvas.getByText('A wait was added before step 4.')).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByText('74,895')).toBeVisible()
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
    await expect(canvas.getByRole('button', { name: /^10\. Shuriken Malice/ })).toBeVisible()
    await expect(canvas.getByText('106,924')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toBeDisabled()
  },
})

/** Changing the class asks first, then empties the combo and what Undo remembers. */
export const ChangeTheClass = meta.story({
  name: 'Change the class',
  loaders: withDataOf({ class: 'Kunoichi', spec: 'Awakening' }),
  args: { initial: ninja(MOCK_5) },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^3\. Red Rain/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    const field = canvas.getByRole('combobox', { name: 'Class' })
    await userEvent.click(field)
    await userEvent.click(canvas.getByRole('option', { name: 'Kunoichi, Awakening' }))
    const dialog = canvas.getByRole('dialog', { name: 'Replace the combo you are building?' })
    await userEvent.click(within(dialog).getByRole('button', { name: 'Cancel' }))
    await expect(field).toHaveTextContent('Ninja, Succession')
    await expect(canvas.getByRole('button', { name: /^9\. Shuriken Malice/ })).toBeVisible()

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

    await userEvent.click(canvas.getByRole('button', { name: /^Step 3, Red Rain/ }))
    await expect(canvas.getByRole('button', { name: /^3\. Red Rain/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await userEvent.click(canvas.getByRole('button', { name: /^5\. Fox Claw/ }))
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
  args: { initial: { ...ninja(`NS ${MOCK_5}`, { loop: true }), waits: true } },
  play: async ({ canvas, userEvent }) => {
    // Any change writes the waits: Ninja Step moved later and back.
    await userEvent.click(canvas.getByRole('button', { name: /^1\. Ninja Step/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Later' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Earlier' }))
    await expect(canvas.getByText('A wait was added before the loop starts again.')).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Remove the wait before the loop starts again' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: /^2\. Shadow Slash/ }))
    // 0.172 s at +65%: the 50% of a first visit and the 15% of the loop's own
    // buff (`dps_method.py --loop "~SS FB RR SF FC BH BM GC SS M" --parameters --table`).
    await expect(canvas.getByText(/^Takes 0\.17 s\. Waits \d+\.\d s for the restart$/)).toBeVisible()
  },
})

/** Mock 62: a loop that cannot start again; no skill turns grey, and it cannot be saved. */
export const LoopThatCannotRestart = meta.story({
  name: 'Loop that cannot restart',
  args: { initial: ninja('BM GC SS FB RR SF FC BH M', { loop: true }) },
  play: async ({ canvas }) => {
    const save = canvas.getByRole('button', { name: 'Save combo' })
    await expect(save).toBeDisabled()
    await expect(save).toHaveAccessibleDescription('The loop cannot start again.')
  },
})

/** Mock 63: waits on, a wait of 1.2 s before step 4. */
export const WaitsOn = meta.story({
  name: 'Waits on',
  args: { initial: ninja('SS FB RR SS SF FC BH BM GC M', { waits: true }) },
})

/** Mock 64: forty skills wrap in columns. */
export const FortySkills = meta.story({
  name: '40 skills',
  args: {
    initial: ninja(
      'BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM SS FB RR SF FC BH BM GC SS M FB SS M EM BS SF GC CT SM',
      { waits: true },
    ),
  },
})

/** Mock 65: Ninja Step and Ankle Cutter have no timings and change no figure. */
export const SkillsWithNoTimings = meta.story({
  name: 'Skills with no timings',
  args: { initial: ninja('SS FB RR SF NS FC BH BM GC SS M AC') },
})

/**
 * Only skills with no timings: the number of skills for a figure, with
 * Buffs, Checks and "Allow waits" as in any combo. Checks says which buffs
 * are missing, and nothing about the timing (decision 0063).
 */
export const OnlySkillsWithNoTimings = meta.story({
  name: 'Only skills with no timings',
  args: { initial: ninja('NS AC', { up: false }) },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: 'Buffs' })).toBeVisible()
    await expect(canvas.getByRole('switch', { name: 'Allow waits' })).toBeVisible()
    await expect(
      canvas.getByText('2 skills have no timings. They add no time and no damage.'),
    ).toBeVisible()
    await expect(canvas.getAllByText('Never applied.')).toHaveLength(3)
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
    await add('Ankle Cutter')
    await expect(canvas.getByRole('button', { name: /^1\. Ankle Cutter/ })).toBeVisible()
    await expect(top()).toBe(before)
    await add('Shadow Slash')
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
 * 0058, points 7 and 12).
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
    const dragged = canvas.getByRole('button', { name: /^9\. Shadow Slash/ })
    const to = centre(canvas.getByRole('button', { name: /^4\. Shuriken Flight/ }))
    await userEvent.pointer([
      { keys: '[MouseLeft>]', target: dragged, coords: centre(dragged) },
      { coords: to },
    ])
    await expect(bar.getByText('9. Shadow Slash')).toBeVisible()
    const remove = bar.getByRole('button', { name: 'Drop here to remove' })
    await expect(remove).toBeEnabled()
    await userEvent.pointer([{ coords: centre(remove) }, { keys: '[/MouseLeft]', coords: centre(remove) }])
    await expect(canvas.getByRole('status')).toHaveTextContent('Shadow Slash removed')
    await expect(canvas.getByRole('button', { name: /^9\. Shuriken Malice/ })).toBeVisible()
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
    await userEvent.click(canvas.getByRole('button', { name: /^10\. Shuriken Malice/ }))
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
  args: { initial: ninja('SS FB RR SS SF FC BH BM GC M') },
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
 * Mocks 98 and 101: the Parameters tab, under the same panel. The figures
 * are those of dps-method.md ("Parameters") at a first visit: 106,487 over
 * 5.229 s, at any attack speed, and no damage, since no AP is typed.
 */
export const ParametersTabOpen = meta.story({
  name: 'Parameters tab',
  args: { initial: ninja(MOCK_5, { up: false }), tab: 'parameters' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('tab', { name: 'Parameters' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    await expect(canvas.getByText('106,487')).toBeVisible()
    await expect(canvas.getByText('5.23 s')).toBeVisible()
    await expect(canvas.getByText('Any')).toBeVisible()
    await expect(canvas.getByText('Hermesia Castle, 2,220 AP')).toBeVisible()
    await expect(canvas.queryByText('Damage per second')).toBeNull()
  },
})

/** Mock 103: on a phone the panel is not kept in view, and the icons go under the figures. */
export const ParametersTabOnAPhone = meta.story({
  name: 'Parameters tab, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { initial: ninja(MOCK_5, { up: false }), tab: 'parameters' },
})

/** The Parameters tab of an empty builder: no figure to work out what a tick adds from. */
export const ParametersTabOfAnEmptyBuilder = meta.story({
  name: 'Parameters tab of an empty builder',
  args: { tab: 'parameters' },
})

/**
 * Changing tab keeps the combo and what Undo remembers: both are the
 * page's, not the Combo tab's.
 */
export const ChangeTab = meta.story({
  name: 'Change tab, then Undo',
  args: { initial: ninja(MOCK_5) },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^10\. Shuriken Malice/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove' }))
    await expect(canvas.getByRole('list', { name: 'Skills of the combo' }).children).toHaveLength(9)

    await userEvent.click(canvas.getByRole('tab', { name: 'Parameters' }))
    await expect(args.onTab).toHaveBeenLastCalledWith('parameters')
    await expect(canvas.queryByRole('button', { name: /^9\. Shadow Slash/ })).toBeNull()
    await expect(canvas.getByRole('list', { name: 'Skills of the combo' }).children).toHaveLength(9)

    await userEvent.click(canvas.getByRole('tab', { name: 'Combo' }))
    await expect(canvas.getByRole('button', { name: /^9\. Shadow Slash/ })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Undo' }))
    await expect(canvas.getByRole('button', { name: /^10\. Shuriken Malice/ })).toBeVisible()
  },
})

/**
 * A tick in Parameters changes the panel. C1 works up to 43% attack speed.
 * With attack speed level 3 the user has 42%, and C1 fits: 109,698
 * (`dps_method.py C1 --parameters --used 42`). With Black Spirit's Rage
 * ticked the user has 67%: the figures are those at 43% with the Rage up,
 * 116,722 (`--rage --used 43`), and the panel says so. The tick is the
 * Parameters tab's own.
 */
export const ATickChangesTheFigures = meta.story({
  name: 'A tick changes the figures',
  args: {
    initial: ninja(C1_SEQ, { up: false }),
    parameters: { ...defaultParameters(), attackSpeedLevel: 3 },
    tab: 'parameters',
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText('109,698')).toBeVisible()
    await expect(canvas.queryByText('Too fast for this combo.')).toBeNull()
    await userEvent.click(canvas.getByRole('checkbox', { name: "Black Spirit's Rage" }))
    await expect(canvas.getByText('116,722')).toBeVisible()
    await expect(canvas.getByText('Too fast for this combo.')).toBeVisible()
  },
})

/**
 * Mock 112, too fast: C1 with Black Spirit's Rage ticked. The user has 75%,
 * Shuriken Malice in step 12 is not ready, and the figures are for 43%. No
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
        'At your 75% attack speed, Shuriken Malice in step 12 is not ready yet. The figures are for 43%.',
      ),
    ).toBeVisible()
    await expect(canvas.getByText('Up to 43%')).toBeVisible()
    await expect(canvas.getByText('9.16 s')).toBeVisible()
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
 * dps-method.md ("Parameters"): 64,941 over 14.668 s, the first pass
 * 103,580, at 29% to 43% attack speed.
 */
export const LoopWithItsFirstPass = meta.story({
  name: 'Loop with its first pass',
  args: { initial: ninja(LOOP, { loop: true }) },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('64,941')).toBeVisible()
    await expect(canvas.getByText('DPS (%/s), repeating')).toBeVisible()
    await expect(canvas.getByText('103,580')).toBeVisible()
    await expect(canvas.getByText('DPS (%/s), first pass')).toBeVisible()
    await expect(canvas.getByText('14.67 s')).toBeVisible()
    await expect(canvas.getByText('29% to 43%')).toBeVisible()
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
 * skill percent. C1, at the 43% it works up to:
 * 110,404 / 100 x (2,220 - 1,975) x 1.5775 = 426,698 a second
 * (dps-method.md, "Parameters"), and 3,909,333 over its 9.162 s
 * (`dps_method.py C1 --parameters --used 43`).
 */
export const DamageShown = meta.story({
  name: 'Damage shown',
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: typedAndChosen() },
  play: async ({ canvas }) => {
    await expect(canvas.getByText('110,404')).toBeVisible()
    await expect(canvas.getByText('426,698')).toBeVisible()
    await expect(canvas.getByText('Damage per second')).toBeVisible()
    await expect(canvas.getByText('3,909,333')).toBeVisible()
    await expect(canvas.getByText('Damage of one pass')).toBeVisible()
  },
})

export const DamageShownOnAPhone = meta.story({
  name: 'Damage shown, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { initial: ninja(C1_SEQ, { up: false }), parameters: typedAndChosen() },
})

/** The combo of mock 144. */
const MOCK_144 = 'BH1 M FB SS HA EM BS FC BM GC'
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
    const [first] = await canvas.findAllByRole('button', { name: /Best over the next 4 s/ })
    await expect(topOf(lists)).toBe(top)

    await userEvent.click(first)
    await expect(steps()).toBe(11)
    await canvas.findByRole('button', { name: /Next in the sequence you started/ })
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
    const [first] = await canvas.findAllByRole('button', { name: /Best over the first 4 s/ })
    await expect(canvas.getByText('Start with')).toBeVisible()
    const room = topOf(lists)
    await userEvent.click(first)
    await canvas.findByRole('button', { name: /^1\. Beheading the Dead, first hit/ })
    await canvas.findByRole('button', { name: /Next in the sequence you started|Best over the next/ })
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
    await canvas.findByRole('button', { name: /Best over the next 4 s/ })
  },
})

/** "Do not suggest again" takes a skill out, for this class, until "Suggest again". */
export const DoNotSuggestAgain = meta.story({
  name: 'Do not suggest again',
  args: { initial: ninja(MOCK_144, { up: false }), onSettings: fn() },
  play: async ({ args, canvas, userEvent }) => {
    const best = await canvas.findByRole('button', { name: /Best right now/ })
    const name = /^Add (.+?) Best/.exec(best.textContent)![1]
    await canvas.findByRole('button', { name: /Best over the next 4 s/ })
    await userEvent.click(canvas.getByRole('button', { name: `Show what follows ${name}` }))
    await userEvent.click(canvas.getByRole('button', { name: 'Do not suggest again' }))
    await expect(args.onSettings).toHaveBeenLastCalledWith(
      expect.objectContaining({
        excluded: { 'ninja-succession': expect.objectContaining({ added: [expect.any(String)] }) },
      }),
    )
    const excluded = await canvas.findByRole('button', { name: /excluded skill/ })
    await expect(canvas.queryByRole('button', { name: `Show what follows ${name}` })).toBeNull()

    await userEvent.click(excluded)
    await userEvent.click(canvas.getByRole('button', { name: `Suggest again: ${name}` }))
    await canvas.findByRole('button', { name: `Show what follows ${name}` })
  },
})

/** A loop has no suggestions, and says so in their place. */
export const NoSuggestionsForALoop = meta.story({
  name: 'No suggestions for a loop',
  args: { initial: ninja(MOCK_144, { up: false }) },
  play: async ({ canvas, userEvent }) => {
    const lists = canvas.getByRole('heading', { name: 'Strings' })
    const top = topOf(lists)
    await canvas.findByRole('button', { name: /Best over the next 4 s/ })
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
