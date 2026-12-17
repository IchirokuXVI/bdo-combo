# DPS method

Status: draft
Last updated: 2026-12-15

The one formula and assumption set behind every DPS number in this project.
It is the convention of the community DPS sheets (Quiw's Succession Ninja
sheet and the cross-class DPS Summary sheet), adopted unchanged so our
numbers can be compared with theirs. Sources:
[`../docs/research/sources.md`](../docs/research/sources.md) S01 and S03.
Terms: [`glossary.md`](glossary.md).

## Unit

Skill damage percent per second, written `%/s`. It is a sum of tooltip
damage percentages, not hit points. It compares skills and combos of one
class under fixed assumptions. It does not predict damage on a monster.

## Formulas

| Quantity | Formula |
|---|---|
| `base` | Sum over the skill's hits of `tooltip percent × hit count`, PvE values |
| `p` | `min(1, skill crit bonus + crit_rate)` |
| `damage` | `base × (1 + (crit_damage − 1) × p)` |
| `time_s` | `frames / 60` |
| Skill `%/s` | `damage / time_s` |
| Combo damage | Sum of `damage` of every use in the window |
| Combo time | Sum of `time_s` of every use in the window, plus forced waits |
| Combo `%/s` | `combo damage / combo time` |
| Skill share | `damage of that use / combo damage` |

`frames` is taken for the exact way the skill is used (its variant): the
same skill is shorter when cancelled by the next skill or entered through a
flow. The variant, not the skill, is the unit of timing.

## Constants

| Name | Value | Source |
|---|---|---|
| `crit_damage` | 2.795 (279.50%) | S01, S03 |
| `crit_rate` outside Black Spirit's Rage | 0.63 | S01 |
| `crit_rate` inside Black Spirit's Rage | 0.93 | S01 |
| Frame rate | 60 frames per second | S01 (`Seconds = Frames / 60` holds on every row) |

## Window

Every combo shows two figures (user, 2026-12-15): its `%/s` over the window
and its total damage. Some combos also show the `%/s` of their first 10 s.

- A combo that loops: one full cycle.
- A combo that does not loop: one pass from the first skill to the end of
  the last. A combo continues past its first pass only if it loops
  ([decision 0003](decisions/0003-combo-build-rules.md)).

## What counts as time

- The animation frames of each use, in its variant.
- A forced wait when the next skill is still on cooldown: wait time is added
  with zero damage. None of the published combos contains one, nor does
  C1 in `ninja-succession-strings.md`.
- Not counted: movement between monster packs, target repositioning, input
  delay.

## Assumptions

| Topic | Assumption |
|---|---|
| Black Spirit's Rage | Baseline is without it. BSR figures are reported separately |
| Skill times | Decided by the user (2026-12-14): the best time reliably seen in footage for the skill in that situation, plus a margin of 3% to 5% (30 frames counts as 31 to 32 at most). Frame counts from the community sheet are not used to build strings or combos because they cannot be verified; they are kept as a reference |
| Attack speed | Decided by the user (2026-12-14): attack speed level 5 (maximum) plus the 15% buff from Shadow Slash, which is treated as always active for Ninja (in PvE it is up almost all the time). The buff is specific to Ninja; other classes need their own assumption. Not counted: crystals (+2% to +4%, not known for sure), gear (Dead God / Edana armour and Sovereign weapons are taken to give no attack speed %), Black Spirit's Rage and the E buff. Players in analysed footage are assumed to have the same. The sheet's frame counts are taken as recorded; it states "Recording Attack Speed 37%" and "Attack Speed Before BSR 65%" and does not say how these map to the above |
| Critical hits | Expected value, with the constants above |
| Back, down, air attack | Not modelled, for now (user, 2026-12-15). No multiplier |
| Add-ons | Damage of add-ons not modelled, for now (user, 2026-12-15). The crit rate constant is the sheet's all-in figure |
| Self-buffs and debuffs | Decided by the user (2026-12-16), a simple stand-in, not the game's formula: while an effect is up, every skill that starts gets a damage bonus. What is decided is the mechanism (which effects, how long, added together, buffs already up at the start, on or off); the values are the user's estimates, `unverified`, and will change once measured in game. They are written once, in `BONUS` in `scripts/research/ninja_combo_search.py`; the combo builder takes them from there at build time. Current values: Attack speed +15% (Shadow Slash, Ghost Claw) +7%; DP debuff, All Damage Reduction −20 (Beheading the Dead, first hit too, Decapitation, Red Rain) +5%; melee AP +20 (Fatal Blow, Moon Dive) +4%. Bonuses add: +16% with all three. An effect lasts 10 s from the start of the skill that applies it and helps the skills that start after that skill; using it again restarts the 10 s. Times do not change. A combo may start with effects already up (the player says which, and how long is left); a loop is scored in its steady state, each pass starting with the effects left from the pass before, and its opening (first 10 s, for players who stop early) starts with none up. Openers have no bonus of their own. Other effects (Heart Aiming's evasion debuff, Blade Spin's down attack buff, Malicious Cut) are not modelled. Applied by `ninja_combo_search.py`, `ninja_loop_search.py` (and so `ninja_easy_search.py`) and the combo builder. It can be left out: `--nobonus` in the scripts, "Buff damage bonus" off in the combo builder; damage is then the plain sum of the skills, and the buffs are still checked. A loop that keeps all three effects up gains exactly 16% (the former L2: 79076 to 91728 `%/s`, `ninja_loop_search.py --check`) |
| Area damage | Not modelled (user, 2026-12-15). Almost every skill hits an area; skills are scored as if on one target |
| AP, monster DP, accuracy | Not modelled. Every hit lands |
| Targets | One target. Hit and target caps not modelled |
| Used on cooldown | Allowed when the game allows it (user, 2026-12-15). The use counts its reduced on-cooldown damage. Where no source gives that damage, it is `unverified` |
| Damage over time | Poison and bleed not modelled |

## Worked example

Prime: Black Moonlight entered from Fox Claw (row T03 of the skill table).

```
base   = 2535×1 + 8449×3            = 27882
p      = min(1, 0.50 + 0.63)        = 1
damage = 27882 × (1 + 1.795 × 1)    = 77930.19
time_s = 29 / 60                    = 0.4833
%/s    = 77930.19 / 0.4833          = 161234.88
```

A skill with no crit bonus, Prime: Smokescreen (row T23):

```
base   = 5580
p      = min(1, 0 + 0.63)           = 0.63
damage = 5580 × (1 + 1.795 × 0.63)  = 11890.143
time_s = 11 / 60                    = 0.1833
%/s    = 11890.143 / 0.1833         = 64855.33
```

A two-skill combo, Fox Claw (T14: 43769.70, 30 frames) then that Black
Moonlight:

```
damage = 43769.70 + 77930.19 = 121699.89
time_s = (30 + 29) / 60      = 0.9833
%/s    = 121699.89 / 0.9833  = 123762.60
share  = 35.97% Fox Claw, 64.03% Black Moonlight
```

## Confidence labels

| Label | Meaning |
|---|---|
| `community` | Number copied from a community source, not recomputed |
| `reproduced` | Recomputed with this method; within 5% of the community number |
| `computed` | Computed with this method from published inputs; no community number exists |
| `estimated` | Computed, but at least one input is `unverified`, `measured` or a judgement between variants |

## Open questions

- How much each buff and debuff really adds to damage. The bonus values
  (Self-buffs and debuffs, above) are the user's estimates. The user will
  measure them in game (2026-12-16) by playing the same combos with and
  without each effect; the results replace the values in `BONUS`.

- Which attack speed the sheet's frame counts correspond to, and how frames
  scale with attack speed. Needed before the app can change attack speed.
  Needs research, online and in game. Measured for Decapitation and Moon
  Dive at +15%, +20%, +35% and +45% (S22, S23): frames fall by less than
  dividing by (1 + attack speed); a part-fixed fit matches within 0.6 frames
  (`../docs/research/ninja-succession/practice-attack-speed-2026-12-16.md`).
  S24 adds five skills: how much a buff shortens a skill differs by skill,
  from about plain division (Fox Claw, Red Rain) to much less (Beheading
  the Dead) (`../docs/research/ninja-succession/practice-ninja-step-2026-12-16.md`).
  No published formula was found. The in-game frame rate also changes
  combo speed (community tests); our footage is all at 60 FPS.
- Whether a skill cut short by the next one still deals all its hits. The
  formula counts all hits of every use; S20 shows Decapitation and Moon Dive
  losing hits when cut early
  (`../docs/research/ninja-succession/practice-c1-2026-12-15.md`). The
  in-game combat analyzer can count hits (one normal hit = tooltip percent
  × a fixed factor on Scarecrows), so it can settle this per variant.
