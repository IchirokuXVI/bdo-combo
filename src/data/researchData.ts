// The research data files, read where they are (the Python scripts read
// them there too), with types for the fields the app reads. Field names and
// rules: specs/research-data-files.md. Nothing that spec marks optional is
// required here.
import drakaniaSuccessionFile from '../../docs/research/drakania-succession/combos.json'
import guardianSuccessionFile from '../../docs/research/guardian-succession/combos.json'
import ninjaSuccessionFile from '../../docs/research/ninja-succession/combos.json'
import layoutsFile from '../../docs/research/ui-layout/layouts.json'
import { loadedGameSkills, type GameSkillsFile } from './gameSkills.ts'
import type { Spacing } from './layoutEditing.ts'
import type { SlotKeys } from './quickSlotKeys.ts'
import { keysInNumbers, seqInNumbers, slotsInNumbers, withOwnInputs } from './skillCodes.ts'
import { loadedSkillInfo, type ClassInfo } from './skillInfo.ts'

export type ComboKind = 'string' | 'combo' | 'loop'

export type ComboEntry = {
  id: string
  kind: ComboKind
  name: string
  /** Skill numbers separated by spaces, codes in combos.json; `~X` is a wait before X. */
  seq: string
  /** Source ids, `computed: <script>`, `user, <date>` or `agent, <date>`. */
  source: string
  /** `false` for a result recorded but not taken up. Default `true`. */
  adopted?: boolean
  /** The paragraph under the figures on the combo's page; none when missing. */
  about?: string
}

export type SkillCode = {
  name: string
  short?: string
  /** The skill this is a part of: it uses that skill's slot and cooldown. */
  of?: string
  /** Whether the game lets it go in a quickslot. A part of a skill has none. */
  quickslot?: boolean
  /**
   * The number the game's files know the skill by (`SkillNo`), written when a
   * layout is applied. None: the app cannot put the skill in a slot.
   */
  no?: number
  /** The number written in a quickslot, when it is not `no`. */
  quick_no?: number
  /** The number the game keeps the skill's input guide text under, when it is known and not `no`. */
  note_no?: number
  /** The usual input, only where it is written over the tooltip's (decision 0071). */
  input?: string
}

export type CombosFile = {
  /** Code → skill, as combos.json has them. None in the app: it knows a skill by its number (decision 0071). */
  skills: Readonly<Record<string, SkillCode>>
  combos: readonly ComboEntry[]
}

/** A slot with its place on the layout. */
export type PlacedSlot = {
  /** `SlotNo` 0 to 19 for a cooldown slot, quickslot 1 to 20 for a quickslot. */
  slot: number
  /** `null`: no skill yet, only in a saved layout. */
  skill: string | null
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00. */
  dx: number
  dy: number
}

/**
 * A slot of a layout. One with no place has a skill but is not shown on the
 * layout, only in a saved one (decision 0095, row 17).
 */
export type LayoutSlot = PlacedSlot | { slot: number; skill: string; dx?: undefined; dy?: undefined }

export type Layout = {
  id: string
  name: string
  class: string
  spec: string
  /** Skill code → the input shown on its slot, for a layout shown with no link. */
  inputs?: Readonly<Record<string, string>>
  /** Quick slot number → its key. Only a saved layout has them. */
  keys?: SlotKeys
  /** The spacing its places had, taken out of them. */
  spacing?: Spacing
  cd: readonly LayoutSlot[]
  qs: readonly LayoutSlot[]
}

export type Link = {
  /** `<class-spec folder>/<combo id>`, such as `ninja-succession/C1`. */
  combo: string
  layout: string
  /** Skill code → the input shown on its slot in this combo, when not the usual one. */
  inputs?: Readonly<Record<string, string>>
  /** `cd<n>` or `qs<n>` → the combo's step numbers (from 1) used at that slot. */
  steps?: Readonly<Record<string, readonly number[]>>
  /** Only in a saved link: its layout is the one on the combo's card. */
  card?: true
}

export type LayoutsFile = {
  layouts: readonly Layout[]
  links: readonly Link[]
}

/**
 * One combos.json and the class and spec it holds. A combo's class and
 * spec come from the folder of its file, which is also the first part of
 * its id in `links`; they are never guessed from a skill code.
 */
export type ComboSource = {
  folder: string
  class: string
  spec: string
  file: CombosFile
  /**
   * Its game-skills.json, once that file is fetched: times, hits and links
   * from the game's files (decision 0049). None: no DPS (decision 0027).
   */
  game?: GameSkillsFile
  /**
   * Skill number → name, for the saved combos and layouts: from
   * skill-classes.json, once that table is loaded.
   */
  names?: Readonly<Record<string, string>>
  /**
   * The skills of the class and spec, one for each skill
   * (app-screens.md, "Which skills a class and spec has"): what a slot of
   * a layout can be given. From skill-classes.json, once it is loaded.
   */
  listed?: readonly { no: number; name: string }[]
  /**
   * Skill number → what its tooltip says: icon, cooldown, input, damage lines, effects and protections. From the
   * class's skill-tooltips.json files, once they are fetched.
   */
  info?: ClassInfo
}

/**
 * A skill's name, wherever the app shows one. With none in the files, what
 * is saved: its number or code (decision 0027).
 */
export function skillName(
  source: Pick<ComboSource, 'names' | 'info'> & { file: Pick<CombosFile, 'skills'> },
  code: string,
): string {
  return (
    source.file.skills[code]?.name ?? source.names?.[code] ?? source.info?.[code]?.name ?? code
  )
}

/** The classes and specs with ready-made combos and strings. */
export const COMBO_SOURCES: readonly ComboSource[] = [
  {
    // docs/research/ninja-succession/combos.json
    folder: 'ninja-succession',
    class: 'Ninja',
    spec: 'Succession',
    file: {
      skills: {},
      combos: (ninjaSuccessionFile as CombosFile).combos.map((entry) => ({
        ...entry,
        seq: seqInNumbers(entry.seq),
      })),
    },
  },
  {
    // docs/research/guardian-succession/combos.json: skill numbers, no codes.
    folder: 'guardian-succession',
    class: 'Guardian',
    spec: 'Succession',
    file: guardianSuccessionFile as CombosFile,
  },
  {
    // docs/research/drakania-succession/combos.json: skill numbers, no codes.
    folder: 'drakania-succession',
    class: 'Drakania',
    spec: 'Succession',
    file: drakaniaSuccessionFile as CombosFile,
  },
]

const inNumbers = <T extends { inputs?: Readonly<Record<string, string>> }>(one: T): T =>
  one.inputs ? { ...one, inputs: keysInNumbers(one.inputs) } : one

// docs/research/ui-layout/layouts.json. Over `unknown`: TypeScript gives each `inputs` the skills of the others too, as
// `undefined`. research_data.py checks the file.
const { layouts, links } = layoutsFile as unknown as LayoutsFile
export const LAYOUTS: LayoutsFile = {
  layouts: layouts.map((layout) => ({
    ...inNumbers(layout),
    cd: slotsInNumbers(layout.cd),
    qs: slotsInNumbers(layout.qs),
  })),
  links: links.map(inNumbers),
}

/** The folder name saved combos go by, where a ready-made one has its file's. */
export const SAVED_FOLDER = 'saved'

/**
 * A source with what is fetched of its class and spec by now: what the
 * tooltips say (`useSkillInfo`), and the times of the game's files
 * (`useGameSkills`). Until then its skills are shown by their number
 * (decision 0027).
 */
export const withFetched = (source: ComboSource): ComboSource => ({
  ...source,
  info: withOwnInputs(source, loadedSkillInfo(source.class, source.spec)),
  game: loadedGameSkills(source),
})

/** The source of a class and spec: with no combos when there are no ready-made ones. */
export function sourceFor(
  className: string,
  spec: string,
  sources: readonly ComboSource[] = COMBO_SOURCES,
): ComboSource {
  return withFetched(
    sources.find((source) => source.class === className && source.spec === spec) ?? {
      folder: '',
      class: className,
      spec,
      file: { skills: {}, combos: [] },
    },
  )
}
