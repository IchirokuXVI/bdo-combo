// The timeline of the combo being built (app-screens.md, "Timeline"): where
// each skill, wait, buff and cooldown stands, in seconds from the start, and
// the words of each step. No formula here: the times, the figures and the
// buffs are those of `scoreCombo`, so the timeline agrees with the figures
// and with Checks.
import { ON_COOLDOWN } from './classStates.ts'
import { breakText, comboOf, keepHits, setHits, type BuildStep } from './comboBuilder.ts'
import {
  buffAdds,
  effectsOf,
  FRAME_RATE,
  type ComboResult,
  type MethodData,
  type MethodOptions,
  type CooldownChange,
  type StepBuff,
  type StepResult,
} from './dpsMethod.ts'
import { change, damagePercent, noTimings, share, wholeNumber } from './format.ts'
import { builtAbout, builtFacts, builtPlaces, builtRows, type BuiltRow } from './builtUp.ts'
import type { Way } from './seq.ts'
import { buffName, restartStep, type BuilderSkills } from './builderView.ts'

const EPSILON = 1e-9
/** The axis goes on at least this long after the end, so the end line shows. */
const ROOM_AFTER = 0.2

/** A stretch of time. `open`: it goes on past the end of the axis. */
export type Span = { from: number; to: number; open?: boolean }

/** A length a step can have: the next skill cuts it short after this many hits. */
export type StepEnd = {
  hits: number
  seconds: number
  /** What the step keeps (`SeqStep.hits`): none for the end it has when nobody chooses one. */
  keeps?: number
  /** With `keeps`, which way the skill is played for it (`SeqStep.way`). */
  way?: Way
}

export type TimelineStep = {
  /** Its place in the combo, from 0. */
  at: number
  code: string
  name: string
  icon?: string
  start: number
  seconds: number
  /** Grey from the break on: drawn where it would stand. */
  counted: boolean
  /** Cut short by the next skill: its time in full. */
  full?: number
  /** When each hit it lands does so, seconds from the start of the combo. None where the data does not say. */
  hits: readonly number[]
  /** How many hits the skill has. None where the data does not say when they land. */
  hitsOf?: number
  /**
   * The lengths the user can give it, fewest hits first, the one it has
   * among them (decision 0073). None when it can have only the one.
   */
  ends?: readonly StepEnd[]
}

export type BuffLane = {
  code: string
  name: string
  note: string
  /** It drops or is never applied. */
  problem: boolean
  spans: readonly Span[]
  /** The steps that apply it. */
  marks: readonly { at: number; start: number }[]
}

export type CooldownLane = {
  code: string
  name: string
  icon?: string
  cooldown: number
  spans: readonly Span[]
  /** Ready and not used yet, before its next use. */
  ready: readonly Span[]
  /** When it is used. `again`: on cooldown, which does not start it again. */
  uses: readonly { at: number; again?: true }[]
  /** Where the combo uses it before it is ready. */
  early?: number
  reused: boolean
}

export type Fact = { label: string; value: string; note: string }
export type TimeUnit = 'seconds' | 'frames'

export type ComboTimelineData = {
  /** The length of the axis, whole seconds. */
  axis: number
  /** Where the counted combo ends, or the loop starts again. */
  end: number
  ending: 'end' | 'repeats' | 'breaks'
  /** The skills that are drawn: those with a time. */
  steps: readonly TimelineStep[]
  /** How many skills the combo has, with those that are not drawn. */
  skills: number
  /** "2 skills have no timings. …" */
  notDrawn?: string
  waits: readonly (Span & { restart: boolean })[]
  /** The attack speed along the combo, whole percents. */
  speeds: readonly { from: number; to: number; percent: number }[]
  buffs: readonly BuffLane[]
  /** What the class builds up and uses up, or the form it is in. None for a class with neither. */
  built?: { about: string; rows: readonly BuiltRow[]; /** The most places the box needs for it. */ places: number }
  /** How long the buffs last, when all last the same. */
  buffSeconds?: number
  /** A buff that is drawn starts after its skill does, with the hit that gives it. */
  fromFirstHit: boolean
  cooldowns: readonly CooldownLane[]
  /** The use that comes soonest after its skill is ready. */
  closest?: { name: string; spare: number; step: number; nextPass: boolean }
  damage: readonly { at: number; start: number; seconds: number; damage: number }[]
  /** Combo `%/s` at the end of each counted step. */
  soFar: readonly { at: number; end: number; dps: number }[]
  /** The most places a step needs under "What its buffs add", so the row can keep room for them. */
  mostAdds: number
  /** What the box says of a step. */
  details: (at: number, unit: TimeUnit) => StepDetails
}

export type StepDetails = {
  title: string
  code: string
  icon?: string
  place: string
  input: string
  facts: readonly Fact[]
  /** What is built up when the step starts. None for a class that builds nothing up. */
  built?: readonly Fact[]
  /** What the combo gains from each buff the step gives (decision 0070, points 4 and 5). */
  adds: readonly Fact[]
  /** Why there is none. */
  noAdds?: string
}

/** `2.67 s`, or `160.4 frames`: how long something takes. */
export const lengthText = (seconds: number, unit: TimeUnit) =>
  unit === 'frames' ? `${(seconds * 60).toFixed(1)} frames` : `${seconds.toFixed(2)} s`
/** `2.67 s`, or `frame 160`: a moment. */
export const momentText = (seconds: number, unit: TimeUnit) =>
  unit === 'frames' ? `frame ${Math.round(seconds * 60)}` : `${seconds.toFixed(2)} s`

/** `addon:attack_speed` and `passive:5053:2` as `buffName` takes them. */
const plainCode = (code: string) =>
  code.startsWith('addon:')
    ? code.slice('addon:'.length)
    : code.startsWith('passive:')
      ? code.slice(0, code.lastIndexOf(':'))
      : code

/** A buff that starts again takes the place of what was left of it: spans never overlap. */
function buffSpans(events: readonly { start: number; seconds: number }[], axis: number): Span[] {
  const sorted = [...events].sort((a, b) => a.start - b.start)
  const spans: Span[] = []
  for (const [i, { start, seconds }] of sorted.entries()) {
    const next = sorted[i + 1]?.start ?? Infinity
    const to = Math.min(start + seconds, next)
    const last = spans.at(-1)
    if (last && start <= last.to + EPSILON) last.to = to
    else spans.push({ from: start, to })
  }
  return clipped(spans, axis)
}

/** What of these spans is on the axis. */
const clipped = (spans: readonly Span[], axis: number): Span[] =>
  spans.flatMap(({ from, to }) =>
    to <= EPSILON || from >= axis
      ? []
      : [{ from: Math.max(0, from), to: Math.min(axis, to), ...(to > axis && { open: true }) }],
  )

/** What a step does to the cooldown of one skill. */
const changesOf = (step: StepResult, skill: string) =>
  (step.cooldowns ?? []).filter((one) => one.skill === skill)

/** The skill's own use, off cooldown. */
const startsIt = ({ sooner, byOther }: CooldownChange) => sooner === undefined && !byOther

/** One full use of a skill, and its cooldown with what other skills do to it. */
type CooldownRun = {
  step: TimelineStep
  pass: number
  used: number
  /** Later than the use when other skills start it. */
  begins: number
  ready: number
}

/** The cooldowns of a skill over these passes of the combo, each `end` seconds long. */
function cooldownRuns(
  skill: string,
  cooldown: number,
  live: readonly TimelineStep[],
  result: ComboResult,
  passes: readonly number[],
  end: number,
): CooldownRun[] {
  const runs: CooldownRun[] = []
  for (const pass of passes) {
    for (const step of live) {
      const start = step.start + pass * end
      for (const change of changesOf(result.steps[step.at], skill)) {
        const run = runs.at(-1)
        if (startsIt(change)) {
          runs.push({ step, pass, used: start, begins: start, ready: start + cooldown })
        } else if (run && change.byOther) {
          run.begins = start
          run.ready = start + cooldown
        } else if (run && run.ready > start) {
          run.ready = Math.max(start, run.ready - (change.sooner ?? 0))
        }
      }
    }
  }
  return runs
}

/**
 * The lengths a step can have before the next one, fewest hits first: those
 * the game lets it be left at, less those at which the next skill is not
 * ready yet. None when it can have only the one, as before a wait, where the
 * skill is played in full (`keepHits`), or for the last skill.
 */
export function stepEnds(
  at: number,
  result: ComboResult,
  steps: readonly BuildStep[],
  loop: boolean,
  data: MethodData,
): readonly StepEnd[] | undefined {
  const { source } = data
  const live = result.steps.flatMap((step, i) =>
    step.state === 'counted' ? [{ at: i, code: step.skill, start: step.start ?? 0 }] : [],
  )
  const n = live.findIndex((one) => one.at === at)
  const step = live[n]
  const repeats = loop && !result.break && !result.loopProblem
  const next = live[n + 1] ?? (repeats ? live[0] : undefined)
  if (!step || !next) return undefined
  const last = n === live.length - 1
  const { from, attackSpeed = 0 } = result.steps[at]
  // When the next skill is ready; for the last one of a loop, when all of them are.
  const ready = (last ? live : [next]).map(({ code }) => {
    const cooldown = source.cooldown(code)
    const changes = live.flatMap((one) =>
      changesOf(result.steps[one.at], source.whole(code)).map((change) => ({ ...change, at: one.at, start: one.start })),
    )
    // Used on cooldown, it need not be ready.
    if (!last && !changes.some((one) => one.at === next.at && startsIt(one))) return 0
    let from: number | undefined
    for (const { at: by, start, sooner } of changes) {
      if (by > at) break
      if (sooner === undefined) from = start
      else if (from !== undefined) from -= sooner
    }
    if (cooldown === undefined || from === undefined) return 0
    if (!last) return from + cooldown
    // In the next pass, what is taken off before its first use counts for this one.
    const first = changes.findIndex(startsIt)
    const early = changes.slice(0, first).reduce((sum, { sooner = 0 }) => sum + sooner, 0)
    return from + cooldown - early - changes[first].start
  })
  const soonest = Math.max(...ready) - step.start
  const ends = [undefined, ...source.leaves(step.code, from, next.code)]
    .flatMap((keeps): StepEnd[] => {
      // The step's own number stays with the way it has.
      const way =
        keeps === undefined
          ? undefined
          : ((keeps === steps[at].hits ? steps[at].way : undefined) ?? source.wayOf(step.code, from, next.code, keeps))
      const use = source.before(step.code, from, next.code, keeps, way)
      if (!use?.hits) return []
      const seconds = use.frames(attackSpeed) / FRAME_RATE
      if (seconds < soonest - EPSILON) return []
      // Only what the builder keeps: a loop's first pass starts from standing, and it must work there too.
      if (keeps !== undefined && keepHits(setHits(steps, at, keeps, way), loop, data)[at].hits !== keeps) {
        return []
      }
      const hits = use.hits.times(attackSpeed).length
      return [{ hits, seconds, ...(keeps !== undefined && { keeps }), ...(way && { way }) }]
    })
    .sort((a, b) => a.hits - b.hits)
  return ends.length > 1 ? ends : undefined
}

/**
 * The timeline of a scored combo. None when nothing has a time to draw.
 * `used`: the attack speed of the figures with no buff of the combo, a whole
 * percent. `options`: those the combo was scored with.
 */
export function comboTimeline(
  result: ComboResult,
  steps: readonly BuildStep[],
  loop: boolean,
  skills: BuilderSkills,
  used: number,
  options: MethodOptions = {},
): ComboTimelineData | undefined {
  const { data } = skills
  if (!data) return undefined
  const { source } = data
  const nameOf = skills.nameOf
  const timed = result.steps.flatMap((step, at) => (step.state === 'no-timings' ? [] : [at]))
  if (timed.length === 0) return undefined

  const end = result.duration ?? 0
  const repeats = loop && !result.break && !result.loopProblem
  const restartAt = restartStep(result, repeats)
  const waitOf = (at: number) => result.steps[at].wait ?? 0

  // The skills. From the break on they stand one after the other, after the
  // counted ones, each as long as it would take there.
  const drawn: TimelineStep[] = []
  let grey = end
  for (const [n, at] of timed.entries()) {
    const step = result.steps[at]
    const counted = step.state === 'counted'
    const seconds = (counted ? step.seconds : step.wouldTake) ?? 0
    const start = counted ? (step.start ?? 0) : grey
    if (!counted) grey += seconds
    const next = timed[n + 1] ?? (repeats ? timed[0] : undefined)
    const isCut =
      counted &&
      next !== undefined &&
      !steps[next].wait &&
      waitOf(next) <= EPSILON &&
      step.full !== undefined &&
      seconds < step.full - EPSILON
    drawn.push({
      at,
      code: step.skill,
      name: nameOf(step.skill),
      icon: skills.iconOf(step.skill),
      start,
      seconds,
      counted,
      ...(isCut && { full: step.full }),
      hits: (step.hits?.times ?? []).map((time) => start + time),
      ...(step.hits && { hitsOf: step.hits.of }),
    })
  }
  const live = drawn.filter(({ counted }) => counted)
  for (const step of live) step.ends = stepEnds(step.at, result, steps, loop, data)
  const axis = Math.ceil(Math.max(end, grey) + ROOM_AFTER)

  const waits = live.flatMap(({ at, start }) => {
    const wait = waitOf(at)
    if (wait <= EPSILON) return []
    return at === restartAt
      ? [{ from: end - wait, to: end, restart: true }]
      : [{ from: start - wait, to: start, restart: false }]
  })

  const speeds: { from: number; to: number; percent: number }[] = []
  for (const { at, start } of live) {
    const percent = Math.round((result.steps[at].attackSpeed ?? 0) * 100)
    const last = speeds.at(-1)
    if (last?.percent === percent) continue
    if (last) last.to = start
    speeds.push({ from: start, to: end, percent })
  }

  // Buffs: those Checks lists, then the add-ons and passives that skills of
  // this combo set off. What is up at the first step was there before it.
  type Event = { at?: number; start: number; seconds: number }
  const effects = effectsOf(source, steps.map(({ skill }) => skill), options)
  const events = new Map<string, Event[]>(effects.map(({ code }) => [code, []]))
  const note = (buff: StepBuff, event: Omit<Event, 'seconds'>) => {
    if (buff.seconds === undefined) return
    const code = plainCode(buff.code)
    if (!events.has(code)) events.set(code, [])
    // One that a hit gives starts with it, and again with each later hit that gives it.
    const start = event.start + (buff.after ?? 0)
    events.get(code)!.push({ ...event, start, seconds: buff.seconds + (buff.renewed ?? 0) })
  }
  for (const buff of live[0] ? (result.steps[live[0].at].up ?? []) : []) note(buff, { start: 0 })
  for (const { at, start } of live) {
    for (const buff of result.steps[at].applies ?? []) {
      note(buff, { at, start })
      if (repeats) note(buff, { start: start + end })
    }
  }
  const buffs = [...events].map(([code, all]): BuffLane => {
    const check = result.effects.find((one) => one.code === code)
    const longest = check?.longest
    // With no step counted there are no checks, and nothing was applied either.
    const never = longest === undefined && all.length === 0
    const problem = check !== undefined && !check.ok
    return {
      code,
      name: buffName(code, data, steps),
      note: never
        ? 'Never applied'
        : longest !== undefined
          ? `${problem ? 'Drops: longest' : 'Longest'} gap ${longest.toFixed(1)} s`
          : `Lasts ${Math.max(...all.map(({ seconds }) => seconds)).toFixed(0)} s`,
      problem,
      spans: buffSpans(all, axis),
      marks: all.flatMap(({ at, start }) => (at === undefined ? [] : [{ at, start }])),
    }
  })
  const lengths = new Set(
    live.flatMap(({ at }) => (result.steps[at].applies ?? []).map(({ seconds }) => seconds)),
  )

  // Cooldowns, one lane for each skill: a part of a skill counts as it.
  const lanes = new Map<string, TimelineStep[]>()
  for (const step of live) {
    const key = source.whole(step.code)
    if (source.cooldown(step.code) === undefined) continue
    lanes.set(key, [...(lanes.get(key) ?? []), step])
  }
  const broken = result.break
  const early =
    broken?.kind === 'cooldown' ? drawn.find(({ at }) => at === broken.step - 1) : undefined
  let closest: ComboTimelineData['closest']
  const again = (step: TimelineStep) => result.steps[step.at].built?.up.has(ON_COOLDOWN) ?? false
  const runsOf = (key: string, cooldown: number) =>
    cooldownRuns(key, cooldown, live, result, repeats ? [-1, 0, 1] : [0], end)
  const cooldowns = [...lanes].map(([key, all]): CooldownLane => {
    const cooldown = source.cooldown(all[0].code)!
    // One used on cooldown neither waits for it nor starts it again: it has no run.
    const onIt = (repeats ? [0, 1] : [0]).flatMap((pass) =>
      all.filter(again).map((step) => ({ at: step.start + pass * end, again: true as const })),
    )
    const uses = runsOf(key, cooldown)
    const ready: Span[] = []
    for (const [i, use] of uses.entries()) {
      const next = uses[i + 1]
      if (!next) continue
      ready.push({ from: use.ready, to: next.used })
      const spare = Math.max(0, next.used - use.ready)
      if (use.pass === 0 && (!closest || spare < closest.spare)) {
        closest = {
          name: nameOf(key),
          spare,
          step: next.step.at + 1,
          nextPass: next.pass === 1,
        }
      }
    }
    return {
      code: key,
      name: nameOf(key),
      icon: skills.iconOf(key),
      cooldown,
      spans: clipped(uses.map(({ begins, ready: to }) => ({ from: begins, to })), axis),
      ready: clipped(ready.filter(({ from, to }) => to - from > EPSILON), axis),
      uses: [...uses.map(({ used: at }) => ({ at })), ...onIt].filter(
        ({ at }) => at >= -EPSILON && at < axis,
      ),
      ...(early && source.whole(early.code) === key && { early: early.start }),
      reused: all.length > 1,
    }
  })

  const builtNote = builtAbout(source)
  const counted = live.map(({ at, start }) => ({ at, start, wait: waitOf(at) }))

  const scoredAt = (at: number): StepResult => result.steps[at]
  const soFar = live.flatMap(({ at, start, seconds }) => {
    const dps = scoredAt(at).comboDps
    return dps === undefined ? [] : [{ at, end: start + seconds, dps }]
  })

  // A buff with no end that gives damage is no lane, but a step gains from it.
  const alwaysOn = [
    ...(options.rage && data.rage ? [data.rage] : []),
    ...(options.classBuff && data.classBuff ? [data.classBuff] : []),
    ...(options.alwaysOnAddOns ?? []).map(({ gives }) => gives),
  ].some((gives) => Object.keys(gives).some((key) => !/^(attack|casting)_speed$/.test(key)))

  // Every buff that a use gives, with when it starts and ends by itself.
  type Given = { at: number; code: string; from: number; to: number; seconds: number }
  const given = live.flatMap(({ at, start }): Given[] =>
    (scoredAt(at).applies ?? []).flatMap(({ code, seconds, after = 0, renewed = 0 }) =>
      seconds === undefined
        ? []
        : [{ at, code, from: start + after, to: start + after + renewed + seconds, seconds }],
    ),
  )
  /** The same buff in the pass before and in the next one, when the combo repeats. */
  const passes = repeats ? [-1, 0, 1] : [0]

  /** What the combo gains from one buff of one use, in words. */
  function addsOf(buff: Given, unit: TimeUnit): Fact {
    const { at, code, from, to } = buff
    const label = `${buffName(plainCode(code), data!, steps)} for ${buff.seconds} s`
    const adds = buffAdds(comboOf(steps, loop), data!, options, { step: at, code })
    if (!adds) {
      return {
        label,
        value: 'Not known',
        note:
          result.damage === undefined
            ? 'This combo has no damage figures'
            : loop
              ? 'Without it, the loop does not repeat the same way'
              : 'Without it, the combo breaks at another skill',
      }
    }

    const others = given
      .filter((one) => one.code === code)
      .flatMap((one) =>
        passes.map((pass) => ({
          at: one.at,
          pass,
          from: one.from + pass * end,
          to: one.to + pass * end,
        })),
      )
    const next = others
      .filter((one) => one.from > from + EPSILON && one.from < to - EPSILON)
      .sort((a, b) => a.from - b.from)[0]
    // A skill that gives its own buff again is told apart by its step.
    const nextName =
      next &&
      (next.pass === 1
        ? 'The next pass'
        : steps[next.at].skill === steps[at].skill
          ? `Step ${next.at + 1}`
          : nameOf(steps[next.at].skill))

    if (Math.abs(adds.damage) < 0.5 && Math.abs(adds.dps) < 0.5) {
      const upTo = Math.max(
        from,
        ...others.filter((one) => one.from < from - EPSILON).map((one) => one.to),
      )
      const last = Math.min(to, next?.from ?? Infinity, repeats ? Infinity : end)
      const startsIn = (since: number) =>
        live.some(({ start }) =>
          passes.some((pass) => {
            const starts = start + pass * end
            return starts > from + EPSILON && starts >= since - EPSILON && starts < last - EPSILON
          }),
        )
      const note =
        upTo > from && upTo >= last - EPSILON
          ? nextName && last === next.from
            ? `Already up until ${nextName === 'The next pass' ? 'the next pass' : nextName} gives it again`
            : 'Already up until the combo ends'
          : startsIn(upTo)
            ? 'No skill gains from it'
            : startsIn(from)
              ? 'Already up for the skills after it'
              : 'No skill starts while it is up'
      return { label, value: 'Adds nothing', note }
    }

    const after = nextName
      ? `. ${nextName} gives it again after ${
          unit === 'frames' ? lengthText(next.from - from, unit) : `${(next.from - from).toFixed(1)} s`
        }`
      : repeats && to > end + EPSILON
        ? '. Lasts into the next pass'
        : ''
    const damage = `${signed(adds.damage)} damage`
    if (Math.abs(adds.seconds) > EPSILON) {
      const same = Math.abs(adds.damage) < 0.5 ? 'Same damage' : damage
      return {
        label,
        value: `${signed(adds.dps)} %/s`,
        note: `${same}, in ${adds.seconds < 0 ? 'less' : 'more'} time${after}`,
      }
    }
    const part = `${((adds.damage / result.damage!) * 100).toFixed(1)}% of the combo`
    return { label, value: damage, note: `${part}${after}` }
  }

  function details(at: number, unit: TimeUnit): StepDetails {
    const { skill } = steps[at]
    const input = source.input(skill) ?? skills.infoOf?.(skill)?.input
    const about = {
      title: nameOf(skill),
      code: skill,
      icon: skills.iconOf(skill),
      place: `Step ${at + 1} of ${steps.length}`,
      input: !input ? '' : input === 'quick slot' ? 'On a quick slot' : `Press ${input}`,
      ...(builtNote !== undefined && { built: builtFacts(source, result, counted, at, nameOf) }),
    }
    const step = drawn.find((one) => one.at === at)
    if (!step) {
      const text = 'It has no timings: it adds no time and no damage'
      return {
        ...about,
        facts: [{ label: 'Counted', value: 'No', note: text }],
        adds: [],
        noAdds: NOT_COUNTED,
      }
    }
    const scored = scoredAt(at)
    const cooldown = source.cooldown(skill)
    const cooldownText = cooldown === undefined ? 'Not known' : `${cooldown} s`
    if (!step.counted) {
      return {
        ...about,
        facts: [
          {
            label: 'Counted',
            value: 'No',
            note:
              broken?.step === at + 1
                ? breakText(broken, nameOf)
                : 'It comes after the skill where the combo breaks',
          },
          {
            label: 'Would take',
            value: scored.wouldTake === undefined ? 'Not known' : lengthText(step.seconds, unit),
            note: 'Where it stands now',
          },
          { label: 'Cooldown', value: cooldownText, note: '' },
        ],
        adds: [],
        noAdds: NOT_COUNTED,
      }
    }

    const n = live.indexOf(step)
    const next = live[n + 1] ?? (repeats ? live[0] : undefined)
    // At a break the last counted skill plays in full too.
    const takes =
      step.full !== undefined && next
        ? `Cut short by ${next.name}, ${lengthText(step.full, unit)} in full`
        : next && (steps[next.at].wait || waitOf(next.at) > EPSILON)
          ? 'In full, before the wait'
          : next
            ? 'Not cut short'
            : 'In full, as the last skill counted'
    const speed = Math.round((scored.attackSpeed ?? 0) * 100)
    const up = (scored.up ?? []).flatMap(({ code, seconds }) =>
      seconds === undefined
        ? []
        : [`${buffName(plainCode(code), data!, steps)}, ${seconds.toFixed(1)} s left`],
    )
    for (const code of scored.own ?? []) up.push(`${buffName(plainCode(code), data!, steps)}, its own`)
    if (alwaysOn) up.push('Buffs that are always on')
    const again = live.find(
      (one, i) => i > n && source.whole(one.code) === source.whole(skill),
    )
    // Used on cooldown: when the one that runs is over.
    const run =
      cooldown === undefined
        ? undefined
        : runsOf(source.whole(skill), cooldown).findLast(({ used: at }) => at <= step.start + EPSILON)
    const readyAt = run?.ready ?? step.start
    const before = scoredAt(live[n - 1]?.at ?? at).comboDps
    const facts: Fact[] = [
      {
        label: 'Starts at',
        value: capital(momentText(step.start, unit)),
        note: capital(momentText(step.start, unit === 'frames' ? 'seconds' : 'frames')),
      },
      { label: 'Takes', value: lengthText(step.seconds, unit), note: takes },
      {
        label: 'Attack speed',
        value: `+${speed}%`,
        note: speed > used ? `+${used}% with no buff up` : 'No attack speed buff up',
      },
      {
        label: 'Gain from buffs',
        value: change(scored.gain ?? 0),
        note: up.length > 0 ? up.join('. ') : 'No buff is up when it starts',
      },
      {
        label: 'Damage',
        value: damagePercent(scored.damage ?? 0),
        note: [
          ...(scored.share === undefined ? [] : [`${share(scored.share)} of the combo`]),
          ...(scored.hits
            ? [`${scored.hits.times.length} of ${scored.hits.of} ${scored.hits.of === 1 ? 'hit' : 'hits'}`]
            : []),
        ].join('. '),
      },
      {
        label: 'Skill DPS (%/s)',
        value: wholeNumber(scored.dps ?? 0),
        note: 'Its damage over its own time',
      },
      {
        label: 'Cooldown',
        value: cooldownText,
        note:
          cooldown === undefined
            ? ''
            : `Ready at ${momentText(readyAt, unit)}. ${
                again
                  ? `Used again at step ${again.at + 1}`
                  : repeats
                    ? `Next pass: ${momentText(
                        end + live.find((one) => source.whole(one.code) === source.whole(skill))!.start,
                        unit,
                      )}`
                    : 'Not used again'
              }`,
      },
      {
        label: 'Combo DPS so far (%/s)',
        value: wholeNumber(scored.comboDps ?? 0),
        note:
          n === 0
            ? 'The first skill counted'
            : !before || scored.comboDps === undefined
              ? ''
              : `${change(scored.comboDps / before - 1)} from the skill before`,
      },
    ]
    const adds = given.filter((one) => one.at === at).map((buff) => addsOf(buff, unit))
    return {
      ...about,
      facts,
      adds,
      ...(adds.length === 0 && { noAdds: 'This skill gives no buff.' }),
    }
  }

  return {
    axis,
    end,
    ending: repeats ? 'repeats' : result.break ? 'breaks' : 'end',
    steps: drawn,
    skills: steps.length,
    ...(result.untimed > 0 && { notDrawn: noTimings(result.untimed) }),
    waits,
    speeds,
    buffs,
    ...(builtNote !== undefined && {
      built: { about: builtNote, rows: builtRows(source, result, counted, end, nameOf), places: builtPlaces(source) },
    }),
    ...(lengths.size === 1 && { buffSeconds: [...lengths][0] }),
    fromFirstHit: live.some(({ at }) =>
      (result.steps[at].applies ?? []).some(({ after }) => (after ?? 0) > EPSILON),
    ),
    cooldowns,
    closest,
    damage: live.map(({ at, start, seconds }) => ({
      at,
      start,
      seconds,
      damage: scoredAt(at).damage ?? 0,
    })),
    soFar,
    mostAdds: Math.max(
      0,
      ...live.map(({ at }) => given.filter((one) => one.at === at).length),
    ),
    details,
  }
}

const NOT_COUNTED = 'This skill is not counted, so its buffs add nothing.'
/** `+51,173`, or `-1,200`. */
const signed = (value: number) => `${value < 0 ? '-' : '+'}${wholeNumber(Math.abs(value))}`
const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** "Closest: Shuriken Malice is ready 0.10 s before step 20." */
export function closestText(
  { closest, cooldowns }: Pick<ComboTimelineData, 'closest' | 'cooldowns'>,
  unit: TimeUnit,
): string {
  if (!closest) {
    return cooldowns.some(({ uses }) => uses.some(({ again }) => again))
      ? 'No skill is used twice off cooldown.'
      : 'No skill is used twice.'
  }
  const when =
    closest.spare < 0.005 ? 'just in time for' : `${lengthText(closest.spare, unit)} before`
  return `Closest: ${closest.name} is ready ${when} step ${closest.step}${
    closest.nextPass ? ' of the next pass' : ''
  }.`
}

/** Whether the timeline was left open, in this browser. Not a record. */
const KEY = 'bdo-combo:timeline'

export function readTimelineOpen(): boolean {
  try {
    return localStorage.getItem(KEY) === 'open'
  } catch {
    return false
  }
}

export function keepTimelineOpen(open: boolean) {
  try {
    if (open) localStorage.setItem(KEY, 'open')
    else localStorage.removeItem(KEY)
  } catch {
    // Storage turned off: it lasts until the page is closed.
  }
}
