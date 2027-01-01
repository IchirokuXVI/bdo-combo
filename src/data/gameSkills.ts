// The skills of a class and spec as read from the game's files: the files
// game-skills.json, one for each class and spec (research-data-files.md,
// "game-skills.json"; decisions 0048 and 0056). A skill is known by its
// number. Its times are worked out from its pieces (`gameTimes.ts`), and
// every one of them is an estimate (decision 0049).
//
// The files are many and large: the one of a class and spec is fetched the
// first time a page needs it, and kept.

import { useEffect, useSyncExternalStore } from 'react'
import type { ClassSpec } from './classes.ts'
import type { Gives } from './skillData.ts'

/** `[percent, hits]` of one damage line of the tooltip. */
export type GameDamage = readonly [number, number]

/** A buff of a skill. A hit names it by its place in the skill's list. */
export type GameBuff = {
  type: number
  params: readonly number[]
  /** Its length; 0: none stated. */
  seconds: number
  group: number
  level: number
  /** What it gives, one field. None: it counts for nothing. */
  gives?: Gives
  /** No hit lists it, but any hit gives it: the tooltip says so, or a learned skill makes it do (`withGiven`). */
  on_hit?: true
  /** A hit gives it, and the data does not say which or when: it is taken as given with the use, and the use does not gain from it. */
  unsure?: true
}

/** An attack of a piece. */
export type GameHit = {
  /** The file frame it lands. */
  frame: number
  /** The n-th different percentage of `damage`. 255: none. */
  line: number
  /** Damage the attack carries itself, in place of a line. */
  percent?: readonly number[]
  /** Wukong: the skill of `versions` whose damage it does. */
  version?: number
  /** Places in the list of buffs, given to monsters. */
  buffs?: readonly number[]
  /** The same, given to players. */
  pvp?: readonly number[]
  extra?: true
  aimed?: true
}

/**
 * The attacks of a piece that land, in playing order. The files also list
 * some after the frame the piece ends at: those are never played, and no way
 * out counts them (`landed_before` in scripts/research/game_files_lib.py).
 */
export const landingHits = (piece: GamePiece): readonly GameHit[] =>
  (piece.hits ?? []).filter((hit) => hit.frame <= piece.end)

/** An attack a Succession passive adds to a piece, on top. */
export type GamePassiveHit = {
  frame: number
  /** The passive. */
  skill: number
  percent: readonly number[]
  calls?: true
  /** A condition that could not be judged. */
  needs?: string
}

/** A speed change (`seconds` 0: it lasts), or slow motion. */
export type GameChange =
  | { frame: number; speed: number; seconds: number }
  | { frame: number; slow_seconds: number; slow_rate: number }

/** A piece of a route: part of an animation, in file frames, 30 a second. */
export type GamePiece = {
  start: number
  end: number
  /** 1.4 is 1.4 times. */
  speed: number
  /** Whether attack speed changes it. */
  scales: boolean
  changes?: readonly GameChange[]
  hits?: readonly GameHit[]
  passive_hits?: readonly GamePassiveHit[]
}

/**
 * A way out into another skill: the piece it leaves, from 0 (the number of
 * pieces: after the last one), the frame of that piece it is open from, the
 * start of the other skill it leads to, the attacks landed by then, and the
 * conditions that could not be judged, when every way needs one.
 */
export type GameCut =
  | readonly [number, number, string, number]
  | readonly [number, number, string, number, readonly string[]]

/**
 * The ways out into one skill: the first, the first after every attack has
 * landed, and between them the first after each other group of attacks.
 */
export type GameCuts = {
  both?: GameCut
  early?: GameCut
  between?: readonly GameCut[]
  after_hits?: GameCut
  /** The skills the game looks at first that have the same keys: one that can be used comes out in place of this one. */
  behind?: readonly number[]
}

/** How a skill begins when no skill leads into it and it does not begin from standing. */
export type Begins = 'moving' | 'after'

/** The weapon in hand, in a class and spec with two. */
export type Weapon = 'main' | 'awakening'

/** How a skill begins with one weapon in hand, when no skill leads into it. */
export type BeginsWith = {
  /** The start it then plays. */
  start: string
  /** Only out of a step, a run, a jump, a dodge or a guard. */
  moving?: true
  /** Only from a Quick Slot. */
  slot?: true
  /** From standing, as `behind` of a way out. */
  behind?: readonly number[]
}

/** The pieces in playing order, and the ways out into each other skill, by its number. */
export type GameRoute = {
  pieces: readonly GamePiece[]
  cuts: Readonly<Record<string, GameCuts>>
  /** On a start: the other way of playing it, with the key held or without, with its own ways out (decision 0057, point 2). */
  also?: GameRoute
  /** On a start: it is the way with the key held or pressed on, and `also` the start alone. */
  held?: boolean
  /** The weapon it leaves in hand, in a class and spec with two. `back`: the one it was used with. */
  ends?: Weapon | 'back'
}

export type GameSkill = {
  name: string
  /** The skill the game plays this one with, by itself: it is never a step of its own. */
  part_of?: number
  /** Seconds. */
  cooldown: number
  /** What a use costs. */
  mp: number
  stamina: number
  hp: number
  /** `[percent, hits]` for each damage line of the tooltip. */
  damage: readonly GameDamage[]
  /** The percentage of each line number of the attacks, line 1 first, where it is not the tooltip's order. */
  lines?: readonly number[]
  /**
   * A start with all the tooltip's hits lacks a damage line that other attacks of the class do:
   * a key, a form or an ammo of its own. Its attacks then do what their lines say.
   */
  line_elsewhere?: true
  /** The skill's own Critical Hit Rate bonus in points: 100 is +100%. */
  crit: number
  /** The hits the tooltip promises. A line it repeats counts each time, so it can be more than `damage` adds up to. */
  tooltip_hits: number
  quick_slot_only: boolean
  /** It can be used while it is on cooldown. */
  usable_on_cooldown?: true
  /**
   * How it begins when no skill leads into it: `moving` only out of a step, a
   * run, a jump, a dodge or a guard, `after` only out of another skill. None: from
   * standing, or from a Quick Slot.
   */
  begins?: Begins
  /** From standing, as `behind` of a way out. */
  behind?: readonly number[]
  /** The skill's own weapon, in a class and spec with two. */
  weapon?: Weapon
  /**
   * With which weapon in hand it can begin, and how; in place of `begins` and
   * `behind` in a class and spec with two. Empty: only out of another skill.
   */
  from?: Readonly<Partial<Record<Weapon, BeginsWith>>>
  /** One of these must have been used before it, however long ago. */
  needs?: readonly number[]
  /** The styles of the generator and the suggestions that leave it out. */
  not_in?: readonly string[]
  /** The key lines and the other lines of the tooltip, in the game's order. */
  keys: readonly string[]
  tooltip: readonly string[]
  buffs: readonly GameBuff[]
  /** How the attacks in the pieces compare with the tooltip. */
  hits_check?: string
  /** The skill whose number, and so whose damage, every attack of this one carries. */
  hits_under?: number
  /** The ways the skill can begin, `a` from standing. None: the skill has no time. */
  starts: Readonly<Record<string, GameRoute>>
  /** The pieces when a key is held or pressed on. */
  continues?: GameRoute
  /** What the skill becomes in Succession; its damage counts in place of the skill's. */
  form?: Partial<GameRoute> & {
    no: number
    name: string
    damage: readonly GameDamage[]
    hits_check: string
  }
  /** Attacks of what the skill calls. */
  summons?: readonly unknown[]
  /** Wukong: stronger versions that do the damage of some hits. */
  versions?: Readonly<Record<string, unknown>>
  /** One entry for each field that holds our own value (decision 0056). */
  changed?: readonly GameChanged[]
  /** Attacks whose damage only a class sheet gives (decision 0076). They are in the pieces like any other. */
  sheet?: readonly GameSheetFigure[]
}

/** Attacks whose damage comes in part from a class sheet. */
export type GameSheetFigure = {
  /** "Spirit Arrows". */
  what: string
  /** Those the files give, and all of them with the sheet's. */
  game: readonly GameDamage[]
  damage: readonly GameDamage[]
  why: string
  source: string
}

/** A field of a skill with our own value: what the files say of it, and why ours is there. */
export type GameChanged = {
  field: string
  /** The files' value, in the shape of the field. `null`: they give none. */
  game: unknown
  kind: 'set' | 'fill'
  why: string
  source: string
}

/** A skill that is still in the game's files but cannot be used anymore (decision 0056). */
export type IgnoredSkill = {
  name: string
  /** The skill the game uses in its place. */
  use?: number
  why: string
  source: string
  /** The attacks found for it. None: not looked for. */
  attacks?: number
  keys: readonly string[]
  tooltip: readonly string[]
}

/**
 * Skills of which a character can learn only one (decision 0066). One that is
 * not in `skills` is a passive, which no combo uses.
 */
export type GameChoice = {
  kind: 'rabam' | 'prime' | 'core' | 'other'
  skills: readonly { no: number; name: string }[]
}

export type GameSkillsFile = {
  client: number
  checked: string
  region: string
  class: string
  spec: string
  /**
   * Skill number → a skill that cannot be used anymore (decision 0056), with
   * the skill the game uses in its place when there is one. It is in no
   * `skills`: no combo or layout offers it, only the Skills page shows it.
   */
  ignored: Readonly<Record<string, IgnoredSkill>>
  choices: readonly GameChoice[]
  /** The Succession passives that `passive_hits` name, by number. */
  passives?: Readonly<Record<string, { name: string }>>
  /** Skill number, as text → the skill. */
  skills: Readonly<Record<string, GameSkill>>
}

/**
 * The skills a class and spec is offered, without those the file ignores:
 * each has the skill the game uses in its place, once, or nothing.
 */
export function withoutIgnored<Row extends { no: number; name: string }>(
  rows: readonly Row[],
  file: GameSkillsFile | undefined,
): readonly Row[] {
  if (!file || Object.keys(file.ignored).length === 0) return rows
  const listed = new Set(rows.map(({ no }) => no))
  return rows.flatMap((row) => {
    const gone = file.ignored[String(row.no)]
    if (!gone) return [row]
    const used = gone.use === undefined ? undefined : file.skills[String(gone.use)]
    if (gone.use === undefined || !used || listed.has(gone.use)) return []
    listed.add(gone.use)
    return [{ ...row, no: gone.use, name: used.name }]
  })
}

/** Those of the skills that can be a step of a combo: without the ones the game plays by itself with another. */
export const asSteps = <Row extends { no: number }>(rows: readonly Row[], file: GameSkillsFile | undefined) =>
  rows.filter(({ no }) => file?.skills[String(no)]?.part_of === undefined)

const files = import.meta.glob<GameSkillsFile>('../../docs/research/*/game-skills.json', {
  import: 'default',
})

/** `Dark Knight`, `Succession` → `dark-knight-succession`, the folder of its files. */
export const specFolder = (of: ClassSpec) =>
  `${of.class}-${of.spec}`.toLowerCase().replace(/ /g, '-')

const readerOf = (folder: string) => files[`../../docs/research/${folder}/game-skills.json`]

/** Whether the app has a game-skills.json to fetch for the class and spec. */
export const hasGameSkills = (of: ClassSpec) => readerOf(specFolder(of)) !== undefined

const loaded = new Map<string, GameSkillsFile>()
const loading = new Map<string, Promise<void>>()
const failed = new Set<string>()
const listeners = new Set<() => void>()
let version = 0

/**
 * Fetches the file of a class and spec, once. A fetch that failed is not
 * kept: the next page that needs it fetches again. Until then a combo shows
 * what it showed without the data; only the Skills page says that it failed.
 */
export function loadGameSkills(of: ClassSpec): Promise<void> {
  const folder = specFolder(of)
  const read = readerOf(folder)
  if (loaded.has(folder) || !read) return Promise.resolve()
  let job = loading.get(folder)
  if (!job) {
    if (failed.delete(folder)) changed()
    job = read().then(
      (file) => {
        loaded.set(folder, file)
        changed()
      },
      () => {
        failed.add(folder)
        changed()
      },
    )
    void job.finally(() => loading.delete(folder))
    loading.set(folder, job)
  }
  return job
}

/** The file of a class and spec, once it is fetched; none before, and for one with no file. */
export function loadedGameSkills(of: ClassSpec): GameSkillsFile | undefined {
  return loaded.get(specFolder(of))
}

function changed() {
  version += 1
  for (const listener of listeners) listener()
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * Fetches the game-file data of these classes and specs, each as
 * `class|spec`, and draws the page again when one arrives. The number it
 * gives changes with each arrival: a page that keeps a worked-out value
 * names it among what that value depends on.
 */
export function useGameSkills(specs: readonly string[]): number {
  const wanted = specs.join('\n')
  useEffect(() => {
    for (const one of wanted === '' ? [] : wanted.split('\n')) {
      const [className, spec] = one.split('|')
      void loadGameSkills({ class: className, spec })
    }
  }, [wanted])
  return useSyncExternalStore(subscribe, () => version)
}

/**
 * The files of these classes and specs for the Skills pages: each file once
 * it is there, and whether one could not be fetched.
 */
export function useSkillFiles(specs: readonly ClassSpec[]) {
  const wanted = specs.map(specKey).join('\n')
  useEffect(() => {
    for (const one of wanted === '' ? [] : wanted.split('\n')) {
      const [className, spec] = one.split('|')
      void loadGameSkills({ class: className, spec })
    }
  }, [wanted])
  useSyncExternalStore(subscribe, () => version)
  return {
    files: specs.map(loadedGameSkills),
    failed: specs.some((of) => failed.has(specFolder(of))),
    retry: () => {
      for (const of of specs) void loadGameSkills(of)
    },
  }
}

/** `Hashashin|Succession`, what `useGameSkills` takes. */
export const specKey = (of: ClassSpec) => `${of.class}|${of.spec}`
