# DPS method

Status: accepted
Last updated: 2026-12-18

The one formula and assumption set behind every DPS number in this project.
Damage follows the convention of the community DPS sheets (Quiw's
Succession Ninja sheet and the cross-class DPS Summary sheet), so our
damage per skill can be compared with theirs. Times are our own
([`ninja-succession-timings.md`](ninja-succession-timings.md)). Sources:
[`../docs/research/sources.md`](../docs/research/sources.md) S01 and S03.
Terms: [`glossary.md`](glossary.md).

Checked against the game on 2026-12-18 (NA/EU): the tooltips of the 18
skills the combos use are unchanged, and no patch since 2025-08-28 changes
their damage (`../docs/research/ninja-succession/skills.md`, `patches.md`).

## Unit

Skill damage percent per second, written `%/s`. It is a sum of tooltip
damage percentages, not hit points. It compares skills and combos of one
class under fixed assumptions. It does not predict damage on a monster.

## Formulas

For one use of a skill, at its place in a combo:

| Quantity | Formula |
|---|---|
| `base` | Sum over the skill's hits of `tooltip percent × hit count`, PvE values |
| `p` | `min(1, skill crit bonus + crit_rate)` |
| `skill_damage` | `base × (1 + (crit_damage − 1) × p)` |
| `bonus` | Sum of the bonus of every effect that is up when the use starts (Self-buffs and debuffs, below); 0 with the bonus turned off |
| `damage` | `skill_damage × (1 + bonus)` |
| `best_frames` | The time of the use, from the timings spec (Which time a use takes, below) |
| `counted_frames` | `best_frames × margin`, not rounded |
| `time_s` | `counted_frames / 60` |
| `start_s` | Sum of `time_s` of every use and wait before it |
| Skill `%/s` | `damage / time_s` |

For a combo, over its window:

| Quantity | Formula |
|---|---|
| Combo damage | Sum of `damage` of every use |
| Combo time (duration) | Sum of `time_s` of every use, plus waits |
| Combo `%/s` | `combo damage / combo time` |
| Skill share | `damage of that use / combo damage` |
| Combo `%/s` so far, at step n | `damage of steps 1 to n / (start_s of step n + its time_s)` |

## Constants

| Name | Value | Source |
|---|---|---|
| `crit_damage` | 2.795 (279.50%) | S01, S03 |
| `crit_rate` outside Black Spirit's Rage | 0.63 | S01 |
| `crit_rate` inside Black Spirit's Rage | 0.93 | S01 |
| Frame rate | 60 frames per second | S01 (`Seconds = Frames / 60` holds on every row) |
| `margin` | 1.04; results also give 1.03 and 1.05 | [decision 0003](decisions/0003-combo-build-rules.md), point 3 |
| Length of an effect | 10 s | tooltips (`skills.md` Table 1) |

## Which time a use takes

The variant, not the skill, is the unit of timing: the same skill is
shorter when the next skill cuts it short or when it is entered through a
flow. The times are in the timings spec; this is the order they are picked
in.

| Case | `best_frames` |
|---|---|
| The use is followed by a skill it has a time for | that variant's time |
| The use is followed by any other skill | the skill's "anything else" time |
| The use plays in full: before a wait, or as the last skill of the combo | its whole-skill time; if none is measured, its "anything else" time (Evasive Shuriken Malice at the end of a combo: 24) |
| None of these gives a time | the use has no time; see What is shown when data is missing |

A combo may carry frame counts measured from one video (`times` in
`combos.json`, B1). They are a record of that video. The research combo
builder can play them as they are, with no margin; nothing else uses them.

## Window

Every combo shows two figures (user, 2026-12-15): its `%/s` over the window
and its total damage. Some combos also show the `%/s` of their first 10 s.

- A combo that loops: one full cycle.
- A combo that does not loop: one pass from the first skill to the end of
  the last. A combo continues past its first pass only if it loops
  ([decision 0003](decisions/0003-combo-build-rules.md)).

## What counts as time

- The counted frames of each use, in its variant.
- A wait when the next skill is still on cooldown: the skill before plays
  in full, then the wait time is added with zero damage. A wait may be 0
  frames (decision 0003, point 6). None of the published combos contains
  one, nor does C1 in `ninja-succession-strings.md`.
- Not counted: movement between monster packs, target repositioning, input
  delay.

## What is shown when data is missing

Decided by the user (2026-12-18), following
[decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md).
Damage and time are worked out separately, and each needs its data for
every step of the combo. One step without it leaves that quantity out for
the whole combo.

| The combo has | Shown | Not shown |
|---|---|---|
| damage and time for every step | DPS, duration, total damage, share and DPS of each skill | |
| time for every step, damage missing | duration, start and length of each skill | DPS, damage, shares |
| damage for every step, time missing | total damage and the share of each skill, on the combo's own page | DPS, duration, start times. On a card: the number of skills |
| neither | the skills | everything else |

Without times nobody can tell which effects are up when a skill starts, or
whether a use falls inside its own cooldown. So damage with no times is the
plain sum of `skill_damage`, with no buff bonus and every use counted as
off cooldown, and it is labelled as such.

Timings are on only for a combo of our own: one whose `source` in
`combos.json` starts with `computed` or `user`. A combo taken from a
community source (B1 to B4) is left as it is and has its timings off
(user, 2026-12-18): it counts as a combo with damage and no times, even
where our tables could time it. Its own time values may be added later,
once the screens are built
([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md),
point 5).

The combos listed today (`combos.json`, checked 2026-12-18; damage is the
plain sum of `skills.md` Table 2):

| Combo | Source | Timings | Damage | DPS and duration |
|---|---|---|---|---|
| C1 | `computed` | on | 1006927.84 with the bonus | 104670 `%/s`, 9.620 s |
| B1 | S06 | off | 878113.77 | none |
| B2 | S12 | off | 921883.47 | none |
| B3 | S14 | off | 759442.26 | none |
| B4 | S16 | off | 836669.30 | none |

A missing figure counts as 0 when combos are put in order (user,
2026-12-18).

## Assumptions

| Topic | Assumption |
|---|---|
| Black Spirit's Rage | Baseline is without it. BSR figures are reported separately |
| Skill times | Decided by the user (2026-12-14): the best time reliably seen in footage for the skill in that situation, plus a margin of 3% to 5% (30 frames counts as 31 to 32 at most). Frame counts from the community sheet are not used to build strings or combos because they cannot be verified; they are kept as a reference |
| Attack speed | Decided by the user (2026-12-14): attack speed level 5 (maximum) plus the 15% buff from Shadow Slash, which is treated as always active for Ninja (in PvE it is up almost all the time). Together +35% listed attack speed (the owner's figure, `unverified` against a tooltip). The buff is specific to Ninja; other classes need their own assumption. Not counted: crystals (+2% to +4%, not known for sure), gear (Dead God / Edana armour and Sovereign weapons are taken to give no attack speed %), Black Spirit's Rage and the E buff. Players in analysed footage are assumed to have the same. The sheet's frame counts are taken as recorded; it states "Recording Attack Speed 37%" and "Attack Speed Before BSR 65%" and does not say how these map to the above. Times at about +40% are every time × 0.977 (timings spec, "+40% attack speed") |
| Critical hits | Expected value, with the constants above |
| Back, down, air attack | Not modelled, for now (user, 2026-12-15). No multiplier |
| Add-ons | Damage of add-ons not modelled, for now (user, 2026-12-15). The crit rate constant is the sheet's all-in figure |
| Area damage | Not modelled (user, 2026-12-15). Almost every skill hits an area; skills are scored as if on one target |
| AP, monster DP, accuracy | Not modelled. Every hit lands |
| Hits of a skill cut short | Every use counts all its hits, also when the next skill cuts it short (see Open questions) |
| Targets | One target. Hit and target caps not modelled |
| Used on cooldown | Allowed when the game allows it (user, 2026-12-15; decision 0003, point 7). The use counts its reduced on-cooldown damage. Only Fox Claw has a figure: base 9396 with no crit bonus, 20021.47 per use (S01 row T35, `community`). Where no source gives that damage, it is `unverified`. The scripts do not apply this yet: they refuse a use inside its cooldown |
| Damage over time | Poison and bleed not modelled |

### Self-buffs and debuffs

Decided by the user (2026-12-16), a simple stand-in, not the game's
formula: while an effect is up, every skill that starts gets a damage
bonus. What is decided is the mechanism; the values are the user's
estimates, `unverified`, and will change once measured in game.

| Effect | Applied by | Bonus while up |
|---|---|---|
| Attack speed +15% | Shadow Slash, Ghost Claw | +7% |
| DP debuff (All Damage Reduction −20 on the target) | Beheading the Dead (first hit too), Decapitation, Red Rain | +5% |
| Melee AP +20 | Fatal Blow, Moon Dive | +4% |

| Rule | Detail |
|---|---|
| Start | An effect starts when the skill that applies it starts |
| Length | It is up for a skill that starts less than 10 s of counted time later. Using a skill that applies it again restarts the 10 s |
| Who gains | The skills that start after the applying skill. That skill itself does not gain from its own effect |
| Adding | Bonuses add: +16% with all three |
| Times | Do not change |
| Already up at the start | A combo may start with effects up: the player says which, and how long each has left |
| Loops | A loop is scored in its steady state, each pass starting with the effects left from the pass before. Its opening (first 10 s, for players who stop early) starts with none up |
| On or off | It can be left out. Damage is then the plain sum of the skills, and the buffs a combo must keep up are still checked |
| Not modelled | Heart Aiming's evasion debuff, Blade Spin's down attack buff, Malicious Cut. Openers have no bonus of their own |

The values are written once, in the `effects` of
`docs/research/ninja-succession/skills.json`
([research-data-files.md](research-data-files.md)); the app, the scripts
and the research combo builder take them from there.
Off: `--nobonus` in the scripts, "Buff damage bonus" off in the combo
builder. A combo that has all three effects up for every skill gains
exactly 16%.

## Worked examples

All from combo C1, `python scripts/research/ninja_combo_search.py --table C1`.
Skill damage is `skills.md` Table 2; times are the timings spec.

A skill whose crit chance reaches 100%: Black Moonlight, step 9, followed
by Ghost Claw ("anything else", 37 frames), all three effects up.

```
base           = 2535×1 + 8449×3           = 27882
p              = min(1, 0.50 + 0.63)       = 1
skill_damage   = 27882 × (1 + 1.795 × 1)   = 77930.19
damage         = 77930.19 × (1 + 0.16)     = 90399.02
counted_frames = 37 × 1.04                 = 38.48
time_s         = 38.48 / 60                = 0.6413
%/s            = 90399.02 / 0.6413         = 140955
```

A skill with no crit bonus: Smokescreen, step 17, 15 frames, all three
effects up.

```
base           = 5580
p              = min(1, 0 + 0.63)          = 0.63
skill_damage   = 5580 × (1 + 1.795 × 0.63) = 11890.143
damage         = 11890.143 × 1.16          = 13792.57
time_s         = 15 × 1.04 / 60            = 0.26
%/s            = 13792.57 / 0.26           = 53048
```

How the bonus builds up at the start of C1:

| step | skill | start_s | effects up when it starts | bonus | skill_damage | damage |
|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | 0.000 | none (its own DP debuff does not count for it) | +0% | 38034.36 | 38034.36 |
| 2 | Shuriken Malice | 0.243 | DP debuff | +5% | 25658.10 | 26941.01 |
| 3 | Fatal Blow | 0.555 | DP debuff | +5% | 20481.76 | 21505.85 |
| 4 | Shadow Slash | 0.745 | DP debuff, melee AP | +9% | 7475.0218 | 8147.77 |
| 5 | Heart Aiming | 0.884 | all three | +16% | 43803.24 | 50811.76 |

The combo so far after step 2:

```
damage  = 38034.36 + 26941.01     = 64975.37
time_s  = (14 + 18) × 1.04 / 60   = 0.5547
%/s     = 64975.37 / 0.5547       = 117143
```

The whole combo, 21 steps:

| quantity | value |
|---|---|
| Best frames | 555 |
| Counted frames | 577.2 |
| Duration | 9.620 s |
| Damage | 1006927.84 |
| Combo `%/s` | 104670 (103673 at 5%, 105686 at 3%) |
| Damage with the bonus off (`--nobonus`) | 878113.77 |
| Combo `%/s` with the bonus off | 91280 |
| Share of step 9, Black Moonlight | 90399.02 / 1006927.84 = 8.98% |

For reference only, the same 21 steps with the frames measured from one
video (B1's `times`, no margin, research combo builder): 558 frames,
9.300 s, the same damage, 108272 `%/s`; 94421 with the bonus off.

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
  without each effect; the results replace the values in `skills.json`.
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
- For later, when the community combos get their own time values (user,
  2026-12-18). Our tables cannot time them today: B2 lacks Heart Aiming
  followed by Fatal Blow (the sheet gives 11 frames, the same as our one
  observation before Evasive Malice); B4 lacks Ankle Cutter, Crescent Slash
  and Moon Dive followed by Ghost Claw; B3 is a loop written as "back to
  step 2, Ghost Claw when its cooldown allows", not a loop under decision
  0003, and its second Fox Claw comes 1.85 s after the first (6 s
  cooldown). Also open then: whether the "seen in footage" link rule
  applies to a combo a source published, and how B1's frames with no
  margin (108272 `%/s`) are shown beside C1 (104670).
- The on-cooldown damage of Fatal Blow, Crescent Slash and Ghost Greeting,
  whose tooltips say "damage reduced during cooldown" and give no figure.
