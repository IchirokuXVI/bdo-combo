// The skill data files (decision 0031), read where they are, beside their
// combos.json; the Python scripts read them there too. Field names and rules:
// specs/research-data-files.md, "skills.json".
import ninjaSuccessionSkills from '../../docs/research/ninja-succession/skills.json'

export type SkillEntry = {
  /** `[percent, count]` of each hit the method counts, PvE. */
  hits: readonly (readonly [number, number])[]
  /** The skill's own Critical Hit Rate bonus, 0 to 1. */
  crit_bonus: number
  /** Seconds; `null` when unverified. Left out for a part of a skill (`of`). */
  cooldown?: number | null
  /** The usual input, as specs print it. */
  input: string
  /** Best frames before "anything else"; `null` when there is no such time. */
  frames: number | null
  /** Best frames of the skill played in full, when measured. */
  whole?: number
  /** Best frames as the last skill of a combo, when it differs and no `whole` is measured. */
  end?: number
  /** The skills it may directly follow; left out when any. */
  after?: readonly string[]
  /** `true`: it may start after a wait though it has `after` (Fox Claw). */
  after_wait?: true
}

/** Best frames of `skill` before the named follower `next`. */
export type PairTime = { skill: string; next: string; frames: number }

export type Effect = {
  code: string
  name: string
  /** The skills that apply it. */
  by: readonly string[]
  /** How long it is up after the start of the skill that applies it. */
  seconds: number
  /** Damage bonus of every skill that starts while it is up (0.07 is +7%). */
  bonus: number
  bonus_source: string
}

export type SkillDataFile = {
  checked: string
  region: string
  patch: string
  skills: Readonly<Record<string, SkillEntry>>
  times: readonly PairTime[]
  /** Links seen in footage: `"FC BM"` is Fox Claw then Black Moonlight. */
  pairs: {
    strong: readonly string[]
    weak: readonly string[]
    any_after: readonly string[]
  }
  effects: readonly Effect[]
}

// docs/research/ninja-succession/skills.json
export const NINJA_SUCCESSION_SKILLS =
  ninjaSuccessionSkills as unknown as SkillDataFile
