// The skill data files (decision 0031), read where they are, beside their
// combos.json; the Python scripts read them there too. Field names and rules:
// specs/research-data-files.md, "skills.json".
import buffsFile from '../../docs/research/damage/buffs.json'
import zonesFile from '../../docs/research/damage/zones.json'
import ninjaSuccessionSkills from '../../docs/research/ninja-succession/skills.json'

/**
 * What a buff gives (research-data-files.md, "What a buff gives"): AP as
 * points (`melee_ap: 20`), `monster_dp` below 0, the others as shares
 * (`attack_speed: 0.15` is +15%). Only what the buff has.
 */
export type Gives = Readonly<Record<string, number>>

export type SkillEntry = {
  /** `[percent, count]` of each hit the method counts, PvE. */
  hits: readonly (readonly [number, number])[]
  /** The skill's own Critical Hit Rate bonus, 0 to 1. */
  crit_bonus: number
  /** Which AP buff counts for it, besides All AP. */
  type: 'melee' | 'ranged' | 'magic'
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
  /** The frames, of each of its times, that attack speed does not change. Left out: 0. */
  fixed?: number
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
  /** What it gives to every skill that starts while it is up. */
  gives: Gives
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

/** A zone of zones.json (research-data-files.md, "zones.json"). */
export type Zone = {
  id: string
  name: string
  /** What the monsters take off the player's AP. */
  reduction: number
  /** The AP cap: above it AP counts for `over_cap` of its value. */
  cap: number
  over_cap: number
  /** The official recommended total AP, when the zone has one. */
  recommended_ap?: number
}

export type ZonesFile = {
  /** The id of the zone used when the user names none. */
  default: string
  zones: readonly Zone[]
}

/** A toggle of buffs.json: Black Spirit's Rage, or a class buff. */
export type ToggleBuff = { skill: number; name: string; gives: Gives }

export type BuffsFile = {
  rage: ToggleBuff & { except?: readonly string[] }
  /** Class and spec folder (`ninja-succession`) → its class buff. */
  class_buffs: Readonly<Record<string, ToggleBuff>>
}

// docs/research/damage/zones.json
export const ZONES = zonesFile as ZonesFile
// docs/research/damage/buffs.json
export const BUFFS = buffsFile as unknown as BuffsFile
