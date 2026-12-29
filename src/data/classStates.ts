// What a class builds up with some skills and uses up with others: marks,
// counters, helpers with a time (decision 0081; dps-method.md, "What a class
// builds up"). The values are in docs/research/damage/class-mechanics.json;
// nothing here knows a class (decision 0065, point 2).
//
// A state that is up is a code in the set of what is up at a step, as a buff
// is: `state:ghost:1`, the number being how much of it there is. So the
// damage, the search and what a loop carries see it with no rule of their own.
//
// A form is one of a list, and always on. `form:1-` says for each form a combo
// may have started in which one it is in now (by its place in the list), or `-`
// where a skill could not have come out. So nothing has to say which form a
// combo starts in: its skills do.
import { inStart } from './classMechanics.ts'
import type { Addition, Asks, ClassMechanics, FormData, GiveData, Version } from './classMechanics.ts'

const STATE = 'state:'
const FORM = 'form:'
/** In a form code: a start from which a skill of the combo could not have come out. */
const NOT = '-'
/** In the set of what is up at a step that is used on cooldown. */
export const ON_COOLDOWN = 'on-cooldown'
/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

const codeOf = (id: string, level: number) => `${STATE}${id}:${level}`

/** Whether a code of what is up is one of these and no buff. */
export const isState = (code: string) =>
  code.startsWith(STATE) || code.startsWith(FORM) || code === ON_COOLDOWN

/**
 * The form that is on, by its place in the list. `start`: the form the combo started in; left out, the
 * only one that is left, else the first.
 */
export function formAt(up: Iterable<string>, start?: number): number | undefined {
  const now = formOf(up)
  if (now === undefined) return undefined
  const place = now[start ?? startOf(up)!]
  return place === undefined || place === NOT ? undefined : Number(place)
}

/** The form a combo started in, by its place: the first of those from which every skill so far could come out. */
export function startOf(up: Iterable<string>): number | undefined {
  const now = formOf(up)
  const start = now === undefined ? -1 : [...now].findIndex((one) => one !== NOT)
  return start < 0 ? undefined : start
}

const formOf = (up: Iterable<string>) => {
  for (const code of up) if (code.startsWith(FORM)) return code.slice(FORM.length)
  return undefined
}

/** One use of a skill, as the states need it. */
export type StateUse = {
  skill: string
  at: number
  /** What was up when it started. */
  up?: ReadonlySet<string>
  /** `false`: it has attacks and none has landed. */
  landed?: boolean
  /** How many of its hits have landed. */
  hits?: number
  /** The start of the skill it is. Left out for a skill with no version. */
  start?: string
}

/** Something that uses a state up, for the worth of building it. */
export type Spend = {
  skill: string
  takes: Readonly<Record<string, number>>
  up: ReadonlySet<string>
  /** A start that does. Left out: every one. */
  start?: string
}

export type ClassStates = {
  /** Adds what is up at the first step of a combo. */
  begin: (started: Map<string, number>) => void
  /** Adds the states that are up at `at`. */
  addUp: (started: ReadonlyMap<string, number>, at: number, up: Set<string>) => void
  /** What a use ends and gives, from its start. The states it used some of up. */
  use: (started: Map<string, number>, use: StateUse) => ReadonlySet<string>
  /** What a wait ends. */
  wait: (started: Map<string, number>) => void
  /**
   * Whether the skill can be used on cooldown with this up, which does not start the cooldown again.
   * `either`: it then does the same as off cooldown, so nobody waits for it.
   */
  onCooldown: (skill: string, up: ReadonlySet<string>, start?: string) => 'either' | 'only' | undefined
  /** Whether a use of the skill gives a state although none of its hits lands. */
  givesUnhit: (skill: string) => boolean
  /** The form it asks for, when it cannot come out in the one that is on. */
  refused: (skill: string, up: ReadonlySet<string>) => string | undefined
  /**
   * The name of the state that a use of the skill runs out of, which may not happen (`never_empty`), or that it
   * needs more of than there is (`needed`).
   * `spare`: also when it leaves less than the generator keeps of it.
   */
  empties: (skill: string, up: ReadonlySet<string>, spare?: boolean) => string | undefined
  /** How much of a state the skill needs to come out. */
  needed: (skill: string) => number | undefined
  /**
   * What a use of the skill gives, less what it takes, of the state that may never run out, with no regard to the
   * most there can be. None for a class with no such state.
   */
  balance?: (skill: string, hits: number) => number
  /** The form a loop must end in, when it ends in another. `ended`: what is up after its last skill. */
  notClosed: (ended: Iterable<string>) => string | undefined
  /**
   * The skills whose cooldown ends sooner by a use of this one, and by how many seconds; no seconds: it starts
   * again with this use. `after`: what it comes straight after.
   */
  shortens: (skill: string, after: string | undefined) => readonly (readonly [skill: string, seconds: number | undefined])[]
  /**
   * How much of each state is up, and the form as one more, of which there is 1. Of a state that may never run
   * out: how many times what the generator leaves of it.
   */
  held: (up: ReadonlySet<string>) => readonly { id: string; level: number }[]
  /** What is up at `at`, for the Timeline; no form, which `upForm` has. */
  now: (started: ReadonlyMap<string, number>, at: number) => readonly StateNow[]
  spends: readonly Spend[]
}

/** A state as it is at a moment: how much there is of it, and for how long yet. */
export type StateNow = { id: string; level: number; left?: number }

/** The version of the skill that this up gives; none: it does its plain damage. */
export const versionOf = (
  { versions = [] }: ClassMechanics,
  skill: string,
  holds: (asks: Asks) => boolean,
  /** The start of the skill; left out where it is the same for all of them. */
  start?: string,
): Version | undefined =>
  versions.find((one) => String(one.skill) === skill && holds(one) && (start === undefined || inStart(one, start)))

/** The hits that come with the skill only with this up. */
export const conditionalOf = (
  { added = [] }: ClassMechanics,
  skill: string,
  holds: (asks: Asks) => boolean,
): readonly Addition[] =>
  added.filter((one) => String(one.skill) === skill && isConditional(one) && holds(one))

/** Whether it depends on what is up. */
export const isConditional = (asks: Asks) =>
  asks.with !== undefined || asks.without !== undefined || asks.on_cooldown !== undefined

/** The code of so much of a state, in the set of what is up. */
export const stateCode = codeOf

/** What is up, as conditions ask for it. */
export function holdsWith(
  { states = [], forms = [] }: Pick<ClassMechanics, 'states' | 'forms'>,
  up: ReadonlySet<string>,
) {
  const levelOf = (id: string) => {
    const form = forms.findIndex((one) => one.id === id)
    if (form >= 0) {
      const now = [...(formOf(up) ?? '')].filter((one) => one !== NOT)
      return now.length > 0 && now.every((one) => one === String(form)) ? 1 : 0
    }
    const most = states.find((one) => one.id === id)?.most ?? 1
    for (let level = most; level > 0; level--) if (up.has(codeOf(id, level))) return level
    return 0
  }
  const again = up.has(ON_COOLDOWN)
  return ({ with: asked = {}, without = [], on_cooldown: cooldown = 'no' }: Asks) =>
    (cooldown === 'either' || (cooldown === 'only') === again) &&
    Object.entries(asked).every(([id, level]) => levelOf(id) >= level) &&
    without.every((id) => levelOf(id) === 0)
}

/** What each skill asks of the form and does to it, as the characters of a form code. */
function formsOf({ in_form: asked = [], to_form: leads = [] }: ClassMechanics, forms: readonly FormData[]) {
  const placeOf = (id: string) => String(forms.findIndex((one) => one.id === id))
  const asks = new Map(
    asked.flatMap(({ forms: open, skills }) =>
      skills.map((skill) => [String(skill), { open: open.map(placeOf), ids: open }] as const),
    ),
  )
  const into = new Map(
    leads.flatMap(({ form, skills }) =>
      skills.map((skill) => [String(skill), form === undefined ? undefined : placeOf(form)] as const),
    ),
  )
  const fitting = (skill: string, form: string) => {
    const open = asks.get(skill)?.open
    return open ? [...form].map((now) => (open.includes(now) ? now : NOT)) : [...form]
  }
  return {
    has: (skill: string) => asks.has(skill) || into.has(skill),
    asks: (skill: string) => asks.has(skill),
    /** Whether the skill can come out in one of the forms that may be on. */
    fits: (skill: string, form: string) => fitting(skill, form).some((now) => now !== NOT),
    /** The names of the forms it asks for. */
    askedBy: (skill: string) =>
      asks.get(skill)!.ids.map((id) => forms.find((one) => one.id === id)!.name).join(' or '),
    after: (skill: string, form: string) =>
      fitting(skill, form)
        .map((now) => {
          if (now === NOT || !into.has(skill)) return now
          return into.get(skill) ?? String((Number(now) + 1) % forms.length)
        })
        .join(''),
  }
}

/** What a use of which so many hits have landed gives. */
function amountOf({ amount = 1, on }: GiveData, hits: number): number {
  if (typeof amount === 'number') return amount * (on === 'each-hit' ? hits : 1)
  let sum = 0
  for (let hit = 0; hit < hits; hit++) sum += amount[Math.min(hit, amount.length - 1)]
  return sum
}

/** The states of a class and spec; none when it builds nothing up. `classBuff`: its toggle is on. */
export function statesOf(
  mechanics: ClassMechanics | undefined,
  classBuff: boolean,
): ClassStates | undefined {
  if (!mechanics) return undefined
  const { states = [], groups = [], gives = [], costs = [], versions = [], added = [], forms = [], shortens = [], restarts = [] } = mechanics
  const conditional = [...versions, ...added.filter(isConditional)]
  if (states.length + conditional.length + forms.length + shortens.length + restarts.length === 0) return undefined
  const changesForm = formsOf(mechanics, forms)

  const kept = states.map((state) => {
    const most = state.most ?? 1
    return { ...state, most, codes: Array.from({ length: most }, (_, n) => codeOf(state.id, n + 1)) }
  })
  type Kept = (typeof kept)[number]
  // A search asks for these at every step: most skills have none.
  const changes = new Set(conditional.map(({ skill }) => String(skill)))
  const again = new Set(versions.flatMap(({ skill, on_cooldown }) => (on_cooldown ? [String(skill)] : [])))
  const givesOf = new Map<string, GiveData[]>()
  for (const give of gives) {
    for (const skill of give.skills) givesOf.set(String(skill), [...(givesOf.get(String(skill)) ?? []), give])
  }
  const neededOf = ({ needed, amount }: { needed?: true | number; amount: number }) => (needed === true ? amount : needed)
  const costOf = new Map(costs.flatMap(({ skills, ...cost }) => skills.map((skill) => [String(skill), cost] as const)))
  const lasting = kept.find(({ never_empty }) => never_empty)
  const byId = new Map(kept.map((state) => [state.id, state]))
  const holdsOf = (up: ReadonlySet<string>) => holdsWith(mechanics, up)

  /** How much of a state there is at `at`, and since when. `started` holds one code of each state, that of its level. */
  const levelAt = (started: ReadonlyMap<string, number>, { codes, seconds }: Kept, at: number) => {
    for (let n = codes.length - 1; n >= 0; n--) {
      const since = started.get(codes[n])
      if (since === undefined) continue
      return seconds === undefined || at - since < seconds - EPSILON ? { level: n + 1, since } : undefined
    }
    return undefined
  }
  const set = (started: Map<string, number>, { codes }: Kept, level: number, since: number) => {
    for (const code of codes) started.delete(code)
    if (level > 0) started.set(codes[Math.min(level, codes.length) - 1], since)
  }

  return {
    begin: (started) => {
      for (const state of kept) if (state.start) set(started, state, state.start, 0)
      const first = forms.some(({ start }) => start)
      if (forms.length > 0) {
        started.set(FORM + forms.map(({ start }, n) => (first && !start ? NOT : n)).join(''), 0)
      }
    },
    addUp: (started, at, up) => {
      for (const state of kept) {
        const level = state.class_buff ? (classBuff ? state.most : 0) : (levelAt(started, state, at)?.level ?? 0)
        if (level > 0) up.add(state.codes[level - 1])
      }
      if (forms.length > 0) up.add(FORM + (formOf(started.keys()) ?? ''))
    },
    use: (started, { skill, at, up = new Set(), landed, hits = 0, start }) => {
      const form = changesForm.has(skill) ? formOf(started.keys()) : undefined
      if (form !== undefined) {
        started.delete(FORM + form)
        started.set(FORM + changesForm.after(skill, form), at)
      }
      const taken = new Set<string>()
      const take = (id: string, amount: number) => {
        const state = byId.get(id)!
        const now = levelAt(started, state, at)
        if (!now) return
        set(started, state, now.level - amount, now.since)
        taken.add(id)
      }
      const cost = costOf.get(skill)
      if (cost && cost.amount > 0) take(cost.state, cost.amount)
      const given = givesOf.get(skill) ?? []
      if (given.length === 0 && !changes.has(skill)) return taken
      const holds = holdsOf(up)
      const version = versionOf(mechanics, skill, holds, start)
      // A use left before its first hit uses nothing up.
      if (landed !== false) {
        const more = conditionalOf(mechanics, skill, holds).filter((one) => start === undefined || inStart(one, start))
        for (const { takes = {} } of [...(version ? [version] : []), ...more]) {
          for (const [id, amount] of Object.entries(takes)) take(id, amount)
        }
      }
      for (const give of given) {
        const amount = amountOf(give, hits)
        if ((give.on === 'hit' && landed === false) || amount === 0 || !holds(give)) continue
        if ((give.plain && version) || (start !== undefined && !inStart(give, start))) continue
        const state = byId.get(give.state)!
        set(started, state, (levelAt(started, state, at)?.level ?? 0) + amount, at)
        for (const { states: ids, most } of groups) {
          if (!ids.includes(give.state)) continue
          const out = ids
            .map((id) => byId.get(id)!)
            .flatMap((one) => {
              const now = levelAt(started, one, at)
              return now ? [{ one, since: now.since }] : []
            })
            .sort((a, b) => b.since - a.since)
          for (const { one } of out.slice(most)) set(started, one, 0, 0)
        }
      }
      return taken
    },
    wait: (started) => {
      for (const state of kept) if (state.wait_ends) set(started, state, 0, 0)
    },
    onCooldown: (skill, up, start) => {
      if (!again.has(skill)) return undefined
      const then = up.has(ON_COOLDOWN) ? up : new Set([...up, ON_COOLDOWN])
      const cooldown = versionOf(mechanics, skill, holdsOf(then), start)?.on_cooldown
      return cooldown === 'no' ? undefined : cooldown
    },
    givesUnhit: (skill) =>
      givesOf.get(skill)?.some(({ on }) => on === undefined) ?? false,
    empties: (skill, up, spare = false) => {
      const cost = costOf.get(skill)
      if (!cost) return undefined
      const { id, name, codes } = byId.get(cost.state)!
      const there = codes.findLastIndex((code) => up.has(code)) + 1
      const left = there - cost.amount
      if (there < (neededOf(cost) ?? 0)) return name
      if (id !== lasting?.id) return undefined
      return left <= 0 || (spare && left < lasting.never_empty!.spare) ? lasting.name : undefined
    },
    needed: (skill) => {
      const cost = costOf.get(skill)
      return cost && neededOf(cost)
    },
    balance:
      lasting &&
      ((skill, hits) => {
        const cost = costOf.get(skill)
        const given = (givesOf.get(skill) ?? []).filter((give) => give.state === lasting.id)
        return (
          given.reduce((sum, give) => sum + amountOf(give, hits), 0) -
          (cost?.state === lasting.id ? cost.amount : 0)
        )
      }),
    refused: (skill, up) => {
      if (!changesForm.asks(skill)) return undefined
      const form = formOf(up)
      return form === undefined || changesForm.fits(skill, form) ? undefined : changesForm.askedBy(skill)
    },
    notClosed: (ended) => {
      const form = formOf(ended)
      if (form === undefined || [...form].some((now, first) => now === String(first))) return undefined
      return forms[[...form].findIndex((now) => now !== NOT)]?.name
    },
    shortens: (skill, after) => [
      ...shortens
        .filter((one) => String(one.skill) === skill)
        .flatMap(({ of, seconds, right_after: right }) =>
          of
            .map(String)
            .filter((one) => !right || one === after)
            .map((one) => [one, seconds] as const),
        ),
      ...restarts
        .filter((one) => String(one.skill) === skill)
        .flatMap(({ of }) => of.map((one) => [String(one), undefined] as const)),
    ],
    now: (started, at) =>
      kept.flatMap((state): StateNow[] => {
        const up = state.class_buff ? undefined : levelAt(started, state, at)
        if (!up) return []
        const { seconds } = state
        return [{ id: state.id, level: up.level, ...(seconds !== undefined && { left: up.since + seconds - at }) }]
      }),
    held: (up) => [
      ...kept.flatMap(({ id, codes, never_empty }) => {
        const all = codes.findLastIndex((code) => up.has(code)) + 1
        // Of one that may not run out only about how much is left counts: each use takes a little of it.
        const level = never_empty ? Math.floor(all / never_empty.spare) : all
        return level > 0 ? [{ id, level }] : []
      }),
      ...(forms.length > 0 ? [{ id: FORM + formOf(up), level: 1 }] : []),
    ],
    spends: conditional.flatMap(({ skill, takes, with: asked = {}, on_cooldown: cooldown, starts }) => {
      // A use on cooldown is one more use, not a stronger one: what it adds is not known before its time is.
      if (!takes || cooldown === 'only') return []
      return [{ skill: String(skill), takes, up: new Set(Object.entries(asked).map(([id, level]) => codeOf(id, level))), start: starts?.[0] }]
    }),
  }
}
