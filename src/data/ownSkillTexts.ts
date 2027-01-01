// What we typed in for the skills of Succession Ninja, over what the app reads
// from the game: an input, and where the game keeps an input guide text. In
// docs/research/ninja-succession/skill-texts.json.
import textsFile from '../../docs/research/ninja-succession/skill-texts.json'
import type { ClassSpec } from './classes.ts'
import type { ClassInfo } from './skillInfo.ts'
import type { Skills } from './skillNumbers.ts'

/** Of Succession Ninja: skill number → our input, and where the game keeps its input guide text. */
const texts: Readonly<Record<string, { input?: string; note_no?: number }>> = textsFile.skills
const hasTexts = (of: ClassSpec) => of.class === 'Ninja' && of.spec === 'Succession'

const withInputs = new WeakMap<ClassInfo, ClassInfo>()

/**
 * What the tooltips say of the skills of a class and spec, with our inputs
 * over theirs, where the tooltip's first line is a sentence or leaves a part
 * out. The same tooltips give the same object.
 */
export function withOwnInputs(of: ClassSpec, info: ClassInfo | undefined): ClassInfo | undefined {
  if (!info || !hasTexts(of)) return info
  const known = withInputs.get(info)
  if (known) return known
  const own = Object.entries(texts).flatMap(([no, { input }]) =>
    info[no] && input !== undefined ? [[no, { ...info[no], input }]] : [],
  )
  const made: ClassInfo = { ...info, ...Object.fromEntries(own) }
  withInputs.set(info, made)
  return made
}

/** The same skills, where the input guide text has a number of its own. Each has its number as its name: none is shown. */
const NINJA_NOTES: Skills = Object.fromEntries(
  Object.entries(texts).flatMap(([no, { note_no }]) =>
    note_no === undefined ? [] : [[no, { name: no, no: Number(no), note_no }]],
  ),
)
const NO_NOTES: Skills = {}

/**
 * The skills of a class and spec whose input guide text the game is known to
 * keep under another number (`note_no`), by their number. Not by the number
 * alone: Ninja and Kunoichi share skills, and were seen only on a Ninja.
 */
export const knownNotes = (of: ClassSpec): Skills => (hasTexts(of) ? NINJA_NOTES : NO_NOTES)
