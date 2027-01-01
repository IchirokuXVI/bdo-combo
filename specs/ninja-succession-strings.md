# Succession Ninja: strings, openers and the community combo

Status: draft
Last updated: 2026-12-24

**The figures below were worked out with the older fixed buff bonuses** (+7%,
+5%, +4%) and one attack speed. Nothing works them out any more: the bonuses
are gone from `skills.json`, the app and the search scripts.
`dps-method.md` counts what each buff does: C1 is 108286 `%/s` over 9.341 s
there, not 104670 over 9.620 s. **They also hold the 4% time margin** that
[decision 0062](decisions/0062-no-time-margin.md) took out: every time below
is 1.04 times what the method gives now, and every `%/s` is lower by the same
factor. The search scripts now count no buff damage
at all, so they give the figures called "without the bonus" below, until
they follow `dps-method.md`.

The building blocks for Succession Ninja and the community combo C1.
Region NA/EU, PvE. All numbers are `computed` with
[`dps-method.md`](dps-method.md) from the times and link rules in
[`ninja-succession-timings.md`](ninja-succession-timings.md), under
[decision 0003](decisions/0003-combo-build-rules.md).
Damage per use is the tooltip-based value in
`../docs/research/ninja-succession/skills.md` Table 2.

Every opener, string, combo and loop named here is written once, as skill
codes, in [`../docs/research/ninja-succession/footage-combos.json`](../docs/research/ninja-succession/footage-combos.json)
([decision 0008](decisions/0008-one-file-for-combos-and-layouts.md)). This
spec keeps the rules and the results; tables of steps are output of the
script named above them.

The combos and loops this spec used to list (C1b, C2 to C5, E1, L1, L2,
CL, EL, EL0) and their UI layouts were removed (user, 2026-12-16): they
were built before the timings of 2026-12-16 and are out of date. Only the
community combo C1 is kept. The scripts that built them are kept and can
search again.

In the figures below `time_s` is `best frames × 1.04 / 60`, the margin of
that time. Every result is `estimated`: times
are `measured`, back attack and add-ons are not modelled, and buffs and
debuffs count only as the older fixed bonuses (attack speed +7%, DP debuff
+5%, melee AP +4%), not yet as [`dps-method.md`](dps-method.md) ("Buffs")
says. `damage_pct` includes those bonuses.

## Openers

An opener is the string that starts a pull. The user picks it.

Output of `python scripts/research/ninja_combo_search.py --strings` (first table):

| id | skills | inputs | frames (best) | time_s | damage_pct | dps_pct_s | what it is for | seen in |
|---|---|---|---|---|---|---|---|---|
| OP1 | Beheading the Dead, first hit, Shuriken Malice | Shift + E ; Q | 14 + 18 | 0.555 | 64975.37 | 117143 | Defence debuff on the first hit, then add-ons. Puts Beheading on its 10 s cooldown | S06, S12 |
| OP2 | Shadow Slash, Fatal Blow, Red Rain | A/D + LMB ; W + LMB + RMB ; S + RMB | 11 + 11 + 71 | 1.612 | 121942.79 | 75647 | Attack speed and AP buffs, then Red Rain. Keeps Malice and Beheading for the burst | S12 |
| OP3 | Fatal Blow, Shadow Slash, Shuriken Malice, Evasive Shuriken Malice | W + LMB + RMB ; A/D + LMB ; Q ; A/D + Q | 11 + 11 + 3 + 23 | 0.832 | 85216.76 | 102424 | Buffs, then the fast Malice cancel | S13 |
| OP4 | Beheading the Dead, first hit, Shuriken Malice, Fatal Blow, Shadow Slash | Shift + E ; Q ; W + LMB + RMB ; A/D + LMB | 14 + 18 + 11 + 8 | 0.884 | 94628.99 | 107046 | The first four skills of the community combo (B1, C1). DP debuff, melee AP and attack speed in 0.75 s | S06, S02 (steps 1 to 4 of B1); user, 2026-12-16 |
| OP5 | Beheading the Dead, first hit, Shuriken Malice, Fatal Blow, Shadow Slash, Heart Aiming | Shift + E ; Q ; W + LMB + RMB ; A/D + LMB ; LMB + RMB | 14 + 18 + 11 + 8 + 11 | 1.075 | 145440.75 | 135336 | OP4, then Heart Aiming: adds the evasion debuff. Every debuff on the target | S06, S02 (steps 1 to 5 of B1); user, 2026-12-16 |
| OP6 | Beheading the Dead, first hit, Shuriken Malice, Fatal Blow, Shadow Slash, Heart Aiming, Evasive Shuriken Malice, Blade Spin | Shift + E ; Q ; W + LMB + RMB ; A/D + LMB ; LMB + RMB ; A/D + Q ; quick slot | 14 + 18 + 11 + 8 + 11 + 30 + 33 | 2.167 | 260927.91 | 120428 | OP5, then Evasive Malice into Blade Spin: adds the down attack damage buff. Every buff and debuff of the combo skills; Malicious Cut is cast before the pull | S06, S02 (steps 1 to 7 of B1); user, 2026-12-16 |

The last frame count of each row assumes the follower used in the combos
below; it changes with the follower (see the timings spec).

### Openers that apply every buff and debuff

Asked for by the user (2026-12-16): an opener made of the first four
skills of the community combo (Shift + E, Q, W + LMB + RMB, A/D + LMB),
and variants of it that apply every buff and debuff at the start of the
combo. OP4 is that opener; OP5 and OP6 are the variants. Each is the start
of C1, so every link in them is a `strong` pair already timed in C1. The
agent chose the variants: the next skills of C1 that add an effect.

Effects (`../docs/research/ninja-succession/skills.md` Table 1) and when
each opener applies them, counted from the start of the skill that applies
it (`python scripts/research/ninja_combo_search.py --table C1`, `start_s`):

| effect | applied by | OP4 | OP5 | OP6 |
|---|---|---|---|---|
| DP debuff (All Damage Reduction −20, target) | Beheading the Dead, first hit | 0.000 | 0.000 | 0.000 |
| Melee AP +20 | Fatal Blow | 0.555 | 0.555 | 0.555 |
| Attack speed +15% | Shadow Slash | 0.745 | 0.745 | 0.745 |
| All Evasion −24 (target) | Heart Aiming | no | 0.884 | 0.884 |
| Down Attack Extra Damage +10% | Blade Spin | no | no | 1.595 |
| All AP +20, Accuracy +80, Critical Hit Rate +30%, Back / Air / Down Attack +10% (30 s) | Malicious Cut (W + C, 180 s cooldown) | no | no | no |

OP6 applies every effect of the skills used in combos. Malicious Cut is
left out of every opener: it lasts 30 s with a 180 s cooldown, so it is
cast before the pull, and its time and links are not measured. Ghost
Greeting's attack speed +5% is left out too: it is a movement skill with
no measured time (timings spec). Only the DP debuff, melee AP and attack
speed carry a damage bonus and are checked by the scripts; the evasion
debuff and the down attack buff are not modelled
([`dps-method.md`](dps-method.md)).

### Buff damage bonus and the choice of opener

Since 2026-12-16 the three checked effects raise damage while they are up
(rule and values: `dps-method.md`). The values are the user's estimates,
not measured, so the figures below show how the search uses buffs, not
final damage; they change when the values do. `--nobonus` (scripts) or
"Buff damage bonus" off (combo builder) gives the figures without it. An opener has no bonus of its own: it
is worth playing because it puts the three effects up early, so the skills
after it deal up to +16%. The combo builder and the search take the effects
the player already has at the start (`--have` in `ninja_combo_search.py`);
with an effect already up, an opener that only applies the missing ones
can be better, and with all three up no opener is needed.

Best pass of 9 to 12 s per first string, every effect up within 1.5 s and
renewed every 9.5 s
(`python scripts/research/ninja_combo_search.py --min 9 --max 12 --buffs 1.5 --beam 20000 --have <effects>`, 2026-12-16):

| up at the start (10 s left) | best overall | %/s | best with an opener | %/s |
|---|---|---|---|---|
| none | OP4 (also OP1, OP5: the same pass) | 104970 | OP4 | 104970 |
| AP, DP (attack speed missing) | start Shuriken Flight | 107328 | OP3 (applies Fatal Blow, Shadow Slash first) | 105725 |
| AS, DP (melee AP missing) | start Shuriken Flight | 107781 | OP4 | 105886 |
| AS, AP (DP debuff missing) | start Shuriken Flight | 106502 | OP4 | 106047 |
| AS, AP, DP | start Blade Spin | 108815 | OP4 | 106256 |

The pass found for OP4 with nothing up is
`BH1 M FB SS HA EM ST CT DC MD SM BS FC BM GC SF RR M EM`, 9.083 s,
0.3% above C1. Without the bonus it was 91600, 0.35% above C1, so the
bonus does not change which pass wins from an empty start.

## Strings

The last skill's time is given for the follower named in `exit to` (the string's `exit` in `footage-combos.json`).

Output of `python scripts/research/ninja_combo_search.py --strings` (second table):

| id | skills | inputs | frames (best) | exit to | time_s | damage_pct | dps_pct_s | cooldowns started (s) |
|---|---|---|---|---|---|---|---|---|
| ST01 | Shuriken Malice, Evasive Shuriken Malice | Q ; A/D + Q | 3 + 23 | Shadow Stomp | 0.451 | 51316.20 | 113867 | Malice 4, Evasive Malice 7 |
| ST02 | Shadow Slash, Heart Aiming, Evasive Shuriken Malice | A/D + LMB ; LMB + RMB ; A/D + Q | 8 + 11 + 23 | Shadow Stomp | 0.728 | 81798.66 | 112361 | Shadow Slash 3, Heart Aiming 10, Evasive Malice 7 |
| ST03 | Fatal Blow, Shadow Slash, Heart Aiming, Evasive Shuriken Malice | W + LMB + RMB ; A/D + LMB ; LMB + RMB ; A/D + Q | 11 + 8 + 11 + 30 | Blade Spin | 1.040 | 105357.87 | 101306 | Fatal Blow 6, Shadow Slash 3, Heart Aiming 10, Evasive Malice 7 |
| ST04 | Blade Spin, Fox Claw, Black Moonlight | quick slot ; Shift + RMB ; Shift + C | 33 + 30 + 37 | Ghost Claw | 1.733 | 195599.69 | 112846 | Blade Spin 10, Fox Claw 6, Black Moonlight 10 |
| ST05 | Fox Claw, Beheading the Dead | Shift + RMB ; Shift + E | 30 + 52 | Black Moonlight | 1.421 | 119838.42 | 84314 | Fox Claw 6, Beheading 10 |
| ST06 | Shuriken Malice, Shadow Stomp, Cut Throat | Q ; S + E ; F | 13 + 21 + 17 | Malice | 0.884 | 80765.95 | 91364 | Malice 4, Shadow Stomp 6, Cut Throat 7 |
| ST07 | Cut Throat, Decapitation, Moon Dive, Smokescreen | F ; Shift + Z ; Shift + X ; Space | 20 + 57 + 38 + 15 | Fatal Blow | 2.253 | 178310.50 | 79132 | Cut Throat 7, Decapitation 12, Moon Dive 12, Smokescreen 10 |
| ST10 | Fatal Blow, Red Rain | W + LMB + RMB ; S + RMB | 11 + 71 | any | 1.421 | 107197.42 | 75420 | Fatal Blow 6, Red Rain 8 |
| ST11 | Cut Throat, Smokescreen | F ; Space | 16 + 15 | Fatal Blow | 0.537 | 47274.84 | 87980 | Cut Throat 7, Smokescreen 10 |
| ST12 | Evasive Shuriken Malice, Shadow Stomp, Cut Throat | A/D + Q ; S + E ; F | 23 + 21 + 17 | Malice | 1.057 | 80765.95 | 76386 | Evasive Malice 7, Shadow Stomp 6, Cut Throat 7 |
| ST13 | Blade Spin, Shuriken Flight | quick slot ; S + Q, then LMB or RMB | 34 + 42 | any | 1.317 | 149890.26 | 113783 | Blade Spin 10, Shuriken Flight 7 |
| ST16 | Decapitation, Moon Dive, Smokescreen, Beheading the Dead | Shift + Z ; Shift + X ; Space ; Shift + E | 57 + 38 + 15 + 52 | any | 2.808 | 225840.70 | 80428 | Decapitation 12, Moon Dive 12, Smokescreen 10, Beheading 10 |
| ST17 | Red Rain, Dark Frenzy | S + RMB ; S + C | 69 + 129 | any | 3.432 | 175261.59 | 51067 | Red Rain 8, Dark Frenzy 7 |

A string has at least two skills and no cap on its length (owner,
2026-12-22): a skill on its own is a single skill, not a string. The ids
ST08, ST09, ST14 and ST15 are not used: do not give them to a new string. In ST07 each skill cancels the end of
the one before, in the order seen in footage (Decapitation, then Moon
Dive, then Smokescreen; the reverse order of the two has not been seen),
and Smokescreen can continue into any skill. Allowing that in the search
did not change the best combo (within 1%).

ST06 and ST07 share Cut Throat; when ST07 follows ST06 the Cut Throat is
used once and takes 20 frames.

## How a combo is built

1. Start with the chosen opener.
2. Add one skill at a time. A skill may be added only if the link rules in
   the timings spec allow it after the previous skill, and its cooldown has
   passed on the timeline of the whole combo.
3. A combo is one pass, not a loop. Its end is when the first 10 s skills
   come back: passes of 9 to 10.5 s were compared.
4. Among the allowed passes, take the one with the highest DPS, using
   `strong` pairs only. Openers are also ranked purely by DPS.

A search over all passes that obey these rules was run for each opener
(`../scripts/research/ninja_combo_search.py`).
For OP1 it found nothing better than the community combo B1 retimed with
this table (within 0.1%), so C1 below keeps B1's order, which two players
have shown in full.

## C1: community combo

The community combo B1 (S06, also on S02), retimed with our times and the
4% margin. Entry `C1` in `footage-combos.json`; layout
`../docs/research/ui-layout/ninja-c1.md`. Strings: OP1, ST03, ST04, then
Ghost Claw and Shuriken Flight as single skills, ST06 + ST07 (sharing Cut
Throat), ST10, ST01. Its first four skills
are opener OP4 and its first seven OP6.

Output of `python scripts/research/ninja_combo_search.py --table C1`:

| # | skill | input | start_s | best_frames | counted_frames | buff_bonus | damage_pct | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | Shift + E | 0.000 | 14 | 14.6 | +0% | 38034.36 | 156735 | 3.78% |
| 2 | Shuriken Malice | Q | 0.243 | 18 | 18.7 | +5% | 26941.01 | 86349 | 2.68% |
| 3 | Fatal Blow | W + LMB + RMB | 0.555 | 11 | 11.4 | +5% | 21505.85 | 112793 | 2.14% |
| 4 | Shadow Slash | A/D + LMB | 0.745 | 8 | 8.3 | +9% | 8147.77 | 58758 | 0.81% |
| 5 | Heart Aiming | LMB + RMB | 0.884 | 11 | 11.4 | +16% | 50811.76 | 266495 | 5.05% |
| 6 | Evasive Shuriken Malice | A/D + Q | 1.075 | 30 | 31.2 | +16% | 29763.40 | 57237 | 2.96% |
| 7 | Blade Spin | quick slot | 1.595 | 33 | 34.3 | +16% | 85723.77 | 149867 | 8.51% |
| 8 | Fox Claw | Shift + RMB | 2.167 | 30 | 31.2 | +16% | 50772.85 | 97640 | 5.04% |
| 9 | Black Moonlight | Shift + C | 2.687 | 37 | 38.5 | +16% | 90399.02 | 140955 | 8.98% |
| 10 | Ghost Claw | quick slot | 3.328 | 48 | 49.9 | +16% | 81457.03 | 97905 | 8.09% |
| 11 | Shuriken Flight | S + Q, then LMB or RMB | 4.160 | 42 | 43.7 | +16% | 88148.93 | 121084 | 8.75% |
| 12 | Shuriken Malice | Q | 4.888 | 13 | 13.5 | +16% | 29763.40 | 132086 | 2.96% |
| 13 | Shadow Stomp | S + E | 5.113 | 21 | 21.8 | +16% | 22878.85 | 62854 | 2.27% |
| 14 | Cut Throat | F | 5.477 | 20 | 20.8 | +16% | 41046.25 | 118403 | 4.08% |
| 15 | Decapitation | Shift + Z | 5.824 | 57 | 59.3 | +16% | 87215.18 | 88274 | 8.66% |
| 16 | Moon Dive | Shift + X | 6.812 | 38 | 39.5 | +16% | 60518.91 | 91881 | 6.01% |
| 17 | Smokescreen | Space | 7.471 | 15 | 15.6 | +16% | 13792.57 | 53048 | 1.37% |
| 18 | Fatal Blow | W + LMB + RMB | 7.731 | 11 | 11.4 | +16% | 23758.84 | 124609 | 2.36% |
| 19 | Red Rain | S + RMB | 7.921 | 71 | 73.8 | +16% | 96721.31 | 78593 | 9.61% |
| 20 | Shuriken Malice | Q | 9.152 | 3 | 3.1 | +16% | 29763.40 | 572373 | 2.96% |
| 21 | Evasive Shuriken Malice | A/D + Q | 9.204 | 24 | 25.0 | +16% | 29763.40 | 71547 | 2.96% |
| | **Total** | | | 555 | 577.2 | | 1006927.84 | **104670** | 100.00% |

| quantity | value |
|---|---|
| Time | 9.620 s |
| Combo DPS at the 4% margin | 104670 `%/s` |
| At 5% and at 3% | 103673 to 105686 `%/s` |

Cooldown checks, every reuse:

| skill | step | time since last use (s) | cooldown (s) | result |
|---|---|---|---|---|
| Shuriken Malice | 12 | 4.645 | 4 | ok |
| Fatal Blow | 18 | 7.176 | 6 | ok |
| Shuriken Malice | 20 | 4.264 | 4 | ok |
| Evasive Shuriken Malice | 21 | 8.129 | 7 | ok |

If Decapitation takes 45 frames (`--table C1 --frames DC=45`): 106983
`%/s` over 9.412 s. With all three effects already up at the start
(`--table C1 --have AS,AP,DP`): 105885 `%/s`.

For comparison, the same 21 steps as measured from one player's footage,
with no margin, are 94421 `%/s` over 9.300 s without the buff bonus
(`frame-measurements.md`) and 108272 with it (combo builder, entry B1). C1
is lower because of the margin and because the measured player's last
skill was given the sheet's 20 frames.

With `weak` pairs also allowed (links seen once, mostly in one freestyle
take), the search reaches 106404 `%/s` for OP1 over 9.915 s
(`python scripts/research/ninja_combo_search.py --weak`, 10 s window).
That is 1.7% above C1 and rests on times that were pooled, not measured
for those links, so it is not adopted.

With the whole-skill times of the timings spec (2026-12-16), C1 is
unchanged: it has no skill played in full but the last, whose whole time
is not measured (`python scripts/research/ninja_combo_search.py --seq ...`).

## Buffs kept up

A combo keeps three 10 s effects up (user, 2026-12-15), counting each
from the start of the skill that applies it (sources: `../docs/research/ninja-succession/skills.md` Table 1):

| effect | applied by |
|---|---|
| Attack speed +15% | Shadow Slash, Ghost Claw |
| Melee AP +20 | Fatal Blow (not during its cooldown), Moon Dive |
| DP debuff (All Damage Reduction −20) | Beheading the Dead (first hit too), Decapitation, Red Rain |

In C1 (`start_s` of its step table), the longest time without a renewal,
to the end of the combo: attack speed 6.29 s, AP 6.26 s, DP debuff 5.82 s.
All three are up by 0.75 s.

Searches (`--buffs` in `ninja_combo_search.py`, `--buffcap 9.5` in
`ninja_loop_search.py`) allow at most 9.5 s between uses, so half a second
of imprecise play does not drop a buff. Accepted by the user on
2026-12-15.

## Open questions

- Whether a buff starts at the skill's start or at its first hit is not
  measured; the 9.5 s check uses the start. Needs research in game.
- Ankle Cutter, Crescent Slash, Ghost Slash and Shadow Clone have no usable
  time (only the community sheet, which is not used for building). No
  footage with a tracker from the current patch was found on 2026-12-15;
  candidates are in `../docs/research/ninja-succession/footage-candidates.md`.
  Needs research.
- Malicious Cut has no measured time and no timed links, so no opener
  includes it. Needs a recording.
- Dark Frenzy rests on two observations (122 and 129 frames, S13). A
  second recording would raise it from `thin`. Only string ST17 uses it
  now. Needs research.
