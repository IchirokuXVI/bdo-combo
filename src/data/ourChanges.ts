// What we corrected by hand, over all classes: overrides.json
// (research-data-files.md, "overrides.json"; decision 0056). The file is
// small and comes with the app, so the number of changes needs no class's
// game-skills.json; the names of the skills do.
import overridesFile from '../../docs/research/game-files/overrides.json'
import { CLASS_SPECS, type ClassSpec } from './classes.ts'
import { specFolder, type GameDamage } from './gameSkills.ts'

/** An entry of overrides.json. */
export type Override = {
  /** The folder of the class and spec: `hashashin-succession`. */
  spec: string
  skill: number
  why: string
  source: string
  client: number
} & (
  | { kind: 'set'; field: string; value: unknown; was: unknown }
  | { kind: 'fill'; field: string; value: unknown }
  | {
      kind: 'ignore'
      was: { damage: readonly GameDamage[]; cooldown: number }
      /** The skill the game uses in its place. */
      use?: number
    }
)

export type LeftOut = Extract<Override, { kind: 'ignore' }>

type OverridesFile = { checked: string; region: string; overrides: readonly Override[] }

export const OVERRIDES = overridesFile as unknown as OverridesFile

/** The class and spec of an entry. */
export const specOf = (entry: Pick<Override, 'spec'>): ClassSpec =>
  CLASS_SPECS.find((of) => specFolder(of) === entry.spec)!

/** The entry of a skill we left out, by its number: what was read of it. */
export function leftOut(
  of: ClassSpec,
  no: string,
  overrides: readonly Override[] = OVERRIDES.overrides,
): LeftOut | undefined {
  const folder = specFolder(of)
  return overrides.find(
    (entry): entry is LeftOut =>
      entry.kind === 'ignore' && entry.spec === folder && String(entry.skill) === no,
  )
}

export type SourceText = { text: string; href?: string }

/**
 * Where a correction comes from, for the user: "user, 2026-12-24" is our own
 * test, "https://…, read 2026-12-24" the patch notes behind that link.
 */
export function sourceText(source: string): SourceText {
  const test = /^user, (.+)$/.exec(source)
  if (test) return { text: `Our test in the game, ${test[1]}` }
  const link = /^(https?:\/\/\S+?)(?:, read (.+))?$/.exec(source)
  if (link) return { text: link[2] ? `Patch notes, read ${link[2]}` : 'Patch notes', href: link[1] }
  return { text: source }
}
