// What a class builds up with some skills and uses up with others: marks,
// counters, helpers with a time (decision 0081; dps-method.md, "What a class
// builds up"). The values are in docs/research/damage/class-mechanics.json;
// nothing here knows a class (decision 0065, point 2).
//
// A state that is up is a code in the set of what is up at a step, as a buff
// is: `state:ghost:1`, the number being how much of it there is. So the
// damage, the search and what a loop carries see it with no rule of their own.
import type { Addition, Asks, ClassMechanics, GiveData, StateData, Version } from './classMechanics.ts'

const STATE = 'state:'
/** In the set of what is up at a step that is used on cooldown. */
export const ON_COOLDOWN = 'on-cooldown'
/** Seconds compared as `scoreCombo` compares them. */
const EPSILON = 1e-9

const codeOf = (id: string, level: number) => `${STATE}${id}:${level}`

/** Whether a code of what is up is one of these and no buff. */
export const isState = (code: string) => code.startsWith(STATE) || code === ON_COOLDOWN

/** One use of a skill, as the states need it. */
export type StateUse = {
  skill: string
  at: number
  /** What was up when it started. */
  up?: ReadonlySet<string>
  /** `false`: it has attacks and none has landed. */
  landed?: boolean
}

/** Something that uses a state up, for the worth of building it. */
export type Spend = { skill: string; takes: Readonly<Record<string, number>>; up: ReadonlySet<string> }

export type ClassStates = {
  /** Adds what is up at the first step of a combo. */
  begin: (started: Map<string, number>) => void
  /** Adds the states that are up at `at`. */
  addUp: (started: ReadonlyMap<string, number>, at: number, up: Set<string>) => void
  /** What a use ends and gives, from its start. */
  use: (started: Map<string, number>, use: StateUse) => void
  /** What a wait ends. */
  wait: (started: Map<string, number>) => void
  /**
   * Whether the skill can be used on cooldown with this up, which does not start the cooldown again.
   * `either`: it then does the same as off cooldown, so nobody waits for it.
   */
  onCooldown: (skill: string, up: ReadonlySet<string>) => 'either' | 'only' | undefined
  /** Whether a use of the skill gives a state although none of its hits lands. */
  givesUnhit: (skill: string) => boolean
  /** How much of each state is up. */
  held: (up: ReadonlySet<string>) => readonly { id: string; level: number }[]
  spends: readonly Spend[]
}

/** The version of the skill that this up gives; none: it does its plain damage. */
export const versionOf = (
  { versions = [] }: ClassMechanics,
  skill: string,
  holds: (asks: Asks) => boolean,
): Version | undefined => versions.find((one) => String(one.skill) === skill && holds(one))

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

/** What is up, as conditions ask for it. */
export function holdsWith(states: readonly StateData[], up: ReadonlySet<string>) {
  const levelOf = (id: string) => {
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

/** The states of a class and spec; none when it builds nothing up. `classBuff`: its toggle is on. */
export function statesOf(
  mechanics: ClassMechanics | undefined,
  classBuff: boolean,
): ClassStates | undefined {
  if (!mechanics) return undefined
  const { states = [], gives = [], versions = [], added = [] } = mechanics
  const conditional = [...versions, ...added.filter(isConditional)]
  if (states.length === 0 && conditional.length === 0) return undefined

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
  const byId = new Map(kept.map((state) => [state.id, state]))
  const holdsOf = (up: ReadonlySet<string>) => holdsWith(states, up)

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
    },
    addUp: (started, at, up) => {
      for (const state of kept) {
        const level = state.class_buff ? (classBuff ? state.most : 0) : (levelAt(started, state, at)?.level ?? 0)
        if (level > 0) up.add(state.codes[level - 1])
      }
    },
    use: (started, { skill, at, up = new Set(), landed }) => {
      const given = givesOf.get(skill) ?? []
      if (given.length === 0 && !changes.has(skill)) return
      const holds = holdsOf(up)
      const version = versionOf(mechanics, skill, holds)
      // A use left before its first hit uses nothing up.
      if (landed !== false) {
        for (const { takes = {} } of [...(version ? [version] : []), ...conditionalOf(mechanics, skill, holds)]) {
          for (const [id, amount] of Object.entries(takes)) {
            const state = byId.get(id)!
            const now = levelAt(started, state, at)
            if (now) set(started, state, now.level - amount, now.since)
          }
        }
      }
      for (const give of given) {
        if ((give.on === 'hit' && landed === false) || !holds(give)) continue
        const state = byId.get(give.state)!
        set(started, state, (levelAt(started, state, at)?.level ?? 0) + (give.amount ?? 1), at)
      }
    },
    wait: (started) => {
      for (const state of kept) if (state.wait_ends) set(started, state, 0, 0)
    },
    onCooldown: (skill, up) => {
      if (!again.has(skill)) return undefined
      const then = up.has(ON_COOLDOWN) ? up : new Set([...up, ON_COOLDOWN])
      const cooldown = versionOf(mechanics, skill, holdsOf(then))?.on_cooldown
      return cooldown === 'no' ? undefined : cooldown
    },
    givesUnhit: (skill) =>
      givesOf.get(skill)?.some(({ on }) => on !== 'hit') ?? false,
    held: (up) =>
      kept.flatMap(({ id, codes }) => {
        const level = codes.findLastIndex((code) => up.has(code)) + 1
        return level > 0 ? [{ id, level }] : []
      }),
    spends: conditional.flatMap(({ skill, takes, with: asked = {}, on_cooldown: cooldown }) => {
      // A use on cooldown is one more use, not a stronger one: what it adds is not known before its time is.
      if (!takes || cooldown === 'only') return []
      return [{ skill: String(skill), takes, up: new Set(Object.entries(asked).map(([id, level]) => codeOf(id, level))) }]
    }),
  }
}
