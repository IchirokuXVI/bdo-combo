import { useMemo, useRef, useState } from 'react'
import { GeneratedComboDialog } from '../../components/GeneratedComboDialog/GeneratedComboDialog.tsx'
import { GeneratedCombos } from '../../components/GeneratedCombos/GeneratedCombos.tsx'
import { GeneratorBar } from '../../components/GeneratorBar/GeneratorBar.tsx'
import { GeneratorSkillsDialog } from '../../components/GeneratorSkillsDialog/GeneratorSkillsDialog.tsx'
import { restartStep, together, type BuilderSkills } from '../../data/builderView.ts'
import { className } from '../../data/classLine.ts'
import type { ClassSpec } from '../../data/classes.ts'
import { buildingOptions, hasGrey, scoreBuilt, toSeq, type BuildStep } from '../../data/comboBuilder.ts'
import {
  monsterLine,
  type BuilderOptions,
  type ScoredClass,
} from '../../data/comboFigures.ts'
import {
  DEFAULT_EXCLUSIONS,
  exclude,
  excludedSkills,
  notLearned,
  pickSkill,
  suggestAgain,
  type Exclusions,
} from '../../data/comboSearch.ts'
import type { MethodData } from '../../data/dpsMethod.ts'
import { seconds } from '../../data/format.ts'
import type { GameChoice } from '../../data/gameSkills.ts'
import type { GeneratorSettings } from '../../data/generatorKept.ts'
import {
  choiceGroups,
  endView,
  excludableSkills,
  foundSaid,
  generatedItem,
  noComboSaid,
  pickable,
  READY,
  settingsLine,
  skillsLine,
  togetherSaid,
  type Asked,
  type Said,
} from '../../data/generatorView.ts'
import type { Parameters } from '../../data/parameters.ts'
import type { useGenerator } from '../../data/useGenerator.ts'
import styles from './GeneratorTab.module.scss'

/** A search, with what tells whether its figures were for other parameters. */
export type GeneratorAsked = Asked & { loop: boolean; parameters: Parameters; extra: string }

export type GeneratorTabProps = {
  of: ClassSpec
  scoredAs: ScoredClass
  /** None while the skills of the class load. */
  skills?: BuilderSkills
  data?: MethodData
  /** The class's data is on its way. */
  loading: boolean
  choices: readonly GameChoice[]
  /** Every skill the lists of the builder offer. */
  codes: readonly string[]
  /** The combo in the builder. */
  steps: readonly BuildStep[]
  /** The Loop switch of the Combo tab. The generator has its own (decision 0074, point 1). */
  loop: boolean
  waits: boolean
  parameters: Parameters
  /** What the builder adds to the parameters, for a combo or for a loop. */
  extraOf: (loop: boolean) => BuilderOptions
  settings: GeneratorSettings
  onSettings: (settings: GeneratorSettings) => void
  /** The page keeps it, so a search goes on while another tab is open. */
  search: ReturnType<typeof useGenerator<GeneratorAsked>>
  /** "Use this combo". */
  onUse: (steps: readonly BuildStep[], loop: boolean) => void
}

const NONE: readonly string[] = []

const same = (a: readonly BuildStep[], b: readonly BuildStep[]) =>
  toSeq(a) === toSeq(b)

/**
 * The Generator tab of the combo builder (decisions 0064 and 0074; mocks 147 to 158, 163 to 165
 * and 169 to 174): the settings, then up to 3 combos or loops the search makes from them. The stats,
 * the monster and "Allow waits" are those of the other two tabs.
 */
export function GeneratorTab({
  of,
  scoredAs,
  skills,
  data,
  loading,
  choices,
  codes,
  steps,
  loop: builderLoop,
  waits,
  parameters,
  extraOf,
  settings,
  onSettings,
  search,
  onUse,
}: GeneratorTabProps) {
  const [choosing, setChoosing] = useState(false)
  const [detailsOf, setDetailsOf] = useState<number>()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { folder } = scoredAs
  const { found, state } = search
  const { loop } = settings
  const extra = useMemo(() => extraOf(loop), [extraOf, loop])

  const exclusions = settings.excluded[folder] ?? DEFAULT_EXCLUSIONS
  const picks = settings.picks[folder] ?? NONE
  const shownChoices = useMemo(() => pickable(choices), [choices])
  const timed = useMemo(
    () => (data ? codes.filter((code) => data.source.hasTime(code)) : NONE),
    [codes, data],
  )
  const excluded = useMemo(
    () => new Set(data ? excludedSkills(exclusions, codes, data) : NONE),
    [exclusions, codes, data],
  )
  const locked = useMemo(() => notLearned(picks, data?.source.choices ?? []), [picks, data])

  const change = (next: Partial<GeneratorSettings>) => {
    search.forget()
    onSettings({ ...settings, ...next })
  }
  const changeExclusions = (next: Exclusions) =>
    change({ excluded: { ...settings.excluded, [folder]: next } })
  const changePicks = (next: readonly string[]) =>
    change({ picks: { ...settings.picks, [folder]: next } })

  const end = useMemo(() => endView(settings.end, parameters, loop), [settings.end, parameters, loop])
  // The combo in the builder as a start: one pass, whatever the Loop switch of its tab.
  const begins = useMemo(() => {
    if (!data || steps.length === 0) return undefined
    const restart = restartStep(
      scoreBuilt(steps, builderLoop, data, parameters, scoredAs, extraOf(builderLoop)).result,
      builderLoop,
    )
    const own = steps.map((step, i) => (i === restart ? { ...step, wait: false } : step))
    return { steps: own, scored: scoreBuilt(own, false, data, parameters, scoredAs, extra) }
  }, [data, steps, builderLoop, parameters, scoredAs, extraOf, extra])
  const duration = begins?.scored.result.duration
  const builder =
    steps.length === 0
      ? { unavailable: 'It is empty' }
      : begins && hasGrey(begins.scored.result, steps.length)
        ? { unavailable: 'It has grey skills' }
        : {
            text: `${steps.length} ${steps.length === 1 ? 'skill' : 'skills'}${duration === undefined ? '' : `, ${seconds(duration)}`}`,
          }
  // A start or an end that cannot be used now is kept for when it can.
  const start = 'unavailable' in builder ? 'nothing' : settings.start
  const extraKey = JSON.stringify(extraOf(found?.asked.loop ?? loop))

  const items = useMemo(() => {
    if (!found || !data || !skills) return undefined
    const { asked } = found
    return found.combos.map((combo) =>
      generatedItem(
        combo,
        scoreBuilt(combo.steps, asked.loop, data, parameters, scoredAs, extraOf(asked.loop)),
        asked.loop,
        asked.style,
        shownChoices,
        skills,
        builderLoop === asked.loop && same(combo.steps, steps),
      ),
    )
  }, [found, data, skills, parameters, scoredAs, extraOf, shownChoices, steps, builderLoop])

  const off: Said | undefined = loading
    ? { kind: 'quiet', what: `Loading the skills of ${className(of)}.` }
    : !data
      ? {
          kind: 'info',
          what: 'No combos for this class yet.',
          text: 'Its skills have no times, so the app cannot tell what comes next.',
        }
      : undefined

  function said(): Said {
    if (off) return off
    if (end.asks) return end.asks
    if (state.kind === 'none') return noComboSaid(state.problem, state.asked)
    if (state.kind === 'failed') {
      return {
        kind: 'info',
        what: 'The search stopped before it finished.',
        text: 'Generate the combo again. Your settings are still here.',
      }
    }
    const { asked } = found ?? {}
    if (asked && (asked.parameters !== parameters || asked.extra !== extraKey)) {
      return {
        kind: 'info',
        what: 'The parameters or buffs changed since this search.',
        text: 'The figures count them, but other combos may be better now.',
      }
    }
    const clash = start === 'builder' && skills ? together(steps, skills).flat() : []
    if (state.kind === 'made' && found && data) {
      const [first] = found.combos
      const { result } = scoreBuilt(
        first.steps,
        found.asked.loop,
        data,
        parameters,
        scoredAs,
        extraOf(found.asked.loop),
      )
      return foundSaid(found.combos.length, found.reached, result, data.source.estimated, found.asked)
    }
    return clash.length > 0 ? togetherSaid(clash) : READY
  }

  function generate() {
    if (!data || !end.end) return
    search.run(
      of,
      {
        steps: start === 'builder' && begins ? begins.steps : [],
        skills: codes,
        waits,
        style: settings.style,
        noHits: settings.noHits,
        excluded: new Set([...excluded, ...locked.keys()]),
        data,
        // From the combo in the builder: at the attack speed it works at.
        options: buildingOptions(
          parameters,
          scoredAs,
          extra,
          start === 'builder' ? begins?.scored : undefined,
        ),
        end: end.end,
      },
      { loop, style: settings.style, start, waits, end, parameters, extra: JSON.stringify(extra) },
    )
  }

  function see() {
    const heading = headingRef.current
    heading?.scrollIntoView({ block: 'start' })
    heading?.focus({ preventScroll: true })
  }

  const lookup = {
    nameOf: (code: string) => skills?.nameOf(code) ?? code,
    iconOf: (code: string) => skills?.iconOf(code),
    cooldown: (code: string) => data?.source.cooldown(code),
    hasTime: (code: string) => data?.source.hasTime(code) ?? false,
    learned: (code: string) =>
      data?.source.mechanics?.learned?.find(({ skill }) => String(skill) === code),
  }
  const picked = shownChoices.filter((choice) =>
    choice.skills.some(({ no }) => picks.includes(String(no))),
  ).length
  const outs = timed.filter((code) => excluded.has(code) || locked.has(code)).length
  const details = detailsOf === undefined ? undefined : items?.[detailsOf]
  const use = (at: number) => found && onUse(found.combos[at].steps, found.asked.loop)

  return (
    <div className={styles.tab}>
      <GeneratorBar
        value={{
          style: settings.style,
          start,
          end: { ...settings.end, kind: end.kind, monster: end.monster?.name ?? '' },
          loop,
          noHits: settings.noHits,
        }}
        onChange={({ style, start: from, end: to, loop: loops, noHits }) =>
          change({
            style,
            loop: loops,
            noHits,
            // What was only put in the place of a choice that cannot be used is not kept.
            start: from === start ? settings.start : from,
            end: {
              ...to,
              kind: to.kind === end.kind ? settings.end.kind : to.kind,
              monster: to.monster || settings.end.monster,
            },
          })
        }
        builder={builder}
        endHelp={end.help}
        endReasons={end.reasons}
        monsters={end.monsters.map(({ name }) => name)}
        skills={skillsLine(outs, picked, shownChoices.length)}
        onSkills={() => setChoosing(true)}
        said={said()}
        share={state.kind === 'working' ? state.share : undefined}
        off={off !== undefined}
        onGenerate={end.end ? generate : undefined}
        onCancel={search.cancel}
        onSee={items && items.length > 0 ? see : undefined}
        found={found?.asked.loop ? 'loops' : 'combos'}
      />
      <GeneratedCombos
        loop={found ? found.asked.loop : loop}
        items={items}
        line={
          found && settingsLine(found.asked.style, found.asked.end, monsterLine(parameters))
        }
        stale={state.kind === 'working'}
        onDetails={setDetailsOf}
        onUse={use}
        headingRef={headingRef}
      />
      {choosing && data && (
        <GeneratorSkillsDialog
          of={className(of)}
          groups={choiceGroups(shownChoices, picks, excluded, lookup)}
          picked={picked}
          onPick={(code) => {
            const choice = shownChoices.find(({ skills: ones }) =>
              ones.some(({ no }) => String(no) === code),
            )
            if (choice) {
              changePicks(pickSkill(picks, code, choice.skills.map(({ no }) => String(no))))
            }
          }}
          onClearPicks={() => changePicks([])}
          skills={excludableSkills(timed, excluded, locked, lookup)}
          cooldown={{ on: exclusions.byCooldown, seconds: exclusions.seconds }}
          onCooldown={({ on, seconds: from }) =>
            changeExclusions({ ...exclusions, byCooldown: on, seconds: from })
          }
          onExclude={(code, out) =>
            changeExclusions(out ? exclude(exclusions, code) : suggestAgain(exclusions, code))
          }
          onClose={() => setChoosing(false)}
        />
      )}
      {details && detailsOf !== undefined && (
        <GeneratedComboDialog
          title={`${details.loop ? 'Loop' : 'Combo'} ${detailsOf + 1}`}
          item={details}
          onUse={() => {
            use(detailsOf)
            setDetailsOf(undefined)
          }}
          onClose={() => setDetailsOf(undefined)}
        />
      )}
    </div>
  )
}
