// What the tooltips say of the skills of every class: the files
// skill-tooltips.json, one for each class and spec
// (research-data-files.md, "skill-tooltips.json"). A skill is known by its
// number. Nothing here has an animation time: a class with only this data
// has no times and no DPS (decision 0027).
//
// The files are many: those of a class are fetched the first time a page
// needs that class, and kept.

import { useEffect, useSyncExternalStore } from 'react'

/** One damage line of a tooltip. */
export type DamageLine = {
  /** The line as the tooltip prints it. */
  text: string
  /** What the line calls the damage, such as "Attack" or "Last attack". */
  attack: string
  percent: number
  hits?: number
  /** What the line says after the hits, such as "max 3 hits". */
  rest?: string
  /** The heading the line stands under, such as "Marni Rounds". */
  block?: string
}

export type ProtectionKind = 'super armor' | 'forward guard' | 'invincible'

/** A line of a tooltip that states a protection. */
export type Protection = { text: string; kinds: readonly ProtectionKind[]; block?: string }

/** An entry of `skills` in a skill-tooltips.json. */
export type SkillInfo = {
  name: string
  /** The numbers of the lower ranks. */
  ranks?: readonly number[]
  /** The icon's file name, without `.webp`. */
  icon?: string
  /** Seconds. */
  cooldown?: number
  /** The key command, as the tooltip prints it, line by line. */
  command?: readonly string[]
  /** The usual input in the form the app prints, or `quick slot`. */
  input?: string
  /** Whether the tooltip says the skill can go in a quick slot. */
  quickslot: boolean
  damage?: readonly DamageLine[]
  crit_bonus?: number
  effects?: readonly string[]
  protections?: readonly Protection[]
  pvp?: readonly string[]
}

export type SkillInfoFile = {
  class: string
  spec: string
  skills: Readonly<Record<string, SkillInfo>>
}

/** A skill of a class, with the address of its icon. */
export type KnownSkill = SkillInfo & { iconUrl?: string }

/**
 * The skills of one class, of every spec, by number as text. A lower rank
 * has the entry of its highest rank.
 */
export type ClassInfo = Readonly<Record<string, KnownSkill>>

const files = import.meta.glob<SkillInfoFile>('../../docs/research/*/skill-tooltips.json', {
  import: 'default',
})

/** `Dark Knight` → `dark-knight`, the start of its folders' names. */
const folderStart = (className: string) => className.toLowerCase().replace(/ /g, '-')

/** The files of a class: `<class>-<spec>/skill-tooltips.json`. */
function filesOf(className: string) {
  const folder = new RegExp(`/${folderStart(className)}-[a-z]+/skill-tooltips\\.json$`)
  return Object.entries(files)
    .filter(([path]) => folder.test(path))
    .map(([, read]) => read)
}

/**
 * One class's files as one list. A skill with a Succession version says something else in the file of Succession
 * (decision 0089): the entry of `spec` wins, and with none given that of the last file.
 */
export function classInfo(
  read: readonly SkillInfoFile[],
  icons: Readonly<Record<string, string>>,
  spec?: string,
): ClassInfo {
  const all: Record<string, KnownSkill> = {}
  const own = read.filter((file) => file.spec === spec)
  for (const file of [...read.filter((one) => one.spec !== spec), ...own]) {
    for (const [number, skill] of Object.entries(file.skills)) {
      const known = { ...skill, iconUrl: skill.icon ? icons[skill.icon] : undefined }
      for (const rank of skill.ranks ?? []) all[String(rank)] = known
      all[number] = known
    }
  }
  return all
}

/** By class: its list for a spec, or for none, worked out once each. */
const loaded = new Map<string, (spec: string | undefined) => ClassInfo>()

function listsOf(read: readonly SkillInfoFile[], icons: Readonly<Record<string, string>>) {
  const made = new Map<string | undefined, ClassInfo>()
  return (spec: string | undefined) => {
    const list = made.get(spec) ?? classInfo(read, icons, spec)
    made.set(spec, list)
    return list
  }
}
const loading = new Map<string, Promise<void>>()
const listeners = new Set<() => void>()
let version = 0

/**
 * Fetches the files of a class, once. A fetch that failed is not kept: the
 * next page that needs the class fetches again. Until then the class shows
 * what it showed without the data, and nothing says that it failed.
 */
export function loadSkillInfo(className: string): Promise<void> {
  if (loaded.has(className)) return Promise.resolve()
  const reads = filesOf(className)
  if (reads.length === 0) return Promise.resolve()
  let job = loading.get(className)
  if (!job) {
    job = Promise.all([
      Promise.all(reads.map((read) => read())),
      import('./skillIconUrls.ts'),
    ]).then(
      ([read, { SKILL_ICON_URLS }]) => {
        loaded.set(className, listsOf(read, SKILL_ICON_URLS))
        version += 1
        for (const listener of listeners) listener()
      },
      () => undefined,
    )
    void job.finally(() => loading.delete(className))
    loading.set(className, job)
  }
  return job
}

/**
 * The skills of a class, as their tooltips are in `spec` when it is given, once its files are fetched; none before,
 * and for a class with no file.
 */
export function loadedSkillInfo(className: string, spec?: string): ClassInfo | undefined {
  return loaded.get(className)?.(spec)
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

/**
 * Fetches the tooltip data of these classes and draws the page again when
 * one arrives. The number it gives changes with each arrival: a page that
 * keeps a worked-out value names it among what that value depends on.
 */
export function useSkillInfo(classes: readonly string[]): number {
  const wanted = classes.join('\n')
  useEffect(() => {
    for (const className of wanted === '' ? [] : wanted.split('\n')) void loadSkillInfo(className)
  }, [wanted])
  return useSyncExternalStore(subscribe, () => version)
}
