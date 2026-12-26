// The timeline of the combo being built (app-screens.md, "Timeline"): where
// each skill, wait, buff and cooldown stands, in seconds from the start, and
// the words of each step. No formula here: the times, the figures and the
// buffs are those of `scoreCombo`, so the timeline agrees with the figures
// and with Checks.
import { breakText, comboOf, type BuildStep } from './comboBuilder.ts'
import {
  buffAdds,
  effectsOf,
  type ComboResult,
  type MethodOptions,
  type StepBuff,
  type StepResult,
} from './dpsMethod.ts'
import { change, damagePercent, noTimings, share, wholeNumber } from './format.ts'
import { buffName, restartStep, type BuilderSkills } from './builderView.ts'

const EPSILON = 1e-9
/** The axis goes on at least this long after the end, so the end line shows. */
const ROOM_AFTER = 0.2

/** A stretch of time. `open`: it goes on past the end of the axis. */
export type Span = { from: number; to: number; open?: boolean }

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
  /** When it is used. */
  uses: readonly number[]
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
  /** How long the buffs last, when all last the same. */
  buffSeconds?: number
  /** A buff that is drawn starts after its skill does: an add-on, with the first hit. */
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
    })
  }
  const live = drawn.filter(({ counted }) => counted)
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
    // An add-on starts with the first hit of its skill (decision 0070).
    const start = event.start + (buff.after ?? 0)
    events.get(code)!.push({ ...event, start, seconds: buff.seconds })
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
  const cooldowns = [...lanes].map(([key, own]): CooldownLane => {
    const cooldown = source.cooldown(own[0].code)!
    const uses = (repeats ? [-1, 0, 1] : [0]).flatMap((pass) =>
      own.map((step) => ({ step, pass, start: step.start + pass * end })),
    )
    const ready: Span[] = []
    for (const [i, use] of uses.entries()) {
      const next = uses[i + 1]
      if (!next) continue
      ready.push({ from: use.start + cooldown, to: next.start })
      const spare = Math.max(0, next.start - use.start - cooldown)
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
      spans: clipped(uses.map(({ start }) => ({ from: start, to: start + cooldown })), axis),
      ready: clipped(ready.filter(({ from, to }) => to - from > EPSILON), axis),
      uses: uses.flatMap(({ start }) => (start >= -EPSILON && start < axis ? [start] : [])),
      ...(early && source.whole(early.code) === key && { early: early.start }),
      reused: own.length > 1,
    }
  })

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
    (scoredAt(at).applies ?? []).flatMap(({ code, seconds, after = 0 }) =>
      seconds === undefined
        ? []
        : [{ at, code, from: start + after, to: start + after + seconds, seconds }],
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
        : next && steps[next.at].wait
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
    if (alwaysOn) up.push('Buffs that are always on')
    const again = live.find(
      (one, i) => i > n && source.whole(one.code) === source.whole(skill),
    )
    const readyAt = step.start + (cooldown ?? 0)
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
export function closestText(closest: ComboTimelineData['closest'], unit: TimeUnit): string {
  if (!closest) return 'No skill is used twice.'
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
