# DPS method

Status: accepted
Last updated: 2027-01-01

The one formula and assumption set behind every DPS number in this project.
Damage follows the convention of the community DPS sheets (Quiw's
Succession Ninja sheet and the cross-class DPS Summary sheet), so our
damage per skill can be compared with theirs. The app takes the times of every
class from the game's files ("A class from the game's files", below). The
worked examples of this file use the times of Succession Ninja in footage
([`ninja-succession-timings.md`](ninja-succession-timings.md)), unless they
say otherwise. Sources:
[`../docs/research/sources.md`](../docs/research/sources.md) S01 and S03.
Terms: [`glossary.md`](glossary.md).

What buffs do follows
[decision 0053](decisions/0053-turning-buffs-into-damage.md) and
[decision 0055](decisions/0055-what-each-buff-does-to-a-combo.md). The app (`src/data/dpsMethod.ts`) follows
this spec. `scripts/research/dps_method.py` is from the first research and is no
longer kept up (owner, 2027-01-01): it does not have the rule of
[decision 0099](decisions/0099-a-skill-gains-from-its-own-buffs.md). The figures
here that name it come from the footage data of `skills.json`, which does not say
when a hit lands, so that rule changes none of them. The app reads no `skills.json`
([decision 0071](decisions/0071-ninja-from-the-game-files.md), `proposed`). The search scripts
(`ninja_*_search.py`) do not follow "Buffs" yet: they count no damage from any
buff and time every skill at +55% attack speed, so their figures are those of
this spec with buffs off and the attack speed buff always on.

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
| `p` | `min(1, skill crit bonus + crit_rate + critical rate buffs)` |
| `skill_damage` | `base × (1 + (crit_damage + critical damage buffs − 1) × p)` |
| `ap_gain` | `net AP with the buffs / net AP without them` (Buffs, below) |
| `back_gain` | `(1 + back_share × (0.5 + back_own + back buffs)) / (1 + back_share × (0.5 + back_own))` |
| `damage` | `skill_damage × ap_gain × back_gain`. With no buff up both gains are 1, so the damage is that of the community sheets |
| `best_frames` | The time of the use, from the timings spec (Which time a use takes, below) |
| `attack speed` | what is up when the use starts (Attack speed, below) |
| `frames` | `fixed + (best_frames − fixed) × 1.55 / (1 + attack speed)` |
| `time_s` | `frames / 60`, not rounded |
| `start_s` | Sum of `time_s` of every use and wait before it |
| Skill `%/s` | `damage / time_s` |

For a combo, over its window:

| Quantity | Formula |
|---|---|
| Combo damage | Sum of `damage` of every use |
| Combo time (duration) | Sum of `time_s` of every use, plus waits |
| Combo `%/s` | `combo damage / combo time` |
| Skill share | `damage of that use / combo damage` |
| Combo `%/s` so far, at step n | `damage of steps 1 to n / (start_s of step n + its time_s)`. 0 while no time has passed: a first step cut short at once takes 0 s |

## Constants

| Name | Value | Source |
|---|---|---|
| `crit_damage` | 2.795 (279.50%) | S01, S03 |
| `crit_rate` | 0.63, unless the user enters theirs. With Black Spirit's Rage +0.30, the 0.93 of S01 | S01 |
| `back_share` | 0.75 of the hits come from behind | decision 0053, point 4 |
| `back_own` | 0.10, the player's own back attack damage | the same |
| Total AP and zone | 2220 and Hermesia, unless the user enters theirs | the same |
| `fixed` | the frames of a skill that attack speed does not change: 29.2 for Beheading the Dead, 0 for the others and for its first hit alone | [timings spec](ninja-succession-timings.md), "Another attack speed" |
| Attack speed of our times | +55% in all | the same |
| Frame rate | 60 frames per second | S01 (`Seconds = Frames / 60` holds on every row) |
| Length of a buff a skill applies | 10 s | tooltips (`skills.md` Table 1) |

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
`footage-combos.json`, B1). They are a record of that video. The research combo
builder can play them as they are; nothing else uses them.

## Window

Every combo shows two figures (user, 2026-12-15): its `%/s` over the window
and its total damage. The app does not show the `%/s` of a combo's first
10 s (owner, 2026-12-22): the combo's page already draws its damage over
time. Nothing in `src/` works that figure out. The research loop search
still has it (`front` of `scripts/research/ninja_loop_search.py`).

- A combo that loops: one full cycle, in its steady state (decision 0039).
  Each pass starts with the effects and cooldowns left from the pass before.
  The last skill must be allowed before the first by the checks of "Where a
  combo breaks", and every cooldown must be met on every pass. A wait back
  to the start stands on the first skill (`~`), as in `combos.json`. When
  the first skill has no time, it stands on the first skill that has one:
  a step with no time counts as not in the combo. That is where the data
  and the code keep it, which the owner left free on 2026-12-22; the
  interface draws the wait at the end of the combo
  ([app-screens.md](app-screens.md), "Changing a combo").
  "Already up at the start" is not used for a loop. A loop that breaks at
  its restart has the figures of one pass, as a combo that does not loop,
  and is shown as a problem.

  Attack speed changes the length of a pass, and so which buffs are left for
  the next one. Passes are repeated until starts and buffs no longer change
  (at most 50, and then the last pass counts; the examples need 3). A pass
  that starts with attack speed up is faster, so it can reach a skill before
  it is ready where the first pass did not: that loop too has the figures of
  one pass and is shown as a problem, at that step.

  Worked example, `computed` 2026-12-23 by
  `python scripts/research/dps_method.py --loop "<seq>"`:
  `~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM`, a wait back
  to the start of 5.634 s,
  14.817 s, 952568.83, 64290 `%/s`. In its steady state
  attack speed goes 12.32 s without being renewed, the DP debuff 12.80 s. So
  the first three skills of each pass run at +40%, and the wait takes up the
  time they lose.
  With a second wait, before Decapitation: 14.767 s, 64508 `%/s`.
- A combo that does not loop: one pass from the first skill to the end of
  the last. A combo continues past its first pass only if it loops
  ([decision 0003](decisions/0003-combo-build-rules.md)).

## What counts as time

- The frames of each use, in its variant and at its attack speed. No
  margin is added to them
  ([decision 0062](decisions/0062-no-time-margin.md)).
- A wait when the next skill is still on cooldown: the skill before plays
  in full, then the wait time is added with zero damage. A wait may be 0
  frames (decision 0003, point 6). None of the published combos contains
  one, nor does C1 in `ninja-succession-strings.md`.
- Not counted: movement between monster packs, target repositioning, input
  delay.

## What is shown when data is missing

Decided by the owner (2026-12-21,
[decision 0039](decisions/0039-how-the-combo-builder-checks-a-combo.md),
point 7), following
[decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md).
What a step has no data for is left out for that step only. A skill has a
time when `game-skills.json` gives it a start (in `skills.json`: a time before
some follower, in full, or at the end); it has damage when it has hits.

| The step has | Time and rules | Damage |
|---|---|---|
| a time and damage | as any skill | counted |
| a time, no damage | as any skill | adds none |
| no time, whatever else it has | never a break and never grey. It takes 0 s and has no cooldown. Every check and every time is worked out as if it were not in the combo: in `M NS EM`, Malice is cut short by Evasive Malice, 3 frames | adds none, also when it has `hits`: damage with no time would raise the DPS |
| a time, no cooldown (`null`) | its cooldown is never a break | counted |

| The combo has | Shown |
|---|---|
| a time for every step | the figures |
| a time for some steps | the figures of those steps, "Skills" counting every step, and one line in Checks, on the combo's page and under the figures of its card: "2 skills have no timings. They add no time and no damage." |
| a time for no step, or a class whose `game-skills.json` the app has not fetched | the number of skills only |

The rules the timings spec gives for movement skills (which skills each cuts
short, the entries they open) are not applied until they are measured.

Without timings on (below) nobody can tell which effects are up when a skill
starts, or whether a use falls inside its own cooldown. So the damage of a
combo with its timings off is the plain sum of `skill_damage` of every step,
with no buff and every use counted as off cooldown, and it is labelled
as such. Such a combo shows its total damage and the share of each skill on
its own page, and the number of skills on a card.

Timings are on only for a combo of our own: one saved from the combo builder
(`built`, [saved-data.md](saved-data.md)), or one whose `source` in
`combos.json` starts with `computed` or `user`. A combo taken from a
community source (B1 to B4) is left as it is and has its timings off
(user, 2026-12-18): it counts as a combo with damage and no times, even
where our tables could time it. Its own time values may be added later,
once the screens are built
([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md),
point 5).

The combos listed today (`combos.json`), as the app shows them with the
parameters of a first visit, `computed` 2027-01-01 from `game-skills.json`
("Succession Ninja", below; the damage of B1 to B4 is the plain sum):

| Combo | Source | Timings | Damage | DPS and duration |
|---|---|---|---|---|
| C1 | `computed` | on | 1027411.68 with buffs | 93855 `%/s` at 46%, 10.947 s |
| B1 | S06 | off | 934562.78 | none |
| B2 | S12 | off | 989272.11 | none |
| B3 | S14 | off | 781321.52 | none |
| B4 | S16 | off | 842288.44 | none |
| Succession Guardian L1, a loop | `computed` | on | 702655 a pass | 76442 `%/s` at 37%, 9.19 s |
| Succession Guardian C1 | `computed` | on | 772840 with buffs | 63095 `%/s` at 37%, 12.25 s |
| Succession Drakania L1, a loop | `computed` | on | 811687 a pass | 80575 `%/s` at 37%, 10.07 s |
| Succession Drakania C1 | `computed` | on | 740848 with buffs | 56914 `%/s` at 37%, 13.02 s |
| Awakening Agent L1, a loop | `computed` | on | 1606408 a pass | 96354 `%/s` at 37%, 16.67 s |
| Awakening Agent L2, a loop | `computed` | on | 1543274 a pass | 90677 `%/s` at 37%, 17.02 s |

A missing figure counts as 0 when combos are put in order (user,
2026-12-18).

## Where a combo breaks

Decided by the owner (2026-12-21, decision 0039). A combo is checked step by
step, in this order; steps with no time are skipped, as above.

| Check | Fails when | Words |
|---|---|---|
| First skill | a skill with `after: []` is not the first | "Only works as the first skill" |
| Entry | the skill has `after` and the skill before is not in it, or a wait comes before it. A part counts as its skill (`BH1` as `BH`) where the list names the skill | "Fox Claw cannot follow Shuriken Malice"; after a wait, "Black Moonlight cannot start after a wait" |
| Exit | the skill before has no time before this one: no `times` entry for the pair and no `frames` | "Red Rain cannot follow Decapitation" |
| After a wait | the skill before has neither `whole` nor `frames`, so it cannot play in full | "Cannot wait after Heart Aiming" |
| Last skill | the last skill has no time when nothing follows it: no `whole`, `end` or `frames` | "Heart Aiming cannot be the last skill" |
| Form | the class is in a form in which the skill does not come out ("What a class builds up") | "Sundering Roar IV needs Hexeblood" |
| Energy | the skill takes the last of a state that may never run out ("What a class builds up") | "Do energy runs out at Crush to Bits!" |
| Cooldown | the skill, or the skill it is a part of, started less than its cooldown ago | "Shadow Slash: ready in 1.4 s" |

- The first step that fails is the break. That step and every step after it
  have no start, deal nothing and apply no effect.
- The figures are those of the steps before the break, scored as a combo that
  ends there: the last counted skill plays in full.
- A step that is not counted has no start. The time it would take where it
  stands is worked out at the attack speed the counted steps end with.
- A wait fixes a cooldown, and the exit check when the skill before has a
  `whole` time (a full cast, then a wait of 0 s). It never fixes an entry
  rule: a skill with `after` does not start after a wait (decision 0003,
  point 6), unless it has `after_wait` (Fox Claw, whose `after` lists the
  skills it may follow, not one it needs). The first skill of a combo has no
  skill before it, so its `after` is not checked.
- A wait lasts from the end of the skill before, played in full, until the
  next skill is ready.
- A pair that is not in `pairs.strong`, and whose first skill is not in
  `pairs.any_after`, is "not seen in footage": it takes the "anything else"
  time, and the combo builder counts such pairs.
- Skills of which a character can learn only one
  ([decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md)) are no
  break: a combo with two of them keeps its figures, and Checks says so. Generated
  combos and suggestions never have two.
- A use inside its own cooldown is a break. The reduced damage of a use
  during its cooldown (decision 0003, point 7) is not applied yet.

- A faster combo reaches a skill sooner, and cooldowns do not get shorter. So
  a buff of attack speed can add a wait or a break where there was none.

Worked examples, `computed` from `skills.json` on 2026-12-23
(`python scripts/research/dps_method.py "<combo>" --have AP=6`). Melee
AP +20 is up at the start with 6 s left.

| Combo | Counted | Damage | Duration | `%/s` |
|---|---|---|---|---|
| `SS FB RR SF FC BH BM GC SS M` | 10 | 559109 | 5.536 s (331 best frames; the first at +40%) | 100990 |
| `SS FB RR SS SF FC BH BM GC M` | 3 of 10: Shadow Slash is ready in 1.430 s at step 4 (3 s − (11 × 1.55 / 1.40 + 11 + 71) / 60) | 120426 | 1.713 s: Red Rain is now the last skill and plays in full, 79.6 frames | 70302 |
| `SS FB RR ~SS SF FC BH BM GC M` | 10, with a wait of 1.287 s (3 s − 1.713 s) | 559109 | 6.967 s | 80255 |

A combo that breaks only with Black Spirit's Rage: C1, at step 12. Shuriken
Malice is ready in 0.105 s, since 3.895 s have passed since step 2 and its
cooldown is 4 s. The first 11 skills: 4.114 s, 606446.14, 147419 `%/s`
(`--rage`).

## Assumptions

| Topic | Assumption |
|---|---|
| Black Spirit's Rage, class buff | Off, unless the user turns them on. Then they are up for the whole combo |
| Skill times | Decided by the user (2026-12-14): the best time reliably seen in footage for the skill in that situation. No margin is added to it (owner, 2026-12-24, [decision 0062](decisions/0062-no-time-margin.md)). Frame counts from the community sheet are not used to build strings or combos because they cannot be verified; they are kept as a reference |
| Attack speed | +55% in all with Shadow Slash's buff up, +40% without: attack speed level 5 (20%), Shining Blade 10%, Shadow of Darkness 3%, Vell's Heart 5%, crystals 2%, Shadow Slash 15%. They add up ([`check-ninja.md`](../docs/research/game-files/check-ninja.md)). Shadow Slash's buff counts while it is up; the user can set it as always on. The buff is Ninja's; other classes need their own assumption. Players in analysed footage are assumed to have had +55%: for S06 and S12 it is not known. If they had +70%, a time without Shadow Slash would be 1% shorter than given here. The sheet states "Recording Attack Speed 37%" and "Attack Speed Before BSR 65%" and does not say how these map to our +55% |
| Critical hits | Expected value, with the constants above and the critical buffs that are up |
| Back, down, air attack | No multiplier on a skill's own damage. Only the gain of a buff to back attack damage counts, with 75% of the hits from behind. Down and air: 0% of the hits, since they almost never happen in PvE (decision 0053) |
| Add-ons | Counted by "Parameters", below, where the user sets them. The crit rate constant is the sheet's all-in figure |
| Area damage | Not modelled (user, 2026-12-15). Almost every skill hits an area; skills are scored as if on one target |
| AP, monster DP | Only the gain of a buff counts, by the player's total AP and zone (Buffs, below) |
| Accuracy | Every hit lands. An accuracy buff has no known value and adds nothing |
| Hits of a skill cut short | Every use counts all its hits, also when the next skill cuts it short (see Open questions) |
| Targets | One target. Hit and target caps not modelled |
| Used on cooldown | Allowed when the game allows it (user, 2026-12-15; decision 0003, point 7). The use counts its reduced on-cooldown damage, and does not start the cooldown again, for every class as far as the owner knows (2026-12-27; not built). Fox Claw of the Ninja has a figure: base 9396 with no crit bonus, 20021.47 per use (S01 row T35, `community`); the shares measured by the owner are in the pages of [Musa Succession](../docs/research/musa-succession/mechanics.md) and [Kunoichi](../docs/research/kunoichi-succession/mechanics.md) ([Awakening](../docs/research/kunoichi-awakening/mechanics.md)). Where no source or test gives that damage, the use is taken as not worth it: the generator and the suggestions do not offer it (user, 2026-12-26). The scripts do not apply this yet: they refuse a use inside its cooldown |
| Damage over time | Poison and bleed not modelled |

### Buffs

What each buff gives is data: `effects` of
`docs/research/ninja-succession/skills.json` for the buffs that skills of the
combo apply, `docs/research/damage/buffs.json` for the two toggles
([research-data-files.md](research-data-files.md)).

| Buff | Applied by | Gives |
|---|---|---|
| Attack speed | Shadow Slash, Ghost Claw | attack speed +15% |
| DP debuff on the target | Beheading the Dead (first hit too), Decapitation, Red Rain | monster DP −20 |
| Melee AP | Fatal Blow, Moon Dive | melee AP +20 |
| Black Spirit's Rage, a toggle | the user | All AP +30, attack speed +25%, critical rate +30% |
| Class buff, a toggle: Prime: Malicious Cut for Succession Ninja | the user | All AP +20, critical rate +30%, back attack damage +10% (down and air too, and accuracy +80: no gain) |

| Rule | Detail |
|---|---|
| Start | A buff that the use gives starts with the skill. One that a hit gives starts with that hit, and every later hit that gives it starts it again. An add-on starts with the first hit ("Parameters", below) |
| Length | It is up for a skill that starts less than 10 s later, from the last hit that gives it. Using a skill that applies it again restarts the 10 s |
| Who gains | The skills that start while it is up, and the hits of the applying skill that land after it starts. The hit that gives it does not gain from it. What is up when a use starts holds for all of it. "A skill's own buffs", below |
| The toggles | Up for every step, with no length, start or cooldown |
| Always on | The user can set any buff as up for the whole combo, in a loop too, even when no skill applies it |
| Already up at the start | Or up with some seconds left. Not for a loop |
| Adding up | The same buff from two skills does not add up: the higher counts. Black Spirit's Rage and the class buff add to everything, but for one value: the attack speed of the class buff does not add to that of a skill's buff, and the higher counts ([decision 0072](decisions/0072-class-buff-attack-speed-does-not-add.md)) |
| Loops | A loop is scored in its steady state, each pass starting with the buffs left from the pass before. Its opening (first 10 s) is in the research loop search only, and the app does not show it (owner, 2026-12-22) |
| Off | No buff gives damage; the damage is then the plain sum of the skills. Attack speed still shortens them, since it is time and not damage. The buffs a combo must keep up are still checked |
| Not modelled | Heart Aiming's evasion debuff, Blade Spin's down attack buff. Openers have no bonus of their own |

**A skill's own buffs** ([decision 0099](decisions/0099-a-skill-gains-from-its-own-buffs.md)).
Each hit is scored with what was up when the use started and with what the use has
given before that hit:

| Given | Counts for |
|---|---|
| with the use: a buff no hit gives, and a passive for a time that gives no debuff | every hit of the use |
| by hits: a buff that hits give | the hits after the first of them |
| by the first hit: an add-on, and a passive that gives a debuff | the hits after it |
| attack speed | not this use: its length stays |

Attacks at the same moment are one: none of them gains from what another gives. A
buff that is up already gives nothing more, and of two of one kind the higher
counts. Used on cooldown, a skill gives no buff, so it gains none of its own; its
add-ons and passives still count. Left early, only the hits that land count and give.
Nothing is gained where the data does not say when each hit lands or which one gives
the buff: footage data, `hits_under`, `summons`, a `hits_check` that starts with
`NO`, and a buff marked `unsure`.

Worked example, by hand and held by `src/data/gameMethod.test.ts`: Kunoichi Succession's
Prime: Shadow Explosion (4662) at the stats of "Constants", 3 hits of 7030% that always
crit, each giving monster DP −20 for 5 s. One hit with no buff is 7030 × 2.795 = 19648.85.

| Hit | No debuff up before | Monster DP −15 up before |
|---|---|---|
| 1 | 19648.85 | × 260 / 245 = 20851.84 |
| 2 and 3, each | × 265 / 245 = 21252.84 | × 265 / 245 = 21252.84: −20 counts, not −35 |
| the use | 62154.53 | 63357.52 |

The debuff starts with hit 1 and ends 5 s after hit 3.

**AP and monster DP** go into one number, so their gains are never multiplied
or added one by one:

```
total   = total AP + All AP buffs + AP buffs of the skill's type (melee, ranged or magic)
net AP  = min(total, cap) + 0.05 × max(0, total − cap) − (reduction − monster DP debuffs)
```

`reduction`, `cap` and the 0.05 come from the zone, in
`docs/research/damage/zones.json`. A missing AP or zone is filled in by
decision 0053, point 4: with only a zone, its recommended total AP (with
none, its cap − 30); with only an AP, the zone whose recommended total is
closest, and that total. With a total AP not above the reduction the combo
shows "too weak for this zone" (point 5), and AP and monster DP buffs give it
nothing. The app has no field for the AP, the zone or the critical rate yet:
every figure it shows is for 2220 AP in Hermesia at 63%.

**Attack speed:**

```
attack speed = 0.40 + max(the highest attack speed buff of a skill that is up, the class buff's)
               + 0.25 with Black Spirit's Rage
```

Worked example ([decision 0072](decisions/0072-class-buff-attack-speed-does-not-add.md)): Kunoichi Succession with the class buff
(+20%) and Absolute: Shadow Slash (+5%) has +20% of them, +45% with Black
Spirit's Rage.

Casting speed counts as attack speed everywhere (owner, 2026-12-24;
[decision 0060](decisions/0060-class-passives-in-a-combo.md), point 3): the
higher of the two for a buff that gives both.

0.40 is level 5 and what is always on (Assumptions). The game has a limit,
+150% in all by older notes (S31, `unverified` today); the highest here is +80%.
A time above +65% is `estimated`: nobody recorded one. So is every time of
Blade Spin at another speed than +55%.

## Parameters

Decided on 2026-12-24
([0058](decisions/0058-parameters-typed-before-consumables.md),
[0059](decisions/0059-how-skill-add-ons-count.md)). The method counts them, in
the app (`stats`, `addOns` and `alwaysOnAddOns` of `scoreCombo`, and
`attackSpeeds`) and in `dps_method.py` (`--parameters`, `--stats`, `--addon`,
`--alwayson`, `--limits`). The two gave the same figures on 2026-12-24, before
decision 0099: 403 made-up combos and loops with random stats and add-ons, compared
with a one-off script. **Every figure the app shows is worked out with them**
(`src/data/comboFigures.ts`, for the builder, the cards and a combo's page).
The worked examples of this file outside this section keep the fixed stats of
"Constants", which `dps_method.py` with no flag and the app's tests still use;
the figures of this section use the footage data too. What the app shows for
Succession Ninja is in "Succession Ninja", below. What the
build chose where the decisions are silent is
[decision 0061](decisions/0061-what-the-build-of-parameters-chose.md)
(`proposed`). The defaults and what a typed stat has in it are
[decision 0084](decisions/0084-gear-as-ticks.md): gear and reforge stones are ticks, and
the stats the method is given have the class's always-on passives and all special
attack damage in them.

| Topic | Rule |
|---|---|
| Whose stats | The user's, one set for every combo and every figure. `src/data/parameters.ts` turns what the user set into the stats. A typed stat is the number of the game's own window with no buffs on. It replaces what the class's always-on passives and the ticked gear, reforge stones, crystals and lightstones give to that stat, and changes no other stat. An empty one is the sum of those. Only total AP (2117) and the shares of hits (75% back, 0% down and air) have a default that no passive or gear gives (0084, point 6) |
| Stats | Used = typed or empty value + consumables ticked + level. For critical hit rate and attack speed the page's "Used" also has what is always on: the add-on, Black Spirit's Rage, the class buff (0084, point 8). AP is typed with gear and crystals, before consumables; gear ticks show no AP |
| Critical | `p = min(1, skill crit bonus + critical rate + critical rate buffs)`; critical damage = `200% + critical hit extra damage + critical damage buffs + all special buffs`. The fields hold the extra damage, as the game's window does; the 200% is every critical hit's. The class's passives of critical rate are in the stat, an always-on add-on is a buff |
| Special attacks, in place of `back_gain` | `special = 1 + back share × (0.5 + own back + back buffs) + down share × (0.5 + own down + down buffs) + air share × (1.0 + own air + air buffs)`; the gain is `special with the buffs / special without`. All special attack damage has no stat of its own: what a passive, gear or a consumable gives is in own back, down and air and in critical damage, as in the game's window (0084, point 7). A buff of all special attack damage ("all special buffs") adds to the back, down and air buffs alike, and to critical damage ([decision 0070](decisions/0070-what-a-buff-counts-for.md), point 2). A buff that gives only down or air attack damage counts for nothing while the share of those hits is 0%, and is then in no list and never makes a combo "too slow". Shares over 100% together: back counts first, then down, then air |
| Monster | A zone, or a custom DP with no cap: `net AP = total − (DP − debuffs)` |
| Attack speed | `typed, or the class's own always-on passives (13% for Succession Ninja; [`class-passives.json`](../docs/research/damage/class-passives.json)) and the ticked gear + level + consumables + the higher of the class buff's and the highest attack speed buff of a skill that is up + Black Spirit's Rage's + 10% while an attack speed add-on is up`. 50% for Succession Ninja with the default ticks, in place of 40% |
| Back attack damage | 50.5% with the default ticks, in place of `back_own` 10% |
| Values | Zones, items, add-ons and levels: [`parameters.json`](../docs/research/damage/parameters.json). The skills that take add-ons and their tiers: [`addon-skills.json`](../docs/research/damage/addon-skills.json) |
| Add-ons | One starts when the first hit of its skill lands, and counts for the later hits of that skill and the skills that start after, for the seconds of the skill's tier. Later hits do not start it again. A use that lands no hit gives none. Where the data does not say when the hits land (`hits_under`, `summons`, and the footage data of `skills.json`), it starts with the use, when the use counts its damage ([decision 0070](decisions/0070-what-a-buff-counts-for.md), point 1). The same add-on from another skill renews it, with that skill's seconds. Its value adds to the skills' own buff. Carried into the next pass of a loop. One set as always on is up for the whole combo and counts once. |
| What a use adds with a buff | the combo with that buff of that use, less the same combo without it; the buffs of its other uses stay (`buffAdds` of `dpsMethod.ts`; decision 0070, points 4 and 5). So a buff renewed early counts only from the moment the old one would have ended, and the seconds both cover count for neither use. For attack speed the figure is the change of `%/s`, with the damage beside it. None when the combo breaks, or a loop fails to start again, only with or only without it. The generator does not use it. Shown in the Timeline of the combo builder ([app-screens.md](app-screens.md), "Timeline") |
| `%/s` | Counts the add-ons as buffs of the combo, always-on ones too. The user's own AP and special attack damage are not in it, so gear that gives back attack damage raises the damage and not `%/s` |
| Damage | `%/s / 100 × net AP with no buff × special with no buff`, beside `%/s` in the combo builder and on a combo's page, when the user gave both AP and monster. None when the AP is not above the monster's DP |
| Attack speed needed | Worked out for each combo over the whole percents from 0 to 100 of "Used" (0058, point 12): everything but what the combo's skills and their add-ons give. The class buff's is in it, so a skill's buff then gives only what it has over that. Highest: the highest at which nothing breaks. Lowest: the lowest from which, up to the highest, nothing breaks and every buff and add-on of the combo's skills is up at each step where it is up at the highest. Too fast: the figures are those at the highest that works |
| Loop | The repeating pass, and the first pass beside it: the same steps scored as a combo that does not loop |

The defaults, for a class with no passive but Unyielding Might (all special attack
damage +1%, on every class), by hand from the ticks of 0084:

| Stat | Passives and gear | On top | Used |
|---|---|---|---|
| Critical hit rate | 0 | level 5 18% + add-on 30% | 48% |
| Critical hit extra damage | 10 + 1 + 2 + 3 + 6 + 3 + 3.5 + 22 + 1 = 51.5% | 5% + 18% | 74.5% |
| Back attack extra damage | 10 + 1 + 6 + 6.5 + 3 + 1 = 27.5% | 5% + 18% | 50.5% |
| Down, air attack extra damage | 10 + 1 + 1 = 12% | 18% | 30% |
| Attack speed | 2% | level 5 20% + 5% + add-on 10% | 37%; Succession Ninja 50% |

Worked examples at those stats (2220 AP, 75% of the hits from behind, Hermesia
Castle, both add-ons always on), `computed` 2026-12-29 by
`python scripts/research/dps_method.py "<combo>" --parameters`, with `--used 43` where
it says "at 43%":

| Combo | `%/s` | Duration | Attack speed needed |
|---|---|---|---|
| `SS FB RR SF FC BH BM GC SS M` | 103663 | 5.229 s | any |
| C1 | 107439 at 43% | 9.162 s | up to 43%: at 44% Shuriken Malice in step 20 comes 0.003 s too early; at 75% the one in step 12 is not ready. At the default 50% it is too fast, so the figures are those at 43% |
| `~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM`, a loop | 63179 at 43% | 14.668 s | 29% to 43%: at 28% the DP debuff is not up at step 8. At the default 50% it is too fast |
| the same, first pass | 100761 at 43% | 8.909 s | |

C1 in damage, at 43%: `107438.60 / 100 × (2220 − 1975) × (1 + 0.75 × (0.5 + 0.505))
= 107438.60 / 100 × 245 × 1.75375 = 461630` a second.

Screen 184, the first combo with its stats typed (critical hit rate 0%, extra damage
48.5% critical, 20% back, 12% down and air, attack speed 18%) and its five add-on rows,
at 53% attack speed: 111315 `%/s`, 462944 damage a second, 2381396 damage of one pass,
attack speed needed 42% to 100%. The screen's own figures were worked out by the
screen and differ.

## A class from the game's files

The app scores every class and spec from its `game-skills.json`
([research-data-files.md](research-data-files.md), "game-skills.json"),
Succession Ninja too
([decision 0071](decisions/0071-ninja-from-the-game-files.md), `proposed`). The formulas, the window, the checks and the rules for buffs are those
above. What differs is below; it follows
[decision 0057](decisions/0057-scoring-a-class-from-the-game-files.md)
(`proposed`). In the app: `src/data/gameMethod.ts` and `src/data/gameTimes.ts`.
`dps_method.py` does not do this.

| Topic | Rule |
|---|---|
| Label | every time, and so every figure, is `estimated` (decision 0049). Only Ninja and three first skills of Kunoichi were checked against footage ([`check-ninja.md`](../docs/research/game-files/check-ninja.md)) |
| Time of a stretch | the rule of [`timing.md`](../docs/research/game-files/timing.md), plain: no hit freeze, no speed change lost to a hit, nothing added per piece. It gives 60ths of a second at the use's attack speed, so `frames` is that time, with no `1.55 / (1 + attack speed)` and no `fixed` |
| Attack speed | `0.20 + the class's always-on passives of attack and casting speed + the higher of the class buff's and the highest attack speed buff of a skill of the combo, or of a passive its skills set off, that is up + Black Spirit's Rage's`. 0.20 is attack speed level 5. The passives are in [`class-passives.json`](../docs/research/damage/class-passives.json) and count by [decision 0060](decisions/0060-class-passives-in-a-combo.md) ("Passives", below). Hashashin: 27%. No crystal or Vell's Heart is assumed: they are not known per class. Casting speed is worth the same as attack speed, from a passive, a skill's buff, Black Spirit's Rage or the class buff; one that gives both counts once. No class and spec has one source of attack speed only and another of casting speed only (`computed` over the 58 `game-skills.json` files, `class-passives.json` and `buffs.json`, 2026-12-24, Black Spirit's Rage left out) |
| Which start a use plays | `a`, the start from standing, for the first skill of a combo and after a wait; with two weapons, that of the weapon in hand ("The weapon in hand", below). Else the start that the way out of the skill before leads to. In a loop the first skill of each later pass begins from the way out of the last skill |
| A use followed by a skill | plays to its way out into that skill: `after_hits` when there is one, else `both`, else `early`. A way out after the last piece takes the time to the end: the frame of the waiting pose is not in the file. This is a step with no number of hits, as every step the user adds |
| A use left after some of its hits | a step with a number, such as `2157:1` ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)), plays to the first way out into the next skill at which exactly that many hits have landed: `early`, one of `between`, `both` or `after_hits`. Attacks at most 2 file frames apart land together and have one way out. A number the next skill does not allow counts as no number. The cooldown is the same, and starts with the use, however many hits land. A buff that an attack gives needs that attack; the others need no hit. In the app: `earlyWays` of `src/data/gameMethod.ts` |
| A use left with 0 hits by its number | takes at least 5 frames of 1/60 s (`LEAST_WITH_NO_HIT`; the owner has not settled the number). A step with no number whose only way out is before any hit takes the time of the file, as before |
| Skills with `hits_under` or `summons` | are never left early by a number: the file does not say when their hits land |
| A use before a wait, or the last one | plays every piece to its `end` |
| No way out into the next skill | the Exit check fails: "Prime: Purge III cannot follow Sand Tornado". The files give no way from a skill into itself, so the same skill twice in a row breaks |
| A way out with `unsure` | allowed, and counted as "not sure" (decision 0048, point 4) |
| Played by itself with another skill (`part_of`) | never a step: the combo builder, the generator and the suggestions do not offer it, and in a saved combo it is a step with no time ("What is shown when data is missing"). Carver: Typhoon (1278) of Musa: Carver does its hits by itself when it is ready, every 8 s. **Not counted yet:** Prime: Carver always counts 6060, where it does 12452 with Typhoon ready (owner, 2026-12-26). When it is ready is a state of the combo, for the engine of [decision 0065](decisions/0065-class-mechanics-in-a-combo.md) |
| No time | a skill with no `starts`, or with no entry in the file: "What is shown when data is missing" |
| The other checks | First skill, Entry, After a wait and Last skill never fail; where the game may not let a skill come out there is a warning ("What can start a combo", below). Cooldown uses `cooldown` of the file; `cooldowns_cut` is not applied |
| Critical bonus | `crit / 100`, but for the hits in `crits` ("What a class adds") |
| Timings off | the plain sum uses the damage lines of the tooltip; for a skill with more hits in the files than those lines add up to, the damage of the files ("More hits than the tooltip lists", below) |

**Hits.** `base` of a use is the sum over the attacks it has landed
(decision 0048, point 5): the first n attacks of the route in playing order,
n being the number its way out gives; all of them when it plays to its end.
An attack whose frame is after the `end` of its piece never lands and is not
one of them.

| An attack | Does |
|---|---|
| with `line` n | the percentage of line n: the n-th different percentage of `damage`. A line past them repeats them |
| with `percent` (line 255) | the sum of `percent`. Line 255 with none: nothing, it only gives a buff |
| of `passive_hits` | the sum of its `percent`, on top, when it comes before the way out. One with `needs` is left out. The damage of some is from a class sheet ([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md)) and counts the same |
| marked `extra`, or the second and later ones marked `aimed`, in a skill whose `hits_check` says "on one enemy" (every skill with `extra` attacks in a start, but those whose check starts with `NO`) | nothing |
| on a caught enemy | nothing: a grab never catches a monster, so the route is the one of a miss ([decision 0082](decisions/0082-what-counts-when-nothing-is-caught.md), `proposed`) |
| on the next enemy, of a skill that goes from one to the next | all of it: every attack lands on the one enemy there is (the same decision) |

| Case | Rule |
|---|---|
| The order of the lines | `lines` of the skill, when it has them: the tooltip's order would give a line more attacks than its "max" allows. Absolute: Bitter Reign says "1688% x2, 3375% x2, 451% x1, max 3 hits" and has three attacks of line 2, with the knockback of the chain attack: line 2 is 451%, so its first press is 2 × 1688 + 3 × 451 = 4729. A charge counts with all its rounds: Prime: Black Blood Circle IV says "1216% x1, max 14 hits, 11056% x3" and line 2 has 2 attacks in each of 7 rounds, so line 2 is 1216%, and let go at once the skill does 3 × 11056 = 33168, as in S71. Else, when the hits of a start that has all `tooltip_hits` give other counts than the tooltip promises for each percentage, and another order of the percentages gives those counts, that order is used for the skill. Prime: Black Moonlight III says "2535% x1, 8449% x3" and has one attack of line 2 and three of line 1: line 1 is 8449% |
| Lines on cooldown between the others | `lines` too: where a skill's attacks use lines 1, 3, ... off cooldown and 2, 4, ... only on it, the first ones are the tooltip's percentages in order. Sah Spree of Sonan IV, "3865% x2, 3865% x2, 6626% x2": lines 1 and 3 off cooldown, 2 and 4 on it, so line 3, the last attack, is 6626% and the skill held to its end does 4 × 3865 + 2 × 6626 = 28712, as measured (owner, 2026-12-26) |
| Every attack landed, and they are as many as the lines of `damage` promise | `base` is the sum of `percent × hits` over `damage`, whatever the lines say: the files then never do some line of the tooltip, so its lines cannot be told apart. Explosive Jolt has three attacks of line 1 for "2606% x1, 5241% x2", and no attack of the class has line 2: 13088, `unverified` in the game |
| The same, but a line that the start lacks is done elsewhere (`line_elsewhere`) | that line is another key press, form or ammo, so each attack does its own line. Prime: Divider IV has four attacks of line 1 for "2905% x2, 7547% x2", and its extra attack of line 2 needs one more press: 4 × 2905 = 11620, as measured (owner, 2026-12-26: four equal hits) |
| More hits than the tooltip lists | A line can stand for several attacks (`damage` has it once, `tooltip_hits` counts each), or give the fewest hits and a "max" the data does not keep. The files count (owner, 2026-12-24). The use counts the attacks it has landed, as always; the whole skill does the sum over the attacks of the route with the most of them, the first of those, starts before `continues`, when they are more than `damage` adds up to and do more damage. Ghost Claw: "3140% x2, 4711% x2" is 15702, its 6 attacks do 25124. Violation III: "3026% x1, max 4 hits" twice is 6052, its 8 attacks do 24208. Not for a skill of the rows below on `hits_under` and `summons`, a Wukong skill with `versions`, one whose attacks are counted "on one enemy", one whose `hits_check` starts with `NO`, or one whose `damage` is our own value |
| `form` with pieces | every use plays the form's route, from whatever start, and its attacks do their `percent`. With no pieces the form changes nothing |
| `hits_under`, or `summons` | the pieces do not say what the attacks do, or when a summon's land. The use counts the tooltip's damage in full, a line with a "max" at its most when the attacks are as many (Accel: Royal Fencing: Fleche: 9 × 4125 = 37125) (`damage` of the `form` when it has one) when it plays to its end or leaves by a way out after every attack, and nothing when it leaves by an `early` one |
| A key held or pressed on | How far a key is held depends on what the combo needs from the skill (decision 0057, point 2, `proposed`): see "Both ways of a skill". Of a use that says nothing, one fixed choice for each start decides. A start marked `held` is the skill played on with its keys, up to the most hits its tooltip gives. The data has it in place of the plain start when the plain start hits nothing, or when it does at least as much damage for its time before most of the skills both lead to, each up to its first way out after every attack (`computed` by `game_files_class.py`). A charge that hits by itself is let go when that does the most damage for its time (Infinite Power IV: 23936, as in S71). Prime: Razor Wind: 13 arrows, 67743%, where its start alone fires none. Prime: Pendulum Kick keeps its first kick: the three together do less for their time. A further attack that asks for one more key press is never the fixed choice, unless the start alone does no damage. `continues`, the held way of a skill whose starts all stay plain, is not played |
| `damage_of` | the skill does another skill's damage ("applies Fan Kick's damage x3"). Each attack has its `percent`, and `damage` is what those of the first start add up to. Flow: Foxflare Encore: 5 attacks of 2972%. A tooltip that gives no number of hits ("Applies Fatal Blow's damage and all effects") does each attack its pieces have; "all effects", or a line "Applies all of Shield Charge's effects", gives it the other skill's critical bonus too. Where only the tooltip of its Succession form says so, that counts in place of the skill's own lines: Absolute: Flow: Ravage Rake, 4 × 4076 = 16304, as in S71. Flow: Fatal Blow Combo after Prime: Fatal Blow III: 2 more hits of 4565%, 18260% with the skill's own, as measured (owner, 2026-12-26). It has its own cooldown |
| Two forms, of which one comes | Witch and Wizard Awakening: a line that is "empowered into" another while a Keeper is out is not in `damage`. A Keeper is taken as out: Equilibrium Break is 7714% x3 and 2652% x2, 28446% |
| A line with a "max", of a skill with `summons` | counts at its most: Toxic Flood, "635% x1, max 23 hits", is 14605%. Of lines that never come together one counts: Regular Ammo, not Marni Rounds; the last rank an effect goes by; the full charge; the highest level of Aal's Breath, 12 × 1840 = 22080 (owner, 2026-12-27) |
| `damage_without_hits`, `called` | no damage |

**Buffs.** Only a buff with `gives` and a length counts, for its own `seconds`.

| Rule | Detail |
|---|---|
| What counts | `all_ap`, `monster_dp`, `monster_magic_dp`, `crit_rate`, `crit_damage`, `back_damage`, `down_damage`, `air_damage`, `special_damage`, `attack_speed`, and `casting_speed` as attack speed. Down, air and all special attack damage count as in "Parameters", above. A typed AP buff (`melee_ap`, `ranged_ap`, `magic_ap`) counts for every skill of the class, added to All AP: a ranged AP buff raised a kick, a bow skill and a sword skill alike (owner's test, 2026-12-24, [effects.md](../docs/research/game-files/effects.md), "Which skills a typed AP buff raises"). `accuracy` of a skill's buff gives nothing |
| Magic damage reduction | `monster_magic_dp` lowers the monster's reduction for every skill of the class, as `monster_dp` does. The highest of each counts, and the two add up, as the game keeps them in different groups ([decision 0086](decisions/0086-magic-damage-reduction.md)) |
| One effect | the buffs that give the same value for the same length are one effect, whichever skill applies it. It is named by what it gives: "All AP +20" |
| When it is applied | as above. A buff that an attack gives to monsters (`buffs` of a hit) is applied by each such attack that lands; one with `on_hit` by every attack that lands; one that attacks give only to players (`pvp`) never; any other when the skill is used. One with `unsure` too, but the use does not gain from it. With `hits_under` or `summons` every buff starts with the use |
| Adding up | as above: the highest of the skills' buffs for each value, and the toggles add, except the class buff's attack speed |
| Black Spirit's Rage | from `buffs.json` only. The buffs of skill 3459 are skipped |
| Checks, "Already up" | list the effects of the skills in the combo, not every buff of the class |

**Passives** ([decision 0060](decisions/0060-class-passives-in-a-combo.md),
points 6 to 10; `src/data/classPassives.ts`). They are not buffs of the list
above: Checks and "Already up" do not show them.

| Passive | Counts |
|---|---|
| Always on | its attack speed, or casting speed, adds to the attack speed above; its critical rate adds to the critical rate in every step. With "Parameters" both are part of the stat, and a typed stat replaces them; without, they add to the 20% above and to the 63% of "Constants". All special attack damage (Unyielding Might, every class) counts only with "Parameters". Casting speed is worth the same as attack speed, and a passive that gives both counts once |
| For a time | as a buff of the skills in its `by`. It starts with the skill if one of its attacks lands, or with the use when the skill has none; for a skill with `hits_under` or `summons`, when the use counts its damage. One that gives a debuff starts with the first hit. It counts for the skill itself too ("A skill's own buffs", above), and lasts its own `seconds`. Beside a skill's buff of the same value the higher counts. AP and monster DP count here too ([decision 0087](decisions/0087-ap-and-monster-dp-of-passives.md)); those of a passive that is always on are in the typed AP |
| With `start` | also up when a combo begins, for its `seconds`: Red Blade's All AP +24 of Maehwa Succession |
| With `spends` | only a use that uses up some of that state of the class sets it off ("What a class builds up", below) |
| With `levels` | a use climbs `by[skill]` levels from the level still up, each level with its own value and length; at the highest a use renews it. The level is carried into the next pass of a loop |
| `counted: false`, or for a time with no `by` | nothing |
| Down and air attack damage | only with the stats of "Parameters": 0% of the hits are such attacks without them |

Worked example, Hashashin Succession (client 3554), `computed` by hand on
2026-12-24 and held by `src/data/gameMethod.test.ts`: Absolute: Hourglass of
Death, Prime: Purge III, Prime: Ridge Reaver III, Prime: Aal's Dominion
(`5493 5673 5679 5666`), 2220 AP in Hermesia. Pilgrim of the Sands
gives +7%, so the attack speed is 27%. Each time is file frames / speed × 2 / 1.27.

| step | skill | start | plays to | 60ths at +27% | time_s | base | buffs up | damage |
|---|---|---|---|---|---|---|---|---|
| 1 | Hourglass of Death | `a` | the way out into 5673: piece 3, frame 18 | 177.344 / 1.27 = 139.641 (147.787 at +20%, `timing.md`) | 2.327 | 6955 × 2 | All AP +20, its own | 38878.45 × 265 / 245 = 42052.20 |
| 2 | Purge | `c` | the way out into 5679: frame 35 to 60 | (2 + 23 / 1.5) × 2 / 1.27 = 27.297 | 0.455 | 8576 × 2 | All AP +20; for the second hit its own Monster DP −20 | 23969.92 × (265 + 285) / 245 = 53810.03 |
| 3 | Ridge Reaver | `b` | the way out into 5666: frame 56 to 84 | (4 / 1.15 + 20 / 1.3 + 4) × 2 / 1.27 = 36.004 | 0.600 | 9502 × 2 | All AP +20 and Monster DP −20 | 53116.18 × 285 / 245 = 61788.21 |
| 4 | Aal's Dominion | `a` | its end; the last piece does not scale | 59.570 + 62.4 = 121.970 | 2.033 | 7218 × 2 | and Critical rate +30% | 40348.62 × 285 / 245 = 46936.15 |

Every skill has a critical chance of 100%. Duration 324.912 / 60 =
5.415 s, damage 204586.58, 37780 `%/s`.

Back attack damage +5% as an add-on in the same combo, `computed` by hand on
2026-12-26 and held by the same test file. It adds
`0.75 × 0.05 / (1 + 0.75 × 0.6)` = 2.586%. The first hit of 5493 is at frame 10 of
its fourth piece: (28.1 / 1.2 + 31.2 + 18 / 1.2 + 9.3 / 1.35 + 10 / 2) / 30 / 1.27 = 2.139 s.

| The add-on | Up | Gains |
|---|---|---|
| on 5493, for 1 s | 2.139 s to 3.139 s | its own second hit, 5673 (starts at 2.327 s) and 5679 (2.782 s), not 5666 (3.382 s) |
| and on 5673 too, for 10 s | the second from the first hit of 5673 | the same and 5666. 5493 adds the gain of its own second hit and of the first of 5673, (21026.10 + 25926.65) × 2.586% = 1214.30; 5673 adds that of 5666, 1213.87; the gain of the second hit of 5673 and of 5679, which both cover, counts for neither |

A passive that stacks, Guardian Awakening, `5180 5168 5123`, held by the same
test file. Dragon's Calling gives critical rate +5% a stack for 20 s; Scalding
Thorn (5180) and Infernal Steps (5168) give 2 stacks each, Absolute: Axe Throw (5123) 1.

| step | stacks up, its own too | damage |
|---|---|---|
| 5180 | 2 | 4599 × 2 × (1 + 1.795 × (0.63 + 0.10)) = 21250.60 |
| 5168 | 4 | 1847 × 6 × 2.795 = 30974.19: `held`, 3 times 2 hits; its own critical +50% makes it 100% |
| 5123 | 5 | 1548 × 3 × (1 + 1.795 × (0.63 + 0.25)) = 11979.66: `held`, 3 axes |

Check of the hits, `computed` on 2026-12-24 with a one-off script over the 58
files: of the 1434 skills whose `hits_check` is "same", 1427 played to their
end from one of their starts give the sum of `percent × hits` over `damage`
(1400 from start `a`). The other 7: in 5 the tooltip repeats a line that
`damage` has once, and the pieces count more (Ghost Claw 25124 and Prime: Dark
Frenzy 31308, as `skills.md` has them, and Razorblade Corolla); in 1 a passive
adds an attack (Prime: Forward Slash III); 1 was Flame Pummel, whose third line
was read as its first ("Lines on cooldown between the others", above).

### What a class adds

[Decision 0080](decisions/0080-a-file-for-what-a-class-adds.md) (`proposed`). Values:
[`class-mechanics.json`](../docs/research/damage/class-mechanics.json). `base` of a use is

`stronger × the damage of its own hits + the sum over the additions of percent × landed`

| Case | Rule |
|---|---|
| Hits added by a helper or a shard | land spread over the skill's own: `landed = floor(added hits × n / N)` when n of its N own hits have landed; all of them when the skill plays in full. A skill with `hits_under` or `summons` has all or none |
| `starts` | the hits come only when the skill begins from one of these |
| `left_early` | the hits come only when the skill is left before its first own hit, all of them: a cloud that goes on by itself. The generator then offers that entry, as it does for a buff |
| `not_into` (`proposed`, 2026-12-28) | the hits do not come when one of these skills comes straight after, as it takes away what lands them. Sorceress Awakening, 1800: 2 × 5187 + 4 × 928 = 14 086, and 10 374 with 1801 next |
| A stronger version, always on or only from some `starts` | a factor on the own hits, not on the additions |
| Critical hits and buffs | those of the skill, for the additions too |
| `crits`: a critical bonus on some of the hits only | those named in the file have their own bonus, the rest the skill's, each with its own `p`. Agent Awakening, 9167 Wraithfire: 7884% without a bonus and 29 344% with +100%. At `crit_rate` 0.63 and `crit_damage` 2.795: 7884 × 2.13085 + 29 344 × 2.795 = 98 816.1, not 104 052.3 |
| Is the helper there? | always, from the first skill |

Worked example, Tamer Awakening, 1921 Allround Spinner: 6 × 6123 = 36 738, and
5 hits of Heuklang: 5 × 933 = 4665, so 41 403. Left after 3 of its hits:
3 × 6123 + floor(5 × 3 / 6) × 933 = 18 369 + 1866 = 20 235.

### What a class builds up

[Decision 0081](decisions/0081-what-a-class-builds-up.md) (`proposed`). Values: the lists `states`, `gives`, `costs` and `versions` of
[`class-mechanics.json`](../docs/research/damage/class-mechanics.json); the rule of each class: [class-mechanics.md](class-mechanics.md).

| what | rule |
|---|---|
| when a state begins | when the skill that gives it starts, as a buff does. A use on cooldown gives none, unless the file says so |
| when it ends | after its seconds; when it is used up; at a wait longer than 0 s, for one with `wait_ends` |
| the version of a use | the first in the file whose states are up when the use starts. None: the usual damage. One with no state after it is what the skill does when they are not up |
| a counter | a state with a `most`: each skill in `gives` adds its amount up to it, a version asks for a number of it, and `takes` some. What the use gives comes after what it takes |
| two states of a group are up and a third is given | the one given first ends |
| the version of a skill from some `starts` only | counts when the skill begins from one of these |
| what a version uses up | from the start of the use, and nothing when the use is left before its first hit |
| a use on cooldown | only with a version for it (`on_cooldown`). It gives none of the skill's buffs and has none of the critical hit bonus that its tooltip marks "Nullified during cooldown", and none of the hits that are always added. It does not start the cooldown again. After a written wait the skill is ready again instead, unless it does as much on cooldown |
| the next pass of a loop | carries what is up, with the time that is left. A skill that does as much on cooldown never holds the pass up |
| the first step | nothing is up, but what has a `start` |

A skill in `costs` with `needed`: with less of the state than its amount, or than `needed` when that is a number, it cannot come out, and the combo breaks there. Without `needed` it takes what there is.

A state with `never_empty` ([decision 0085](decisions/0085-a-state-that-may-never-run-out.md), `proposed`):

| what | rule |
|---|---|
| what a skill in `costs` takes | from the start of its use, also when it is left before its first hit |
| what `gives` with `each-hit` gives | its amount for every hit that has landed when the skill is left, from the start of the use as for any state. Never more than the `most` |
| nothing would be left after a skill's cost | the combo breaks at that skill |
| the next pass of a loop | starts with what is left. A loop whose passes take more than they give runs out in a later pass: its problem is that skill |
| a skill the generator or the suggestions add | must leave the `spare` or more, also in the later passes of a loop |

Worked example, Wukong (`src/data/classStates.test.ts`): each of 9544, 9553, 9557 and 9608 takes 2.5%. With waits between them the 40th use takes the last
of it and breaks the combo. With the gourd after the first four (5 hits, 50%, full again) it is the 45th step. The four as a loop run out; with the gourd in it they do not.

Worked example, Kunoichi Succession, `4660 4640 4643 4664 4661 4659 4662 4664` (`computed`, `src/data/classStates.test.ts`): each 4664 Wheel of
Wrath is used with Ghost, Soul and Spirit up, so it does 2 x 4032 + 2 x 10 478 = 29 020% in place of 13 472%: 87 732 with crits and buffs. The second starts at 4.18 s,
3.03 s after the first, on cooldown. In all 391 302 in 5.78 s.

**Forms** (decision 0081, point 8; the lists `forms`, `in_form` and `to_form`). Exactly one form is on at each step.

| what | rule |
|---|---|
| at the first step | every form is possible, or only the one with `start` |
| a skill in `in_form` | comes out only in those forms. When none of the possible ones is among them the combo breaks there: "Sundering Roar IV needs Hexeblood". Else the others are ruled out, from the first step on |
| a skill in `to_form` | leads into that form from any other, once it is used; with no form named, into the next of the list |
| the next pass of a loop | the form after the last skill must be the one the pass starts in. Else the loop has a problem: its first skill "needs" that form |
| a condition (`with`) | can name a form, with 1 |

Worked example, Drakania Awakening (`src/data/classStates.test.ts`): 7024 Tip of the Scale is a Dragonblood skill, so 7013 Sundering Roar right after it
is refused; after 7024, 7036 and 7019 Extinction, which leads into Hexeblood, it comes out.

**Cooldowns another skill ends** (point 9; the list `shortens`). A use of the skill moves the last use of each of the others back by the seconds given. With
`right_after`, only of the skill just before it, with no wait between. Deadeye: `8953 8990 8953` has no break, though 8953 Bulletstorm has a cooldown of 7 s
and is used again after 2.99 s; `8953 8961 8990 8953` breaks. 8990 also swaps the ammunition, so the second Bulletstorm does 90.81% of the first.
In a loop, what is taken off a skill before its first use in a pass counts for its use in the pass before. Wizard Succession: 4999 Voltaic Discharge has a
cooldown of 30 s; with 4963 (6 s) and 5308 (4 s) a loop of the three takes 20 s, wherever 4999 stands in it.

**A cooldown that starts with a later skill** (the list `restarts`, `proposed`, 2026-12-28). A use of the skill makes its own start the last use of each of the
others that has been used. Maehwa Succession: 3183 Absolute: Stub Arrow (14 s) loads three arrows, and in `3183 4244 4244 4244 ~3183` the second one starts 14 s
after the third 4244. The arrows are forms: no arrow, 3, 2, 1, and each use of either skill leads into the next.

### Both ways of a skill

[Decision 0057](decisions/0057-scoring-a-class-from-the-game-files.md), point 2 (`proposed`). A start with a way with its key held, or
pressed once more, and one without has both in the data: the start's own, which a step with no number plays, and `also`.

| what | rule |
|---|---|
| the numbers a step can have before a skill | those the start's own way can be left after ("A use left after some of its hits"), and those `also` can be left after, all its hits included, less the number the start's own way lands by itself |
| a number both ways can land | the quicker of the two at the attack speed with no buff. A step that says its way keeps that one |
| the way in a step (`way` in `src/data/seq.ts`) | `:3h` is `held`, `:3t` is `plain` ([decision 0098](decisions/0098-version-2-of-saved-items.md)). The generator, the suggestions and the builder write it with the number, for a start with two ways: new data can make the other way the quicker, and the combo stays as it was made |
| which way is which | `held` is the way the files give with the keys held, pressed on, or let go of early; `plain` is the start alone. A start marked `held` in the data is itself the first, and its `also` the second; without the mark, the other way round. Of a charge that goes on by itself, Infinite Power IV (8158), `held` is the charge let go early, and `plain` the full charge |
| a way the data no longer has, or that no longer lands the number | the step lands all its hits, as with no number |
| `of`, the most hits, as in "2 of 4" | the hits of the way with the most |
| `hits_under` or `summons` | no numbers: the pieces do not say when the hits land. `also` is played only into a skill that the start's own way does not lead to |
| before a wait, and as the last skill | the start's own way |

Worked example, Drakania Awakening, 7013 Sundering Roar, 7332% a hit, before 6992 at +20% attack speed (`computed`,
`src/data/bothWays.test.ts`): tapped 2 hits, 14 664%, 99.4 frames; with F pressed again 4 hits, 29 328%, 127.6 frames.

Worked example of a number both ways land (same file), 6992 Tip of the Scale before 7013, left after 2 hits, at +20%: `6992:2h` takes
(17 + 13) / 1.04 × 2 / 1.2 = 48.1 frames, `6992:2t` 22 / 1.04 × 2 / 1.2 = 35.3. `6992:2` is the second.

A skill of kind `again` in `steps.json` right after itself, with no wait, is not held back by its cooldown and does its full damage. Its
second use begins from a start that has no way out into itself, so a third one waits. Berserker Succession, 5438 Prime: Tackling Rock:
2 × (2096 + 2 × 5242) = 25 160%, the second 16.4 frames after the first.

A skill can also begin at a later attack, without its first hits. The skill before decides that, not the combo: each way out in the data names the
start it leads to, and the app plays the one the files give (`computed`): 4494 Upward Claw after 4507 Lightning of Earth is 2 x 7784 = 15 568% and
not 22 644%; 4596 Turn-back Slash after 2735 Shadow Ignition is 2 x 4510 = 9020%, what the class sheet counts for its "Last Hit faster".

### What can start a combo

[Decision 0079](decisions/0079-what-can-start-a-combo.md) (`proposed`). Each
skill has one of these, read from the game's files by
[`game_files_starts.py`](../scripts/research/game_files_starts.py):

| `begins` | The skill begins | First in a combo | After a skill that does not lead into it, or after a wait |
|---|---|---|---|
| none | from standing, or from a Quick Slot | yes | after a wait |
| `moving` | only out of a step, a run, a sprint, a jump, a dodge or a guard | yes, with no wait | a wait of 20 frames (`MOVE_WAIT`) is added before it. It is not written in the combo (`~`). The skill before plays in full |
| `after` | only out of another skill, or when a guard blocks a hit | a warning | a warning after a wait; with no wait the Exit check fails, as for every skill |

- A written wait before a `moving` skill lasts at least 20 frames.
- A written wait of 0 s, where the skill before leads into this one until its
  end, is no wait here: the skill follows. The way out must be in the last
  piece of the skill before.
- In a loop the skill before the first one is the last one. A loop whose last
  skill leads into its first has no warning for its first pass.
- `needs`: one of these skills must have been used before it, in this pass or,
  for a loop that repeats, the one before. How long ago does not matter: how
  long the blades and the cloud stay is not known.
- The generator and the suggestions make no step with a warning. "Flow
  sequences" also has no step with an automatic wait.

Worked example, Dark Knight Succession, 4811 Prime: Nocturne, then 3074
Absolute: Sudden Attack ("LMB after sprinting"), which no skill leads into:
3074 starts 20 / 60 = 0.333 s after the end of 4811.

### The weapon in hand

[Decision 0090](decisions/0090-the-weapon-in-hand.md). Only in a
spec whose data has two weapons, main and awakening
([research-data-files.md](research-data-files.md), "The weapon in hand").
`from` of a skill takes the place of `begins` and of its `behind`.

| When | The weapon in hand |
|---|---|
| the first skill | the only one it can begin with; with both or none, its own (`weapon`) |
| any later skill | `ends` of the route the use before played; `back`: the one that use began with |
| after a wait, written or not | as the use before left it |
| the first skill of a later pass of a loop | as the last skill of the pass before left it |

| The skill, when none leads into it | Then |
|---|---|
| can begin with the weapon in hand | it plays the `start` of that weapon, with its `moving` and its `behind` |
| can begin with the other one only, after a written wait | a warning, "needs the main weapon" or "needs the awakening weapon". It is counted, with the start of the other weapon |
| the same, with no wait | the Exit check fails, also for a `moving` skill |
| only follows another skill (`from` is `{}`) | as `after`, above |

Worked example, Warrior Awakening (the owner's test, 2026-12-29): 1762 Grave
Digging IV leaves the awakening weapon. After a wait 2833 Absolute: Heavy
Strike needs the main weapon: a warning. 4054 Dusk Slash fits a Quick Slot and
is allowed with both, and it leaves the main weapon, so Heavy Strike after it
has no warning. 2852 Absolute: Take Down after 1762 and a wait plays start `b`.

### Skills that share their keys

The game looks at the ways out of a skill in a fixed order and takes the first
one whose keys and conditions are met. `behind` of a way out lists the skills
with the same keys that come first there; `behind` of a skill does so from
standing. A skill is blocked when one of them

- is not the skill itself, and can come out: in the builder, the combo uses
  it; in the generator and the suggestions, the user has not excluded it and
  the combo has none that is learned in its place; and
- is off cooldown at that moment, or has `usable_on_cooldown`.

A pair in which one of the two fits a Quick Slot is not in the data: the
player can use that one from the slot. A way out that hangs on a state, or on
the item in the second hand, blocks nothing.

Worked example, Dosa Succession: after 8656 Absolute: Fogbloom, RMB is
8719 Prime: Flow: Rising Slash III when it is ready, and 8714 Prime: Cloudveil
while it is on its cooldown of 4 s (tested by the owner, 2026-12-27).

## Succession Ninja

What the app shows for Succession Ninja, from its `game-skills.json`, by the
rules of "A class from the game's files" and "Parameters". `computed`
2027-01-01 by the app; what each step gains from its own AP and DP buffs again in a
one-off Python script, from the hits of `game-skills.json`: the same. Stats: the default ones of
[decision 0084](decisions/0084-gear-as-ticks.md), so attack speed 50%: 20% level 5,
13% passives, the rest ticks and the add-on that is always on. Melee AP +20 not up at
the start, unless said.

| Combo | `%/s` | Duration | Damage | Attack speed needed |
|---|---|---|---|---|
| `SS FB RR SF FC BH BM GC SS M` | 89072 | 6.234 s | 555262.77 | any |
| the same, melee AP up for 6 s at the start | 89240 | 6.234 s | 556315.23 | |
| `SS FB RR SS SF FC BH BM GC M`, melee AP up | 45067 | 2.882 s | 129885.12 | breaks at step 4: Shadow Slash is ready in 0.118 s; 3 of 10 skills count |
| the same, a wait before step 4 | 75012 | 7.416 s | 556315.23 | |
| C1 | 93855 at 46% | 10.947 s | 1027411.68 | up to 46%. At the default 50%, and at 75%, Shuriken Malice in step 20 is not ready |
| C1, attack speed 42% (level 3) | 91567 | 11.220 s | | |
| C1 with Black Spirit's Rage | 99816 at 46% | 10.947 s | 1092670.98 | up to 46% |
| `~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM`, a loop | 63117 at 46% | 14.840 s | 936684.02 | 17% to 46%: at 16% the DP debuff is not up at step 9 |
| the same, first pass | 93121 at 46% | | | |

C1 in damage, 2220 AP on Hermesia Castle: `93854.53 / 100 × 245 × 1.75375 =
403264` a second, 4414467 over one pass.

Why C1 is lower than with the footage data (107439 at 43%, 9.162 s): a skill
whose step has no number of hits lands all of them before the next one starts
([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)),
and the steps of C1 have none. So "Beheading, first hit" is the whole skill and
Shadow Slash does both hits in 32 frames in place of 9; and the plain time rule
makes Blade Spin 5 to 8 frames slower than footage
([`check-ninja.md`](../docs/research/game-files/check-ninja.md)).

A skill left early, Kunoichi Awakening, `computed` with the app at the fixed stats of "Constants": Half Moon Slash
(2157) into Halo (2128) lands 2 hits; `2157:1 2128` lands 1, 2781%. It always
crits here, `min(1, 0.50 + 0.63) = 1`, so as the first step it does
`2781 × 2.795 = 7772.9`. Absolute: Shadow Slash (3123) into Absolute: Heart Aiming
(3114) lands 2 hits, 3296%; `3123:1 3114` lands 1, 1648%, half the damage.

## Worked examples

From combo C1, `python scripts/research/dps_method.py C1 --table`, with the
player and zone assumed (2220 AP, Hermesia: reduction 1975, cap 2250). Skill
damage is `skills.md` Table 2; times are the timings spec.

The gain of melee AP +20 and monster DP −20 together:

```
net AP without   = 2220 − 1975                 = 245
net AP with      = 2240 − (1975 − 20)          = 285
ap_gain          = 285 / 245                   = 1.16327
```

A skill whose crit chance reaches 100%: Black Moonlight, step 9, followed
by Ghost Claw ("anything else", 37 frames), all three buffs up.

```
base           = 2535×1 + 8449×3           = 27882
p              = min(1, 0.50 + 0.63)       = 1
skill_damage   = 27882 × (1 + 1.795 × 1)   = 77930.19
damage         = 77930.19 × 1.16327        = 90653.49
frames         = 37 × 1.55 / 1.55          = 37
time_s         = 37 / 60                   = 0.6167
%/s            = 90653.49 / 0.6167         = 147006
```

A skill with no crit bonus: Smokescreen, step 17, 15 frames, both AP and DP
buffs up, without and with Black Spirit's Rage. With Black Spirit's Rage C1
breaks before this step ("Where a combo breaks"); the second column is the
same skill with the same buffs up, as in `BH1 M FB SS SM`:

| | No toggle | Black Spirit's Rage |
|---|---|---|
| critical | p = 0.63, × 2.13085 | p = 0.93, × 2.66935 |
| `skill_damage` | 5580 × 2.13085 = 11890.14 | 5580 × 2.66935 = 14894.97 |
| `ap_gain` | 285 / 245 = 1.16327 | total 2270, over the cap: (2250 + 0.05 × 20 − 1955) / 245 = 1.20816 |
| `damage` | 13831.39 | 17995.56 |
| attack speed, Shadow Slash's buff up | +55% | +80% |
| `frames` | 15 | 15 × 1.55 / 1.80 = 12.92 |

Of the 50 AP only 30 fit under the cap.

A skill with a fixed part: Beheading the Dead after Fox Claw, 52 frames.

| Attack speed | `frames` |
|---|---|
| +55% | 52 |
| +40% | 29.2 + 22.8 × 1.55 / 1.40 = 54.44 |
| +80% | 29.2 + 22.8 × 1.55 / 1.80 = 48.83 |

How the buffs build up at the start of C1:

| step | skill | start_s | attack speed | buffs up when it starts | gain | skill_damage | damage |
|---|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | 0.000 | +40% | none (its own DP debuff does not count for it) | +0% | 38034.36 | 38034.36 |
| 2 | Shuriken Malice | 0.258 | +40% | DP debuff | +8.2% | 25658.10 | 27752.64 |
| 3 | Fatal Blow | 0.590 | +40% | DP debuff | +8.2% | 20481.76 | 22153.74 |
| 4 | Shadow Slash | 0.793 | +40% | DP debuff, melee AP | +16.3% | 7475.0218 | 8695.43 |
| 5 | Heart Aiming | 0.941 | +55% | all three | +16.3% | 43803.24 | 50954.79 |

The combo so far after step 2:

```
damage  = 38034.36 + 27752.64                 = 65787.00
time_s  = (14 + 18) × 1.55 / 1.40 / 60 = 0.5905
%/s     = 65787.00 / 0.5905            = 111413
```

The whole combo, 21 steps:

| quantity | value |
|---|---|
| Best frames | 555 |
| Frames | 560.5: the first four skills run at +40% |
| Duration | 9.341 s |
| Damage | 1011503.08 |
| Combo `%/s` | 108286 |
| Attack speed buff always on | 9.250 s, 109352 `%/s` |
| All three buffs already up at the start | 9.250 s, 1021479.29, 110430 `%/s` |
| Class buff on | 1119365.56, 119833 `%/s` |
| Damage with buffs off (`--nobuffs`) | 878113.77 |
| Combo `%/s` with buffs off | 94006 |
| Share of step 9, Black Moonlight | 90653.49 / 1011503.08 = 8.96% |

## Confidence labels

| Label | Meaning |
|---|---|
| `community` | Number copied from a community source, not recomputed |
| `reproduced` | Recomputed with this method; within 5% of the community number |
| `computed` | Computed with this method from published inputs; no community number exists |
| `estimated` | Computed, but at least one input is `unverified`, `measured` or a judgement between variants |

## Open questions

- For a class from the game's files (decision 0057, `proposed`): when a
  summon's attacks land.
  The order of a skill's lines is partly worked out in the app from the counts
  of its hits, where `game-skills.json` has no `lines`.
- Whether a hit gains from the buff it gives itself, and whether the later hits of
  the same skill do. Counted: no, and yes (owner, 2027-01-01, who will test both in
  the game: [to-test.md](../docs/research/game-files/to-test.md), "A skill's own buffs").
- Whether a later hit starts an add-on again. Counted: no.
- When a buff that the tooltip gives "when using the skill" starts. Counted: with
  the use (owner, 2027-01-01). In the files five start only after some hits, from at
  least one of the skill's starts: 2896, 2003, 6795, 1871 and 1977.
- The damage of three skills needs a test in the game, and others are known to
  be off: [to-test.md](../docs/research/game-files/to-test.md).
- Whether Ninja's shuriken skills count as melee. The class does; no source
  was found for the single skills, so their `type` is `unverified`.
- Skill times above +65% attack speed: none was recorded.
- The in-game frame rate also changes combo speed (community tests); our
  footage is all at 60 FPS.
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
  applies to a combo a source published, and how B1's own frames
  (108272 `%/s`) are shown beside C1 (108286).
- The on-cooldown damage of Fatal Blow, Crescent Slash and Ghost Greeting,
  whose tooltips say "damage reduced during cooldown" and give no figure.
