import { useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ComboFigures, type Figures } from '../../components/ComboFigures/ComboFigures.tsx'
import { DamageChart, type ChartStep } from '../../components/DamageChart/DamageChart.tsx'
import { Emblem, type EmblemProps } from '../../components/Emblem/Emblem.tsx'
import { FullScreen } from '../../components/FullScreen/FullScreen.tsx'
import type { MiniatureView } from '../../components/LayoutMiniature/LayoutMiniature.tsx'
import {
  LayoutView,
  type Spacing,
  type ViewSlot,
} from '../../components/LayoutView/LayoutView.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PlayBar, type LayoutControls, type PlayControls } from '../../components/PlayBar/PlayBar.tsx'
import { usePlayClock } from '../../components/PlayBar/usePlayClock.ts'
import type { NotSavedReason } from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import {
  SaveDialog,
  type SaveCharacter,
  type SaveTask,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SlotList, type ListSlot } from '../../components/SlotList/SlotList.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { StepTable, type ComboStep } from '../../components/StepTable/StepTable.tsx'
import { Tabs } from '../../components/Tabs/Tabs.tsx'
import { playAt } from '../../data/comboPage.ts'
import styles from './ComboPage.module.scss'

/** The combo shown on the page, with its steps and figures. */
export type PageCombo = {
  name: string
  /** The paragraph under the figures; none when the combo has none. */
  about?: string
  steps: readonly ComboStep[]
  figures: Figures
}

/** The layout shown on the page. */
export type PageLayout = {
  name: string
  slots: readonly ViewSlot[]
  /** C1 to C20. */
  cooldownSlots: readonly ListSlot[]
  /** Q1 to Q20. */
  quickSlots: readonly ListSlot[]
}

/** What the page shows of one combo or layout, from the data. */
export type ComboPageData = {
  title: string
  /** The class it is for, such as "Ninja". */
  class: string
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

export type ComboPageProps = ComboPageData & {
  /** Browse or the Library, with the filters it had. */
  back: { href: string; label: string }
  saving: PageSaving
  tab: ComboPageTab
  onTabChange: (tab: ComboPageTab) => void
  /** Seconds into the combo when the page opens. Default 0. */
  startTime?: number
}

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}

/** Whether the chart can be drawn: every step has a time and damage. */
function chartSteps(steps: readonly ComboStep[]): ChartStep[] | undefined {
  return steps.every((step) => step.seconds !== undefined && step.damage !== undefined)
    ? (steps as ChartStep[])
    : undefined
}

/**
 * The combo and layout page (decision 0013; mocks 2, 3, 13, 16, 25 and 36),
 * read-only but for saving: the layout with every slot and its bar of controls, then the
 * Combo and Layout tabs. On a phone, only the tabs; the layout opens on the
 * full screen. It takes its data from outside and keeps only what is shown:
 * the play clock, spacing, grid, view and full screen.
 */
export function ComboPage({
  title,
  details,
  emblem,
  combo,
  layout,
  back,
  saving,
  tab,
  onTabChange,
  startTime = 0,
}: ComboPageProps) {
  const clock = usePlayClock(combo?.figures.duration, startTime)
  const [spacing, setSpacing] = useState<Spacing>({ rows: 0, columns: 0 })
  const [grid, setGrid] = useState(false)
  const [view, setView] = useState<MiniatureView | null>(null)
  const [fullScreen, setFullScreen] = useState(false)
  const [asking, setAsking] = useState(false)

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
        onSpacingChange: setSpacing,
        grid,
        onGridChange: setGrid,
        onResetView: () => setView(null),
        onFullScreen: () => setFullScreen(true),
      }
    : undefined

  const layoutView = layout && (
    <LayoutView
      label={layout.name}
      slots={layout.slots}
      spacing={spacing}
      grid={grid}
      play={playing?.slots}
      view={view}
      onViewChange={setView}
    />
  )

  const noLayout = (
    <div className={styles.message}>
      <p>This combo has no layout yet.</p>
      <div className={styles.buttons}>
        <Button kind="unavailable">Choose a layout</Button>
        <Button kind="unavailable">New layout</Button>
      </div>
    </div>
  )

  const comboTab = combo ? (
    <div className={styles.stack}>
      <div className={styles.figuresRow}>
        <ComboFigures figures={combo.figures} />
        <Button kind="unavailable">Change combo</Button>
      </div>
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
      <Button kind="unavailable">Choose a combo</Button>
    </div>
  )

  const used = (slots: readonly ListSlot[]) => slots.filter((slot) => slot.skill).length

  const layoutTab = layout ? (
    <>
      <div className={styles.layoutHead}>
        <div>
          <h2 className={styles.layoutName}>{layout.name}</h2>
          <p className={styles.quiet}>
            {plural(used(layout.cooldownSlots), 'cooldown slot')},{' '}
            {plural(used(layout.quickSlots), 'quick slot')}
          </p>
        </div>
        <span className={styles.buttons}>
          <span className={styles.phoneOnly}>
            <Button kind="other" onClick={() => setFullScreen(true)}>
              View full screen
            </Button>
          </span>
          <Button kind="unavailable">Change layout</Button>
        </span>
      </div>
      <SlotList title="Cooldown slots" slots={layout.cooldownSlots} />
      <SlotList
        title="Quick slots"
        slots={layout.quickSlots}
        action={<Button kind="unavailable">Import my keybinds</Button>}
      />
    </>
  ) : (
    <div className={styles.panelMessage}>{noLayout}</div>
  )

  return (
    <>
      <PageHeader
        title={title}
        emblem={<Emblem {...emblem} />}
        actions={
          <>
            <Button kind="unavailable">Share (later)</Button>
            <Button kind="unavailable">Open in combo builder</Button>
            <Button
              kind="main"
              onClick={saving.task ? () => setAsking(true) : saving.onOpenSaved}
            >
              {saving.task?.kind === 'edit' ? (
                'Edit'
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
        <div className={styles.layout}>
          {layoutView ?? <div className={styles.placeholder}>{noLayout}</div>}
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
      {fullScreen && layout && (
        <FullScreen
          label={`${layout.name}, full screen`}
          onClose={() => setFullScreen(false)}
          view={layoutView}
          bar={
            <PlayBar
              play={playControls}
              layout={layoutControls}
              onClose={() => setFullScreen(false)}
            />
          }
        />
      )}
      {asking && saving.task && (
        <SaveDialog
          task={saving.task}
          characters={saving.characters}
          onSave={saving.onSave}
          onClose={() => setAsking(false)}
        />
      )}
    </>
  )
}
