import { useState } from 'react'
import { expect, fireEvent, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { SKILL_TABLE } from '../../data/ninjaLoaded.ts'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { sampleScreenshot } from '../../components/Screenshot/sampleScreenshot.ts'
import { ScreenshotContext } from '../../components/Screenshot/screenshotContext.ts'
import type { ScreenshotRefusal } from '../../components/ScreenshotDialog/ScreenshotDialog.tsx'
import { savedPageData } from '../../data/savedItems.ts'
import { toSavedStats } from '../../data/savedStats.ts'
import type { Applied } from '../../data/gameFolder.ts'
import { setSkill } from '../../data/layoutEditing.ts'
import type { SlotKeys } from '../../data/quickSlotKeys.ts'
import { RAGE_TICK } from '../../data/parameterTicks.ts'
import { defaultParameters, type Parameters } from '../../data/parameters.ts'
import { COMBO_SOURCES, LAYOUTS } from '../../data/researchData.ts'
import {
  changeSlots,
  making,
  newLayout,
  saveBuilt,
  saveLayout,
  type Making,
  type SavedRecord,
} from '../../data/savedRecords.ts'
import { changeItems } from '../../data/changeLists.ts'
import { loadSkillTable, type SkillTable } from '../../data/skillVersions.ts'
import { pageShareImage, shareTarget } from '../../data/pageShare.ts'
import { comboPageData, layoutPageData } from '../../data/comboPage.ts'
import { sampleFace } from '../../components/CharacterCard/sampleFace.ts'
import {
  SAMPLE_NUMBER,
  sampleCharacters,
  sampleKeys,
} from '../../components/KeyDialog/sampleCharacters.ts'
import { ComboPage, type ComboPageProps, type PageApply } from './ComboPage.tsx'
import type { PageKeyCharacters } from './ConnectedKeyDialog.tsx'
import { useSavedPage } from './useSavedPage.ts'

// The parameters of a first visit, given from outside: a story never reads the browser's storage.
const parameters = defaultParameters()
// Black Spirit's Rage ticked: attack speed 75%, too fast for C1, which works up to 43%.
const withRage: Parameters = { ...parameters, ticks: [...parameters.ticks, RAGE_TICK] }
// The user gave both their AP and the monster, so damage shows beside `%/s`.
const withApAndMonster: Parameters = {
  ...parameters,
  typed: { ...parameters.typed, ap: '2117' },
  monster: { zone: 'Hermesia Castle' },
}

// The real combos and layouts (combos.json, layouts.json), worked out by the app.
const combo = (id: string, of: Parameters = parameters) =>
  comboPageData('ninja-succession', id, COMBO_SOURCES, LAYOUTS, undefined, of)!
const c1 = combo('C1')

// What Change combo and Change layout list, with nothing saved.
const onPage = { combo: c1.combo!.id, layout: c1.layout!.id }
const saves = () => fn((): NotSavedReason | undefined => undefined)

const sampleSlotKeys: SlotKeys = {
  1: { keyCode: 49 },
  2: { keyCode: 50 },
  3: { keyCode: 51 },
  6: { keyCode: 112 },
}

// The game's folder as the key picker reads it. Made up: mock 57.
const noFolder: PageKeyCharacters = {
  folder: 'off',
  onChooseFolder: fn(async () => ({ kind: 'cancelled' as const })),
  onConnectAgain: fn(),
  readCharacters: async () => sampleCharacters,
  readKeys: async ({ number }) => {
    if (number !== SAMPLE_NUMBER) throw new Error('Story data has the keys of one character')
    return sampleKeys
  },
  // Story data: Sample Ninja A has 1 to 3 on Q1 to Q3 and F1 on Q6; no other quick slot has a key.
  readSlotKeys: async () => ({ keys: sampleSlotKeys }),
  readFileKeys: async () => ({ keys: sampleSlotKeys }),
  readFace: sampleFace,
  known: sampleCharacters,
  chosen: '',
  onChoose: fn(),
}

// The game's folder as Apply layout reads it. Made up, as in the Library's stories.
const apply: PageApply = {
  // C1's layout: 18 cooldown slots and 13 quick slots.
  facts: {
    shown: 31,
    notShown: { cooldown: 0, quick: 0 },
    cooldownSlots: 18,
    quickSlots: 13,
    keys: 0,
    texts: 0,
    unsureTexts: [],
  },
  cannot: false,
  characterIds: [],
  characters: [],
  folder: 'connected',
  startScreen: () => ({ width: 2560, height: 1440, uiScale: 1 }),
  readGame: async () => ({
    screen: { width: 3440, height: 1440, uiScale: 1 },
    accounts: ['1'],
  }),
  onApply: fn(
    async (): Promise<Applied> => ({
      kind: 'applied',
      account: '1',
      copy: 'bdo-combo-data\\game-backups\\2026-12-22 21-14-05',
    }),
  ),
  onCheck: fn(async (): Promise<string | undefined> => undefined),
  onChange: fn(async () => ({ files: [] })),
}

const meta = preview.meta({
  component: ComboPage,
  parameters: { layout: 'fullscreen' },
  args: {
    ...c1,
    back: { href: '#/', label: 'Back to Browse' },
    saving: {
      task: { kind: 'save', item: 'combo', name: c1.title, class: 'Ninja' },
      characters: [],
      onSave: fn((): NotSavedReason | undefined => undefined),
    },
    editing: {
      kind: 'ready-made',
      characters: [],
      onSaveCopy: fn((): NotSavedReason | undefined => undefined),
    },
    apply,
    builder: { unsaved: () => false, onOpen: fn() },
    share: {
      kind: 'combo',
      name: c1.title,
      withOther: true,
      stats: 'unset',
      hasOwnScreenshot: false,
      link: () => shareTarget({ ...c1, kind: 'combo' }, []),
      image: () => pageShareImage({ ...c1, kind: 'combo' }, [], undefined),
      onDownload: fn(),
    },
    change: {
      combo: { items: () => changeItems([], 'combo', onPage, parameters), onUse: saves() },
      layout: { items: () => changeItems([], 'layout', onPage, parameters), onUse: saves() },
      characters: [],
      onNewLayout: saves(),
    },
    screenshot: {
      current: 'automatic',
      screenshots: [],
      onUse: fn(async (): Promise<ScreenshotRefusal | undefined> => undefined),
    },
    keyboard: { choice: 'qwerty', onChange: fn() },
    keyCharacters: noFolder,
    tab: 'combo',
    onTabChange: fn(),
    onStats: fn(),
  },
})

/**
 * Mocks 2 and 112, stopped, with the parameters of a first visit: 93,855
 * %/s, 10.95 s, attack speed up to 46%, and "With typical stats: Hermesia
 * Castle, 2,220 AP" under them. No warning about the 50% of a first visit,
 * which the user never set (mock 194). No damage: the user gave neither AP nor monster. Every slot in view.
 */
export const C1ComboTab = meta.story({ name: 'C1, Combo tab' })

/**
 * Mock 112: with Black Spirit's Rage ticked the user has 75% attack speed
 * and C1 works up to 46%. The figures, the chart and the steps are those at
 * 46%, and the message names the skill that is not ready.
 */
export const TooFast = meta.story({
  name: 'Too fast for the combo',
  args: { ...combo('C1', withRage) },
})

export const TooFastPhone = meta.story({
  name: 'Too fast for the combo, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { ...combo('C1', withRage) },
})

/**
 * AP typed (2,117, so 2,220 used) and Hermesia Castle chosen: 400,824
 * damage a second beside the skill percent (dps-method.md, "Succession Ninja").
 * The chart and the steps stay in `%/s` (decision 0058, point 17).
 */
export const WithDamage = meta.story({
  name: 'AP and monster given: damage',
  args: { ...combo('C1', withApAndMonster) },
})

export const WithDamagePhone = meta.story({
  name: 'AP and monster given: damage, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: { ...combo('C1', withApAndMonster) },
})

/** Mock 3: C1 to C20 and Q1 to Q20. A ready-made layout has no keys. */
export const C1LayoutTab = meta.story({ name: 'C1, Layout tab', args: { tab: 'layout' } })

/** Mock 2 at 2.40 s: Heart Aiming lit, its row marked, its cooldown and those of the skills before. */
export const PlayingAt240 = meta.story({ name: 'Playing at 2.40 s', args: { startTime: 2.4 } })

/**
 * Mock 13: no layout, so the placeholder of the same size. Its timings are
 * off: it cannot be played, and shows its damage and shares.
 */
export const B1NoLayoutNoTimes = meta.story({
  name: 'B1, no layout and no times',
  args: { ...combo('B1') },
})

/** A community loop: its timings are off, so damage and shares only. */
export const B3Loop = meta.story({ name: 'B3, loop', args: { ...combo('B3') } })

/** Mock 36, locked: a layout with no combo has no Play, and nothing to open in the builder. */
export const FreestyleLayout = meta.story({
  name: 'Freestyle layout, no combo',
  args: {
    ...layoutPageData('ninja-succession:freestyle', COMBO_SOURCES, LAYOUTS, undefined, parameters)!,
    tab: 'combo',
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole('button', { name: 'Open in combo builder' })).toBeNull()
  },
})

/** The builder holds nothing to lose: the combo opens there at once. */
export const OpenInComboBuilder = meta.story({
  name: 'Open in combo builder',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Open in combo builder' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(args.builder.onOpen).toHaveBeenCalledOnce()
  },
})

/** The builder holds changes that are not saved: the page asks before it replaces them. */
export const OpenInComboBuilderAsksFirst = meta.story({
  name: 'Open in combo builder, asks first',
  args: { builder: { unsaved: () => true, onOpen: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    const open = canvas.getByRole('button', { name: 'Open in combo builder' })
    await userEvent.click(open)
    const title = 'Replace the combo you are building?'
    await userEvent.click(
      within(canvas.getByRole('dialog', { name: title })).getByRole('button', { name: 'Cancel' }),
    )
    await expect(args.builder.onOpen).not.toHaveBeenCalled()
    await userEvent.click(open)
    await userEvent.click(
      within(canvas.getByRole('dialog', { name: title })).getByRole('button', { name: 'Replace' }),
    )
    await expect(args.builder.onOpen).toHaveBeenCalledOnce()
  },
})

/** Mock 16: only the tabs. */
export const PhoneComboTab = meta.story({
  name: 'Phone, Combo tab',
  globals: { viewport: { value: 'phone' } },
})

/** Mock 25: View full screen under the layout's name. */
export const PhoneLayoutTab = meta.story({
  name: 'Phone, Layout tab',
  globals: { viewport: { value: 'phone' } },
  args: { tab: 'layout' },
})

/** A ready-made combo already in the Library: the button opens the saved one. */
export const AlreadySaved = meta.story({
  name: 'Already saved',
  args: { saving: { onOpenSaved: fn() } },
})

const empty = newLayout(
  { name: 'New layout', class: 'Warrior', spec: 'Awakening', characters: [] },
  making(),
)

/** A new layout of a class with no data in the app: no slots, no combo, no error. */
export const SavedEmptyLayout = meta.story({
  name: 'Saved layout with no slots',
  args: {
    ...savedPageData([empty], empty.id, undefined, undefined, parameters)!,
    back: { href: '#/library', label: 'Back to Library' },
    saving: {
      task: { kind: 'edit', item: 'layout', name: 'New layout', class: 'Warrior', characters: [] },
      characters: [],
      onSave: fn((): NotSavedReason | undefined => undefined),
    },
    tab: 'layout',
  },
})

/** A combo saved from the combo builder, as its page shows it: the user's own, so its timings are on. */
function built(seq: string, loop = false): Partial<ComboPageProps> {
  const record = saveBuilt(
    { seq, loop, class: 'Ninja', spec: 'Succession' },
    { name: 'Test combo', characters: [] },
    { now: new Date('2026-12-22T10:00:00.000Z'), newId: () => 'test-combo' },
  )
  return {
    ...savedPageData([record], record.id, undefined, undefined, parameters)!,
    back: { href: '#/library', label: 'Back to Library' },
    saving: {
      task: { kind: 'edit', item: 'combo', name: 'Test combo', class: 'Ninja', characters: [] },
      characters: [],
      onSave: fn((): NotSavedReason | undefined => undefined),
    },
    editing: undefined,
  }
}

/**
 * A combo saved from the builder with two skills that have no timings: the
 * figures are those of the others, and a line says how many are left out
 * (decision 0039, point 7).
 */
export const SavedComboWithUntimedSkills = meta.story({
  name: 'Saved combo, skills with no timings',
  args: built('4701 4721 4724 4715 1684 4720 4719 4704 4038 4701 4711 1670'),
})

const loop = '~4711 4721 4701 6796 4723 4707 4720 4704 4038 4715 4711 3111 2078 2811 2756 4722 4721 4724 4711 4723'

/**
 * A loop saved from the builder is scored: the repeating pass first, with
 * its wait back to the start (63,117 %/s over 14.84 s), then its first pass
 * (93,121 %/s), as mock 112. It works from 17% to 46% attack speed.
 */
export const SavedLoop = meta.story({ name: 'Saved loop', args: built(loop, true) })

export const SavedLoopPhone = meta.story({
  name: 'Saved loop, on a phone',
  globals: { viewport: { value: 'phone' } },
  args: built(loop, true),
})

// Mocks 192 and 193: made with 2,413 AP and 40% attack speed; the user has 2,220 AP and 50%.
const madeWith: Parameters = {
  ...parameters,
  typed: { ...parameters.typed, ap: '2310', attackSpeed: '5' },
}
const madeCombo = saveBuilt(
  {
    seq: COMBO_SOURCES[0].file.combos.find(({ id }) => id === 'C1')!.seq,
    loop: false,
    class: 'Ninja',
    spec: 'Succession',
    stats: toSavedStats(madeWith, { class: 'Ninja', spec: 'Succession' }),
  },
  { name: 'My first Ninja combo', characters: [] },
  { now: new Date('2026-12-31T10:00:00.000Z'), newId: () => 'made-combo' },
)

/** The page of that combo, which keeps whether it is seen with its own stats, as its route does. */
function MadeWithOtherStats({
  user,
  shared = false,
  ...props
}: ComboPageProps & { user: Parameters; shared?: boolean }) {
  const [itsOwn, setItsOwn] = useState(shared)
  const data = savedPageData([madeCombo], madeCombo.id, undefined, undefined, user, itsOwn, shared)!
  return <ComboPage {...props} {...built('')} {...data} onSeeStats={setItsOwn} />
}

/**
 * Mocks 192 and 193: a saved combo made with other stats is seen with them,
 * and back. The warning is about the user's own speed in both, and the button
 * does not move. A different time starts the player again.
 */
export const MadeWithOthers = meta.story({
  name: 'Made with other stats',
  render: (args) => <MadeWithOtherStats {...args} user={withApAndMonster} />,
  play: async ({ canvas, userEvent }) => {
    const dps = () => canvas.getByText('DPS (%/s)').parentElement!.textContent
    const before = dps()
    const position = canvas.getByRole('slider', { name: 'Position in the combo' })
    fireEvent.change(position, { target: { value: '4.1' } })
    const see = canvas.getByRole('button', { name: 'See it with those stats' })
    const place = (button: HTMLElement) => {
      const { x, y, width } = button.getBoundingClientRect()
      return { x, y: y + window.scrollY, width }
    }
    // A font that is still loading changes the width of every button.
    await document.fonts.ready
    const was = place(see)

    await userEvent.click(see)
    await expect(canvas.getByText(/With this combo's stats: Hermesia Castle, 2,413 AP/)).toBeVisible()
    await expect(dps()).not.toBe(before)
    await expect(position).toHaveValue('0')
    const back = canvas.getByRole('button', { name: 'Back to my stats' })
    await expect(back).toHaveFocus()
    await expect(place(back)).toEqual(was)

    await userEvent.click(back)
    await expect(canvas.getByText(/With your stats: Hermesia Castle, 2,220 AP/)).toBeVisible()
    await expect(dps()).toBe(before)
  },
})

/** Mock 199: the button under the text, and Change combo after the messages. */
export const MadeWithOthersPhone = meta.story({
  name: 'Made with other stats, on a phone',
  globals: { viewport: { value: 'phone' } },
  render: (args) => <MadeWithOtherStats {...args} user={withApAndMonster} />,
})

/** The user has set no stats: no warning, and the way back is to the typical ones (mock 194). */
export const MadeWithOthersTypical = meta.story({
  name: 'Made with other stats, no stats set',
  render: (args) => <MadeWithOtherStats {...args} user={parameters} />,
})

/** Mock 194: a shared link with stats starts with them. Its details are those the route gives. */
export const SharedWithStats = meta.story({
  name: 'From a shared link with stats',
  render: (args) => <MadeWithOtherStats {...args} user={withApAndMonster} shared />,
})

/** Moving the position to a step lights its slot and marks its row. */
export const MoveToAStep = meta.story({
  name: 'Move to a step',
  play: async ({ canvas }) => {
    // Step 9, Black Moonlight, is being pressed at 4.10 s and is in C10 (`cd9`).
    fireEvent.change(canvas.getByRole('slider', { name: 'Position in the combo' }), {
      target: { value: '4.1' },
    })
    // It has just started: its 10 s of cooldown run while it is pressed.
    await expect(
      canvas.getByRole('img', { name: 'C10, Prime: Black Moonlight III, pressed now, 10 s of cooldown left' }),
    ).toBeVisible()
    const rows = canvas.getAllByRole('row').filter((row) => row.getAttribute('aria-current') === 'step')
    await expect(rows).toHaveLength(1)
    await expect(rows[0]).toHaveTextContent('Prime: Black Moonlight III')
  },
})

/** Zooming in leaves slots outside and says how many; the reset button shows them all again. */
export const ZoomAndReset = meta.story({
  name: 'Zoom in and back',
  play: async ({ canvas, userEvent }) => {
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    const rect = view.getBoundingClientRect()
    view.dispatchEvent(
      new WheelEvent('wheel', {
        deltaY: -800,
        clientX: rect.left + rect.width * 0.3,
        clientY: rect.top + rect.height * 0.5,
        bubbles: true,
        cancelable: true,
      }),
    )
    await expect(await canvas.findByText(/^\+\d+ outside$/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Show every slot' }))
    await expect(canvas.queryByText(/outside$/)).toBeNull()
  },
})

/** Full screen keeps the time; Escape goes back to the page. */
export const FullScreenAndBack = meta.story({
  name: 'Full screen and back',
  args: { startTime: 2.4 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Full screen' }))
    const dialog = canvas.getByRole('dialog', { name: `${c1.layout!.name}, full screen` })
    // C1 takes 10.95 s at the default parameters (dps-method.md, "Succession Ninja").
    await expect(dialog).toHaveTextContent('2.40 / 10.95 s')
    await userEvent.keyboard('{Escape}')
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Full screen' })).toHaveFocus()
  },
})

/**
 * A ready-made layout is applied from its page, with no copy saved first. The
 * dialog starts on the spacing of the picture.
 */
export const ApplyTheLayout = meta.story({
  name: 'Apply the layout',
  args: { tab: 'layout' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'More space between rows' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Apply layout' }))
    const dialog = within(await canvas.findByRole('dialog', { name: 'Apply layout' }))
    await dialog.findByText('3440 x 1440, interface scale 100%')
    await userEvent.click(dialog.getByRole('checkbox', { name: 'Black Desert is closed' }))
    await userEvent.click(dialog.getByRole('button', { name: 'Apply layout' }))
    await expect(await canvas.findByText('Applied to General of account 1.')).toBeVisible()
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(apply.onApply).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: 'general', spacing: { rows: 5, columns: 0 } }),
    )
  },
})

// A screenshot, so the whole screen is the same on every computer.
const onScreenshot = [
  (Story: () => React.ReactNode) => (
    <ScreenshotContext value={sampleScreenshot(2560, 1440)}>
      <Story />
    </ScreenshotContext>
  ),
]

/**
 * The full screen has its own view (decision 0046, points 3 and 4): the page
 * is zoomed in, the full screen opens on the whole screen, and the page is
 * still zoomed in after it.
 */
export const FullScreenOwnView = meta.story({
  name: 'Full screen, its own view',
  decorators: onScreenshot,
  play: async ({ canvas, userEvent }) => {
    const view = canvas.getByRole('group', { name: c1.layout!.name })
    const rect = view.getBoundingClientRect()
    view.dispatchEvent(
      new WheelEvent('wheel', {
        deltaY: -800,
        clientX: rect.left + rect.width * 0.3,
        clientY: rect.top + rect.height * 0.5,
        bubbles: true,
        cancelable: true,
      }),
    )
    await expect(await canvas.findByText(/^\+\d+ outside$/)).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Full screen' }))
    const dialog = within(canvas.getByRole('dialog', { name: `${c1.layout!.name}, full screen` }))
    await expect(dialog.queryByText(/outside$/)).toBeNull()
    const icon = dialog.getAllByRole('img', { name: /^C\d+, / })[0].getBoundingClientRect()
    const whole = dialog.getByRole('group', { name: c1.layout!.name }).getBoundingClientRect()
    // The screen, 2560 x 1440, is as large as the window allows.
    const scale = Math.min(whole.width / 2560, whole.height / 1440)
    await expect(icon.width).toBeCloseTo(50 * scale, 0)
    await userEvent.keyboard('{Escape}')
    await expect(canvas.getByText(/^\+\d+ outside$/)).toBeVisible()
  },
})

/** The whole screen on the page, then every slot again (decision 0046, points 1 and 2). */
export const ShowTheWholeScreen = meta.story({
  name: 'Show the whole screen',
  decorators: onScreenshot,
  play: async ({ canvas, userEvent }) => {
    const share = () => {
      const view = canvas.getByRole('group', { name: c1.layout!.name }).getBoundingClientRect()
      const icon = canvas.getAllByRole('img', { name: /^C\d+, / })[0].getBoundingClientRect()
      return icon.width / view.width
    }
    await userEvent.click(canvas.getByRole('button', { name: 'Show the whole screen' }))
    await expect(share()).toBeCloseTo(50 / 2560, 3)
    await userEvent.click(canvas.getByRole('button', { name: 'Show every slot' }))
    await expect(share()).toBeGreaterThan(50 / 2560 + 0.001)
  },
})

// A saved copy of C1's layout, played with C1, kept in the story.
let ids = 0
const make: Making = { now: new Date('2026-12-19T10:00:00.000Z'), newId: () => `id-${++ids}` }
const shipped = LAYOUTS.layouts.find((one) => one.id === 'ninja-succession:c1')!
const link = LAYOUTS.links.find((one) => one.layout === shipped.id)!
const copy = saveLayout([], shipped, { name: 'My map', characters: [] }, make, link)

function SavedLayout(
  props: ComboPageProps & {
    records: readonly SavedRecord[]
    full?: boolean
    /** The table of every skill. */
    table?: SkillTable
  },
) {
  const { records: start, full, table = SKILL_TABLE, ...rest } = props
  const [records, setRecords] = useState(start)
  const { id } = start[0]
  const page = useSavedPage(
    records,
    id,
    parameters,
    (layoutId, slots) => {
      if (full) return 'full'
      const written = new Map(
        changeSlots(records, layoutId, slots, make.now).map((record) => [record.id, record]),
      )
      setRecords(records.map((record) => written.get(record.id) ?? record))
      return undefined
    },
    undefined,
    table,
  )!
  const { name } = page.item.data
  return (
    <ComboPage
      {...rest}
      {...page.data}
      apply={{ ...apply, cannot: page.data.layout!.duplicates.length > 0 }}
      back={{ href: '#/library', label: 'Back to Library' }}
      saving={{
        task: { kind: 'edit', item: 'layout', name, class: page.data.class, characters: [] },
        characters: [],
        onSave: fn((): NotSavedReason | undefined => undefined),
      }}
      editing={{ kind: 'own', ...page.slots!, startUnlocked: true }}
    />
  )
}

const onLayoutTab = { tab: 'layout' } as const

/** Mocks 19 and 37: a saved layout, unlocked. */
export const Unlocked = meta.story({
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
})

// Story data: Red Rain in C1 too.
const twice = [
  ...changeSlots(copy, copy[0].id, setSkill(shipped, 'C1', '4724'), make.now),
  ...copy.slice(1),
]

// Story data: Red Rain in Q14 and Fox Claw in Q15, which are not on the layout.
const notShown = [
  ...changeSlots(copy, copy[0].id, setSkill(setSkill(shipped, 'Q14', '4724'), 'Q15', '4720'), make.now),
  ...copy.slice(1),
]

/** Screen 218: two slots have a skill and are not on the layout. */
export const SlotsNotShown = meta.story({
  name: 'Slots not shown on the layout',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={notShown} />,
})

/** Screen 220. */
export const SlotsNotShownPhone = meta.story({
  name: 'Slots not shown on the layout, phone',
  globals: { viewport: { value: 'phone' } },
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={notShown} />,
})

/** Gives Q14, which is not on the layout, a skill, then shows it there. */
export const SkillInASlotNotShown = meta.story({
  name: 'A skill in a slot not shown, then shown',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    const press = (name: string | RegExp) => userEvent.click(canvas.getByRole('button', { name }))
    const warning = '1 more slot has a skill but is not shown on the layout'
    await press('Q14 Not used Hidden in game')
    await press(/^Prime: Red Rain/)
    await expect(canvas.getByText(warning)).toBeVisible()
    await expect(canvas.queryByRole('button', { name: /^Q14, / })).toBeNull()

    await press(/^Q14 Prime: Red Rain Not shown on the layout/)
    await press('Show on the layout')
    await expect(canvas.queryByText(warning)).toBeNull()
    await expect(canvas.getByRole('button', { name: /^Q14, Prime: Red Rain/ })).toBeVisible()
    await expect(canvas.getByRole('group', { name: 'Slot Q14' })).toBeVisible()
  },
})

/** Mock 31: Red Rain is in two cooldown slots. */
export const DuplicateSkill = meta.story({
  name: 'The same skill twice',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={twice} />,
})

// A layout of Kunoichi, Awakening, a class the app has no research for: its
// slots hold skill numbers of skill-classes.json. 2124 is Sah Spree of Sonan
// IV, 3121 Absolute: Black Moonlight (research-data-files.md), 2128 Halo.
const kunoichi = newLayout(
  { name: 'Kunoichi map', class: 'Kunoichi', spec: 'Awakening', characters: [] },
  make,
)
const numbered = (second: string) =>
  changeSlots(
    [kunoichi],
    kunoichi.id,
    {
      cd: [
        { slot: 0, skill: '2124', dx: -150, dy: -25 },
        { slot: 1, skill: second, dx: -75, dy: -25 },
      ],
      qs: [{ slot: 1, skill: '2128', dx: 25, dy: -25 }],
    },
    make.now,
  )
const withTable = [async () => ({ table: await loadSkillTable() })]

/**
 * A layout of a class with no research: each slot shows its skill's number
 * where an icon would be, and its name everywhere a name is shown. No input
 * and no cooldown in the list.
 */
export const NoResearchLayout = meta.story({
  name: 'Layout of a class with no research',
  args: onLayoutTab,
  loaders: withTable,
  render: (args, { loaded }) => (
    <SavedLayout {...args} records={numbered('3121')} table={loaded.table} />
  ),
})

/** The same skill number in two cooldown slots: the message names the skill. */
export const NoResearchDuplicate = meta.story({
  name: 'Class with no research, the same skill twice',
  args: onLayoutTab,
  loaders: withTable,
  render: (args, { loaded }) => (
    <SavedLayout {...args} records={numbered('2124')} table={loaded.table} />
  ),
})

const pointer = (x: number, y: number) => ({ pointerId: 1, button: 0, clientX: x, clientY: y })

/** Adds a quickslot, gives it a skill and saves: the page stays unlocked. */
export const AddASlotAndSave = meta.story({
  name: 'Add a slot and save',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    const view = canvas.getByRole('group', { name: 'My map' }).getBoundingClientRect()
    const to = pointer(view.x + view.width / 2, view.y + view.height / 2)
    const add = canvas.getByRole('button', { name: 'Add a quick slot, 13 of 20 used' })

    // Dropped outside the picture, it is not added.
    await fireEvent.pointerDown(add, pointer(0, 0))
    await fireEvent.pointerMove(window, to)
    await fireEvent.pointerUp(window, pointer(view.x - 5, view.y))
    await expect(add).toHaveAccessibleName('Add a quick slot, 13 of 20 used')

    await fireEvent.pointerDown(add, pointer(0, 0))
    await fireEvent.pointerMove(window, to)
    await fireEvent.pointerUp(window, to)
    await expect(add).toHaveAccessibleName('Add a quick slot, 14 of 20 used')

    await userEvent.click(canvas.getByRole('button', { name: 'Choose skill' }))
    await userEvent.click(canvas.getByRole('button', { name: /^Prime: Red Rain/ }))
    await expect(canvas.getByRole('group', { name: /^Slot Q/ })).toHaveTextContent('Prime: Red Rain')
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(canvas.getByRole('button', { name: 'Saved' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Lock' }))
    await expect(canvas.getByRole('img', { name: /^Q\d+, Prime: Red Rain$/ })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Edit' })).toBeVisible()
  },
})

/**
 * Q6 has the key F1 and is not on the layout. A new quick slot, Q4, becomes Q6
 * at its place, with that key; then its skill moves to C4, from the skill window.
 */
export const ChangeTheSlot = meta.story({
  name: 'Change the slot of a skill',
  args: onLayoutTab,
  render: (args) => (
    <SavedLayout
      {...args}
      records={changeSlots(
        copy,
        copy[0].id,
        { ...shipped, qs: shipped.qs.filter(({ slot }) => slot < 4) },
        make.now,
      )}
    />
  ),
  play: async ({ canvas, userEvent }) => {
    const press = (name: string | RegExp) => userEvent.click(canvas.getByRole('button', { name }))
    await press('Set key of Q6')
    await press('F1')
    await press('Use key')
    await expect(canvas.getByRole('button', { name: 'F1, change the key of Q6' })).toBeVisible()

    const view = canvas.getByRole('group', { name: 'My map' }).getBoundingClientRect()
    const to = pointer(view.x + view.width / 2, view.y + view.height / 2)
    await fireEvent.pointerDown(
      canvas.getByRole('button', { name: 'Add a quick slot, 3 of 20 used' }),
      pointer(0, 0),
    )
    await fireEvent.pointerMove(window, to)
    await fireEvent.pointerUp(window, to)
    const place = canvas.getByRole('button', { name: 'Q4, no skill yet' }).getBoundingClientRect()

    await press('Q4, change the slot')
    await press('Q6, F1, No skill')
    await press('Move slot')
    const moved = canvas.getByRole('group', { name: 'Slot Q6' })
    await expect(within(moved).getByRole('button', { name: 'F1, change the key' })).toBeVisible()
    await expect(
      canvas.getByRole('button', { name: 'Q6, no skill yet, F1' }).getBoundingClientRect(),
    ).toEqual(place)

    await press('Choose skill')
    await press(/^Prime: Red Rain/)
    await press('Choose skill')
    await press('Move to another slot')
    await press('C4, No skill')
    await press('Move skill')
    await expect(canvas.getByRole('group', { name: 'Slot C4' })).toHaveTextContent('Prime: Red Rain')
    await expect(canvas.getByRole('button', { name: 'F1, change the key of Q6' })).toBeVisible()
  },
})

/** The browser refused: the changes stay, also after Lock, and the page says why. */
export const ChangesNotSaved = meta.story({
  name: 'Changes not saved',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} full />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: /^C16 Prime: Beheading the Dead IV/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'Remove slot' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(canvas.getByRole('alert')).toHaveTextContent('Not saved')
    await userEvent.click(canvas.getByRole('button', { name: 'Lock' }))
    await expect(canvas.queryByRole('img', { name: /^C16/ })).toBeNull()
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeVisible()
  },
})

/** Mock 53: the inputs over the icons; C1's link gives Black Moonlight another one. */
export const ShowSkillInputs = meta.story({
  name: 'Show the skill inputs',
  play: async ({ canvas, userEvent }) => {
    const options = canvas.getByRole('button', { name: 'Layout options' })
    await userEvent.click(options)
    await userEvent.click(canvas.getByRole('switch', { name: 'Show skill inputs' }))
    await userEvent.click(options)
    await expect(canvas.getByRole('img', { name: 'C10, Prime: Black Moonlight III, LMB' })).toBeVisible()
  },
})

/**
 * Decision 0046, point 6: the inputs set Rows to 25% and hiding them puts 0%
 * back; Rows the user changed in between stay.
 */
export const SkillInputsMakeRoom = meta.story({
  name: 'Skill inputs make room between rows',
  play: async ({ canvas, userEvent }) => {
    const rows = within(canvas.getByRole('group', { name: 'Rows' }))
    const inputs = async () => {
      const options = canvas.getByRole('button', { name: 'Layout options' })
      await userEvent.click(options)
      await userEvent.click(canvas.getByRole('switch', { name: 'Show skill inputs' }))
      await userEvent.click(options)
    }
    await inputs()
    await expect(rows.getByRole('status')).toHaveTextContent('25%')
    await inputs()
    await expect(rows.getByRole('status')).toHaveTextContent('0%')
    await inputs()
    await userEvent.click(rows.getByRole('button', { name: 'More space between rows' }))
    await inputs()
    await expect(rows.getByRole('status')).toHaveTextContent('30%')
  },
})

/** A known input, then a note, then back to the default. */
export const ChangeASkillsText = meta.story({
  name: "Change a skill's text",
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    const confirm = () => userEvent.click(canvas.getByRole('button', { name: 'Use text' }))
    await userEvent.click(canvas.getByRole('button', { name: /^C10, Prime: Black Moonlight III/ }))
    await userEvent.click(canvas.getByRole('button', { name: 'LMB, change the text' }))
    await userEvent.click(canvas.getByRole('radio', { name: /^SFT\+C/ }))
    await confirm()
    await expect(
      canvas.getByRole('button', { name: 'C10, Prime: Black Moonlight III, SFT+C' }),
    ).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'SFT+C, change the text' }))
    await userEvent.type(canvas.getByRole('textbox', { name: 'Note' }), 'After Fox Claw')
    await confirm()
    await expect(
      canvas.getByRole('button', { name: 'C10, Prime: Black Moonlight III, After Fox Claw' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))

    await userEvent.click(canvas.getByRole('button', { name: 'After Fox Claw, change the text' }))
    await userEvent.clear(canvas.getByRole('textbox', { name: 'Note' }))
    await confirm()
    await expect(canvas.getByRole('button', { name: 'C10, Prime: Black Moonlight III, LMB' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Save changes' }))
    await expect(canvas.getByRole('button', { name: 'Saved' })).toBeVisible()
  },
})

/**
 * Q7 gets 8 from the list and Q8 gets ALT + 8 from its box: two keys. Then 8
 * goes to Q8, and Q7 is left with none. Show skill inputs adds no text to them.
 */
export const SetTheKeys = meta.story({
  name: 'Set the keys of quick slots',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    const press = (name: string | RegExp) =>
      userEvent.click(canvas.getByRole('button', { name }))
    const pressSwitch = (name: string) => userEvent.click(canvas.getByRole('switch', { name }))
    await press('Set key of Q7')
    await press('8')
    await press('Use key')
    await expect(canvas.getByRole('button', { name: 'Q7, Target Chase III, 8' })).toBeVisible()

    await press('Q8, Ninja Step III')
    await press('Set key')
    await pressSwitch('Use ALT combination')
    await press('ALT + 8')
    await press('Use key')
    await press('Save changes')
    await press('Layout options')
    await pressSwitch('Show skill inputs')
    await expect(canvas.getByRole('button', { name: 'Q7, Target Chase III, 8' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Q8, Ninja Step III, ALT + 8' })).toBeVisible()

    await press('ALT + 8, change the key of Q8')
    await pressSwitch('Use ALT combination')
    await press('Use key')
    await expect(canvas.getByRole('button', { name: 'Q8, Ninja Step III, 8' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Q7, Target Chase III' })).toBeVisible()
  },
})

/** Mock 18: Unlock on a ready-made layout asks to save a copy first. */
export const UnlockReadyMade = meta.story({
  name: 'Unlock a ready-made layout',
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Unlock' }))
    const dialog = canvas.getByRole('dialog', { name: 'Save this layout to edit it' })
    await userEvent.type(canvas.getByRole('textbox', { name: 'Name (optional)' }), 'My map')
    await userEvent.click(canvas.getByRole('button', { name: 'Save and unlock' }))
    await expect(args.editing).toMatchObject({ kind: 'ready-made' })
    if (args.editing?.kind === 'ready-made') {
      await expect(args.editing.onSaveCopy).toHaveBeenCalledWith({
        name: 'My map',
        characters: [],
        of: undefined,
      })
    }
    await expect(dialog).not.toBeInTheDocument()
  },
})

/** Using another layout closes the list; New layout from it goes back to it on Cancel. */
export const ChangeTheLayout = meta.story({
  name: 'Change the layout',
  args: onLayoutTab,
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Change layout' }))
    await userEvent.click(canvas.getByRole('button', { name: 'New layout' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(canvas.getByRole('dialog', { name: 'Change layout' })).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'All Ninja layouts' }))
    await userEvent.click(canvas.getByRole('button', { name: /^Use this layout: Freestyle/ }))
    await expect(args.change.layout.onUse).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'ninja-succession:freestyle' }),
    )
    await expect(canvas.queryByRole('dialog')).toBeNull()
  },
})

/** An own image behind the layout. Story data: a drawn picture, the cross at its centre. */
export const OwnScreenshot = meta.story({
  name: 'Own screenshot',
  args: { screenshot: { current: 'own', screenshots: [], onUse: fn(), onRemove: fn() } },
  decorators: [
    (Story) => (
      <ScreenshotContext value={sampleScreenshot(2560, 1440)}>
        <Story />
      </ScreenshotContext>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    const options = canvas.getByRole('button', { name: 'Layout options' })
    await userEvent.click(options)
    await userEvent.click(canvas.getByRole('button', { name: 'Change the screenshot' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await userEvent.click(options)
    await userEvent.click(canvas.getByRole('button', { name: 'Remove the screenshot' }))
    await expect(args.screenshot.onRemove).toHaveBeenCalledOnce()
  },
})

/** Leaving the page with changes that are not saved. */
export const Leaving = meta.story({
  name: 'Discard your changes',
  args: { leaving: { onStay: fn(), onDiscard: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Discard' }))
    await expect(args.leaving!.onDiscard).toHaveBeenCalledOnce()
    await expect(args.leaving!.onStay).not.toHaveBeenCalled()
  },
})

// Keeps the selected character, as the route does in the browser.
function WithKeyCharacter(props: ComboPageProps & { records: readonly SavedRecord[] }) {
  const [chosen, setChosen] = useState(props.keyCharacters.chosen)
  return (
    <SavedLayout {...props} keyCharacters={{ ...props.keyCharacters, chosen, onChoose: setChosen }} />
  )
}

/**
 * The folder is connected: the key picker lists its characters, the Ninjas
 * first, and marks the keys the selected one uses once they are read.
 */
export const KeysOfACharacter = meta.story({
  name: 'Keys of a character',
  args: { ...onLayoutTab, keyCharacters: { ...noFolder, folder: 'connected' } },
  render: (args) => <WithKeyCharacter {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Set key of Q7' }))
    await expect(canvas.getByRole('button', { name: 'W' })).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Select character' }))
    await userEvent.click(await canvas.findByRole('option', { name: 'Sample Ninja A, Ninja, Succession' }))
    await expect(
      await canvas.findByRole('button', { name: 'W, Sample Ninja A: moves forward, in use' }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('combobox', { name: 'Select character' }))
    await userEvent.click(canvas.getByRole('option', { name: 'No character' }))
    await expect(canvas.getByRole('button', { name: 'W' })).toBeVisible()
  },
})

/** Not connected: Connect folder explains first, and Cancel comes back to the key. */
export const ConnectFromTheKeyPicker = meta.story({
  name: 'Connect the folder from the key picker',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Set key of Q7' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Connect folder' }))
    await expect(
      canvas.getByRole('dialog', { name: "Keep a copy in the game's folder" }),
    ).toBeVisible()
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(canvas.getByRole('dialog', { name: 'Key for Q7' })).toBeVisible()
  },
})

/**
 * Import my keybinds (mock 28): Q7 has a key set by hand, and the character
 * has none there. After the import the list shows the keys of the character,
 * Q7 has none, and the change can be saved as any other.
 */
export const ImportKeybinds = meta.story({
  name: 'Import my keybinds',
  args: { ...onLayoutTab, keyCharacters: { ...noFolder, folder: 'connected', chosen: SAMPLE_NUMBER } },
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Set key of Q7' }))
    await userEvent.click(canvas.getByRole('button', { name: '8' }))
    await userEvent.click(canvas.getByRole('button', { name: 'Use key' }))
    await expect(canvas.getByRole('button', { name: '8, change the key of Q7' })).toBeVisible()

    await userEvent.click(canvas.getByRole('button', { name: 'Import my keybinds' }))
    // The button is there from the start, but cannot be pressed until the keys are read.
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Import keybinds' })).toBeEnabled())
    await userEvent.click(canvas.getByRole('button', { name: 'Import keybinds' }))
    await expect(canvas.queryByRole('dialog')).toBeNull()
    await expect(canvas.getByRole('button', { name: 'F1, change the key of Q6' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: '1, change the key of Q1' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Set key of Q7' })).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Save changes' })).toBeEnabled()
  },
})

/**
 * Not connected: the user chose a file, then looked at Connect folder and
 * cancelled. The file and its keys are still there.
 */
export const ImportKeepsTheFile = meta.story({
  name: 'Import my keybinds keeps the file when Connect folder is cancelled',
  args: onLayoutTab,
  render: (args) => <SavedLayout {...args} records={copy} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Import my keybinds' }))
    await userEvent.upload(
      canvas.getByLabelText("Choose the character's gameVariable.xml", { selector: 'input' }),
      new File(['<ShortcutKey Version="15"/>'], 'gameVariable.xml'),
    )
    await canvas.findByText('gameVariable.xml, 1 KB')
    await userEvent.click(canvas.getByRole('button', { name: 'Connect folder' }))
    await userEvent.click(
      within(canvas.getByRole('dialog', { name: "Keep a copy in the game's folder" })).getByRole(
        'button',
        { name: 'Cancel' },
      ),
    )
    await expect(canvas.getByText('gameVariable.xml, 1 KB')).toBeVisible()
    await waitFor(() => expect(canvas.getByRole('button', { name: 'Import keybinds' })).toBeEnabled())
  },
})
