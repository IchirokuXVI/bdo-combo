import { ArrowArcLeftIcon, ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import { useCallback, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { Button } from '../../components/Button/Button.tsx'
import { ClassField } from '../../components/ClassField/ClassField.tsx'
import { CheckList } from '../../components/CheckList/CheckList.tsx'
import { ComboFigures, type Figures } from '../../components/ComboFigures/ComboFigures.tsx'
import { ComboStrip, type StripDrag } from '../../components/ComboStrip/ComboStrip.tsx'
import { ComboTimeline } from '../../components/ComboTimeline/ComboTimeline.tsx'
import { Dialog } from '../../components/Dialog/Dialog.tsx'
import { Disclosure } from '../../components/Disclosure/Disclosure.tsx'
import { EffectsUp, type EffectUp } from '../../components/EffectsUp/EffectsUp.tsx'
import { Emblem } from '../../components/Emblem/Emblem.tsx'
import {
  NotSavedMessage,
  type NotSavedReason,
} from '../../components/NotSavedMessage/NotSavedMessage.tsx'
import { Message } from '../../components/Message/Message.tsx'
import { PageHeader } from '../../components/PageHeader/PageHeader.tsx'
import { PickList } from '../../components/PickList/PickList.tsx'
import {
  SaveDialog,
  type SaveCharacter,
  type SaveValues,
} from '../../components/SaveDialog/SaveDialog.tsx'
import { SelectedSkillBar } from '../../components/SelectedSkillBar/SelectedSkillBar.tsx'
import { SkillIcon } from '../../components/SkillIcon/SkillIcon.tsx'
import type { StatsDialogProps } from '../../components/StatsDialog/StatsDialog.tsx'
import type { StatsCombo } from '../../components/StatsDialog/StatsForm.tsx'
import { StableLabel } from '../../components/StableLabel/StableLabel.tsx'
import { Suggestions, type SuggestionsState } from '../../components/Suggestions/Suggestions.tsx'
import { Tabs } from '../../components/Tabs/Tabs.tsx'
import { TextField } from '../../components/TextField/TextField.tsx'
import { Toggle } from '../../components/Toggle/Toggle.tsx'
import { emptyBuilder, type KeptBuilder } from '../../data/builderKept.ts'
import {
  DEFAULT_EXCLUSIONS,
  exclude,
  excludedSkills,
  notLearned,
  suggestAgain,
  type Exclusions,
} from '../../data/comboSearch.ts'
import { effectsOf, type MethodOptions } from '../../data/dpsMethod.ts'
import { DEFAULT_SETTINGS, type GeneratorSettings } from '../../data/generatorKept.ts'
import { SEARCH, type Generate, type Suggest } from '../../data/searchWorkers.ts'
import { excludedItem, suggestionItem } from '../../data/suggestionView.ts'
import { useGenerator } from '../../data/useGenerator.ts'
import { useSuggestions, type SuggestRequest } from '../../data/useSuggestions.ts'
import {
  breakMessage,
  buffName,
  builderChecks,
  checksWithNoData,
  notTogether,
  effectName,
  givesText,
  pickListRows,
  restartStep,
  stepText,
  stripSteps,
  waitMessage,
  type BuilderSkills,
} from '../../data/builderView.ts'
import type { ClassSpec } from '../../data/classes.ts'
import { className } from '../../data/classLine.ts'
import {
  addSequence,
  addSkills,
  buildingOptions,
  comboOf,
  hasGrey,
  keepHits,
  matchesSearch,
  cloneSkill,
  moveSkill,
  placeWaits,
  removeSkill,
  removeWait,
  saveProblem,
  scoreBuilding,
  scoreBuilt,
  setHits,
  stringPicks,
  withoutWaits,
  type BuildStep,
  type Pick as Entry,
  type SaveProblem,
  type Sequence,
} from '../../data/comboBuilder.ts'
import {
  monsterLine,
  speedMessage,
  speedsText,
  type BuilderOptions,
  type ScoredClass,
  type ScoredCombo,
} from '../../data/comboFigures.ts'
import { leftOf } from '../../data/seq.ts'
import { comboTimeline, stepEnds, type StepEnd } from '../../data/comboTimeline.ts'
import { methodDataOf } from '../../data/gameMethod.ts'
import {
  asSteps,
  hasGameSkills,
  specFolder,
  specKey,
  useGameSkills,
  withoutIgnored,
  type GameChoice,
} from '../../data/gameSkills.ts'
import { hasSetStats, type Parameters as UserParameters } from '../../data/parameters.ts'
import { sourceFor, type ComboSource } from '../../data/researchData.ts'
import { useSkillInfo } from '../../data/skillInfo.ts'
import { classSkills, loadSkillTable, type SkillTable } from '../../data/skillVersions.ts'
import styles from './BuilderPage.module.scss'
import { GeneratorTab, type GeneratorAsked } from './GeneratorTab.tsx'

/** What Undo brings back (decision 0040, point 3). */
type Snapshot = Pick<KeptBuilder, 'steps' | 'loop' | 'waits'>

/** Saving the combo, and the combo it was opened from. */
export type BuilderSaving = {
  /** Every character, for the dialog of a new combo. */
  characters: readonly SaveCharacter[]
  /**
   * The combo `from` names, when it is still there. A saved one gets "Save
   * changes"; any other combo is saved as a new one, under a ready-made
   * one's name unless the user types another.
   */
  opened: (from: string | undefined) => { name: string; saved: boolean } | undefined
  /**
   * Whether the combo differs from the one it was opened from. With steps,
   * replacing it asks first; a saved combo with no change has nothing to save.
   */
  unsaved: (built: KeptBuilder) => boolean
  /**
   * Saves the combo, with the name and characters of a new one. Returns the
   * id of the saved combo, which the builder is opened from afterwards, or
   * why it could not be saved.
   */
  onSave: (
    built: KeptBuilder,
    values?: SaveValues,
  ) => { from: string } | { notSaved: NotSavedReason }
}

/** The tabs of the builder, under the panel with the figures (mocks 147 and 195). */
export type BuilderTab = 'combo' | 'generator'

export type BuilderPageProps = {
  /** The combo as it was kept in this browser, opened from a page, or an empty one. */
  initial: KeptBuilder
  /** Called after every change, to keep the combo in this browser. */
  onKeep: (kept: KeptBuilder) => void
  saving: BuilderSaving
  /**
   * What the user set in the Stats dialog: every figure is worked out
   * with it (decision 0058, point 10). The route keeps it; a story passes
   * it from outside, never from the browser's storage.
   */
  parameters: UserParameters
  /** The Stats dialog, which the navbar opens too. */
  stats: {
    open: boolean
    onOpen: () => void
    /** Draws it, while it is open, for the class and the combo of the builder. */
    dialog: (of: ClassSpec, combo: StatsDialogProps['combo']) => ReactNode
  }
  /** The tab shown. The route takes it from the address, so the navbar's link opens it too. */
  tab: BuilderTab
  /** Called with the tab the user chooses. */
  onTab: (tab: BuilderTab) => void
  /** Whether the timeline under the combo starts open. The route keeps it in the browser. */
  timelineOpen?: boolean
  /** Called when the user opens or closes the timeline. */
  onTimeline?: (open: boolean) => void
  /** The style, the excluded skills, and whether the suggestions are open. The route keeps them. */
  settings?: GeneratorSettings
  /** Called with the settings as they are after each change. */
  onSettings?: (settings: GeneratorSettings) => void
  /** Finds what to add next: the app's workers, unless a story gives its own. */
  suggest?: Suggest
  /** Makes whole combos: the app's workers, unless a story gives its own. */
  generate?: Generate
  /** Where the ready-made combos and strings are. */
  sources?: readonly ComboSource[]
  /** The table of every skill. */
  loadTable?: () => Promise<SkillTable>
}

const NO_STEPS: readonly BuildStep[] = []
const NO_REST: Sequence = { steps: [] }
const NO_PICKS: readonly string[] = []
const NO_SKILLS: ScoredClass['skills'] = {}
const NO_CHOICES: readonly GameChoice[] = []

/** What screen readers hear of a Save that is not available (decision 0040, point 6). */
const SAVE_REASONS: Record<SaveProblem, string> = {
  empty: 'Add a skill first.',
  grey: 'Some skills are not counted.',
  loop: 'The loop cannot start again.',
}
const SAVE_LABELS = ['Save combo', 'Save changes', 'Saved']

/**
 * What the builder adds to the parameters for the combo being built: "Buff
 * damage bonus", and the effects already up, which a loop does not have.
 * What is as on a first visit is left out, so the combo is scored once for
 * the panel, the Stats dialog and the saving rule.
 */
function builderExtra(
  bonus: boolean,
  effectsUp: KeptBuilder['effectsUp'],
  loop: boolean,
): BuilderOptions {
  const extra: BuilderOptions = {}
  if (!bonus) extra.bonus = false
  if (loop) return extra
  const up: Record<string, number> = {}
  for (const [code, effect] of Object.entries(effectsUp)) {
    const seconds = Number(effect.seconds)
    if (effect.up && effect.seconds.trim() !== '' && seconds > 0) up[code] = seconds
  }
  if (Object.keys(up).length > 0) extra.effectsUp = up
  return extra
}

/**
 * The combo builder (decisions 0016, 0039, 0040 and 0058; mocks 5, 20 to
 * 22, 60 to 68, 98, 101, 103, 112, 147 to 158, 163 to 174 and 195): the panel with the combo's
 * figures, then two tabs. Combo has the steps and their checks, the strings and
 * skills that can be added; Generator makes whole combos. The Stats dialog
 * over it says what each tick adds to the combo being built. Undo, Reset combo and Save are in the header. Every figure and
 * every rule comes from `comboBuilder.ts`, worked out with the parameters;
 * this page only keeps the state.
 */
export function BuilderPage({
  initial,
  onKeep,
  saving,
  parameters,
  stats,
  tab,
  onTab,
  timelineOpen: firstOpen = false,
  onTimeline,
  settings: firstSettings = DEFAULT_SETTINGS,
  onSettings,
  suggest = SEARCH.suggest,
  generate = SEARCH.generate,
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
  const [justSaved, setJustSaved] = useState(false)
  const [timelineOpen, setTimelineOpen] = useState(firstOpen)
  // The length a skill is dragged to in the timeline, before it is let go: only the timeline shows it.
  const [tried, setTried] = useState<{ at: number; end: StepEnd }>()
  const [settings, setSettings] = useState(firstSettings)
  // Here, not in its tab: a search goes on while another tab is open.
  const generator = useGenerator<GeneratorAsked>(generate)
  // What is left of the sequence of a suggestion after its first skill was added.
  const [rest, setRest] = useState(NO_REST)
  const [naming, setNaming] = useState(false)
  const [notSaved, setNotSaved] = useState<NotSavedReason>()
  const removeRef = useRef<HTMLSpanElement>(null)
  const panelRef = useRef<HTMLElement>(null)
  // The panel stays in view on a wide window: what gets the focus must scroll
  // to under it, not behind it.
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    const root = document.documentElement
    const set = () => {
      const stays = getComputedStyle(panel).position === 'sticky'
      root.style.scrollPaddingTop = stays ? `${panel.offsetHeight}px` : ''
    }
    const watch = new ResizeObserver(set)
    watch.observe(panel)
    set()
    return () => {
      watch.disconnect()
      root.style.scrollPaddingTop = ''
    }
  }, [])
  const saveReasonId = useId()

  const looked = sourceFor(kept.class, kept.spec, sources)
  // What the tooltips of its class say, once they are fetched.
  useSkillInfo([kept.class])
  // Its times, from the game's files (decision 0049), once they are fetched.
  useGameSkills([specKey(kept)])
  // A new source comes each time: the same one is used until a file arrives.
  const { info, game } = looked
  const source = useMemo(
    () => ({ ...sourceFor(kept.class, kept.spec, sources), info, game }),
    [kept.class, kept.spec, sources, info, game],
  )
  // The class and spec of the combo: it names the class buff, the passives
  // and the add-on rows.
  const folder = specFolder(kept)
  // With the skills the user learns; where one that changes others is not picked, `scored` finds the better one.
  const learned = settings.picks[folder] ?? NO_PICKS
  const picked = methodDataOf(source, learned)

  // The table is large: it is loaded once, when the builder opens.
  useEffect(() => {
    if (table) return
    let gone = false
    void loadTable().then((loaded) => {
      if (!gone) setTable(loaded)
    })
    return () => {
      gone = true
    }
  }, [table, loadTable])

  // Without the skills the game's files ignore (decision 0056): the skill the game uses instead.
  // And without those the game plays by itself with another skill.
  const tableSkills = useMemo(
    () =>
      table
        ? asSteps(withoutIgnored(classSkills(table, kept.class, kept.spec), game), game)
        : undefined,
    [table, kept.class, kept.spec, game],
  )

  const strings: readonly Entry[] = useMemo(() => stringPicks(source.file), [source.file])
  const singles: readonly Entry[] | undefined = useMemo(
    () =>
      tableSkills?.map((entry) => ({
        id: String(entry.no),
        kind: 'skill' as const,
        name: entry.name,
        skills: [String(entry.no)],
      })),
    [tableSkills],
  )

  const codes = useMemo(() => singles?.map(({ id }) => id) ?? [], [singles])

  // A kept step the table does not have starts an empty combo. One opened
  // from a combo keeps every step: it shows what is saved.
  const unknown = useMemo(() => {
    if (!tableSkills || kept.from !== undefined) return false
    const known = new Set(tableSkills.map((entry) => String(entry.no)))
    return kept.steps.some(({ skill }) => !known.has(skill))
  }, [tableSkills, kept.steps, kept.from])
  const steps = unknown ? NO_STEPS : kept.steps

  useEffect(() => onKeep({ ...kept, steps }), [kept, steps, onKeep])

  const of: ScoredClass = useMemo(() => ({ folder, skills: NO_SKILLS }), [folder])
  const extraOf = useCallback(
    (loop: boolean) => builderExtra(kept.bonus, kept.effectsUp, loop),
    [kept.bonus, kept.effectsUp],
  )
  const extra = useMemo(() => extraOf(kept.loop), [extraOf, kept.loop])
  // With the user's parameters. When their attack speed is too fast, the
  // figures and the steps are those at the highest speed that works
  // (decision 0058, point 15).
  // The same object until something changes: the suggestions are asked for again when it does.
  const scored = useMemo(
    () =>
      picked && steps.length > 0
        ? scoreBuilt(steps, kept.loop, picked, parameters, of, extra)
        : undefined,
    [steps, kept.loop, picked, parameters, of, extra],
  )
  const data = scored?.data ?? (picked?.open ? picked.learn?.(picked.open.slice(0, 1)) : picked)
  const result = scored?.result

  const skills: BuilderSkills | undefined = useMemo(() => {
    if (!tableSkills) return undefined
    // Every skill of the table: an opened combo may hold one the lists leave out.
    const names = new Map(table?.skills.map((entry) => [String(entry.no), entry.name]))
    for (const entry of tableSkills) names.set(String(entry.no), entry.name)
    const info = source.info
    return {
      source,
      data,
      nameOf: (code) => names.get(code) ?? code,
      iconOf: (code) => info?.[code]?.iconUrl,
      infoOf: (code) => info?.[code],
    }
  }, [source, data, table, tableSkills])

  // The lists and the written waits, at the attack speed of the figures shown.
  const options = useMemo(
    () => buildingOptions(parameters, of, extra, scored),
    [parameters, of, extra, scored],
  )
  const nameOf = (code: string) => skills?.nameOf(code) ?? code

  const picks = useMemo(() => (singles ? [...strings, ...singles] : undefined), [strings, singles])
  const exclusions = settings.excluded[folder] ?? DEFAULT_EXCLUSIONS
  // Without what the picks of the generator leave out: those are not even listed as excluded.
  const suggestible = useMemo(() => {
    const out = notLearned(learned, data?.source.choices ?? [])
    return picks?.filter((pick) => !pick.skills.some((skill) => out.has(skill)))
  }, [picks, learned, data])
  // The steps after a break are grey. A last skill that cannot end a combo is so only until one follows.
  const grey = result !== undefined && hasGrey(result, steps.length)
  // Skills that cannot be learned together: like grey ones, to fix before anything is added.
  const apart = useMemo(() => (skills ? notTogether(steps, skills) : []), [steps, skills])
  // Not while Stats is open: each key would start the search again.
  const asks =
    tab === 'combo' && !stats.open && settings.suggestions && !kept.loop && !grey && apart.length === 0
  const request: SuggestRequest | undefined = useMemo(
    () =>
      asks && data && suggestible
        ? {
            of: { class: kept.class, spec: kept.spec },
            input: {
              steps,
              picks: suggestible,
              rest,
              waits: kept.waits,
              style: settings.style,
              noHits: settings.noHits,
              excluded: new Set(excludedSkills(exclusions, suggestible.map(({ id }) => id), data)),
              data,
              options,
            },
          }
        : undefined,
    [
      asks,
      data,
      suggestible,
      kept.class,
      kept.spec,
      kept.waits,
      steps,
      rest,
      settings.style,
      settings.noHits,
      exclusions,
      options,
    ],
  )
  const { now: bestNow, found, failed } = useSuggestions(request, suggest)
  const itemOf = useMemo(() => {
    if (!skills || !data) return undefined
    return (suggestion: Parameters<typeof suggestionItem>[0]) =>
      suggestionItem(
        suggestion,
        steps,
        result,
        { ...skills, data },
        (next) => scoreBuilt(next, false, data, parameters, of, extra).result,
      )
  }, [skills, data, result, steps, parameters, of, extra])
  const suggestionItems = useMemo(
    () => (itemOf && found ? found.rows.map(itemOf) : undefined),
    [itemOf, found],
  )
  const nowItem = useMemo(() => (itemOf && bestNow ? itemOf(bestNow) : undefined), [itemOf, bestNow])

  function changeSettings(next: GeneratorSettings) {
    setSettings(next)
    onSettings?.(next)
  }

  const changeExclusions = (next: Exclusions) =>
    changeSettings({ ...settings, excluded: { ...settings.excluded, [folder]: next } })

  /** What the block "Suggestions" shows: its rows, or why it has none. */
  function suggestionsState(): SuggestionsState {
    // The files of the class are still on their way.
    if (!skills || (!data && hasGameSkills(kept))) {
      return { kind: 'working', text: `Loading the skills of ${className(kept)}` }
    }
    if (!data) {
      return {
        kind: 'none',
        title: 'No suggestions for this class yet',
        text: 'Its skills have no times, so the app cannot tell what comes next.',
      }
    }
    if (kept.loop) {
      return {
        kind: 'none',
        title: 'Not available with Loop on',
        text: 'A loop ends where it starts, and suggestions do not plan for that. Turn Loop off to see them.',
      }
    }
    if (grey) {
      return {
        kind: 'none',
        title: 'Fix the grey skills first',
        text: 'Suggestions need the time at which the combo ends.',
      }
    }
    if (apart.length > 0) {
      return { kind: 'none', title: 'Fix the skills of the combo first', text: apart.join(' ') }
    }
    if (failed) {
      return {
        kind: 'none',
        title: 'The suggestions could not be worked out',
        text: 'Change the combo, or reload the page, to try again.',
      }
    }
    if (!suggestionItems) return { kind: 'working', text: 'Looking 4 s ahead', now: nowItem }
    if (suggestionItems.length === 0 && steps.length === 0) {
      return {
        kind: 'none',
        title: 'No skill to start with',
        text: 'Every skill with a time is excluded.',
      }
    }
    if (suggestionItems.length === 0) {
      return {
        kind: 'none',
        title: `No skill can follow ${nameOf(steps.at(-1)!.skill)} now`,
        text: `Everything is on cooldown or excluded.${kept.waits ? '' : ' Turn on Allow waits to see what comes next.'}`,
      }
    }
    return { kind: 'found', items: suggestionItems }
  }

  /** The steps of a combo after a change, with the waits and the hits they then have. */
  function placedSteps(next: Snapshot, place = true): BuildStep[] {
    if (!data) return [...next.steps]
    let placed = next.steps
    if (place && next.waits) {
      // At the attack speed of the combo after the change, not of the one before.
      const nextExtra = builderExtra(kept.bonus, kept.effectsUp, next.loop)
      const after = scoreBuilt(next.steps, next.loop, data, parameters, of, nextExtra)
      const at = buildingOptions(parameters, of, nextExtra, after)
      placed = placeWaits(next.steps, next.loop, data, at)
    }
    return keepHits(placed, next.loop, data)
  }

  /**
   * One change of the combo, which Undo takes back. With "Allow waits" on,
   * the waits are written after it, unless it removed one.
   */
  function change(
    next: Snapshot,
    said: string,
    select?: number,
    place = true,
    left: Sequence = NO_REST,
  ) {
    const placed = placedSteps(next, place)
    setHistory((now) => [...now, { steps, loop: kept.loop, waits: kept.waits }])
    setKept((now) => ({ ...now, ...next, steps: placed }))
    setSelected(select)
    setRest(left)
    setJustSaved(false)
    setNotSaved(undefined)
    // The first wait the builder wrote for this change (mock 63).
    const at = placed.findIndex((step, i) => step.wait && !next.steps[i]?.wait)
    if (at >= 0 && data) {
      const nextExtra = builderExtra(kept.bonus, kept.effectsUp, next.loop)
      const after = scoreBuilt(placed, next.loop, data, parameters, of, nextExtra).result
      const written = waitMessage(at + 1, after.steps[at].wait ?? 0)
      // On a loop's first step with a time it is the wait back to the start.
      const message =
        at === restartStep(after, next.loop)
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

  /** `sequence`: the skills of a suggestion, those of the pick first. */
  function add(id: string, sequence: Sequence = rest) {
    const pick = picks?.find((one) => one.id === id)
    if (!pick) return
    // The rest of a sequence stays the first suggestion while its skills are added, from any list.
    const { length } = pick.skills
    const goesOn = pick.skills.every((skill, i) => skill === sequence.steps[i]?.skill)
    const begun = { steps: withoutWaits(sequence.steps.slice(0, length)), leaves: sequence.leaves }
    const left = goesOn
      ? { steps: sequence.steps.slice(length), leaves: leftOf(begun.steps[length - 1]) }
      : NO_REST
    const next = snapshot({ steps: goesOn ? addSequence(steps, begun) : addSkills(steps, pick.skills) })
    change(next, `${pick.name} added`, selected, true, left)
  }

  /** "Add all 4": one change, which one Undo takes back. */
  function addAll({ steps: all, leaves }: Sequence) {
    const next = addSequence(steps, { steps: withoutWaits(all), leaves })
    change(snapshot({ steps: next }), `${all.length} skills added`, selected)
  }

  /** "Use this combo": its steps as they were found, with their waits, and Loop on for a loop. One Undo brings the old ones back. */
  function takeGenerated(next: readonly BuildStep[], loop: boolean) {
    const waits = kept.waits || next.some(({ wait }) => wait)
    const said = `The generated combo is in the builder${loop === kept.loop ? '' : `, Loop ${loop ? 'on' : 'off'}`}`
    change(snapshot({ steps: next, waits, loop }), said, undefined, false)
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

  /** The copy is the selected one then, to move or change it. */
  function clone(at: number) {
    const name = nameOf(steps[at].skill)
    change(snapshot({ steps: cloneSkill(steps, at) }), `${name} cloned to step ${at + 2}`, at + 1)
  }

  /** A skill was given another length, in its bar or in the timeline: the hits it lands before the next one. */
  function changeHits(at: number, { hits, keeps, way }: StepEnd) {
    const of = result?.steps[at].hits?.of
    const said = `${nameOf(steps[at].skill)} lands ${hits} of ${of} hits`
    change(snapshot({ steps: setHits(steps, at, keeps, way) }), said, at)
  }

  function undo() {
    const last = history.at(-1)
    if (!last) return
    setHistory((now) => now.slice(0, -1))
    setKept((now) => ({ ...now, ...last }))
    setSelected(undefined)
    setRest(NO_REST)
    setNotice(undefined)
    setJustSaved(false)
    setNotSaved(undefined)
    setStatus('Last change taken back')
  }

  const opened = saving.opened(kept.from)
  const changes = opened?.saved === true

  /** Saves the combo; the builder then holds the saved one. Returns why it could not. */
  function save(values?: SaveValues): NotSavedReason | undefined {
    const result = saving.onSave({ ...kept, steps }, values)
    if ('notSaved' in result) return result.notSaved
    setKept((now) => ({ ...now, from: result.from }))
    setJustSaved(true)
    setStatus('Saved')
    return undefined
  }

  /** "Save changes" asks nothing: the saved combo keeps its name and characters. */
  function pressSave() {
    if (changes) setNotSaved(save())
    else setNaming(true)
  }

  function chooseClass(of: ClassSpec) {
    // An empty combo never asks: nothing would be lost.
    if (steps.length > 0 && saving.unsaved({ ...kept, steps })) setAsking(of)
    else switchClass(of)
  }

  // A class change empties the combo and what Undo remembers (decision 0040, point 4).
  function switchClass(of: ClassSpec) {
    setKept((now) => ({ ...emptyBuilder(of), loop: now.loop, bonus: now.bonus }))
    setHistory([])
    setSelected(undefined)
    setRest(NO_REST)
    generator.clear()
    setNotice(undefined)
    setJustSaved(false)
    setNotSaved(undefined)
    setSearch('')
    setStatus(`Class changed to ${className(of)}`)
  }

  // A combo with a DPS shows the row of mock 98; one with none shows what
  // it showed before: the number of skills (decision 0039, point 7).
  const withDps = scored !== undefined && scored.result.dps !== undefined
  const figures: Figures = result
    ? {
        dps: result.dps,
        duration: result.duration,
        damage: result.damage,
        timed: result.timed,
        skills: steps.length,
        counted: result.break ? result.counted : undefined,
        ...(withDps && {
          attackSpeed: speedsText(scored.speeds),
          // Only when the user gave both AP and monster (decision 0058, point 11).
          damagePerSecond: scored.damage ? result.damagePerSecond : undefined,
          passDamage: scored.damage ? result.passDamage : undefined,
          firstPassDps: result.firstPass?.dps,
        }),
      }
    : { timed: false, skills: steps.length }
  // None while the user has set no stats (0094, point 12).
  const setStats = hasSetStats(parameters, folder)
  const speed =
    withDps && data && setStats
      ? speedMessage(scored, { skill: nameOf, buff: (code) => buffName(code, data, steps) })
      : undefined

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

  const problem = saveProblem(steps, kept.loop, data, parameters, of)
  // Nothing to save: just saved, or a saved combo with no change. Nothing is
  // written then, so its record keeps what the builder does not hold.
  const nothingToSave =
    !problem && (justSaved || (changes && !saving.unsaved({ ...kept, steps })))
  const saveLabel = (
    <StableLabel
      options={SAVE_LABELS}
      value={nothingToSave ? 'Saved' : changes ? 'Save changes' : 'Save combo'}
    />
  )

  const effects: EffectUp[] = (
    data ? effectsOf(data.source, steps.map(({ skill }) => skill), options) : []
  ).map((effect) => {
    const up = kept.effectsUp[effect.code]
    const name = effectName(effect.name)
    const gives = givesText(effect.gives)
    return {
      code: effect.code,
      name,
      // The name of most effects already says what they give.
      gives: gives.toLowerCase() === name.toLowerCase() ? undefined : gives,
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
    const text = stepText(at, result, skills!, building)
    const restart = at === restartStep(result, kept.loop) ? result?.steps[at]?.wait : undefined
    if (!restart) return text
    // A skill known by its number ends with what its tooltip says, and a full stop.
    return `${text}${text.endsWith('.') ? '' : '.'} Waits ${restart.toFixed(1)} s for the restart`
  }
  /** The hits the step lands, and the other numbers it could; none where the data does not say. */
  const hitsOf = (at: number) => {
    const hits = result?.steps[at]?.hits
    if (!hits || !data) return undefined
    return {
      landed: hits.times.length,
      of: hits.of,
      ends: stepEnds(at, result, steps, kept.loop, data),
    }
  }
  // An empty combo has its Checks too: which buffs are missing (decision 0063).
  const checks =
    data && skills
      ? builderChecks(
          result ?? scoreBuilding(steps, kept.loop, data, extra),
          steps,
          kept.loop,
          skills,
          scored?.speed,
          scored?.better,
        )
      : checksWithNoData(steps.length)
  // With a time for no step there is nothing to draw; its row stays (decision 0063).
  const timelineOf = (drawn: readonly BuildStep[], from: ScoredCombo, at: MethodOptions) =>
    skills && comboTimeline(from.result, drawn, kept.loop, skills, from.speed, at)
  /** The timeline while a skill is dragged: the combo as it would be with that length. */
  const triedTimeline = () => {
    if (!tried || !data) return undefined
    const placed = placedSteps(snapshot({ steps: setHits(steps, tried.at, tried.end.keeps, tried.end.way) }))
    const after = scoreBuilt(placed, kept.loop, data, parameters, of, extra)
    return timelineOf(placed, after, buildingOptions(parameters, of, extra, after))
  }
  const timeline =
    timelineOpen && scored && scored.result.untimed < steps.length
      ? (triedTimeline() ?? timelineOf(steps, scored, options))
      : undefined

  // What each tick and add-on adds is worked out for this combo. None for an
  // empty builder, or a combo with no figures.
  const statsCombo: StatsCombo | undefined = useMemo(
    () => (data && withDps ? { input: comboOf(steps, kept.loop), data, extra } : undefined),
    [data, withDps, steps, kept.loop, extra],
  )

  const suggestions = suggestionsState()
  const sequenceOf = (id: string): Sequence | undefined => {
    const row = [...(found?.rows ?? []), ...(bestNow ? [bestNow] : [])].find(
      ({ pick }) => pick.id === id,
    )
    return row && { steps: row.sequence, leaves: row.leaves }
  }
  const excludedOnes = found && skills ? found.excluded : []

  const comboTab = (
    <>
      <section aria-label="Steps of your combo" className={styles.combo}>
        <div className={styles.switches}>
          <Toggle
            label="Loop"
            checked={kept.loop}
            onChange={(loop) => change(snapshot({ loop }), loop ? 'Loop on' : 'Loop off', selected)}
          />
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
        </div>
        <SelectedSkillBar
          title={
            shownStep && shownAt !== undefined
              ? `${shownAt + 1}. ${nameOf(shownStep.skill)}`
              : undefined
          }
          text={shownStep && shownAt !== undefined && skills ? shownText(shownAt) : undefined}
          hits={shownAt !== undefined ? hitsOf(shownAt) : undefined}
          onHits={(end) => selected !== undefined && changeHits(selected, end)}
          onClone={() => selected !== undefined && clone(selected)}
          onRemove={() => selected !== undefined && remove(selected)}
          drop={drag.state === 'none' ? undefined : drag.state === 'over-remove' ? 'over' : 'ready'}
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
            change(snapshot({ steps: removeWait(steps, at) }), 'Wait removed', selected, false)
          }
          removeTarget={removeRef}
          onDragChange={(state, from) => setDrag({ state, from })}
        />
        {shown && (
          <p className={message ? `${styles.message} ${styles.problem}` : styles.message}>
            <strong>{shown.title}</strong> {shown.text}
          </p>
        )}
        <div className={styles.timeline}>
          <Disclosure
            title="Timeline"
            note="Buffs, cooldowns and damage at every moment of the combo"
            open={timelineOpen}
            onChange={(open) => {
              setTimelineOpen(open)
              onTimeline?.(open)
            }}
          >
            <ComboTimeline
              timeline={timeline}
              selected={selected}
              onSelect={setSelected}
              onHits={changeHits}
              onTry={setTried}
            />
          </Disclosure>
        </div>
      </section>
      <div className={styles.columns}>
        <div className={styles.lists}>
          <div className={styles.suggestions}>
            <Suggestions
              open={settings.suggestions}
              onOpen={(suggestions) => changeSettings({ ...settings, suggestions })}
              style={settings.style}
              onStyle={(style) => changeSettings({ ...settings, style })}
              state={suggestions}
              starts={steps.length === 0}
              excluded={skills ? excludedOnes.map((one) => excludedItem(one, skills)) : []}
              excludedStrings={excludedOnes.some(({ pick }) => pick.kind === 'string')}
              estimated={data?.source.estimated}
              onAdd={(id) => add(id, sequenceOf(id))}
              onAddAll={(id) => addAll(sequenceOf(id) ?? NO_REST)}
              onExclude={(id) => changeExclusions(exclude(exclusions, id))}
              onSuggestAgain={(id) => changeExclusions(suggestAgain(exclusions, id))}
            />
          </div>
          <div className={styles.search}>
            <TextField
              label={strings.length > 0 ? 'Search strings and skills' : 'Search skills'}
              value={search}
              onChange={setSearch}
            />
          </div>
          {!skills ? (
            <p className={styles.loading}>Loading the skills of {className(kept)}…</p>
          ) : (
            <>
              {strings.length > 0 && (
                <>
                  <h2 className={styles.heading}>Strings</h2>
                  <Rows label="Strings" rows={stringRows} onAdd={add} />
                </>
              )}
              <h2 className={styles.heading}>{strings.length > 0 ? 'Single skills' : 'Skills'}</h2>
              <Rows
                label={strings.length > 0 ? 'Single skills' : 'Skills'}
                rows={singleRows}
                onAdd={add}
              />
            </>
          )}
        </div>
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
          <CheckList checks={checks} />
        </aside>
      </div>
    </>
  )

  return (
    <>
      <PageHeader
        title="Combo builder"
        emblem={<Emblem symbol="builder" />}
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
            {problem ? (
              <Button kind="unavailable" aria-describedby={saveReasonId}>
                {saveLabel}
              </Button>
            ) : nothingToSave ? (
              <Button kind="unavailable">{saveLabel}</Button>
            ) : (
              // The main button of the Generator tab is "Generate combo" (mock 147).
              <span className={tab === 'generator' ? styles.asWideAsMain : styles.asIs}>
                <Button kind={tab === 'generator' ? 'other' : 'main'} onClick={pressSave}>
                  {saveLabel}
                </Button>
              </span>
            )}
          </>
        }
        fields={<ClassField value={kept} onChange={chooseClass} />}
        details={
          opened && (changes ? `Changing "${opened.name}".` : `Started from "${opened.name}".`)
        }
      />
      <main className={styles.page}>
        {notSaved && (
          <div className={styles.notSaved}>
            <NotSavedMessage reason={notSaved} />
          </div>
        )}
        <section aria-label="Your combo" className={styles.panel} ref={panelRef}>
          <div className={styles.figures}>
            <ComboFigures
              figures={figures}
              stats={
                withDps
                  ? {
                      whose: setStats ? 'yours' : 'typical',
                      line: monsterLine(parameters),
                      onOpen: stats.onOpen,
                    }
                  : undefined
              }
            />
          </div>
          {skills && steps.length > 0 && (
            <ol aria-label="Skills of the combo" className={styles.icons}>
              {steps.map((step, at) => (
                // A skill can be in the combo twice: its place is its key.
                <li key={at}>
                  <SkillIcon code={step.skill} src={skills.iconOf(step.skill)} size="list" />
                  <span className={styles.readerOnly}>{nameOf(step.skill)}</span>
                </li>
              ))}
            </ol>
          )}
          {speed && (
            <div className={styles.speed}>
              <Message kind="information" title={speed.what}>
                {speed.detail}
              </Message>
            </div>
          )}
        </section>
        <div className={styles.tabs}>
          <Tabs
            label="Combo builder"
            current={tab}
            onChange={(id) => onTab(id as BuilderTab)}
            tabs={[
              { id: 'combo', label: 'Combo', content: comboTab },
              {
                id: 'generator',
                label: 'Generator',
                content: (
                  <GeneratorTab
                    of={kept}
                    scoredAs={of}
                    skills={skills}
                    data={picked}
                    loading={!skills || (!data && hasGameSkills(kept))}
                    choices={game?.choices ?? NO_CHOICES}
                    codes={codes}
                    steps={steps}
                    loop={kept.loop}
                    waits={kept.waits}
                    parameters={parameters}
                    extraOf={extraOf}
                    settings={settings}
                    onSettings={changeSettings}
                    search={generator}
                    onUse={takeGenerated}
                  />
                ),
              },
            ]}
          />
        </div>
        {problem && (
          <span id={saveReasonId} className={styles.readerOnly}>
            {SAVE_REASONS[problem]}
          </span>
        )}
        <p role="status" className={styles.readerOnly}>
          {status}
        </p>
      </main>
      {stats.dialog(
        kept,
        statsCombo && { ...statsCombo, name: opened?.name ?? 'Your combo', figures },
      )}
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
      {naming && (
        <SaveDialog
          task={
            opened
              ? { kind: 'save', item: 'combo', name: opened.name, class: kept.class }
              : { kind: 'new combo', class: kept.class }
          }
          characters={saving.characters}
          onSave={save}
          onClose={() => setNaming(false)}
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

