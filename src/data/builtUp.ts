// What a class builds up with some skills and uses up with others, in words
// and rows for the Timeline and Checks (app-screens.md, "What a class builds
// up"; decision 0081). No formula here: what is up and what a use does then
// are those of `scoreCombo` and its source. No class is named: the names come
// from class-mechanics.json.
import type { Check } from '../components/CheckList/CheckList.tsx'
import type { Asks, ClassMechanics, StateData } from './classMechanics.ts'
import { inStart } from './classMechanics.ts'
import {
  formAt,
  holdsWith,
  isConditional,
  ON_COOLDOWN,
  startOf,
  stateCode,
} from './classStates.ts'
import type { ComboResult, MethodSource, StepBuilt } from './dpsMethod.ts'
import { damagePercent, listed } from './format.ts'
import { SAME_DAMAGE } from './generatorView.ts'

const EPSILON = 1e-9
/** A damage that is less by no more than this is the same. */
const SAME = 0.5
/** The most skills named as those that give a state. */
const GIVERS = 3

type NameOf = (code: string) => string

/** One state, or the form, along the combo. */
export type BuiltRow = {
  id: string
  name: string
  note: string
  /** `form`: one is always on. `count`: there can be more than one of it. */
  kind: 'mark' | 'count' | 'form'
  spans: readonly BuiltSpan[]
  /** The steps that give it. None for a count, whose number says it. */
  marks: readonly { at: number; start: number }[]
}

export type BuiltSpan = {
  from: number
  to: number
  /** What is written on it: the count, or the form and the skill that led into it. */
  text?: string
  /** Of the most there can be, 0 to 1. */
  share?: number
  /** A skill uses it up at the end. */
  used?: true
}

type Fact = { label: string; value: string; note: string }

/** A counted step, as the rows need it. */
type Live = { at: number; start: number; wait: number }

/** The states the Timeline shows: not the class buff, which Parameters has. */
const shownStates = ({ states = [] }: ClassMechanics) => states.filter((one) => !one.class_buff)

const capital = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)
const times = (count: number) => (count === 1 ? 'once' : count === 2 ? 'twice' : `${count} times`)
/** How much of a state there is, as the game counts it. */
const amountOf = ({ worth = 1 }: StateData, level: number) => level * worth

/** What the rows are about; none for a class that builds nothing up. */
export const builtAbout = (source: MethodSource) => source.mechanics?.shown?.about

/** The rows of a combo whose counted steps are `live`, up to `end` seconds. */
export function builtRows(
  source: MethodSource,
  result: ComboResult,
  live: readonly Live[],
  end: number,
  nameOf: NameOf,
): BuiltRow[] {
  const { mechanics } = source
  if (!mechanics?.shown) return []
  const builtAt = (at: number) => result.steps[at].built
  return [
    ...formRow(mechanics, live, builtAt, end, (at) => result.steps[at].skill, nameOf),
    ...shownStates(mechanics).map((state) => stateRow(mechanics, state, live, builtAt, end)),
  ]
}

type BuiltAt = (at: number) => StepBuilt | undefined

function formRow(
  { forms = [], shown }: ClassMechanics,
  live: readonly Live[],
  builtAt: BuiltAt,
  end: number,
  skillAt: (at: number) => string,
  nameOf: NameOf,
): BuiltRow[] {
  if (forms.length === 0) return []
  const first = startForm(live, builtAt)
  const spans: BuiltSpan[] = []
  let from = 0
  let form = first
  let by: string | undefined
  const close = (to: number) => {
    const name = capital(forms[form].name)
    if (to > from + EPSILON) spans.push({ from, to, text: by ? `${name}, by ${by}` : name })
  }
  for (const { at, start } of live) {
    const next = formAt(builtAt(at)?.ended ?? [], first)
    if (next === undefined || next === form) continue
    close(start)
    from = start
    form = next
    by = nameOf(skillAt(at))
  }
  close(end)
  const changes = Math.max(0, spans.length - 1)
  const note = changes === 0 ? 'Does not change' : changes === 1 ? 'Changes once' : `Changes ${changes} times`
  return [{ id: 'form', name: shown?.forms ?? 'Form', note, kind: 'form', spans, marks: [] }]
}

/** The form the combo started in: what every skill of it asks for, so what its last step says. */
const startForm = (live: readonly Live[], builtAt: BuiltAt) =>
  startOf(builtAt(live.at(-1)?.at ?? -1)?.ended ?? []) ?? 0

function stateRow(
  mechanics: ClassMechanics,
  state: StateData,
  live: readonly Live[],
  builtAt: BuiltAt,
  end: number,
): BuiltRow {
  const { id, name, most = 1, start: atStart } = state
  const counts = most > 1
  const spans: { from: number; to: number; level: number; used?: true }[] = []
  const marks: { at: number; start: number }[] = []
  let uses = 0
  const add = (from: number, to: number, level: number) => {
    if (level === 0 || to <= from + EPSILON) return
    const last = spans.at(-1)
    if (last && !last.used && last.level === level && from <= last.to + EPSILON) last.to = to
    else spans.push({ from, to, level })
  }
  for (const [n, { at, start }] of live.entries()) {
    const built = builtAt(at)
    const before = built?.before.find((one) => one.id === id)
    const after = built?.after.find((one) => one.id === id)
    // What was there when the combo began.
    if (n === 0 && before) add(0, start, before.level)
    if ((after?.level ?? 0) < (before?.level ?? 0)) {
      uses += 1
      const last = spans.at(-1)
      if (last) last.used = true
    }
    const given =
      after !== undefined &&
      (after.level > (before?.level ?? 0) || (after.left ?? 0) > (before?.left ?? 0) + EPSILON)
    if (given) marks.push({ at, start })
    if (!after) continue
    const next = live[n + 1]
    // A wait before the next step ends some.
    const until = next ? next.start - (state.wait_ends ? next.wait : 0) : end
    add(start, Math.min(until, start + (after.left ?? Infinity), end), after.level)
  }
  const ends = [...(mechanics.versions ?? []), ...(mechanics.added ?? [])].some(({ takes }) => takes?.[id])
  const upFor = spans.reduce((sum, { from, to }) => sum + to - from, 0)
  const last = builtAt(live.at(-1)?.at ?? -1)?.after.find((one) => one.id === id)?.level ?? 0
  const note = counts
    ? uses > 0 && !atStart
      ? `Used up ${uses === 1 ? 'once' : `${uses} times`}`
      : `${amountOf(state, last)} of ${amountOf(state, most)} at the end`
    : upFor === 0
      ? 'Never up'
      : `Up for ${upFor.toFixed(1)} s${ends ? `, ${uses === 0 ? 'not used' : `used ${times(uses)}`}` : ''}`
  return {
    id,
    name,
    note,
    kind: counts ? 'count' : 'mark',
    spans: spans.map(({ from, to, level, used }) => ({
      from,
      to,
      ...(counts && { text: String(amountOf(state, level)), share: level / most }),
      // A count that never runs out shows what is left by its number.
      ...(used && !(counts && atStart) && { used }),
    })),
    marks: counts ? [] : marks,
  }
}

// ---- What one use does

/** What stands between a use and its better version. */
type Missing = { state: StateData; need: number; have: number; /** It is up, and must not be. */ up?: true }

type OneUse = {
  /** The sum of its damage lines, played in full, with what is up. */
  percent: number
  /** What it does off cooldown with nothing special: its usual damage. */
  usual: number
  /** What counts now, in place of the usual damage or beside it. */
  counts: readonly (Asks & { what: string; by?: number; takes?: Readonly<Record<string, number>> })[]
  /** The best it could do in the same form, off cooldown, and what is missing for it. */
  best?: { percent: number; what: string; missing: readonly Missing[] }
  /** It does less because it is on cooldown. */
  cooldown: boolean
}

/** What a use of a skill does with this up; none for a skill that nothing changes. */
function oneUse(source: MethodSource, skill: string, from: string | undefined, up: ReadonlySet<string>): OneUse | undefined {
  const { mechanics } = source
  const use = source.atEnd(skill, from) ?? source.inFull(skill, from)
  if (!mechanics || !use?.under) return undefined
  const { states = [], forms = [], versions = [], added = [] } = mechanics
  const own = [...versions, ...added.filter(isConditional)].filter(
    (one) => String(one.skill) === skill && (use.start === undefined || inStart(one, use.start)),
  )
  const percentWith = (now: ReadonlySet<string>) =>
    use.under!(now).reduce((sum, { base }) => sum + base, 0)
  const holds = holdsWith(mechanics, up)
  const version = versions.filter((one) => own.includes(one)).find(holds)
  const counts = [...(version ? [version] : []), ...own.filter((one) => 'percent' in one && holds(one))]
  const isForm = (id: string) => forms.some((one) => one.id === id)
  const off = new Set([...up].filter((code) => code !== ON_COOLDOWN))
  const stateOf = (id: string) => states.find((one) => one.id === id)!
  const levelOf = (state: StateData) => {
    for (let level = state.most ?? 1; level > 0; level--) if (up.has(stateCode(state.id, level))) return level
    return 0
  }
  const withLevel = (now: Set<string>, state: StateData, level: number) => {
    for (let one = 1; one <= (state.most ?? 1); one++) now.delete(stateCode(state.id, one))
    if (level > 0) now.add(stateCode(state.id, level))
  }

  let best: OneUse['best']
  const look = (what: string, wanted: readonly { state: StateData; level: number; up?: true }[]) => {
    if (wanted.some(({ state }) => state.class_buff)) return
    const now = new Set(off)
    const missing = wanted.flatMap(({ state, level, up: is }): Missing[] => {
      const have = levelOf(state)
      if (is ? have === 0 : have >= level) return []
      withLevel(now, state, level)
      return [{ state, need: level, have, ...(is && { up: is }) }]
    })
    if (missing.length === 0) return
    const percent = percentWith(now)
    if (percent > (best?.percent ?? percentWith(off)) + SAME) best = { percent, what, missing }
  }
  for (const one of own) {
    if (one.on_cooldown === 'only') continue
    const asked = Object.entries(one.with ?? {})
    const without = (one.without ?? []).filter((id) => !isForm(id))
    // The same skill in another form is another stance, not a weaker use.
    if (asked.some(([id]) => isForm(id))) continue
    look(one.what, [
      ...asked.map(([id, level]) => ({ state: stateOf(id), level })),
      ...without.map((id) => ({ state: stateOf(id), level: 0, up: true as const })),
    ])
    // A weaker version that comes without a state: with it the skill does all of its damage.
    if (without.length > 0) look('', without.map((id) => ({ state: stateOf(id), level: 1 })))
  }

  const bare = new Set(off)
  for (const { with: asked = {} } of counts) {
    for (const id of Object.keys(asked)) if (!isForm(id)) withLevel(bare, stateOf(id), 0)
  }
  const percent = percentWith(up)
  const less = up.has(ON_COOLDOWN) && percent < percentWith(off) - SAME
  return {
    percent,
    usual: percentWith(less ? off : bare),
    counts: counts.filter(isConditional),
    best,
    cooldown: less,
  }
}

const allOf = (names: readonly string[]) =>
  names.length === 2 ? 'both' : names.length === 3 ? 'all three' : `all ${names.length}`

/** "With Prey Hunt up it does", "With 3 shards it does", "A release, with all three up, does". */
function wayThere({ what, missing }: NonNullable<OneUse['best']>, asked: number): string {
  if (asked > 1) return `A ${what.toLowerCase()}, with ${allOf(Array(asked).fill(''))} up, does`
  const [{ state, need, up }] = missing
  if (up) return `Without ${state.name} it does`
  return state.units
    ? `With ${amountOf(state, need)} ${state.units} it does`
    : `With ${state.name} up it does`
}

/** "It uses up all three", "It takes 3 ions". */
function takesText(states: readonly StateData[], takes: Readonly<Record<string, number>>): string {
  const taken = Object.entries(takes).map(([id, level]) => ({ state: states.find((one) => one.id === id)!, level }))
  if (taken.length > 1) return `It uses up ${allOf(taken.map(({ state }) => state.name))}`
  const [{ state, level }] = taken
  if (!state.units) return `It uses up ${state.name}`
  const amount = amountOf(state, level)
  return `It takes ${amount} ${amount === 1 ? state.units.replace(/s$/, '') : state.units}`
}

/** The skills that give a state, for a user who misses it. */
function giversText({ gives = [] }: ClassMechanics, state: StateData, nameOf: NameOf): string {
  if (state.given_by) return state.given_by
  const names = [
    ...new Set(gives.filter((one) => one.state === state.id).flatMap(({ skills }) => skills.map(String))),
  ].map(nameOf)
  if (names.length === 0) return ''
  if (names.length <= GIVERS) return `${listed(names)} ${names.length === 1 ? 'gives' : 'give'} it`
  return `${names.slice(0, GIVERS - 1).join(', ')} and ${names.length - GIVERS + 1} more give it`
}

const share = (part: number, whole: number) => `${Math.round((part / whole) * 100)}%`

/** "This use": what a skill does with what is up, or what it gives. */
function factOfUse(source: MethodSource, skill: string, from: string | undefined, built: StepBuilt, form: number | undefined, nameOf: NameOf): Fact | undefined {
  const { states = [], forms = [], in_form: asks = [], gives = [], versions = [] } = source.mechanics!
  const label = 'This use'
  const use = oneUse(source, skill, from, built.up)
  if (use?.cooldown) {
    const [one] = use.counts
    const uses = one?.takes ? `. ${takesText(states, one.takes)}` : ''
    return {
      label,
      value: one?.what ?? 'On cooldown',
      note: `Tooltip ${damagePercent(use.percent)}, ${share(use.percent, use.usual)} of its damage${uses}`,
    }
  }
  const other = versions.find(
    (one) => String(one.skill) === skill && Object.keys(one.with ?? {}).some((id) => forms.some((f) => f.id === id)),
  )
  if (use && other && form !== undefined) {
    // The other form of the two that change it.
    const to = other.with![forms[form].id] ? forms.findIndex((_, n) => n !== form) : forms.findIndex(({ id }) => other.with![id])
    const flipped = new Set([...built.up].filter((code) => !code.startsWith('form:')))
    flipped.add(`form:${forms.map(() => String(to)).join('')}`)
    const then = oneUse(source, skill, from, flipped)!
    return {
      label,
      value: `With ${forms[form].name}`,
      note: `Tooltip ${damagePercent(use.percent)}. With ${forms[to].name} it does ${damagePercent(then.percent)}`,
    }
  }
  const strong = use?.counts.find((one) => Object.keys(one.with ?? {}).length > 0 || !one.without)
  if (use && strong && !states.find((one) => strong.with?.[one.id])?.class_buff) {
    const uses = strong.takes ? `. ${takesText(states, strong.takes)}` : ''
    // A version with the usual damage. With a factor of 1 it does more in the game, but how much is not known.
    const more =
      Math.abs(use.percent - use.usual) >= SAME
        ? `, not ${damagePercent(use.usual)}`
        : strong.by === undefined
          ? ''
          : '. How much more it does is not known'
    return { label, value: strong.what, note: `Tooltip ${damagePercent(use.percent)}${more}${uses}` }
  }
  if (use?.best) {
    const asked = [...versions].find((one) => String(one.skill) === skill && one.what === use.best!.what)
    const way = wayThere(use.best, Object.keys(asked?.with ?? {}).length)
    return {
      label,
      value: 'Normal attack',
      note: `Tooltip ${damagePercent(use.percent)}. ${way} ${damagePercent(use.best.percent)}`,
    }
  }
  const opened = asks.find(({ forms: open, skills }) => open.length === 1 && skills.some((one) => String(one) === skill))
  const only = opened && forms.find(({ id }) => id === opened.forms[0])
  if (only) {
    const short = nameOf(skill).replace(/^[^:]+: /, '').replace(/ [IVX]+$/, '')
    return { label, value: 'Opened by the form', note: only.only ?? `Only ${only.name} has this ${short}` }
  }
  const given = [...new Set(gives.filter(({ skills }) => skills.some((one) => String(one) === skill)).map((one) => one.state))]
    .map((id) => states.find((one) => one.id === id)!)
    .filter((state) => {
      const now = built.after.find((one) => one.id === state.id)
      const was = built.before.find((one) => one.id === state.id)
      return now && (now.level > (was?.level ?? 0) || (now.left ?? 0) > (was?.left ?? 0) + EPSILON)
    })
  if (given.length === 0) return undefined
  const [first] = given
  // Of two that last a different time, the first: the box has the rest.
  const alike = given.filter(({ seconds }) => seconds === first.seconds)
  const level = (list: StepBuilt['after']) => list.find((one) => one.id === first.id)?.level ?? 0
  const more = amountOf(first, level(built.after) - level(built.before))
  return {
    label,
    value: first.units ? `Gives ${more}` : `Gives ${listed(alike.map(({ name }) => name))}`,
    note: first.seconds === undefined ? '' : `For ${first.seconds} s from its start`,
  }
}

/** The places "What is built up" can need, the same for every step so that nothing moves. */
export const builtPlaces = (source: MethodSource) =>
  source.mechanics?.shown ? 1 + (source.mechanics.forms ? 1 : 0) + shownStates(source.mechanics).length : 0

/** What the box says of what is built up when a step starts. */
export function builtFacts(
  source: MethodSource,
  result: ComboResult,
  live: readonly Live[],
  at: number,
  nameOf: NameOf,
): Fact[] {
  const { mechanics } = source
  const step = result.steps[at]
  const { built } = step
  if (!mechanics?.shown || !built) return []
  const { forms = [], shown } = mechanics
  const builtAt = (n: number) => result.steps[n]?.built
  const first = forms.length > 0 ? startForm(live, builtAt) : undefined
  const form = first === undefined ? undefined : formAt(built.up, first)
  const facts: Fact[] = []
  if (form !== undefined) {
    const since = live
      .filter((one) => one.at < at)
      .findLast((one) => formAt(builtAt(one.at)!.ended, first) !== formAt(builtAt(one.at)!.up, first))
    facts.push({
      label: shown.forms ?? 'Form',
      value: capital(forms[form].name),
      note: since ? `Since step ${since.at + 1}, ${nameOf(result.steps[since.at].skill)}` : 'Since the start',
    })
  }
  const use = factOfUse(source, step.skill, step.from, built, form, nameOf)
  if (use) facts.push(use)
  for (const state of shownStates(mechanics)) {
    const { most = 1 } = state
    const now = built.before.find((one) => one.id === state.id)
    const level = now?.level ?? 0
    const after = built.after.find((one) => one.id === state.id)?.level ?? 0
    if (most > 1) {
      facts.push({
        label: state.name,
        value: `${amountOf(state, level)} of ${amountOf(state, most)}`,
        note:
          after < level
            ? `${amountOf(state, after)} left after it`
            : after > level
              ? `${amountOf(state, after)} after it`
              : level === most
                ? ''
                : giversText(mechanics, state, nameOf),
      })
    } else {
      facts.push({
        label: state.name,
        value: level > 0 ? 'Up' : 'Not up',
        note:
          level === 0
            ? giversText(mechanics, state, nameOf)
            : now?.left === undefined
              ? ''
              : `${now.left.toFixed(1)} s left`,
      })
    }
  }
  return facts
}

// ---- Checks

/** Why a use does less, as the end of a sentence: "Spirit is not up". */
function whyText(mechanics: ClassMechanics, missing: readonly Missing[], nameOf: NameOf): string {
  const [{ state, need, have, up }] = missing
  if (up) return `${state.when_up ?? `${state.name} is up`}.`
  if (state.units && state.start) {
    // It starts full: the one that gives the most, and takes none, is the way back.
    const takers = new Set((mechanics.versions ?? []).filter(({ takes }) => takes?.[state.id]).map(({ skill }) => skill))
    const [most] = (mechanics.gives ?? [])
      .filter((one) => one.state === state.id)
      .map(({ skills, amount = 1, on }) => ({
        skill: skills.findLast((skill) => !takers.has(skill)),
        on,
        amount: Math.max(...[amount].flat()),
      }))
      .filter(({ skill }) => skill !== undefined)
      .sort((a, b) => b.amount - a.amount)
    const back = most
      ? ` ${nameOf(String(most.skill))} gives ${amountOf(state, most.amount)}${most.on === 'each-hit' ? ' a hit' : ''}.`
      : ''
    return `fewer than ${amountOf(state, need)} ${state.units} are stored.${back}`
  }
  if (state.units) return `${amountOf(state, have)} of ${amountOf(state, need)} ${state.name}s.`
  const names = missing.map((one) => one.state.name)
  return `${listed(names)} ${names.length === 1 ? 'is' : 'are'} not up.`
}

/** Stand for "its" or "their", and "it is" or "they are", until the steps are counted. */
const ITS = '{its}'
const IT_IS = '{it is}'

/** One row for each skill that does less than it could, with why: "Lower damage". None for another form. */
export function lowerDamage(source: MethodSource, result: ComboResult, nameOf: NameOf): Check[] {
  const { mechanics } = source
  if (!mechanics) return []
  const rows = new Map<string, { steps: number[]; skill: string; does: string; why: string }>()
  for (const [at, { skill, from, built, state }] of result.steps.entries()) {
    if (state !== 'counted' || !built) continue
    const use = oneUse(source, skill, from, built.up)
    if (!use) continue
    let does: string | undefined
    let why = ''
    if (use.cooldown) {
      does = `${share(use.percent, use.usual)} of ${ITS} damage`
      why = `${IT_IS} used on cooldown.`
    } else if (use.best) {
      const { missing, percent } = use.best
      why = whyText(mechanics, missing, nameOf)
      does = missing[0].state.units
        ? `${ITS} normal damage`
        : `${damagePercent(use.percent)}, not ${damagePercent(percent)}`
    }
    if (!does) continue
    const key = `${skill} ${does} ${why}`
    const row = rows.get(key) ?? { steps: [], skill, does, why }
    row.steps.push(at + 1)
    rows.set(key, row)
  }
  return [...rows.values()].map(({ steps, skill, does, why }) => {
    const one = steps.length === 1
    const text = `${one ? 'Step' : 'Steps'} ${listed(steps.map(String))}, ${nameOf(skill)} ${one ? 'does' : 'do'} ${does}: ${why}`
    return {
      title: 'Lower damage',
      text: text.replace(ITS, one ? 'its' : 'their').replace(IT_IS, one ? 'it is' : 'they are'),
    }
  })
}

/** "Unleashed: Tusita's Gourd gives it.", for a step at which a state runs out. */
export function refills(source: MethodSource, name: string | undefined, nameOf: NameOf): string | undefined {
  const state = source.mechanics?.states?.find((one) => one.name === name)
  const text = state && giversText(source.mechanics!, state, nameOf)
  return text ? `${text}.` : undefined
}

/** "Legacy leads into it.", for a step that needs another form. */
export function leadsInto(source: MethodSource, form: string | undefined, nameOf: NameOf): string | undefined {
  const { forms = [], to_form: leads = [] } = source.mechanics ?? {}
  const id = forms.find(({ name }) => name === form)?.id
  if (!id) return undefined
  // One that goes to the other form from either is the way to say; else those that lead into this one.
  const both = leads.filter((one) => one.form === undefined)
  const names = (both.length > 0 ? both : leads.filter((one) => one.form === id)).flatMap(({ skills }) =>
    skills.map((skill) => nameOf(String(skill))),
  )
  return names.length === 0 ? undefined : `${listed(names)} ${names.length === 1 ? 'leads' : 'lead'} into it.`
}

/** The learned skills a combo counts, or the form it starts in. `better`: of a choice the user left open. */
export function learnedChecks(
  source: MethodSource,
  learned: readonly string[],
  better: { skill: string; others: readonly { skill: string; less: number }[] } | undefined,
  nameOf: NameOf,
): Check[] {
  const pick = 'your pick in Skills of the generator.'
  return learned.map((skill) => {
    const { form } = source.mechanics?.learned?.find((one) => String(one.skill) === skill) ?? {}
    const same = better?.others.every(({ less }) => less < SAME_DAMAGE)
    const text =
      better?.skill === skill
        ? same
          ? `${listed([skill, ...better.others.map((one) => one.skill)].map(nameOf))} do the same for this combo.`
          : [
            `Counts ${nameOf(skill)}, the better one for this combo.`,
            ...better.others.map(({ skill: other, less }) =>
              less < SAME_DAMAGE
                ? `${nameOf(other)} does the same.`
                : `${nameOf(other)} does ${(less * 100).toFixed(1)}% less.`,
            ),
          ].join(' ')
        : form !== undefined
          ? `The combo starts in ${nameOf(skill)}, ${pick}`
          : `Counts ${nameOf(skill)}, ${pick}`
    return { title: 'Learned skills', text }
  })
}
