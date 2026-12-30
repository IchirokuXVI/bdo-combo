// The skills of a class, from skill-classes.json: one row
// for each skill, in the version its spec uses (app-screens.md, "Which
// skills a class and spec has"). Which rank is the highest, and which base
// a Prime or Absolute belongs to, is in the table (`top`, `base`): this
// file does not work it out from names.
//
// The table is large: it is loaded only when it is needed.

import { useEffect, useState } from 'react'
import { skillsOfSeq } from './seq.ts'

/** An entry of `skills` in skill-classes.json (research-data-files.md). */
export type SkillTableEntry = {
  no: number
  name: string
  classes: readonly string[]
  spec?: 'Succession' | 'Awakening'
  /** On a lower rank: the number of the highest rank. */
  top?: number
  /** On the highest rank of a Prime or Absolute: its bases. */
  base?: readonly number[]
  /** By spec and class: the skill that takes its place there. */
  replaced?: Readonly<Record<string, Readonly<Record<string, number>>>>
}

export type SkillTable = { skills: readonly SkillTableEntry[] }

let loading: Promise<SkillTable> | undefined

/**
 * The table, fetched the first time it is needed and not with every page.
 * A fetch that failed is not kept: the next call fetches again.
 */
export function loadSkillTable(): Promise<SkillTable> {
  loading ??= import('../../docs/research/skill-classes.json').then(
    ({ default: file }) => file as unknown as SkillTable,
    (reason: unknown) => {
      loading = undefined
      throw reason
    },
  )
  return loading
}

/** The table for a page: read, still being read, or not read. */
export type ReadTable = {
  /** Once it is read, and nothing before. */
  table?: SkillTable
  /** Given when the read failed: reads it again. */
  onReadAgain?: () => void
}

/**
 * The table once it is loaded. It is fetched only when `needed`: a page
 * that shows a combo or a layout of skill numbers. `load` is for stories.
 */
export function useSkillTable(needed: boolean, load = loadSkillTable): ReadTable {
  const [table, setTable] = useState<SkillTable>()
  // Counts the tries, so "Try again" starts a new one.
  const [tries, setTries] = useState(0)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!needed || table) return
    let gone = false
    load().then(
      (loaded) => {
        if (!gone) setTable(loaded)
      },
      () => {
        if (!gone) setFailed(true)
      },
    )
    return () => {
      gone = true
    }
  }, [needed, table, tries, load])
  const onReadAgain = () => {
    setFailed(false)
    setTries(tries + 1)
  }
  return { table, onReadAgain: failed ? onReadAgain : undefined }
}

/** The steps of a layout's slots, written as a combo's `seq`, for `skillNames`. */
export function slotSeq(layout: {
  cd: readonly { skill: string | null }[]
  qs: readonly { skill: string | null }[]
}): string {
  return [...layout.cd, ...layout.qs].flatMap(({ skill }) => skill ?? []).join(' ')
}

/** The names of the skill numbers in `seqs`, by number as text; one the table lacks has none. */
export function skillNames(table: SkillTable, seqs: readonly string[]): Record<string, string> {
  const wanted = new Set(seqs.flatMap(skillsOfSeq))
  const names: Record<string, string> = {}
  for (const { no, name } of table.skills) {
    if (wanted.has(String(no))) names[String(no)] = name
  }
  return names
}

const PRIME = ['Prime:', 'Succession:']
const ABSOLUTE = 'Absolute:'

const isPrime = (entry: SkillTableEntry) => PRIME.some((prefix) => entry.name.startsWith(prefix))
const isAbsolute = (entry: SkillTableEntry) => entry.name.startsWith(ABSOLUTE)

/** The name without its version's prefix, to put the rows in order. */
function plainName(entry: SkillTableEntry): string {
  return entry.name.replace(/^(Prime:|Succession:|Absolute:)\s*/, '')
}

/**
 * The skills a class and spec has, one for each skill: for Succession the
 * Prime, else the Absolute, else the base; for any other spec the
 * Absolute, else the base, never a Prime. Awakening skills only for a spec
 * other than Succession. A version with no base of this class is a skill
 * of its own (a Prime for Succession only). A skill that another one
 * replaces is not there, whatever the names say (decision 0092).
 */
export function classSkills(
  table: SkillTable,
  className: string,
  spec: string,
): readonly SkillTableEntry[] {
  // Worked out once for a table, class and spec: a page asks again each time it is drawn.
  const ofTable = worked.get(table) ?? new Map<string, readonly SkillTableEntry[]>()
  worked.set(table, ofTable)
  const key = `${className}\n${spec}`
  const rows = ofTable.get(key) ?? workOut(table, className, spec)
  ofTable.set(key, rows)
  return rows
}

const worked = new WeakMap<SkillTable, Map<string, readonly SkillTableEntry[]>>()

function workOut(table: SkillTable, className: string, spec: string): SkillTableEntry[] {
  const succession = spec === 'Succession'
  const own = table.skills.filter(
    (entry) =>
      entry.classes.includes(className) &&
      entry.top === undefined &&
      !entry.name.startsWith('Black Spirit:'),
  )
  const versions = own.filter((entry) => isPrime(entry) || isAbsolute(entry))
  const bases = own.filter((entry) => !isPrime(entry) && !isAbsolute(entry))
  const baseNumbers = new Set(bases.map((entry) => entry.no))
  const versionsOf = new Map<number, SkillTableEntry[]>()
  const alone: SkillTableEntry[] = []
  for (const version of versions) {
    const of = (version.base ?? []).filter((no) => baseNumbers.has(no))
    if (of.length === 0) alone.push(version)
    for (const no of of) versionsOf.set(no, [...(versionsOf.get(no) ?? []), version])
  }

  const rows: SkillTableEntry[] = []
  const used = new Set<number>()
  const add = (entry: SkillTableEntry | undefined) => {
    if (entry && !used.has(entry.no)) {
      used.add(entry.no)
      rows.push(entry)
    }
  }
  for (const base of bases) {
    const mine = (versionsOf.get(base.no) ?? []).filter((entry) => !used.has(entry.no))
    const prime = mine.find(isPrime)
    const absolute = mine.find(isAbsolute)
    const awakening = base.spec === 'Awakening'
    if (succession) {
      if (prime) add(prime)
      else if (!awakening) add(absolute ?? base)
    } else {
      add(awakening ? base : (absolute ?? base))
    }
  }
  for (const version of alone) {
    if (isAbsolute(version) || succession) add(version)
  }
  return rows
    .filter((entry) => entry.replaced?.[spec]?.[className] === undefined)
    .sort((a, b) => plainName(a).localeCompare(plainName(b)) || a.no - b.no)
}
