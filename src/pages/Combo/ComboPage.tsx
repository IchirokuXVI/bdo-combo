import { useContext, useRef, useState } from 'react'
import type { AppliedMessage } from '../../components/ApplyDialog/ApplyDialog.tsx'
import {
  ConnectedApply,
  type Applying,
  type ConnectedApplyProps,
} from '../../components/ApplyDialog/ConnectedApply.tsx'
import { Button } from '../../components/Button/Button.tsx'
import { ChangeSlotDialog } from '../../components/ChangeSlotDialog/ChangeSlotDialog.tsx'
import { ChangeDialog, type ChangeItem } from '../../components/ChangeDialog/ChangeDialog.tsx'
import {
  ComboFigures,
  type Figures,
  type FiguresStats,
} from '../../components/ComboFigures/ComboFigures.tsx'
import { DamageChart, type ChartStep } from '../../components/DamageChart/DamageChart.tsx'
import { Emblem, type EmblemProps } from '../../components/Emblem/Emblem.tsx'
import { FullScreen } from '../../components/FullScreen/FullScreen.tsx'
import { onPhone, TEXT_ROWS } from '../../components/FullScreen/fullScreenRules.ts'
import type { KeyboardSetting } from '../../components/KeyDialog/KeyDialog.tsx'
import type { MiniatureView } from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import { Dialog } from '../../components/Dialog/Dialog.tsx'
import {
  LayoutView,
  type Dragging,
  type LayoutViewView,
  type Spacing,
  type ViewEditing,
  type ViewSlot,
} from '../../components/LayoutView/LayoutView.tsx'
import { Message } from '../../components/Message/Message.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PlayBar, type LayoutControls, type PlayControls } from '../../components/PlayBar/PlayBar.tsx'
import { usePlayClock } from '../../components/PlayBar/usePlayClock.ts'
import {
  NotSavedMessage,
  type NotSavedReason,
} from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import {
  SaveDialog,
  type SaveCharacter,
  type SaveTask,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import {
  ScreenshotDialog,
  type ScreenshotDialogProps,
} from '../../components/ScreenshotDialog/ScreenshotDialog.tsx'
import { ScreenshotContext } from '../../components/Screenshot/screenshotContext.ts'
import { ShareDialog, type ShareDialogProps } from '../../components/ShareDialog/ShareDialog.tsx'
import { SkillDialog, type SkillChoice } from '../../components/SkillDialog/SkillDialog.tsx'
import { SkillTextDialog, type SkillText } from '../../components/SkillTextDialog/SkillTextDialog.tsx'
import { SlotBox } from '../../components/SlotBox/SlotBox.tsx'
import { SlotList, type ListSlot } from '../../components/SlotList/SlotList.tsx'
import { importKeys } from '../../data/importKeys.ts'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { StepTable, type ComboStep } from '../../components/StepTable/StepTable.tsx'
import { Tabs } from '../../components/Tabs/Tabs.tsx'
import { WarningLine } from '../../components/WarningLine/WarningLine.tsx'
import { userScreen } from '../../data/appScreenshots.ts'
import { playAt } from '../../data/comboPage.ts'
import type { ApplyFacts } from '../../data/applyLayout.ts'
import { listed } from '../../data/format.ts'
import {
  addSlot,
  changeSlotNumber,
  everySlotView,
  freePlace,
  freeSlot,
  moveSlots,
  placedSlots,
  removeSlot,
  setKey,
  setSkill,
  setText,
  showSlot,
  slotName,
  slotNumber,
  wholeScreenView,
  type LayoutSlots,
  type SlotKind,
} from '../../data/layoutEditing.ts'
import type { PlayedCombo } from '../../data/comboPage.ts'
import { ConnectedImportDialog } from './ConnectedImportDialog.tsx'
import { ConnectedKeyDialog, type PageKeyCharacters } from './ConnectedKeyDialog.tsx'
import styles from './ComboPage.module.scss'

/** The combo shown on the page, with its steps and figures. */
export type PageCombo = {
  /** `ninja-succession/C1`, or `saved/<record id>`. */
  id: string
  name: string
  /** The paragraph under the figures; none when the combo has none. */
  about?: string
  steps: readonly ComboStep[]
  figures: Figures
  /** "2 skills have no timings. They add no time and no damage.", when some steps have none. */
  untimed?: string
  /** Whose stats the figures are for, with the zone, or the custom DP, and the AP used (decision 0094). */
  stats?: FiguresStats
  /** What was scored, for the Stats dialog. The page does not use it. */
  scored?: PlayedCombo['scored']
  /** The user's attack speed does not fit the combo (mock 112): the words in bold, then the sentence. */
  speed?: PlayedCombo['speed']
  /** It was made with other stats than the user's, and can be seen with them (mocks 192 and 193). */
  madeWith?: PlayedCombo['madeWith']
}

/** The layout shown on the page. */
export type PageLayout = {
  /** `ninja-succession:c1`, or `saved:<record id>`. */
  id: string
  name: string
  class: string
  /** The spacing it remembers: Rows and Columns start on it. None: on 0%. */
  spacing?: Spacing
  slots: readonly ViewSlot[]
  /** Name of a cooldown slot → the text its skill shows, and the others it could. */
  texts: Readonly<Record<string, SkillText>>
  /** C1 to C20. */
  cooldownSlots: readonly ListSlot[]
  /** Q1 to Q20. */
  quickSlots: readonly ListSlot[]
  /** The skills in more than one cooldown slot. */
  duplicates: readonly { name: string; slots: readonly string[] }[]
  /** Every skill a slot can show. None while they are still being read. */
  skills?: readonly SkillChoice[]
  /** Given when the skills could not be read: reads them again. */
  onReadSkills?: () => void
}

/** What the page shows of one combo or layout, from the data. */
export type ComboPageData = {
  title: string
  /** The class it is for, such as "Ninja". */
  class: string
  spec: string
  /** The class line, such as "Ninja, Succession. Combo". */
  details: string
  emblem: EmblemProps
  combo: PageCombo | null
  layout: PageLayout | null
}

export type ComboPageTab = 'combo' | 'layout'

/** The page's main button. */
export type PageSaving =
  /** Save, or Edit on the page of a saved item: opens the dialog. */
  | {
      task: Extract<SaveTask, { kind: 'save' | 'edit' }>
      /** Every character, for the dialog. */
      characters: readonly SaveCharacter[]
      /** Saves it, and returns why it could not. */
      onSave: (values: SaveValues) => NotSavedReason | undefined
    }
  /** Saved: a ready-made item already in the Library. Opens the saved one. */
  | { task?: undefined; onOpenSaved: () => void }

/** How the layout of the page is edited. */
export type PageEditing =
  /** A saved layout: it is unlocked and changed here. */
  | {
      kind: 'own'
      /** Its slots, with the changes not saved yet. */
      slots: LayoutSlots
      /** Whether there are changes that are not saved. */
      changed: boolean
      onChange: (slots: LayoutSlots) => void
      /** Saves the changes, and returns why it could not. */
      onSave: () => NotSavedReason | undefined
      /** Opens the page unlocked. */
      startUnlocked?: boolean
    }
  /** A ready-made layout never changes, and that of a shared link is not saved: Unlock first saves a copy. */
  | {
      kind: 'ready-made'
      shared?: boolean
      characters: readonly SaveCharacter[]
      /** Saves the copy, and returns why it could not. */
      onSaveCopy: (values: SaveValues) => NotSavedReason | undefined
    }
  /** A saved layout on the page of a ready-made combo: Unlock opens its own page. */
  | { kind: 'elsewhere'; onOpen: () => void }

/** The combos, or the layouts, that can be shown on the page. */
export type PageChangeList = {
  /** Worked out when the dialog is open. */
  items: () => readonly ChangeItem[]
  /** Each of these returns why it could not be saved. */
  onUse: (item: ChangeItem) => NotSavedReason | undefined
  onUnassign?: (item: ChangeItem) => NotSavedReason | undefined
}

/** "Open in combo builder", for the combo on the page. */
export type PageBuilder = {
  /** Whether the builder holds a combo with changes that are not saved: the page asks first. */
  unsaved: () => boolean
  /** Opens the builder with the combo on the page. */
  onOpen: () => void
}

/** Apply layout, for the layout on the page, with its changes that are not saved yet. */
export type PageApply = Omit<Applying, 'startSpacing'> &
  Pick<ConnectedApplyProps, 'characters' | 'folder'> & {
    facts: ApplyFacts
    /** A skill is in two cooldown slots: it cannot be applied (decision 0012, point 6). */
    cannot: boolean
    /** The characters the saved item is for; none for a ready-made one. */
    characterIds: readonly string[]
  }

/** Change combo, Change layout and New layout. */
export type PageChange = {
  combo: PageChangeList
  layout: PageChangeList & { onShowOnCard?: PageChangeList['onUse'] }
  /** Every character, for a new layout. */
  characters: readonly SaveCharacter[]
  onNewLayout: (values: SaveValues) => NotSavedReason | undefined
}

export type ComboPageProps = ComboPageData & {
  /** Browse or the Library, with the filters it had. */
  back: { href: string; label: string }
  saving: PageSaving
  /** None with no layout: there is nothing to unlock. */
  editing?: PageEditing
  /** None with no layout: there is nothing to apply. */
  apply?: PageApply
  change: PageChange
  builder: PageBuilder
  /** The link and the image of what is on the page. */
  share: Omit<ShareDialogProps, 'onClose'>
  /** The picture behind every layout: one choice for the whole app. */
  screenshot: Pick<
    ScreenshotDialogProps,
    'current' | 'screenshots' | 'automatic' | 'resolution' | 'onUse'
  > & {
    /** None when there is no picture to remove. */
    onRemove?: () => void
  }
  /** The keyboard drawn to set the key of a quick slot: one choice for the whole app. */
  keyboard: KeyboardSetting
  /** The characters of the game's folder: the key picker shows the keys one of them uses. */
  keyCharacters: PageKeyCharacters
  /** Opens the Stats dialog, from the line under the figures. */
  onStats: () => void
  /** Shows the combo with the stats it was made with, or with the user's again. With `combo.madeWith`. */
  onSeeStats?: (itsOwn: boolean) => void
  /** The user is leaving the layout with unsaved changes: asks first. */
  leaving?: {
    onStay: () => void
    onDiscard: () => void
    /** Why what comes after it could not be saved: nothing was discarded. */
    refused?: NotSavedReason
  }
  tab: ComboPageTab
  onTabChange: (tab: ComboPageTab) => void
  /** Seconds into the combo when the page opens. Default 0. */
  startTime?: number
  /** Told the Rows and Columns spacing whenever it changes: Apply layout starts on it. */
  onSpacingChange?: (spacing: Spacing) => void
}

const NO_SPACING: Spacing = { rows: 0, columns: 0 }

const sameView = (a: MiniatureView, b: MiniatureView) =>
  a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height

// One width for the button of both tabs, so it does not move between them.
const CHANGE_LABELS = ['Change combo', 'Change layout'] as const

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** Whether the chart can be drawn: every step has a time and damage. */
function chartSteps(steps: readonly ComboStep[]): ChartStep[] | undefined {
  return steps.every((step) => step.seconds !== undefined && step.damage !== undefined)
    ? (steps as ChartStep[])
    : undefined
}

/** The user's attack speed does not fit. It keeps the room of what it says in the other view. */
function SpeedMessage({ what, detail, also }: NonNullable<PageCombo['speed']>) {
  const both = (one: string, other = one) => (
    <StableLabel text options={one === other ? [one] : [one, other]} value={one} />
  )
  return (
    <Message kind="information" title={both(what, also?.what)}>
      {both(detail, also?.detail)}
    </Message>
  )
}

const MADE_WITH = {
  own: ['This combo was made with other stats', "You are seeing this combo's stats"],
  shared: ['This combo was shared with other stats', 'You are seeing the shared stats'],
} as const

/**
 * The combo was made, or shared, with other stats: shows it with those, and back. Its
 * box and its button keep their size and place in both.
 */
function MadeWithMessage({
  seen,
  texts,
  typical,
  shared,
  onSee,
}: NonNullable<PageCombo['madeWith']> & { onSee: (itsOwn: boolean) => void }) {
  const see = 'See it with those stats'
  const back = typical ? 'See typical stats' : 'Back to my stats'
  const titles = MADE_WITH[shared ? 'shared' : 'own']
  return (
    <Message
      kind="information"
      outline={seen ? 'marked' : 'quiet'}
      title={<StableLabel text options={titles} value={titles[seen ? 1 : 0]} />}
      action={
        <span className={styles.see}>
          <Button kind="other" onClick={() => onSee(!seen)}>
            <StableLabel options={[see, back]} value={seen ? back : see} />
          </Button>
        </span>
      }
    >
      <StableLabel
        text
        options={[...new Set([texts.unseen, texts.seen])]}
        value={seen ? texts.seen : texts.unseen}
      />
    </Message>
  )
}

/**
 * The combo and layout page (decision 0013; mocks 2, 3, 13, 16, 25 and 36),
 * the layout with every slot and its bar of controls, then the Combo and
 * Layout tabs. A saved layout can be unlocked and edited in place (decision
 * 0020; mocks 18, 19, 29 to 31, 33 and 37). On a phone, only the tabs; the
 * layout opens on the full screen. It takes its data from outside, with the
 * changes not saved yet, and keeps only what is shown: the play clock,
 * spacing, grid, skill inputs, view, full screen and its own view, lock and
 * selected slots.
 */
export function ComboPage({
  title,
  class: className,
  spec,
  details,
  emblem,
  combo,
  layout,
  back,
  saving,
  editing,
  apply,
  change: pageChange,
  builder,
  share,
  screenshot,
  keyboard,
  keyCharacters,
  onStats,
  onSeeStats,
  leaving,
  tab,
  onTabChange,
  startTime = 0,
  onSpacingChange,
}: ComboPageProps) {
  const own = editing?.kind === 'own' ? editing : undefined
  const clock = usePlayClock(combo?.figures.duration, startTime)
  const start = layout?.spacing ?? NO_SPACING
  const picture = useContext(ScreenshotContext)
  const [spacing, keepSpacing] = useState<Spacing>(start)
  const setSpacing = (next: Spacing) => {
    keepSpacing(next)
    onSpacingChange?.(next)
  }
  const [grid, setGrid] = useState(false)
  const [texts, setTexts] = useState(false)
  // While the layout is unlocked the view is always a fixed one, so it does
  // not follow the slots as they move.
  const [view, setView] = useState<LayoutViewView>(() =>
    layout && own?.startUnlocked ? everySlotView(layout.slots, spacing) : null,
  )
  // None: closed. The full screen has its own view, set each time it opens
  // (decision 0046, points 3 and 4); `null` in it shows every slot.
  const [fullScreen, setFullScreen] = useState<{ view: LayoutViewView }>()
  const openFullScreen = () => setFullScreen({ view: onPhone() ? null : 'whole screen' })
  // What Rows was before the texts made room, until the user changes Rows.
  const [rowsBefore, setRowsBefore] = useState<number>()
  const [asking, setAsking] = useState<
    'save' | 'unlock' | 'combo' | 'layout' | 'new layout' | 'screenshot' | 'builder' | 'apply' | 'share'
  >()
  const [applied, setApplied] = useState<AppliedMessage>()
  // New layout was opened from Change layout: Cancel goes back there.
  const fromList = useRef(false)
  const [wantsUnlocked, setWantsUnlocked] = useState(own?.startUnlocked ?? false)
  const [snap, setSnap] = useState(true)
  const [selectedNames, setSelectedNames] = useState<readonly string[]>([])
  const [dragging, setDragging] = useState<Dragging>('view')
  const [adding, setAdding] = useState<SlotKind>()
  // The slot whose skill window, or whose window to change its number, is
  // open: also one that is not on the layout, which is never selected.
  const [choosing, setChoosing] = useState<string>()
  const [writing, setWriting] = useState(false)
  const [changingSlot, setChangingSlot] = useState<string>()
  // The quick slot whose key is set, the same.
  const [settingKey, setSettingKey] = useState<string>()
  const [importing, setImporting] = useState(false)
  const [justSaved, setJustSaved] = useState(false)
  const [notSaved, setNotSaved] = useState<NotSavedReason>()

  // Another combo starts from its beginning, stopped; so does the same one
  // seen with other stats, which has other times.
  const played = combo && `${combo.id}${combo.madeWith?.seen ? ', its stats' : ''}`
  const [clockOf, setClockOf] = useState(played)
  if (played !== clockOf) {
    setClockOf(played)
    clock.pause()
    clock.seek(0)
  }

  // Another layout starts on its own spacing. The copy that Unlock makes has
  // the same one, so what the user set stays.
  const [spacingOf, setSpacingOf] = useState(start)
  if (start.rows !== spacingOf.rows || start.columns !== spacingOf.columns) {
    setSpacingOf(start)
    keepSpacing(start)
  }

  const unlocked = wantsUnlocked && layout ? own : undefined
  const allSelected =
    unlocked && layout ? layout.slots.filter(({ name }) => selectedNames.includes(name)) : []
  // The box and the windows of a slot are for one slot.
  const selected = allSelected.length === 1 ? allSelected[0] : undefined
  const addingSlot = adding && unlocked && freeSlot(unlocked.slots, adding)

  function change(slots: LayoutSlots) {
    setJustSaved(false)
    setNotSaved(undefined)
    own?.onChange(slots)
  }

  function showEverySlot() {
    setView(layout && unlocked ? everySlotView(layout.slots, spacing) : null)
  }

  /** Shows or hides the texts; shown, they get room between the rows (decision 0046, point 6). */
  function showTexts(next: boolean) {
    setTexts(next)
    if (next === texts) return
    let rows = spacing.rows
    if (next) {
      setRowsBefore(rows < TEXT_ROWS ? rows : undefined)
      rows = Math.max(rows, TEXT_ROWS)
    } else {
      rows = rowsBefore ?? rows
      setRowsBefore(undefined)
    }
    if (rows === spacing.rows) return
    const spaced = { ...spacing, rows }
    // Unlocked, the view is a fixed one: fitted again when it was the fitted one.
    if (layout && view && view !== 'whole screen' && sameView(view, everySlotView(layout.slots, spacing))) {
      setView(everySlotView(layout.slots, spaced))
    }
    setSpacing(spaced)
  }

  function unlock() {
    if (layout) setView(view ?? everySlotView(layout.slots, spacing))
    setWantsUnlocked(true)
  }

  function lock() {
    setWantsUnlocked(false)
    setSelectedNames([])
    setDragging('view')
    setAdding(undefined)
    // "Saved" is for who is still editing.
    setJustSaved(false)
  }

  function saveChanges() {
    if (!own?.changed) return
    const refused = own.onSave()
    setNotSaved(refused)
    setJustSaved(!refused)
  }

  function askNewLayout(opensList: boolean) {
    fromList.current = opensList
    setAsking('new layout')
  }

  function remove(name: string) {
    if (unlocked) change(removeSlot(unlocked.slots, name))
    setSelectedNames([])
    setChoosing(undefined)
  }

  const isShown = (name: string) => layout?.slots.some((slot) => slot.name === name) ?? false

  /** Puts a slot that is not on the layout in the free place nearest to the middle of what is seen. */
  function show(name: string) {
    if (!unlocked || !layout) return
    const seen =
      view === 'whole screen'
        ? wholeScreenView(picture ?? userScreen())
        : (view ?? everySlotView(layout.slots, spacing))
    change(showSlot(unlocked.slots, name, freePlace(layout.slots, seen, spacing)))
    setSelectedNames([name])
    setChoosing(undefined)
  }

  /** The dialog goes away once the page shows the item. */
  const closing = (use: PageChangeList['onUse']) => (item: ChangeItem) => {
    const refused = use(item)
    if (!refused) setAsking(undefined)
    return refused
  }

  const steps = combo?.steps ?? []
  // The current step is marked once playing has started.
  const started = clock.playing || clock.time > 0
  const playing =
    combo && combo.figures.duration !== undefined && started ? playAt(steps, clock.time) : undefined
  // A combo with no times stays on its first two skills.
  const state = playing ?? playAt(steps, 0)
  const now = state.current !== undefined ? steps[state.current] : undefined
  const next = state.next !== undefined ? steps[state.next] : undefined

  const playControls: PlayControls | undefined = combo
    ? {
        duration: combo.figures.duration,
        time: clock.time,
        playing: clock.playing,
        speed: clock.speed,
        onPlay: clock.play,
        onPause: clock.pause,
        onSeek: clock.seek,
        onSpeedChange: clock.setSpeed,
        now: now && { name: now.name, press: now.press },
        next: next && { name: next.name },
      }
    : undefined

  const layoutControls: LayoutControls | undefined = layout
    ? {
        spacing,
        onSpacingChange: (next) => {
          // Rows the user set stay when the texts are hidden.
          if (next.rows !== spacing.rows) setRowsBefore(undefined)
          setSpacing(next)
        },
        grid,
        onGridChange: setGrid,
        texts,
        onTextsChange: showTexts,
        snap,
        onSnapChange: setSnap,
        onResetView: showEverySlot,
        onShowWholeScreen: () => setView('whole screen'),
        onFullScreen: openFullScreen,
        onChangeScreenshot: () => setAsking('screenshot'),
        onRemoveScreenshot: screenshot.onRemove,
        onUnlockedChange:
          editing &&
          ((next) => {
            if (!next) lock()
            else if (own) unlock()
            else if (editing.kind === 'elsewhere') editing.onOpen()
            else setAsking('unlock')
          }),
        editing: unlocked && {
          placed: {
            cd: placedSlots(unlocked.slots.cd).length,
            qs: placedSlots(unlocked.slots.qs).length,
          },
          full: (['cd', 'qs'] as const).filter(
            (kind) => freeSlot(unlocked.slots, kind) === undefined,
          ),
          adding,
          onAdd: setAdding,
          dragging,
          onDraggingChange: setDragging,
          selected: allSelected.length,
        },
      }
    : undefined

  const viewProps = layout && {
    label: layout.name,
    slots: layout.slots,
    spacing,
    grid,
    texts,
    play: playing?.slots,
    view,
    onViewChange: setView,
  }

  const viewEditing: ViewEditing | undefined = unlocked && {
    snap,
    dragging,
    selected: allSelected.map(({ name }) => name),
    onSelect: setSelectedNames,
    onMove: (moves) => change(moveSlots(unlocked.slots, moves)),
    adding: addingSlot !== undefined ? slotName(adding!, addingSlot) : undefined,
    onAdd: (at) => {
      if (at && adding && addingSlot !== undefined) {
        change(addSlot(unlocked.slots, adding, at))
        setSelectedNames([slotName(adding, addingSlot)])
      }
      setAdding(undefined)
    },
    box: selected && (
      <SlotBox
        name={selected.name}
        skillName={selected.skillName}
        text={selected.text}
        hotkey={selected.hotkey}
        onChangeText={() => setWriting(true)}
        onChangeKey={() => setSettingKey(selected.name)}
        onChooseSkill={() => setChoosing(selected.name)}
        onChangeSlot={() => setChangingSlot(selected.name)}
        onRemove={() => remove(selected.name)}
      />
    ),
  }

  const noLayout = (
    <div className={styles.message}>
      <p>This combo has no layout yet.</p>
      <div className={styles.buttons}>
        <Button kind="other" onClick={() => setAsking('layout')}>
          Choose a layout
        </Button>
        <Button kind="other" onClick={() => askNewLayout(false)}>
          New layout
        </Button>
      </div>
    </div>
  )

  const comboTab = combo ? (
    <div className={styles.stack}>
      <div className={styles.figuresRow}>
        <ComboFigures
          figures={combo.figures}
          stats={combo.stats && { ...combo.stats, onOpen: onStats }}
        />
        <div className={styles.changeCombo}>
          <Button kind="other" onClick={() => setAsking('combo')}>
            <StableLabel options={CHANGE_LABELS} value="Change combo" />
          </Button>
        </div>
        {(combo.speed || combo.madeWith) && (
          <div className={styles.messages}>
            {combo.speed && <SpeedMessage {...combo.speed} />}
            {combo.madeWith && onSeeStats && (
              <MadeWithMessage {...combo.madeWith} onSee={onSeeStats} />
            )}
          </div>
        )}
      </div>
      {combo.untimed && <p className={styles.about}>{combo.untimed}</p>}
      {combo.about && <p className={styles.about}>{combo.about}</p>}
      {chartSteps(combo.steps) && combo.figures.duration !== undefined && (
        <section aria-labelledby="damage-chart">
          <h2 id="damage-chart" className={styles.heading}>
            Damage of each skill over time
          </h2>
          <DamageChart
            steps={chartSteps(combo.steps)!}
            duration={combo.figures.duration}
            time={clock.time}
            current={playing?.current}
          />
        </section>
      )}
      <StepTable steps={combo.steps} current={playing?.current} />
    </div>
  ) : (
    <div className={styles.panelMessage}>
      <h2 className={styles.heading}>This layout has no combo yet</h2>
      <p className={styles.quiet}>Assign one to play it on the layout. A layout also works without one.</p>
      <Button kind="other" onClick={() => setAsking('combo')}>
        Choose a combo
      </Button>
    </div>
  )

  const used = (slots: readonly ListSlot[]) =>
    slots.filter((slot) => slot.skill && slot.placed).length
  const notShown = [...(layout?.cooldownSlots ?? []), ...(layout?.quickSlots ?? [])].flatMap(
    ({ name, skill, placed }) => (skill && !placed ? [{ name, skill: skill.code }] : []),
  )

  const listEditing = unlocked && {
    selected: allSelected.map(({ name }) => name),
    onPress: (name: string) => {
      if (isShown(name)) setSelectedNames([name])
      setChoosing(name)
    },
    onPressKey: (name: string) => {
      if (isShown(name)) setSelectedNames([name])
      setSettingKey(name)
    },
  }

  const layoutTab = layout ? (
    <>
      <div className={styles.layoutHead}>
        <div>
          <h2 className={styles.layoutName}>{layout.name}</h2>
          <p className={styles.quiet}>
            {plural(used(layout.cooldownSlots), 'cooldown slot')},{' '}
            {plural(used(layout.quickSlots), 'quick slot')}
          </p>
          {/* Keeps its room on a layout that can change, so nothing moves under it. */}
          {(own || notShown.length > 0) && (
            <p className={styles.notShown}>
              {notShown.length > 0 && (
                <WarningLine>
                  {notShown.length === 1
                    ? '1 more slot has a skill but is'
                    : `${notShown.length} more slots have a skill but are`}{' '}
                  not shown on the layout
                </WarningLine>
              )}
            </p>
          )}
        </div>
        <span className={styles.buttons}>
          <span className={styles.phoneOnly}>
            <Button kind="other" onClick={openFullScreen}>
              View full screen
            </Button>
          </span>
          <Button kind="other" onClick={() => setAsking('layout')}>
            <StableLabel options={CHANGE_LABELS} value="Change layout" />
          </Button>
        </span>
      </div>
      {layout.duplicates.map(({ name, slots }) => (
        <div key={name} className={styles.duplicate}>
          <Message
            kind="problem"
            title={`${name} is in cooldown slots ${listed(slots)}.`}
          >
            You can save this layout, but not apply it.{' '}
            {slots.length === 2
              ? 'Choose another skill for one of them, or remove it.'
              : 'Choose other skills for all but one of them, or remove them.'}
          </Message>
        </div>
      ))}
      <SlotList title="Cooldown slots" slots={layout.cooldownSlots} editing={listEditing} />
      <SlotList
        title="Quick slots"
        slots={layout.quickSlots}
        editing={listEditing}
        // The keys can only change while the layout is unlocked (decision 0037).
        action={
          unlocked && (
            <Button kind="other" onClick={() => setImporting(true)}>
              Import my keybinds
            </Button>
          )
        }
      />
    </>
  ) : (
    <div className={styles.panelMessage}>{noLayout}</div>
  )

  const edit = saving.task?.kind === 'edit'
  // Saving the layout's changes comes before Edit, also after Lock.
  const layoutFirst = unlocked !== undefined || own?.changed === true

  return (
    <>
      <PageHeader
        title={title}
        emblem={<Emblem {...emblem} />}
        actions={
          <>
            <Button kind="other" onClick={() => setAsking('share')}>
              Share
            </Button>
            {combo && (
              <Button
                kind="other"
                onClick={() => (builder.unsaved() ? setAsking('builder') : builder.onOpen())}
              >
                Open in combo builder
              </Button>
            )}
            {layout &&
              apply &&
              (apply.cannot ? (
                <Button kind="unavailable">Apply layout</Button>
              ) : (
                <Button
                  kind="other"
                  onClick={() => {
                    setApplied(undefined)
                    setAsking('apply')
                  }}
                >
                  Apply layout
                </Button>
              ))}
            <Button
              kind="main"
              onClick={
                layoutFirst
                  ? saveChanges
                  : saving.task
                    ? () => setAsking('save')
                    : saving.onOpenSaved
              }
            >
              {edit ? (
                <StableLabel
                  options={['Edit', 'Save changes', 'Saved']}
                  value={
                    !layoutFirst ? 'Edit' : justSaved && !own?.changed ? 'Saved' : 'Save changes'
                  }
                />
              ) : (
                <StableLabel options={['Save', 'Saved']} value={saving.task ? 'Save' : 'Saved'} />
              )}
            </Button>
          </>
        }
        back={
          <a className={styles.back} href={back.href}>
            {back.label}
          </a>
        }
        details={details}
      />
      <main className={styles.page}>
        {notSaved && (
          <div className={styles.notSaved}>
            <NotSavedMessage reason={notSaved} />
          </div>
        )}
        {applied && (
          <div className={styles.notSaved}>
            <Message
              kind="information"
              title={applied.title}
              action={
                <Button kind="minor" onClick={() => setApplied(undefined)}>
                  Close
                </Button>
              }
            >
              {applied.text}
            </Message>
          </div>
        )}
        <div className={styles.layout}>
          {viewProps ? <LayoutView {...viewProps} editing={viewEditing} /> : (
            <div className={styles.placeholder}>{noLayout}</div>
          )}
          <PlayBar play={playControls} layout={layoutControls} />
        </div>
        <Tabs
          label="Details"
          defaultTab={tab}
          onChange={(id) => onTabChange(id as ComboPageTab)}
          tabs={[
            { id: 'combo', label: 'Combo', content: comboTab },
            { id: 'layout', label: 'Layout', content: layoutTab },
          ]}
        />
      </main>
      {fullScreen && layout && viewProps && (
        <FullScreen
          label={`${layout.name}, full screen`}
          onClose={() => setFullScreen(undefined)}
          view={
            <LayoutView
              {...viewProps}
              view={fullScreen.view}
              fill
              onViewChange={(next) => setFullScreen({ view: next })}
            />
          }
          bar={
            <PlayBar
              play={playControls}
              layout={
                layoutControls && {
                  ...layoutControls,
                  onResetView: () => setFullScreen({ view: null }),
                  onShowWholeScreen: () => setFullScreen({ view: 'whole screen' }),
                }
              }
              onClose={() => setFullScreen(undefined)}
            />
          }
        />
      )}
      {choosing && unlocked && layout && (
        <SkillDialog
          slot={choosing}
          slots={layout.slots}
          notShown={notShown}
          skills={layout.skills}
          onReadAgain={layout.onReadSkills}
          onChoose={(code) => {
            change(setSkill(unlocked.slots, choosing, code))
            setChoosing(undefined)
          }}
          // One dialog at a time.
          onChangeSlot={() => {
            setChoosing(undefined)
            setChangingSlot(choosing)
          }}
          onShow={isShown(choosing) ? undefined : () => show(choosing)}
          onRemove={() => remove(choosing)}
          onClose={() => setChoosing(undefined)}
        />
      )}
      {changingSlot && unlocked && layout && (
        <ChangeSlotDialog
          slot={changingSlot}
          quickSlots={layout.quickSlots}
          cooldownSlots={layout.cooldownSlots}
          onMove={(to) => {
            change(changeSlotNumber(unlocked.slots, changingSlot, to))
            // Its place goes with it: one that was not shown is still not.
            setSelectedNames(isShown(changingSlot) ? [to] : [])
            setChangingSlot(undefined)
          }}
          onClose={() => setChangingSlot(undefined)}
        />
      )}
      {writing && unlocked && layout && selected?.skill && (
        <SkillTextDialog
          skill={selected.skillName ?? selected.skill}
          layout={layout.name}
          text={layout.texts[selected.name]}
          onUse={(text) => {
            change(setText(unlocked.slots, selected.skill!, text))
            // So the user sees what they chose.
            showTexts(true)
            setWriting(false)
          }}
          onClose={() => setWriting(false)}
        />
      )}
      {settingKey && unlocked && layout && (
        <ConnectedKeyDialog
          characters={keyCharacters}
          layout={{ class: className, spec }}
          slot={slotNumber(settingKey)}
          keys={unlocked.slots.keys ?? {}}
          skillNames={Object.fromEntries(
            layout.quickSlots.map(({ name, skill }) => [slotNumber(name), skill?.name]),
          )}
          keyboard={keyboard}
          onUse={(key) => {
            change(setKey(unlocked.slots, settingKey, key))
            setSettingKey(undefined)
          }}
          onClose={() => setSettingKey(undefined)}
        />
      )}
      {importing && unlocked && layout && (
        <ConnectedImportDialog
          characters={keyCharacters}
          layout={{ class: className, spec }}
          slots={unlocked.slots}
          skills={Object.fromEntries(
            layout.quickSlots.map(({ name, skill }) => [slotNumber(name), skill]),
          )}
          onImport={(keys) => {
            change(importKeys(unlocked.slots, keys))
            setImporting(false)
          }}
          onClose={() => setImporting(false)}
        />
      )}
      {asking === 'unlock' && layout && editing?.kind === 'ready-made' && (
        <SaveDialog
          task={{
            kind: 'unlock',
            item: 'layout',
            name: layout.name,
            class: layout.class,
            shared: editing.shared,
          }}
          characters={editing.characters}
          onSave={(values) => {
            const refused = editing.onSaveCopy(values)
            if (!refused) unlock()
            return refused
          }}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'share' && <ShareDialog {...share} onClose={() => setAsking(undefined)} />}
      {asking === 'apply' && layout && apply && (
        <ConnectedApply
          target={{ layout: layout.name, facts: apply.facts }}
          item={{ class: className, spec, characterIds: apply.characterIds }}
          folder={apply.folder}
          applying={{ ...apply, startSpacing: () => spacing }}
          characters={apply.characters}
          onApplied={(message) => {
            setApplied(message)
            setAsking(undefined)
          }}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'combo' && (
        <ChangeDialog
          kind="combo"
          of={layout?.name}
          class={className}
          items={pageChange.combo.items()}
          onUse={closing(pageChange.combo.onUse)}
          onUnassign={pageChange.combo.onUnassign}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'layout' && (
        <ChangeDialog
          kind="layout"
          of={combo?.name}
          class={className}
          items={pageChange.layout.items()}
          onUse={closing(pageChange.layout.onUse)}
          onUnassign={
            pageChange.layout.onUnassign &&
            ((item) => {
              const refused = pageChange.layout.onUnassign!(item)
              // Another layout takes its place, locked and with every slot in view.
              if (!refused && item.onScreen) {
                lock()
                setView(null)
              }
              return refused
            })
          }
          onShowOnCard={pageChange.layout.onShowOnCard}
          onNewLayout={() => askNewLayout(true)}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'screenshot' && (
        <ScreenshotDialog
          current={screenshot.current}
          screenshots={screenshot.screenshots}
          automatic={screenshot.automatic}
          resolution={screenshot.resolution}
          onUse={screenshot.onUse}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'new layout' && (
        <SaveDialog
          task={{ kind: 'new layout here', combo: combo?.name, class: className }}
          characters={pageChange.characters}
          onSave={(values) => {
            const refused = pageChange.onNewLayout(values)
            if (!refused) fromList.current = false
            return refused
          }}
          onClose={() => setAsking(fromList.current ? 'layout' : undefined)}
        />
      )}
      {leaving && layout && (
        <Dialog
          title="Discard your changes?"
          details={`The changes to "${layout.name}" are not saved.`}
          action="Discard"
          onAction={leaving.onDiscard}
          onClose={leaving.onStay}
        >
          {leaving.refused && <NotSavedMessage reason={leaving.refused} />}
        </Dialog>
      )}
      {asking === 'builder' && combo && (
        <Dialog
          title="Replace the combo you are building?"
          details={`The combo in the combo builder has changes that are not saved. Opening "${combo.name}" replaces it.`}
          action="Replace"
          onAction={() => {
            setAsking(undefined)
            builder.onOpen()
          }}
          onClose={() => setAsking(undefined)}
        />
      )}
      {asking === 'save' && saving.task && (
        <SaveDialog
          task={saving.task}
          characters={saving.characters}
          onSave={saving.onSave}
          onClose={() => setAsking(undefined)}
        />
      )}
    </>
  )
}
