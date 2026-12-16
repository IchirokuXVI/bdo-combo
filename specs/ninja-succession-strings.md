# Succession Ninja: strings, openers and first combos

Status: draft
Last updated: 2026-12-16

The first set of building blocks for Succession Ninja and the first combos
built from them. Region NA/EU, PvE. All numbers are `computed` with
[`dps-method.md`](dps-method.md) from the times and link rules in
[`ninja-succession-timings.md`](ninja-succession-timings.md), under
[decision 0003](decisions/0003-combo-build-rules.md).
Damage per use is the tooltip-based value in
`../docs/research/ninja-succession/skills.md` Table 2.

Every opener, string, combo and loop named here is written once, as skill
codes, in [`../docs/research/ninja-succession/combos.json`](../docs/research/ninja-succession/combos.json)
([decision 0008](decisions/0008-one-file-for-combos-and-layouts.md)). This
spec keeps the rules and the results; tables of steps are output of the
script named above them.

`time_s` is `best frames × 1.04 / 60`. Every result is `estimated`: times
are `measured`, and back attack, add-ons, buffs and debuffs are not
modelled.

## Openers

An opener is the string that starts a pull. The user picks it.

Output of `python scripts/research/ninja_combo_search.py --strings` (first table):

| id | skills | inputs | frames (best) | time_s | damage_pct | dps_pct_s | what it is for | seen in |
|---|---|---|---|---|---|---|---|---|
| OP1 | Beheading the Dead, first hit, Shuriken Malice | Shift + E ; Q | 14 + 18 | 0.555 | 63692.46 | 114830 | Defence debuff on the first hit, then add-ons. Puts Beheading on its 10 s cooldown | S06, S12 |
| OP2 | Shadow Slash, Fatal Blow, Red Rain | A/D + LMB ; W + LMB + RMB ; S + RMB | 11 + 11 + 71 | 1.612 | 111337.22 | 69068 | Attack speed and AP buffs, then Red Rain. Keeps Malice and Beheading for the burst | S12 |
| OP3 | Fatal Blow, Shadow Slash, Shuriken Malice, Evasive Shuriken Malice | W + LMB + RMB ; A/D + LMB ; Q ; A/D + Q | 11 + 11 + 3 + 23 | 0.832 | 79272.98 | 95280 | Buffs, then the fast Malice cancel | S13 |

The last frame count of each row assumes the follower used in the combos
below; it changes with the follower (see the timings spec).

## Strings

The last skill's time is given for the follower named in `exit to` (the string's `exit` in `combos.json`).

Output of `python scripts/research/ninja_combo_search.py --strings` (second table):

| id | skills | inputs | frames (best) | exit to | time_s | damage_pct | dps_pct_s | cooldowns started (s) |
|---|---|---|---|---|---|---|---|---|
| ST01 | Shuriken Malice, Evasive Shuriken Malice | Q ; A/D + Q | 3 + 23 | Shadow Stomp | 0.451 | 51316.20 | 113867 | Malice 4, Evasive Malice 7 |
| ST02 | Shadow Slash, Heart Aiming, Evasive Shuriken Malice | A/D + LMB ; LMB + RMB ; A/D + Q | 8 + 11 + 23 | Shadow Stomp | 0.728 | 76936.36 | 105682 | Shadow Slash 3, Heart Aiming 10, Evasive Malice 7 |
| ST03 | Fatal Blow, Shadow Slash, Heart Aiming, Evasive Shuriken Malice | W + LMB + RMB ; A/D + LMB ; LMB + RMB ; A/D + Q | 11 + 8 + 11 + 30 | Blade Spin | 1.040 | 97418.12 | 93671 | Fatal Blow 6, Shadow Slash 3, Heart Aiming 10, Evasive Malice 7 |
| ST04 | Blade Spin, Fox Claw, Black Moonlight | quick slot ; Shift + RMB ; Shift + C | 33 + 30 + 37 | Ghost Claw | 1.733 | 195599.69 | 112846 | Blade Spin 10, Fox Claw 6, Black Moonlight 10 |
| ST05 | Fox Claw, Beheading the Dead | Shift + RMB ; Shift + E | 30 + 52 | Black Moonlight | 1.421 | 119838.42 | 84314 | Fox Claw 6, Beheading 10 |
| ST06 | Shuriken Malice, Shadow Stomp, Cut Throat | Q ; S + E ; F | 13 + 21 + 17 | Malice | 0.884 | 80765.95 | 91364 | Malice 4, Shadow Stomp 6, Cut Throat 7 |
| ST07 | Cut Throat, Decapitation, Moon Dive, Smokescreen | F ; Shift + Z ; Shift + X ; Space | 20 + 57 + 38 + 15 | Fatal Blow | 2.253 | 174631.81 | 77499 | Cut Throat 7, Decapitation 12, Moon Dive 12, Smokescreen 10 |
| ST08 | Ghost Claw | quick slot | 48 | any | 0.832 | 70221.58 | 84401 | Ghost Claw 12 |
| ST09 | Shuriken Flight | S + Q, then LMB or RMB | 42 | any | 0.728 | 75990.46 | 104383 | Shuriken Flight 7 |
| ST10 | Fatal Blow, Red Rain | W + LMB + RMB ; S + RMB | 11 + 71 | any | 1.421 | 103862.20 | 73074 | Fatal Blow 6, Red Rain 8 |
| ST11 | Cut Throat, Smokescreen | F ; Space | 16 + 15 | Fatal Blow | 0.537 | 47274.84 | 87980 | Cut Throat 7, Smokescreen 10 |
| ST12 | Evasive Shuriken Malice, Shadow Stomp, Cut Throat | A/D + Q ; S + E ; F | 23 + 21 + 17 | Malice | 1.057 | 80765.95 | 76386 | Evasive Malice 7, Shadow Stomp 6, Cut Throat 7 |
| ST13 | Blade Spin, Shuriken Flight | quick slot ; S + Q, then LMB or RMB | 34 + 42 | any | 1.317 | 149890.26 | 113783 | Blade Spin 10, Shuriken Flight 7 |
| ST14 | Fox Claw | Shift + RMB | 29 | any but a flow | 0.503 | 43769.70 | 87075 | Fox Claw 6 |
| ST15 | Fatal Blow | W + LMB + RMB | 11 | any but Fox Claw | 0.191 | 20481.76 | 107422 | Fatal Blow 6 |
| ST16 | Decapitation, Moon Dive, Smokescreen, Beheading the Dead | Shift + Z ; Shift + X ; Space ; Shift + E | 57 + 38 + 15 + 52 | any | 2.808 | 215315.83 | 76679 | Decapitation 12, Moon Dive 12, Smokescreen 10, Beheading 10 |
| ST17 | Red Rain, Dark Frenzy | S + RMB ; S + C | 69 + 129 | any | 3.432 | 170886.30 | 49792 | Red Rain 8, Dark Frenzy 7 |

A string has no cap on its length. In ST07 each skill cancels the end of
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

C1 to C4 were searched before decision 0003 allowed waits (0 frames
included) and uses during a cooldown. The search did not try either, so
these combos may not be the best the rules now allow.

A search over all passes that obey these rules was run for each opener
(`../scripts/research/ninja_combo_search.py`).
For OP1 it found nothing better than the community combo B1 retimed with
this table (within 0.1%), so C1 below keeps B1's order, which two players
have shown in full.

## C1: first combo (opener OP1)

Entry `C1` in `combos.json`. Strings: OP1, ST03, ST04, ST08, ST09, ST06 + ST07
(sharing Cut Throat), ST10, ST01.

Output of `python scripts/research/ninja_combo_search.py --table C1`:

| # | skill | input | start_s | best_frames | counted_frames | damage_pct | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | Shift + E | 0.000 | 14 | 14.6 | 38034.36 | 156735 | 4.33% |
| 2 | Shuriken Malice | Q | 0.243 | 18 | 18.7 | 25658.10 | 82238 | 2.92% |
| 3 | Fatal Blow | W + LMB + RMB | 0.555 | 11 | 11.4 | 20481.76 | 107422 | 2.33% |
| 4 | Shadow Slash | A/D + LMB | 0.745 | 8 | 8.3 | 7475.02 | 53906 | 0.85% |
| 5 | Heart Aiming | LMB + RMB | 0.884 | 11 | 11.4 | 43803.24 | 229737 | 4.99% |
| 6 | Evasive Shuriken Malice | A/D + Q | 1.075 | 30 | 31.2 | 25658.10 | 49342 | 2.92% |
| 7 | Blade Spin | quick slot | 1.595 | 33 | 34.3 | 73899.80 | 129195 | 8.42% |
| 8 | Fox Claw | Shift + RMB | 2.167 | 30 | 31.2 | 43769.70 | 84172 | 4.98% |
| 9 | Black Moonlight | Shift + C | 2.687 | 37 | 38.5 | 77930.19 | 121513 | 8.87% |
| 10 | Ghost Claw | quick slot | 3.328 | 48 | 49.9 | 70221.58 | 84401 | 8.00% |
| 11 | Shuriken Flight | S + Q, then LMB or RMB | 4.160 | 42 | 43.7 | 75990.46 | 104383 | 8.65% |
| 12 | Shuriken Malice | Q | 4.888 | 13 | 13.5 | 25658.10 | 113867 | 2.92% |
| 13 | Shadow Stomp | S + E | 5.113 | 21 | 21.8 | 19723.15 | 54184 | 2.25% |
| 14 | Cut Throat | F | 5.477 | 20 | 20.8 | 35384.70 | 102071 | 4.03% |
| 15 | Decapitation | Shift + Z | 5.824 | 57 | 59.3 | 75185.50 | 76099 | 8.56% |
| 16 | Moon Dive | Shift + X | 6.812 | 38 | 39.5 | 52171.47 | 79208 | 5.94% |
| 17 | Smokescreen | Space | 7.471 | 15 | 15.6 | 11890.14 | 45731 | 1.35% |
| 18 | Fatal Blow | W + LMB + RMB | 7.731 | 11 | 11.4 | 20481.76 | 107422 | 2.33% |
| 19 | Red Rain | S + RMB | 7.921 | 71 | 73.8 | 83380.44 | 67752 | 9.50% |
| 20 | Shuriken Malice | Q | 9.152 | 3 | 3.1 | 25658.10 | 493425 | 2.92% |
| 21 | Evasive Shuriken Malice | A/D + Q | 9.204 | 24 | 25.0 | 25658.10 | 61678 | 2.92% |
| | **Total** | | | 555 | 577.2 | 878113.77 | **91280** | 100.00% |

| quantity | value |
|---|---|
| Time | 9.620 s |
| Combo DPS at the 4% margin | 91280 `%/s` |
| At 5% and at 3% | 90411 to 92166 `%/s` |

Cooldown checks, every reuse:

| skill | step | time since last use (s) | cooldown (s) | result |
|---|---|---|---|---|
| Shuriken Malice | 12 | 4.645 | 4 | ok |
| Fatal Blow | 18 | 7.176 | 6 | ok |
| Shuriken Malice | 20 | 4.264 | 4 | ok |
| Evasive Shuriken Malice | 21 | 8.129 | 7 | ok |

If Decapitation takes 45 frames (`--table C1 --frames DC=45`): 93297
`%/s` over 9.412 s.

For comparison, the same 21 steps as measured from one player's footage,
with no margin, are 94421 `%/s` over 9.300 s
(`frame-measurements.md`). C1 is lower because of the margin and because
the measured player's last skill was given the sheet's 20 frames.

## C5: cancel combo (opener OP1)

Asked for by the user (2026-12-16): a new combo with the latest timings
at about +35% to +40% attack speed, built from cancelled skills, starting
with an opener. Entry `C5` in `combos.json`; layout
`../docs/research/ui-layout/ninja-c5.md`.

Built with the whole-skill times of the timings spec (a skill played in
full takes its measured whole time) and only `strong` pairs, so every link
is a timed cancel or flow; the only skills that play in full are Ghost
Claw and Shuriken Flight, whose cancel times are not known, and the last
Evasive Malice. Every buff must be up within 1.5 s and renewed every 9.5 s
(`--buffs 1.5`). Highest DPS of any pass of 9 to 12 s from any opener or
first skill (`python scripts/research/ninja_combo_search.py --min 9 --max
12 --buffs 1.5`). Next best: start Fatal Blow or Shadow Slash 90761, OP2
89760. Strings: OP1, ST03, ST12, ST07 (sharing Cut Throat), ST04, ST08,
ST09, then Red Rain, Malice, Evasive Malice.

Output of `python scripts/research/ninja_combo_search.py --table C5`:

| # | skill | input | start_s | best_frames | counted_frames | damage_pct | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | Shift + E | 0.000 | 14 | 14.6 | 38034.36 | 156735 | 4.57% |
| 2 | Shuriken Malice | Q | 0.243 | 18 | 18.7 | 25658.10 | 82238 | 3.08% |
| 3 | Fatal Blow | W + LMB + RMB | 0.555 | 11 | 11.4 | 20481.76 | 107422 | 2.46% |
| 4 | Shadow Slash | A/D + LMB | 0.745 | 8 | 8.3 | 7475.02 | 53906 | 0.90% |
| 5 | Heart Aiming | LMB + RMB | 0.884 | 11 | 11.4 | 43803.24 | 229737 | 5.26% |
| 6 | Evasive Shuriken Malice | A/D + Q | 1.075 | 23 | 23.9 | 25658.10 | 64360 | 3.08% |
| 7 | Shadow Stomp | S + E | 1.473 | 21 | 21.8 | 19723.15 | 54184 | 2.37% |
| 8 | Cut Throat | F | 1.837 | 20 | 20.8 | 35384.70 | 102071 | 4.25% |
| 9 | Decapitation | Shift + Z | 2.184 | 57 | 59.3 | 75185.50 | 76099 | 9.04% |
| 10 | Moon Dive | Shift + X | 3.172 | 38 | 39.5 | 52171.47 | 79208 | 6.27% |
| 11 | Smokescreen | Space | 3.831 | 15 | 15.6 | 11890.14 | 45731 | 1.43% |
| 12 | Blade Spin | quick slot | 4.091 | 33 | 34.3 | 73899.80 | 129195 | 8.88% |
| 13 | Fox Claw | Shift + RMB | 4.663 | 30 | 31.2 | 43769.70 | 84172 | 5.26% |
| 14 | Black Moonlight | Shift + C | 5.183 | 37 | 38.5 | 77930.19 | 121513 | 9.37% |
| 15 | Ghost Claw | quick slot | 5.824 | 48 | 49.9 | 70221.58 | 84401 | 8.44% |
| 16 | Shuriken Flight | S + Q, then LMB or RMB | 6.656 | 42 | 43.7 | 75990.46 | 104383 | 9.13% |
| 17 | Red Rain | S + RMB | 7.384 | 71 | 73.8 | 83380.44 | 67752 | 10.02% |
| 18 | Shuriken Malice | Q | 8.615 | 3 | 3.1 | 25658.10 | 493425 | 3.08% |
| 19 | Evasive Shuriken Malice | A/D + Q | 8.667 | 24 | 25.0 | 25658.10 | 61678 | 3.08% |
| | **Total** | | | 524 | 545.0 | 831973.91 | **91600** | 100.00% |

| quantity | value |
|---|---|
| Time | 9.083 s |
| Combo DPS at the 4% margin (+35% attack speed) | 91600 `%/s` |
| At 5% and at 3% | 90728 to 92490 `%/s` |
| At +40% attack speed (`--margin 1.016`) | 93764 `%/s` over 8.873 s |

Cooldown checks: Malice reused after 8.372 s (4 s cooldown), Evasive Malice
after 7.592 s (7 s). Both hold at +40%. Buffs: DP debuff at 0.000 s, AP at
0.555 s, attack speed at 0.745 s; renewed by Decapitation and Moon Dive
(2.2 to 3.2 s), Ghost Claw (5.8 s) and Red Rain (7.4 s).

Compared with C1 (same opener): +0.35% `%/s`, 0.54 s shorter, and every
reuse has spare cooldown. C4 (93806 with the whole times, see below) is
higher but has no opener and applies the DP debuff only at 3.4 s.

## Other combos found

Entries `C1b`, `C2`, `C3` and `C4` in `combos.json`. Results from
`python scripts/research/ninja_combo_search.py` (C1b to C3) and
`--table C4` (C4):

| id | opener | time_s | damage_pct | dps_pct_s | note |
|---|---|---|---|---|---|
| C1b | OP1 | 10.123 | 921883.47 | 91071 | Leistar's ending. More damage, same rate. Fox Claw into Malice is a `weak` pair. Fox Claw reused after 6.985 s |
| C2 | OP2 | 10.435 | 922639.31 | 88421 | Best pass found for the Red Rain opener |
| C3 | OP3 | 8.927 | 814584.61 | 91253 | Best 9 s pass for OP3. Uses the full Beheading, which OP1 gives up |
| C4 | none (starts with Blade Spin) | 11.024 | 1037694.32 | 94130 | `computed`. Highest DPS found for a pass of at least 9 s, any first skill, `strong` pairs only (`--min 9 --max 12`). The best with an opener string: OP3 91703 over 9.204 s, OP1 91698 over 9.897 s. Buff gaps at most 5.75 s, but the DP debuff first lands at 3.36 s |

B1 as played (the community combo, S06; entry `B1`, with its measured
`times`) is in the combo builder with the
player's own measured times and no margin: 9.300 s, 94421 `%/s`
(`../docs/research/ninja-succession/frame-measurements.md`). It is not
comparable with the rows above, which carry the 4% margin.

With `weak` pairs also allowed (links seen once, mostly in one freestyle
take), the search reaches 93418 `%/s` for OP1 over 9.949 s. That is 2%
above C1 and rests on times that were pooled, not measured for those
links, so it is not adopted.

## Easy on the fingers

Asked for by the user (2026-12-15), after the Drakania layout in
`../docs/research/ui-layout/reference-layouts.md`: a combo and a loop of at
least about 8 s where neighbouring skills share keys. Measured as **key
changes**: for each skill, the keys of its input that the skill before it
did not use; a quick slot skill counts 2; flows count the key pressed (Fox
Claw into Black Moonlight is LMB, into Beheading RMB; Red Rain into Dark
Frenzy is holding S + RMB, 0). The metric is the agent's. Found by
`../scripts/research/ninja_easy_search.py` (local search on DPS - lam × key
changes per second; combos must apply every buff within 3.5 s). `computed`.

Entries `E1` and `EL` in `combos.json`. Results from
`python scripts/research/ninja_easy_search.py --rate E1` and
`--rate EL --loop`:

| id | kind | skills | time_s | dps_pct_s | key_changes | per_s |
|---|---|---|---|---|---|---|
| E1 | combo | 13 | 8.181 | 88254 | 17 | 2.08 |
| EL | loop | 19 | 12.015 (0.020 waiting) | 79561 (opening 79561 over 12.01 s) | 23 | 1.91 |

For comparison: C1 32 key changes (3.33 per s), C4 37 (3.36), L1 56 per
loop (2.53), L2 37 per loop (2.59). E1 costs 3.3% of C1's `%/s`; EL is
within 0.3% of L1 and above L2. EL keeps every buff renewed within 6.88 s.
EL starts on Fatal Blow and ends Red Rain into Dark Frenzy (user,
2026-12-15). Started on Dark Frenzy instead, the loop is the same but the
opening is 80337 over 10.32 s; starting on Fatal Blow applies melee AP,
attack speed and the DP debuff about 2.2 s sooner, which the `%/s` does
not count.

The same search with no weight on key changes found a loop above L1 and
L2 (entry `EL0`, marked `"adopted": false`): 12.203 s, no waiting, 80014
`%/s`, but its opening is only 78231 (`--rate EL0 --loop`). Not adopted.

## Loops

A loop repeats forever: the last skill links into the first and every
cooldown is met on every pass, so each pass is the same. Its `%/s` is a
sustained figure, unlike the burst passes above. Found by
`../scripts/research/ninja_loop_search.py` (`--check L1`, `--check L2`).
Both, and EL, are ready combos in the combo builder
(`../scripts/research/ninja-combo-builder.html`, built from `combos.json`).

Dark Frenzy is available to the loop search since 2026-12-15 (times
`thin`, one recording; see `ninja-succession-timings.md`). Every loop uses
it, and two of the three no longer wait.

Loops are also ranked by their opening (user, 2026-12-15): a player who
stops early should have played a short, strong combo. The opening is the
shortest run of whole skills from the start that lasts at least 10 s, and
its `%/s` should be as close as possible to C1 to C3 (about 91000). The
local search scores loop `%/s` + w × opening `%/s` (`--front w`).

| id | asked for (user, 2026-12-15) | skills | loop_s | wait_s | waits | dps_pct_s | opening | method |
|---|---|---|---|---|---|---|---|---|
| L1 | about 25 s, at most 41 skills; also the long loop: up to 50 s, shorter is better, waits only later and growing to at most 90 frames | 36 | 22.113 | 0.256 | 2 above 1 frame: 5 frames at 65%, 10 frames at 99% of the loop | 79877 | 93424 over 10.16 s | `--anneal --max 41 --tmin 22 --tmax 27 --buffcap 9.5 --front 3 --seed 2`; it also meets the long-loop ramp (`--ramp 0.2 --maxwait 90`) |
| L2 | 13 to 17 s, as short as possible | 26 | 14.283 | 0 | 0 | 79287 | 90817 over 10.09 s | `--anneal --maxwait 0 --tmin 13 --tmax 17 --buffcap 9.5 --seed 1`; started at its best point (`--check ... --rotate`) |

Damage per loop (damage_pct): L1 1766343.60, L2 1132429.24. Times at the
4% margin.

The former L3 is merged into L1. Searching up to 50 s under the ramp with
the opening counted returned L1 itself, or L1 played twice (44.156 s, 80005
`%/s`, 0.2% more for twice the length). The previous L3 (20.401 s, no
waits, 79556) opened at only 82168. L1's opening beats C1 because loops may
link two skills that are not a timed pair after a full cast (the wait rule
below), which the combo search does not allow.

Earlier versions: before Dark Frenzy, L1 78293, L2 76631, L3 77979 (38.3 s).

### CL: cancel loop (opener OP3)

Asked for by the user (2026-12-16) with C5: a loop at about +35% to +40%
attack speed, built from cancelled skills, starting with an opener. Entry
`CL` in `combos.json`; layout `../docs/research/ui-layout/ninja-cl.md`.

Found with the whole-skill times by
`python scripts/research/ninja_loop_search.py --anneal L2 --lead "FB SS M EM" --fullpen 300 --tmin 12 --tmax 25 --buffcap 9.5 --front 1 --seed 3`:
`--lead` keeps opener OP3 at the start of every pass, `--fullpen` takes
300 `%/s` off the score for each skill played in full, so links that
cancel win. Then Shadow Slash and Fatal Blow at steps 14 and 15 were
swapped (both orders are timed pairs of the same total time) so steps 14
to 16 repeat steps 1 to 3, which the layout uses. Checked with
`--check CL`. 162 runs over three leading strings (OP3, OP2, and
Fatal Blow, Shadow Slash, Heart Aiming, Evasive Malice), three start
loops, penalties of 0 to 1500 and up to five seeds (2026-12-16); the agent
picked the result.

| id | skills | loop_s | wait_s | full casts | dps_pct_s | opening | damage_pct |
|---|---|---|---|---|---|---|---|
| CL | 21 | 12.442 | 0 | 3 | 77141 | 87216 over 10.00 s | 959779.27 |
| CL at +40% (`--margin 1.016`) | 21 | 12.300 | 0 | 4 | 78028 | | 959779.27 |

The three full casts are 0-frame waits: Ghost Claw before Decapitation and
Shuriken Flight before Dark Frenzy, which have no faster time with any
follower, and Dark Frenzy before Fatal Blow (140.8 frames, the only one
that costs time). At +40% the second Fox Claw comes 0.2 s before its
cooldown ends, so Red Rain also plays in full (79.6 frames, 0 wait).

Buffs renewed at least every: attack speed 6.22 s, AP 6.22 s, DP debuff
8.11 s. Spare cooldown is smallest for Fox Claw (0.084 s) and Fatal Blow
(0.219 s).

Why not higher: the best loop found with any number of full casts was
79249 `%/s` (12 full casts, 14.39 s, opener "FB SS HA EM", which is not an
opener in `combos.json`), 2.7% above CL. With OP3 kept at the start, the
best was 78344 (11 full casts); with OP2, 78101 (10). Of the loops with 3
or fewer full casts, CL had the highest `%/s`. L2 rechecked below is
79076 with 5 full casts but does not start with an opener.

### Rechecked with whole-skill times

The combos and loops above were built when a skill played in full took
its "anything else" time. With the whole-skill times of the timings spec
(2026-12-16), `python scripts/research/ninja_combo_search.py --seq ...`
and `ninja_loop_search.py --check <id>` give:

| id | before | with whole times | change | why |
|---|---|---|---|---|
| C1, C1b, C2, C3 | 91280, 91071, 88421, 91253 | same | 0 | no full casts; last skill not measured whole |
| C4 | 94130 | 93806 over 11.062 s | −0.3% | ends on Blade Spin, 35.2 frames in full |
| E1 | 88254 | 87844 over 8.219 s | −0.5% | ends on Blade Spin |
| L1 | 79877 | 74296 over 23.774 s | −7.0% | 20 full casts; AP down 0.17 s per loop |
| L2 | 79287 | 79076 over 14.321 s | −0.3% | 5 full casts, mostly before skills with no whole time |
| EL | 79561 | 73433 over 13.017 s | −7.7% | 9 full casts, Fox Claw and Dark Frenzy among them |
| EL0 | 80014 | 71521 over 13.652 s | −10.6% | 10 full casts |

The rows above in this spec keep their earlier figures until those combos
are searched again with the whole times. Layout notes for L2, EL, C4 and
E1 (`../docs/research/ui-layout/`) quote the earlier figures too.

### Buffs kept up

Every loop keeps three 10 s effects up (user, 2026-12-15), counting each
from the start of the skill that applies it (sources: `../docs/research/ninja-succession/skills.md` Table 1):

| effect | applied by |
|---|---|
| Attack speed +15% | Shadow Slash, Ghost Claw |
| Melee AP +20 | Fatal Blow (not during its cooldown), Moon Dive |
| DP debuff (All Damage Reduction −20) | Beheading the Dead (first hit too), Decapitation, Red Rain |

Longest time between two uses, around the loop (s, 4% margin):

| loop | attack speed | AP | DP debuff |
|---|---|---|---|
| L1 | 8.30 | 9.32 | 8.20 |
| L2 | 7.04 | 7.04 | 7.75 |

C1 to C3 also keep all three up once applied (longest gap 7.07 s).

Loops are searched with at most 9.5 s between uses (`--buffcap 9.5`), so
half a second of imprecise play does not drop a buff. Accepted by the user
on 2026-12-15.

### Why the loops wait

Without Dark Frenzy, no loop without waits exists: the cooldowns allow too
little casting. In a loop under about 24 s, using every skill as often as
its cooldown allows, each at its longest time, fills less time than the
loop lasts. Dark Frenzy (129 frames, 7 s cooldown) adds about a third of a
second of casting per second available, which is enough: L2 has no wait,
and L1 waits 0.26 s per pass.

Wait rule ([decision 0003](decisions/0003-combo-build-rules.md), point 6): at a wait
the skill before plays in full, with no cancel, then nothing is cast until
the next skill is off cooldown. A wait of 0 frames is a plain link after a
skill played in full, used where two skills are not a timed pair; L1 and
L2 use many. A skill that needs a
given skill just before it (Heart Aiming, Beheading the Dead, Black
Moonlight, Shadow Stomp) does not start after a wait.

The long loop follows the user's rule: no wait in the first 20% of the
loop, then a cap that rises in a straight line to 90 frames at the end,
because players drift and reposition more the longer a loop runs. L1 meets
it.

Longer loops (local search, 2026-12-15, before Dark Frenzy) never removed
the waits: 111.6 s at 80088 and 331.3 s at 80871 `%/s`, with 4% to 5% of
the time spent waiting in many short waits from the start; under the
ramp they did worse (about 75000 at 100 s, about 70000 at 300 s). With Dark
Frenzy, a 109 s run of the ramp search reached only 72152. The ceiling for
any loop, every skill cast the moment its cooldown ends, is 97725 `%/s`
without Dark Frenzy and 110226 with it; the loops reach 72%.

### Orders

Entries `L1` and `L2` in `combos.json`, as skill codes. `~` marks a wait
before the skill (it may be 0 frames); a `~` on the first skill is the wait
back to the start.

The loops are about 13% below C1, because a loop cannot spend the 10 s
and 12 s skills faster than they come back. Every result is `estimated`.
Dark Frenzy's time comes from one recording made before the 2026-08-06
attack speed change (`../docs/research/ninja-succession/patches.md`), so
L1 and L2 rest on a `thin` time.

## Open questions

- Whether a buff starts at the skill's start or at its first hit is not
  measured; the 9.5 s check uses the start. Needs research in game.
- Ankle Cutter, Crescent Slash, Ghost Slash and Shadow Clone have no usable
  time (only the community sheet, which is not used for building). No
  footage with a tracker from the current patch was found on 2026-12-15;
  candidates are in `../docs/research/ninja-succession/footage-candidates.md`.
  Needs research.
- Whether C5 and CL hold at +40% attack speed as the uniform 0.977 factor
  predicts: cancel times were measured at one attack speed only. Needs
  research in game.
- Dark Frenzy rests on two observations (122 and 129 frames, S13). A
  second recording would raise it from `thin`. Needs research.
