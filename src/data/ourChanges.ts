// What we corrected by hand, over all classes: overrides.json
// (research-data-files.md, "overrides.json"; decision 0056), and how the
// source of a value reads. The file is small and comes with the app; the
// names of the skills need the game-skills.json of their class.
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

export type SourceText = { text: string; href?: string; /** "2026-12-24", "read 2026-12-24". */ date?: string }

/** The name a test of our own in the game is shown with. */
const TESTER = 'Ichiroku'

/** What a link is, by its site. Any other link is named by its site. */
const SITES: Readonly<Record<string, string>> = {
  'docs.google.com': 'Class sheet',
  'www.youtube.com': 'Video',
  'www.naeu.playblackdesert.com': 'Patch notes',
}

/**
 * Where a value comes from, for the user: "user, 2026-12-24" is a test in the
 * game; any other is a link, who made what is there, and its date or the day
 * it was read: "https://…, by Kslpx, 2026-09-09".
 */
export function sourceText(source: string): SourceText {
  const test = /^user, (.+)$/.exec(source)
  if (test) return { text: `Tested in-game by ${TESTER}`, date: test[1] }
  const link = /^(https?:\/\/\S+?)(?:, by (.+?))?(?:, ((?:read )?[\d-]+))?$/.exec(source)
  if (!link) return { text: source }
  const [, href, by, date] = link
  const { hostname } = new URL(href)
  return { text: (SITES[hostname] ?? hostname) + (by ? ` by ${by}` : ''), href, date }
}
