# Succession Ninja: skill times and link rules

Status: accepted
Last updated: 2026-12-23

The skill times and the rules for linking skills that strings and combos
are built from. Region NA/EU, PvE, footage published 2025-12-28 to
2026-10-06. Proof of concept for one class; see `product.md`.
The rules applied here are in
[decision 0003](decisions/0003-combo-build-rules.md).
Strings and combos built from this table:
[`ninja-succession-strings.md`](ninja-succession-strings.md).

Evidence is in `../docs/research/ninja-succession/`:
`frame-measurements.md` (S06, S12), `freestyle.md` (S12, S13, S15),
`combos.md` (S14, S16), `cancels.md` (S17). Source ids:
`../docs/research/sources.md`. Every frame count is `measured` by us, from footage; none comes from the
game's files yet. Links and times may
([decision 0049](decisions/0049-times-and-links-from-the-game-files.md)): this
class passed its check with the owner's recordings, not with the videos S06
and S12. A time taken from the files will be marked as such here.

## How a time is chosen

| Step | Rule |
|---|---|
| 1 | A skill's time is start to start: frames from its start to the start of the next skill, at 60 frames per second |
| 2 | The time belongs to a variant: the skill plus what follows it, when a source says the follower cuts it short. Otherwise observations are pooled over all followers |
| 3 | `best_frames` is the second-fastest clean observation. A single fast reading is not "reliably seen" |
| 4 | Clean means: both skills read from a tracker, key overlay or quick slot bar at 60 frames per second, nothing untracked between them, attack speed at the baseline of `dps-method.md` (so S16 is excluded) |
| 5 | `counted_frames = best_frames × 1.04`, not rounded. 1.04 is the middle of the user's 3% to 5% margin. Combo results also give the 3% and 5% figures |
| 6 | A variant with only one or two clean observations uses the slower one and is marked `thin` |

## Skill times

`sheet_frames` is the community sheet's value (S01), kept as a reference
only. `obs` lists clean observations in frames.

| skill | followed by | best_frames | counted_frames | obs (source) | sheet_frames | confidence |
|---|---|---|---|---|---|---|
| Beheading the Dead, first hit only | Shuriken Malice or Evasive Malice | 14 | 14.6 | 14 (S06), 15 (S12) | none | `thin`; uses the faster of two, 1 frame apart |
| Shuriken Malice | Evasive Shuriken Malice | 3 | 3.1 | 3, 2 to 4 six times (S13); 3, 4 (S14); 3, 4, 4 (S15); 8 to 12 (S06, S12) | 3 | good |
| Shuriken Malice | Shadow Stomp | 13 | 13.5 | 13 (S06), 13 (S12) | 19 | good |
| Shuriken Malice | anything else | 18 | 18.7 | 18 (S06), 18 (S13), 16 and 24 (S15) | 19 | good |
| Evasive Shuriken Malice | Shadow Stomp | 23 | 23.9 | 23, 23, 24, 24 (S13); 27 to 28 (S12) | 20 | good |
| Evasive Shuriken Malice | Shadow Slash | 24 | 25.0 | 24 to 28 (S14) | 20 | `thin` |
| Evasive Shuriken Malice | anything else, or end of combo (24) | 30 | 31.2 | 29 (S06), 30 (S12) before Blade Spin | 20 | good for Blade Spin; assumed for the rest |
| Shadow Slash, 1 hit | Heart Aiming | 8 | 8.3 | 7 to 9 (S06), 9 (S15) | 10 | `thin` |
| Shadow Slash, 1 hit | anything else | 11 | 11.4 | 11 (S12), 11 and 8 (S13) | 10 | good |
| Heart Aiming | Evasive Shuriken Malice | 11 | 11.4 | 11 (S06) | 11 | `thin`; one observation, equal to the sheet |
| Heart Aiming | Shuriken Malice | 17 | 17.7 | 17 (S15) | 11 | `thin` |
| Fatal Blow | anything but Fox Claw | 11 | 11.4 | 10, 10 to 12 (S06); 11, 12, 13 (S12); 12 (S13) | 12 | good |
| Fatal Blow | Fox Claw | 22 | 22.9 | 22, 22, 22 (S15) | 12 | good; Fox Claw is a slow cast here |
| Blade Spin | Shuriken Flight | 34 | 35.4 | 34 median of 7 (S13) | 33 | good |
| Blade Spin | anything else | 33 | 34.3 | 32 (S06); 33 (S12); 34, 35 (S14) | 33 | good |
| Fox Claw | Black Moonlight or Beheading (flow) | 30 | 31.2 | 30 (S06); 29 (S12); 32, 33 (S14); 33, 35 before Beheading (S12) | 30 | good |
| Fox Claw | anything else | 29 | 30.2 | 29, 29 (S12); 27, 30 (S15) | 30 | good |
| Black Moonlight | Shuriken Flight | 35 | 36.4 | 34 to 36 four times, 36 (S14) | 29 | good |
| Black Moonlight | anything else | 37 | 38.5 | 37 (S06); 37 (S12); 36 to 39 (S13) | 29 | good |
| Beheading the Dead, after Fox Claw | anything | 52 | 54.1 | 52, 59 (S12); 52 to 53, 55 (S14) | 59 | good |
| Ghost Claw, all three hits | anything | 48 | 49.9 | 50 (S06); 48, 46 to 48 four times (S13) | 50 | good |
| Shuriken Flight | anything | 42 | 43.7 | 41 (S06); 42 (S12); 42 (S15); 48 (S13) | 47 | good |
| Shadow Stomp | anything | 21 | 21.8 | 21 (S12); 22 (S06); 22 (S13); 21, 23 (S15) | 21 | good |
| Cut Throat | Smokescreen | 16 | 16.6 | 16 median of 5, range 16 to 18 (S13) | 17 | good |
| Cut Throat | Decapitation | 20 | 20.8 | 18 (S12), 20 (S06) | 17 | `thin` |
| Cut Throat | anything else | 17 | 17.7 | 17 (S13); 17, 17 (S15) | 17 | good |
| Decapitation | Moon Dive | 57 | 59.3 | 57 (S06); 45 (S12, end read from the animation) | 50 | `thin`; the two differ by 12 frames |
| Moon Dive | Smokescreen | 38 | 39.5 | 38 (S06) | 34 | `thin`; one observation |
| Smokescreen | anything | 15 | 15.6 | 14 (S06); 15 (S12); 15 (S13) | 11 | good |
| Red Rain | anything | 71 | 73.8 | 71 (S12); 75 (S06); 75, 70 to 76 (S13) | 75 | good |
| Red Rain | Dark Frenzy (hold RMB) | 69 | 71.8 | 69 (S13) | none | `thin`; one observation |
| Dark Frenzy (full, with the explosion) | Fox Claw | 122 | 126.9 | 122 (S13) | 126 | `thin`; one observation |
| Dark Frenzy (full, with the explosion) | anything else | 129 | 134.2 | 129 (S13, into Cut Throat); 116 to 122 in S13's 30-sample part, not used | 126 | `thin`; one clean observation |

## Whole-skill times

A skill played to its end, with nothing cutting it short. Used wherever a
skill plays in full: at a wait (decision 0003, point 6, 0-frame waits
included) and as the last skill of a combo. Cancel and flow times above
stay as they are; every one of them is shorter than the whole skill, which
confirms they are cancels. Measured by us in the project owner's practice
recordings (S23, S24; 2026-12-16, EU, live after the 2026-12-10 patch, 60
FPS in game), follow-up Ninja Step or Ghost Greeting, which cut nothing
short. `best_frames` is the second-fastest try (rule 3); `counted_frames`
is × 1.04 (rule 5).

| skill | best_frames at +35% | tries at +35% | at +45% (best) | counted_frames | evidence |
|---|---|---|---|---|---|
| Red Rain | 79.6 | 78.6, 79.6, 79.9 | none | 82.8 | `practice-ninja-step-2026-12-16.md` |
| Dark Frenzy, after Red Rain | 140.8 | Red Rain into Dark Frenzy 206.7, 209.8, 210.6, 211.4, minus Red Rain's 69 | none | 146.4 | same; `thin` (the 69 is S13) |
| Fox Claw | 53.6 | 52.9, 53.6, 54.2, 54.4 | 51.2 | 55.7 | same |
| Beheading the Dead (slow cast, not after Fox Claw) | 78.8 | 78.1, 78.8 | none | 82.0 | same; `thin`. Also used after Fox Claw, whose whole time is not measured |
| Blade Spin | 35.2 | 34.3, 35.2, 36.1 | 32.8 (one try) | 36.6 | same |
| Black Moonlight | 57.4 | `computed`: 60.4 with no buff and 55.4 at +45%, straight line | 55.4 | 59.7 | same; used alone, `thin` |
| Decapitation | 69.7 | 69.6, 69.7, 70.3, 70.8, 70.9 | 66.5 | 72.5 | `practice-attack-speed-2026-12-16.md` |
| Moon Dive | 56.9 | 56.7, 56.9, 56.9, 57.1 | 54.8 | 59.2 | same |

+35% is the listed attack speed of level 5 plus Shadow Slash; with what is
always on it is +55% in all, the speed of every time in this spec. +45% adds
the Fatal Blow add-on (+10% for 12 s), +65% in all. Other skills have no
measured whole time and play in full at their "anything else" time above.

With the whole times, Decapitation and Moon Dive may be followed by any
skill after a full cast (a wait), not only by Moon Dive and Smokescreen.

### Another attack speed

Every time above belongs to **+55%** attack speed in all: level 5 (20%),
Shining Blade 10%, Shadow of Darkness 3%, Vell's Heart 5%, crystals 2% and
Shadow Slash 15%. Without Shadow Slash's buff it is +40%. At another speed:

```
frames = fixed + (best_frames − fixed) × 1.55 / (1 + attack speed)
```

`fixed` is the part that attack speed does not change: 29.2 frames for
Beheading the Dead, cut short or played in full (its last piece, which every
follower waits for), and 0 for every other skill and for its first hit alone.
Tested on 35 recorded times: 29 within 2 frames or 5%, 2.0% off on average
([practice-attack-speed-2026-12-16.md](../docs/research/ninja-succession/practice-attack-speed-2026-12-16.md),
section 4; `attack_speed_scaling.py`).

These times are `estimated`, also where the time at +55% is good:

| Time | Why |
|---|---|
| Blade Spin at any other speed | comes out 2 to 4 frames too short at less attack speed. Not corrected by hand |
| Any skill above +65% | nobody recorded one. With Black Spirit's Rage Ninja is above it |

Many times come from videos whose attack speed is not known (S06, S12); they are
taken as +55%.

No usable time yet, so not used in strings: Decapitation and Moon Dive with
any other follower, Dark Frenzy without its explosion, Ankle Cutter,
Crescent Slash, Ghost Slash, Shadow Clone,
Heart Aiming followed by Fatal Blow, full Beheading the Dead without Fox
Claw before it, and any skill used during its own cooldown.

Ghost Claw is timed only in full (all three hits, 48 frames above). A cut
short Ghost Claw has no usable time: the sheet's early cancel (S01 row T38,
first hit only, 6280% base) is 33 frames, sheet only; S14 shows Ghost Claw
cut short by Malice at 36 to 54 frames, but not how many hits landed. No
clean observation of the full cast is longer than 50 frames (checked
2026-12-15 on the user's report that it is often slower).

## Link rules

A link is one skill used directly after another (a pair of skills). It is
not a string: a string is any number of linked skills, with no cap on its
length.

A skill may follow another only when all of these hold.

| Rule | Detail | Source |
|---|---|---|
| Entry | Heart Aiming only after Shadow Slash | tooltip (S04) |
| Entry | Full Beheading the Dead only after Fox Claw or Smokescreen | S17 lists more fast-cast entries; only Fox Claw is timed. After Smokescreen (which continues into any skill; string ST16) it takes the same 52 frames, not measured |
| Entry | Black Moonlight only after Fox Claw, Beheading the Dead, Shadow Slash or Smokescreen | S17, S14 |
| Entry | Shadow Stomp only after Malice, Evasive Malice, Shuriken Flight, Cut Throat, Smokescreen or Fatal Blow | S17 |
| Entry | Fox Claw not after Cut Throat, Heart Aiming, Malice, Evasive Malice, Ghost Claw, Decapitation or Moon Dive. After Fatal Blow and after Dark Frenzy it is allowed as a slow cast, not the fast one, at the times above (22 and 122) | S17, S15; Dark Frenzy: S13 and the user, 2026-12-18 |
| Exit | Without a full cast: Decapitation must be followed by Moon Dive; Moon Dive by Smokescreen; Heart Aiming by Evasive Malice or Malice; the Beheading first hit by Malice or Evasive Malice. Decapitation and Moon Dive may be followed by any skill after a full cast (Whole-skill times) | only these are timed |
| Seen | The pair must have been seen in footage, first skill directly before the second. `strong` pairs were timed at 60 frames per second in S06, S12, S13 or S14; other seen pairs are `weak` |
| Cooldown | A skill's cooldown (tooltip, `skills.md` Table 1) starts when the skill starts. It may be used again when `counted` time since that start is at least the cooldown. Checked against every earlier use in the combo, not only the previous string |

`strong` pairs (first, then second):

| first | may be followed by |
|---|---|
| Beheading first hit | Malice |
| Shuriken Malice | Evasive Malice, Shadow Stomp, Fatal Blow, Red Rain |
| Evasive Shuriken Malice | Shadow Stomp, Blade Spin, Shadow Slash |
| Shadow Slash | Heart Aiming, Fatal Blow, Malice |
| Heart Aiming | Evasive Malice |
| Fatal Blow | Shadow Slash, Red Rain, Malice, Evasive Malice |
| Blade Spin | Fox Claw, Shuriken Flight |
| Fox Claw | Black Moonlight, Beheading the Dead, Fatal Blow |
| Black Moonlight | Ghost Claw, Blade Spin, Shuriken Flight |
| Beheading the Dead | Black Moonlight, Ghost Claw, Malice |
| Ghost Claw | Shuriken Flight, Malice |
| Shuriken Flight | Malice, Red Rain, Fox Claw |
| Shadow Stomp | Cut Throat, Red Rain |
| Cut Throat | Decapitation, Smokescreen, Blade Spin |
| Decapitation | Moon Dive |
| Moon Dive | Smokescreen |
| Smokescreen | any skill (stated by the user, 2026-12-15; S17 calls it the best cancel tool). Timed only before Fatal Blow |
| Red Rain | Malice, Evasive Malice, Fox Claw, Shuriken Flight, Dark Frenzy |
| Dark Frenzy | Fox Claw, Cut Throat |

`weak` pairs, seen in footage but not timed cleanly (one freestyle take in
S15, the S06 fight at 30 samples per second, or S16). Not used to build
combos; their times are the pooled "anything else" values above.

| first | may be followed by |
|---|---|
| Shuriken Malice | Shuriken Flight, Blade Spin |
| Shadow Slash | Smokescreen, Red Rain, Shadow Stomp, Black Moonlight |
| Heart Aiming | Shuriken Malice |
| Fatal Blow | Cut Throat, Fox Claw |
| Blade Spin | Shadow Slash, Cut Throat |
| Fox Claw | Shuriken Malice |
| Black Moonlight | Fox Claw, Beheading the Dead |
| Beheading the Dead | Blade Spin |
| Ghost Claw | Red Rain |
| Shadow Stomp | Blade Spin, Shuriken Flight |
| Cut Throat | Shadow Stomp, Shadow Slash, Shuriken Malice, Shuriken Flight, Ghost Claw |
| Red Rain | Fatal Blow |

The table and both pair lists are in
`../docs/research/ninja-succession/skills.json` (`frames`, `whole`, `end`, `fixed`,
`times`, `after`, `pairs`; shape in
[research-data-files.md](research-data-files.md)). The search is in
`../scripts/research/ninja_combo_search.py`, which reads that file and
reproduces every combo number in the strings spec.

## Movement skills

Ghost Step, Alert Stance, Ninja Step, Block Jump, Concealment, Ghost
Greeting and Boss Slaughter have no measured time. Ghost Greeting (3270%,
tooltip) and Boss Slaughter (3956%) deal some damage but are treated as
movement skills and their damage is not counted for now (user, 2026-12-15;
Boss Slaughter sat in the movement column of the user's layout E, whose
note `ninja-l2.md` was removed on 2026-12-16 and is in git history); the others deal none (`../docs/research/ninja-succession/skill-list.md`).
They are not part of any string or search. Until they are measured, the
combo builder lets them be placed anywhere, with no time, no damage and no
link rule: they are left out of the times and the DPS
([decision 0039](decisions/0039-how-the-combo-builder-checks-a-combo.md),
point 7; `dps-method.md`, "What is shown when data is missing"). The rules
below are not applied until then. The research combo builder
(`scripts/research/`) still uses the placeholder times of 2026-12-15: Ghost
Step 10 frames, the others 0. Their codes in `combos.json`: `GS` Ghost Step,
`AS` Alert Stance, `NS`, `BJ`, `CC`, `GG`, `BO`. Ghost Step and Alert Stance
cannot go in a quickslot (user, 2026-12-21).

Inputs: Ninja Step is W + RMB; Alert Stance is LMB or RMB after
Smokescreen, Evasive Malice, Cut Throat, Black Moonlight, Beheading or Boss Slaughter, and
cannot be used without one of them before it (user, 2026-12-15).

When a movement skill follows a skill it cuts short, that skill counts its
fastest measured cancel time (the shortest `best_frames` above with any
follower); otherwise its full time. This rule is the agent's.

| movement skill | cuts short | source |
|---|---|---|
| Ghost Step | Fox Claw, Shadow Stomp | user, 2026-12-15 |
| Ghost Step | Beheading the Dead first hit (slow cast), Dark Frenzy before its explosion | S17 |
| Alert Stance | Smokescreen, Evasive Malice, Cut Throat, Black Moonlight, Beheading the Dead (fast cast too) | tooltip (S04); S17 |
| Ninja Step, Block Jump, Concealment, Ghost Greeting, Boss Slaughter | nothing known | |

Entry rules they add: Black Moonlight and Beheading the Dead may follow
Alert Stance or Ghost Greeting, and Shadow Stomp may follow Alert Stance,
Ghost Step or Ghost Greeting (S17);
Concealment only follows Smokescreen (tooltip); Alert Stance only follows
the five skills above and Boss Slaughter (`skill-list.md`).

## Patch caveat

Most observations come from footage recorded before 2026-08-06, when
Succession's attack speed increase became always on, and none from after
the 2026-10-08 base stat rework (S13 2025-12-28, S06 2026-01-22, S16
2026-03-26, S14 2026-05-29, S15 2026-08-29, S12 2026-10-06). See
`../docs/research/ninja-succession/patches.md`. The 2026-10-08 rework did
not change Ninja's attack speed (project owner, 2026-12-15), so footage
from before it stays valid; footage from before 2026-08-06 is still
affected by that change. Damage values are not
affected: they date from the 2025-08-28 damage patch.

Checked again on 2026-12-18: the 2026-12-17 patch changes nothing for
Ninja or for combat in general, and the tooltips of the 18 skills timed
here (damage, crit bonus, cooldown, effects) are as in `skills.md` Table 1.

A second community sheet (S18, Awakening Ninja, tab 9/7/26) times the
shared skills 1 to 3 frames apart from S01; it is a reference only, like
S01 (`../docs/research/ninja-succession/skills.md` Table 3).

## Open questions

Each of these needs research in game (or new footage):

- Decapitation before Moon Dive: 57 or 45 frames. With 45, combo C1 gains
  about 2%.
- Whether Decapitation cut short by Moon Dive still lands all five hits.
  In S20 it landed one hit per target when cut at 20 to 35 frames and two
  at 54; all five need about 71 to 76 frames (Ghost Greeting after it).
  The table counts all five at 57. Same question for Moon Dive before
  Smokescreen: one of two hits at 41 frames in S20, timed here at 38
  (`../docs/research/ninja-succession/practice-c1-2026-12-15.md`).
  Deciding this may need damage per variant, not per skill.
- Whether the first hit of Beheading the Dead lands both of its two hits in
  14 frames. Its damage is counted as 6804% × 2. In S21 Shuriken Malice
  started 19 to 21 frames after it and it kept exactly half its hits (2 of
  4 per target); the earliest Malice there was 12 to 19 frames, at attack
  speed 4 with no buff
  (`../docs/research/ninja-succession/practice-beheading-2026-12-15.md`).
  Still open: whether both hits land at 14.
- Whether Evasive Malice really takes 30 frames before skills other than
  Shadow Stomp and Shadow Slash, or only before quick slot skills.
- Times for the skills listed as not usable, above all Dark Frenzy and the
  two 7 s fillers, which every loop player uses.
- Frame counts for Ghost Step, Alert Stance, Ninja Step, Block Jump and
  Concealment, and how early each cuts the skills above.
