// The research data files, read where they are (the Python scripts read
// them there too), with types for the fields the app reads. Field names and
// rules: specs/research-data-files.md. Nothing that spec marks optional is
// required here.
import ninjaSuccessionFile from '../../docs/research/ninja-succession/combos.json'
import layoutsFile from '../../docs/research/ui-layout/layouts.json'

export type ComboKind = 'string' | 'combo' | 'loop'

export type ComboEntry = {
  id: string
  kind: ComboKind
  name: string
  /** Skill codes separated by spaces; `~X` is a wait before X. */
  seq: string
  /** `false` for a result recorded but not taken up. Default `true`. */
  adopted?: boolean
}

export type CombosFile = {
  combos: readonly ComboEntry[]
}

export type LayoutSlot = {
  /** `SlotNo` 0 to 19 for a cooldown slot, quickslot 1 to 20 for a quickslot. */
  slot: number
  skill: string
  /** The icon's top-left corner from the screen centre, px at UI scale 1.00. */
  dx: number
  dy: number
}

export type Layout = {
  id: string
  name: string
  class: string
  spec: string
  cd: readonly LayoutSlot[]
  qs: readonly LayoutSlot[]
}

export type Link = {
  /** `<class-spec folder>/<combo id>`, such as `ninja-succession/C1`. */
  combo: string
  layout: string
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
}

export const COMBO_SOURCES: readonly ComboSource[] = [
  {
    // docs/research/ninja-succession/combos.json
    folder: 'ninja-succession',
    class: 'Ninja',
    spec: 'Succession',
    file: ninjaSuccessionFile as CombosFile,
  },
]

export const LAYOUTS: LayoutsFile = layoutsFile as LayoutsFile
