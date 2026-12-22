import { ArrowArcLeftIcon, ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { CheckList } from '../../components/CheckList/CheckList.tsx'
import { ComboFigures, type Figures } from '../../components/ComboFigures/ComboFigures.tsx'
import { ComboStrip, type StripDrag } from '../../components/ComboStrip/ComboStrip.tsx'
import { Dialog } from '../../components/Dialog/Dialog.tsx'
import { EffectsUp, type EffectUp } from '../../components/EffectsUp/EffectsUp.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PickList } from '../../components/PickList/PickList.tsx'
import { SelectField } from '../../components/SelectField/SelectField.tsx'
import { SelectedSkillBar } from '../../components/SelectedSkillBar/SelectedSkillBar.tsx'
import { TextField } from '../../components/TextField/TextField.tsx'
import { Toggle } from '../../components/Toggle/Toggle.tsx'
import { emptyBuilder, type KeptBuilder } from '../../data/builderKept.ts'
import {
  breakMessage,
  builderChecks,
  effectName,
  pickListRows,
  researchedSkills,
  restartStep,
  stepText,
  stripSteps,
  waitMessage,
  type BuilderSkills,
} from '../../data/builderView.ts'
import { CLASS_SPECS, type ClassSpec } from '../../data/classes.ts'
import {
  addSkills,
  matchesSearch,
  moveSkill,
  placeWaits,
  removeSkill,
  removeWait,
  scoreBuilding,
  skillPicks,
  stringPicks,
  withoutWaits,
  type BuildStep,
  type Pick as Entry,
} from '../../data/comboBuilder.ts'
import { methodData, type MethodOptions } from '../../data/dpsMethod.ts'
import { sourceFor, type ComboSource } from '../../data/researchData.ts'
import { classSkills, loadSkillTable, type SkillTable } from '../../data/skillVersions.ts'
import styles from './BuilderPage.module.scss'

/** What Undo brings back (decision 0040, point 3). */
type Snapshot = Pick<KeptBuilder, 'steps' | 'loop' | 'waits'>

export type BuilderPageProps = {
  /** The combo as it was kept in this browser, or an empty one. */
  initial: KeptBuilder
  /** Called after every change, to keep the combo in this browser. */
  onKeep: (kept: KeptBuilder) => void
  /** Where the classes with research are. */
  sources?: readonly ComboSource[]
  /** The table of every skill, for a class without research. */
  loadTable?: () => Promise<SkillTable>
}

const classValue = (of: ClassSpec) => `${of.class}|${of.spec}`
const className = (of: ClassSpec) => `${of.class}, ${of.spec}`
const NO_STEPS: readonly BuildStep[] = []
const CLASS_OPTIONS = CLASS_SPECS.map((of) => ({ value: classValue(of), label: className(of) }))

/** "+7% damage" from a bonus of 0.07. */
const bonusText = (bonus: number) => `+${Math.round(bonus * 100)}% damage`

/**
 * The combo builder (decisions 0016, 0039 and 0040; mocks 5, 20 to 22 and
 * 60 to 68): the combo with its figures and its checks, the strings and
 * skills that can be added, Undo and Reset combo. Every figure and every
 * rule comes from `comboBuilder.ts`; this page only keeps the state.
 */
export function BuilderPage({
  initial,
  onKeep,
  sources,
  loadTable = loadSkillTable,
}: BuilderPageProps) {
  const [kept, setKept] = useState(initial)
  const [history, setHistory] = useState<readonly Snapshot[]>([])
  const [selected, setSelected] = useState<number>()
  const [notice, setNotice] = useState<{ title: string; text: string }>()
  const [status, setStatus] = useState('')
  const [asking, setAsking] = useState<ClassSpec>()
  const [search, setSearch] = useState('')
  const [drag, setDrag] = useState<{ state: StripDrag; from?: number }>({ state: 'none' })
  const [table, setTable] = useState<SkillTable>()
  const removeRef = useRef<HTMLSpanElement>(null)
  const saveReasonId = useId()

  const source = sourceFor(kept.class, kept.spec, sources)
  const researched = source.folder !== ''
  const data = useMemo(
    () => (source.skillData ? methodData(source.skillData, source.file.skills) : undefined),
    [source.skillData, source.file.skills],
  )

  // The table is large: it is loaded only for a class without research.
  useEffect(() => {
    if (researched || table) return
    let gone = false
    void loadTable().then((loaded) => {
      if (!gone) setTable(loaded)
    })
    return () => {
      gone = true
    }
  }, [researched, table, loadTable])

  const tableSkills = useMemo(
    () => (!researched && table ? classSkills(table, kept.class, kept.spec) : undefined),
    [researched, table, kept.class, kept.spec],
  )

  const skills: BuilderSkills | undefined = useMemo(() => {
    if (researched) return researchedSkills(source, data)
    if (!tableSkills) return undefined
    const names = new Map(tableSkills.map((entry) => [String(entry.no), entry.name]))
    return { source, nameOf: (code) => names.get(code) ?? code, iconOf: () => undefined }
  }, [researched, source, data, tableSkills])

  const strings: readonly Entry[] = useMemo(
    () => (researched ? stringPicks(source.file) : []),
    [researched, source.file],
  )
  const singles: readonly Entry[] | undefined = useMemo(() => {
    if (researched) return skillPicks(source.file, data)
    return tableSkills?.map((entry) => ({
      id: String(entry.no),
      kind: 'skill' as const,
      name: entry.name,
      skills: [String(entry.no)],
    }))
  }, [researched, source.file, data, tableSkills])

  // A kept step the table does not have starts an empty combo.
  const unknown = useMemo(() => {
    if (!tableSkills) return false
    const known = new Set(tableSkills.map((entry) => String(entry.no)))
    return kept.steps.some(({ skill }) => !known.has(skill))
  }, [tableSkills, kept.steps])
  const steps = unknown ? NO_STEPS : kept.steps

  useEffect(() => onKeep({ ...kept, steps }), [kept, steps, onKeep])

  const optionsFor = (loop: boolean): MethodOptions => {
    if (loop) return { bonus: kept.bonus }
    const effectsUp: Record<string, number> = {}
    for (const [code, effect] of Object.entries(kept.effectsUp)) {
      const seconds = Number(effect.seconds)
      if (effect.up && effect.seconds.trim() !== '' && seconds > 0) effectsUp[code] = seconds
    }
    return { bonus: kept.bonus, effectsUp }
  }
  const options = optionsFor(kept.loop)
  const result =
    data && steps.length > 0 ? scoreBuilding(steps, kept.loop, data, options) : undefined
  const nameOf = (code: string) => skills?.nameOf(code) ?? code

  /**
   * One change of the combo, which Undo takes back. With "Allow waits" on,
   * the waits are written after it, unless it removed one.
   */
  function change(next: Snapshot, said: string, select?: number, place = true) {
    let placed = next.steps
    if (place && next.waits && data) {
      placed = placeWaits(next.steps, next.loop, data, optionsFor(next.loop))
    }
    setHistory((now) => [...now, { steps, loop: kept.loop, waits: kept.waits }])
    setKept((now) => ({ ...now, ...next, steps: placed }))
    setSelected(select)
    // The first wait the builder wrote for this change (mock 63).
    const at = placed.findIndex((step, i) => step.wait && !next.steps[i]?.wait)
    if (at >= 0 && data) {
      const scored = scoreBuilding(placed, next.loop, data, optionsFor(next.loop))
      const written = waitMessage(at + 1, scored.steps[at].wait ?? 0)
      // On a loop's first step with a time it is the wait back to the start.
      const message =
        at === restartStep(scored, next.loop)
          ? { ...written, title: 'A wait was added before the loop starts again.' }
          : written
      setNotice(message)
      setStatus(`${said}. ${message.title}`)
    } else {
      setNotice(undefined)
      setStatus(said)
    }
  }

  const snapshot = (changed: Partial<Snapshot>): Snapshot => ({
    steps,
    loop: kept.loop,
    waits: kept.waits,
    ...changed,
  })

  function add(id: string) {
    const pick = [...strings, ...(singles ?? [])].find((one) => one.id === id)
    if (!pick) return
    change(snapshot({ steps: addSkills(steps, pick.skills) }), `${pick.name} added`, selected)
  }

  function move(from: number, to: number) {
    if (to < 0 || to >= steps.length || from === to) return
    const name = nameOf(steps[from].skill)
    change(snapshot({ steps: moveSkill(steps, from, to) }), `${name} moved to step ${to + 1}`, to)
  }

  function remove(at: number) {
    const name = nameOf(steps[at].skill)
    change(snapshot({ steps: removeSkill(steps, at) }), `${name} removed`)
  }

  function undo() {
    const last = history.at(-1)
    if (!last) return
    setHistory((now) => now.slice(0, -1))
    setKept((now) => ({ ...now, ...last }))
    setSelected(undefined)
    setNotice(undefined)
    setStatus('Last change taken back')
  }

  function chooseClass(value: string) {
    const of = CLASS_SPECS.find((one) => classValue(one) === value)
    if (!of || classValue(of) === classValue(kept)) return
    if (steps.length > 0) setAsking(of)
    else switchClass(of)
  }

  // A class change empties the combo and what Undo remembers (decision 0040, point 4).
  function switchClass(of: ClassSpec) {
    setKept((now) => ({ ...emptyBuilder(of), loop: now.loop, bonus: now.bonus }))
    setHistory([])
    setSelected(undefined)
    setNotice(undefined)
    setSearch('')
    setStatus(`Class changed to ${className(of)}`)
  }

  const figures: Figures = result
    ? {
        dps: result.dps,
        duration: result.duration,
        damage: result.damage,
        timed: result.timed,
        skills: steps.length,
        counted: result.break ? result.counted : undefined,
      }
    : { timed: false, skills: steps.length }

  const message = result && skills && breakMessage(result, kept.waits, skills)
  const shown = message ?? notice

  const building = { steps, loop: kept.loop, waits: kept.waits }
  const rowsOf = (picks: readonly Entry[]) =>
    skills
      ? pickListRows(
          building,
          picks.filter((pick) => matchesSearch(pick, search, nameOf)),
          skills,
          options,
        )
      : []
  const stringRows = rowsOf(strings)
  const singleRows = singles ? rowsOf(singles) : []

  const saveReason =
    steps.length === 0
      ? 'Add a skill first.'
      : result?.break
        ? 'Some skills are not counted.'
        : kept.loop && result?.loopProblem
          ? 'The loop cannot start again.'
          : 'Saving comes in a later version.'

  const effects: EffectUp[] = (data?.skillData.effects ?? []).map((effect) => {
    const up = kept.effectsUp[effect.code]
    return {
      code: effect.code,
      name: effectName(effect.name),
      bonus: bonusText(effect.bonus),
      up: up?.up ?? false,
      seconds: up?.seconds ?? String(effect.seconds),
    }
  })

  // While a skill is dragged the bar shows that skill, selected or not (mock 20).
  const shownAt = drag.state !== 'none' && drag.from !== undefined ? drag.from : selected
  const shownStep = shownAt !== undefined ? steps[shownAt] : undefined
  // The wait back to the start of a loop is drawn at the end but kept on
  // the loop's first step with a time (mock 61).
  const shownText = (at: number) => {
    const text = stepText(at, result, skills!)
    const restart = at === restartStep(result, kept.loop) ? result?.steps[at]?.wait : undefined
    return restart ? `${text}. Waits ${restart.toFixed(1)} s for the restart` : text
  }
  // A combo with a time for no step shows the number of skills only
  // (decision 0039, point 7). The empty combo is drawn as mock 60.
  const timed = data !== undefined && (steps.length === 0 || (result?.untimed ?? 0) < steps.length)

  return (
    <>
      <PageHeader
        title="Combo builder"
        emblem={
          <span className={styles.emblem}>
            <Emblem symbol="builder" />
          </span>
        }
        actions={
          <>
            {history.length > 0 ? (
              <Button kind="other" onClick={undo}>
                <ArrowArcLeftIcon weight="bold" aria-hidden />
                Undo
              </Button>
            ) : (
              <Button kind="unavailable">
                <ArrowArcLeftIcon weight="bold" aria-hidden />
                Undo
              </Button>
            )}
            {steps.length > 0 ? (
              <Button
                kind="other"
                onClick={() => change(snapshot({ steps: [] }), 'Combo emptied', undefined, false)}
              >
                <ArrowCounterClockwiseIcon weight="bold" aria-hidden />
                Reset combo
              </Button>
            ) : (
              <Button kind="unavailable">
                <ArrowCounterClockwiseIcon weight="bold" aria-hidden />
                Reset combo
              </Button>
            )}
            <Button kind="unavailable" aria-describedby={saveReasonId}>
              Save combo
            </Button>
          </>
        }
        fields={
          <SelectField
            label="Class"
            beside
            fill
            options={CLASS_OPTIONS}
            value={classValue(kept)}
            onChange={chooseClass}
          />
        }
      />
      <main className={styles.page}>
        <section aria-label="Your combo" className={styles.combo}>
          <div className={styles.top}>
            <ComboFigures figures={figures} />
            <div className={styles.switches}>
              <Toggle
                label="Loop"
                checked={kept.loop}
                onChange={(loop) => change(snapshot({ loop }), loop ? 'Loop on' : 'Loop off', selected)}
              />
              {timed && (
                <Toggle
                  label="Allow waits"
                  checked={kept.waits}
                  onChange={(waits) =>
                    change(
                      snapshot({ waits, steps: waits ? steps : withoutWaits(steps) }),
                      waits ? 'Waits allowed' : 'Waits off: every wait removed',
                      selected,
                    )
                  }
                />
              )}
            </div>
          </div>
          <SelectedSkillBar
            title={
              shownStep && shownAt !== undefined
                ? `${shownAt + 1}. ${nameOf(shownStep.skill)}`
                : undefined
            }
            text={shownStep && shownAt !== undefined && skills ? shownText(shownAt) : undefined}
            canEarlier={shownAt !== undefined && shownAt > 0}
            canLater={shownAt !== undefined && shownAt < steps.length - 1}
            onEarlier={() => selected !== undefined && move(selected, selected - 1)}
            onLater={() => selected !== undefined && move(selected, selected + 1)}
            onRemove={() => selected !== undefined && remove(selected)}
            drop={
              drag.state === 'none' ? undefined : drag.state === 'over-remove' ? 'over' : 'ready'
            }
            removeRef={removeRef}
          />
          <ComboStrip
            steps={skills ? stripSteps(steps, result, skills) : []}
            loop={kept.loop}
            selected={selected}
            onSelect={setSelected}
            onMove={move}
            onRemove={remove}
            onRemoveWait={(at) =>
              change(
                snapshot({ steps: removeWait(steps, at) }),
                'Wait removed',
                selected,
                false,
              )
            }
            removeTarget={removeRef}
            onDragChange={(state, from) => setDrag({ state, from })}
          />
          {shown && (
            <p className={message ? `${styles.message} ${styles.problem}` : styles.message}>
              <strong>{shown.title}</strong> {shown.text}
            </p>
          )}
        </section>
        <div className={styles.columns}>
          <div className={styles.lists}>
            <div className={styles.search}>
              <TextField
                label={researched ? 'Search strings and skills' : 'Search skills'}
                value={search}
                onChange={setSearch}
              />
            </div>
            {!skills ? (
              <p className={styles.loading}>Loading the skills of {className(kept)}…</p>
            ) : (
              <>
                {researched && (
                  <>
                    <h2 className={styles.heading}>Strings</h2>
                    <Rows label="Strings" rows={stringRows} onAdd={add} />
                  </>
                )}
                <h2 className={styles.heading}>{researched ? 'Single skills' : 'Skills'}</h2>
                <Rows
                  label={researched ? 'Single skills' : 'Skills'}
                  rows={singleRows}
                  onAdd={add}
                />
              </>
            )}
          </div>
          {timed && (
            <aside aria-label="Buffs and checks" className={styles.side}>
              <h2 className={styles.heading}>Buffs</h2>
              <Toggle
                label="Buff damage bonus"
                help="Skills hit harder while a buff is up. These values are estimates, not measured in game."
                checked={kept.bonus}
                onChange={(bonus) => setKept((now) => ({ ...now, bonus }))}
              />
              <EffectsUp
                effects={effects}
                unavailable={kept.loop}
                onChange={(code, up, seconds) =>
                  setKept((now) => ({
                    ...now,
                    effectsUp: { ...now.effectsUp, [code]: { up, seconds } },
                  }))
                }
              />
              <h2 className={styles.heading}>Checks</h2>
              <CheckList
                checks={
                  result && skills
                    ? builderChecks(result, steps, kept.loop, skills)
                    : [{ title: 'Nothing to check yet', text: 'Add a skill to see its timing and buffs.' }]
                }
              />
            </aside>
          )}
        </div>
        <span id={saveReasonId} className={styles.readerOnly}>
          {saveReason}
        </span>
        <p role="status" className={styles.readerOnly}>
          {status}
        </p>
      </main>
      {asking && (
        <Dialog
          title="Replace the combo you are building?"
          details={`Changing the class to ${className(asking)} empties it. Undo cannot bring it back.`}
          action="Change class"
          onAction={() => {
            switchClass(asking)
            setAsking(undefined)
          }}
          onClose={() => setAsking(undefined)}
        />
      )}
    </>
  )
}

/** A list of the lists, or what the search found none of. */
function Rows({
  label,
  rows,
  onAdd,
}: {
  label: string
  rows: Parameters<typeof PickList>[0]['rows']
  onAdd: (id: string) => void
}) {
  if (rows.length === 0) return <p className={styles.none}>None has that name.</p>
  return <PickList label={label} rows={rows} onAdd={onAdd} />
}

