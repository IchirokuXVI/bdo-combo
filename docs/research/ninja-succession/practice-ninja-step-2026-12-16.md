# Succession Ninja: skill times before Ninja Step, with and without attack speed buffs (S24)

Checked: 2026-12-16. Region: EU. Mode: PvE, Scarecrows in the Battle
Arena. Patch: live on 2026-12-16, after the 2026-12-10 notes (S19).

Times are `measured` by us from S24 (see [`../sources.md`](../sources.md)).
Frame counts are at 60 frames per second, from the first skill's key press
(input log) to the first frame Ninja Step starts, with Ninja Step (W + RMB)
held from early on. Code: `../../../scripts/research/video_log_tries.py`
with `--icon R01 --keys W,RMB --not LMB`, sync offset −0.866.

## Why Ninja Step

Ghost Greeting, the follow-up in S22 and S23, gives +5% attack speed for
10 s on hit, which can speed up the next try. Ninja Step has no add-on and
should not cut any skill short (owner, 2026-12-16). Its start shows on the
skill tracker: icon R01 darkens on the frame the character steps (checked
by eye on the first try; on the others it darkens 50 to 90 frames after
the first skill, never before the Ninja Step keys are held).

Check that the follow-up does not change the result: Decapitation and Moon
Dive at level 5 + Shadow Slash + Fatal Blow add-on took 66.9 and 67.2, and
55.6 frames before Ninja Step, against 66.9 and 54.9 before Ghost Greeting
in S23 (`practice-attack-speed-2026-12-16.md`).

## The recording

| item | value |
|---|---|
| File | The project owner's own recording, 2026-12-16 13:56, 20:01 long, 3440x1440 at 60 frames per second, and its input log `inputs-3.csv`. Not published |
| Sync | Video time = log time + 0.866 s, from presses seen on the key overlay (all within 1 frame) |
| Character | 60 FPS in game. Attack speed level 5 (food and elixirs), innate +10% (Shining Blade) and +2% from crystals (owner) |
| Marking | Boss Slaughter (Shift + F) after each good try. 61 marked tries read at every frame |

Conditions, from the owner's notes typed in the log and the inputs before
each try:

| code | buffs | total attack speed with innate |
|---|---|---|
| none | none | +32% |
| SS | Shadow Slash (+15%) used 0.5 to 7 s before | +47% |
| Z | the "Z buff", +25% for 60 s (owner, `unverified`), used 18 to 30 s before | +57% |
| Z+SS | both | +57% if they do not stack (owner's reading) |
| SS+FB | Shadow Slash and the Fatal Blow add-on (+10% for 12 s, owner) | +57% |

## 1. Results

| first skill | input | none | SS | Z | Z+SS | SS+FB |
|---|---|---|---|---|---|---|
| Red Rain alone | S + RMB, RMB tapped (held 0.36 s or less) | 86.3, 87.3, 87.4, 87.7, 87.8, 87.9 (median 87.6) | 78.6, 79.6, 79.9 (79.6) | | | |
| Red Rain into Dark Frenzy, to the end | S + RMB, RMB held (1.7 to 4.3 s) | 230.1, 230.7, 230.8, 231.4 (230.8) | 206.7, 209.8, 210.6, 211.4 (210.2) | | | |
| Dark Frenzy alone | S + C | 146.8, 150.3, 151.1 (150.3) | 136.6 | | | |
| Prime: Fox Claw | Shift + RMB | 59.3, 59.6, 59.7, 60.3 (59.7) | 52.9, 53.6, 54.2, 54.4 (53.9) | 50.4, 50.4 | 51.1, 51.4 | 50.9, 51.2, 51.7 (51.2) |
| Prime: Fox Claw after Ghost Step | Ghost Step (Shift + W + F, or Shift + A/D) 0.15 to 0.2 s before Shift + RMB; timed from RMB | 41.0, 42.1 | 37.6, 37.7 | | | 32.9, 35.5, 37.0, 37.7 (36.3) |
| Prime: Beheading the Dead | Shift + E | 84.9, 85.1 | 78.1, 78.8 | | | |
| Blade Spin | quick slot key 1 | 40.5, 41.0, 41.5, 41.6, 41.8 (41.5) | 34.3, 35.2, 36.1 (35.2) | | | 32.8 |
| Black Moonlight, used alone | Shift + C | 59.9, 60.4, 61.1 (60.4) | | | | 54.4, 55.4, 55.9 (55.4) |
| Decapitation | Shift + Z | | | | | 66.9, 67.2 |
| Moon Dive | Shift + X | | | | | 55.6 |

Dark Frenzy is the skill that holding RMB after Red Rain gives; S + C uses
it alone (owner, 2026-12-16). The Dark Frenzy rows were read with a 6 s
window. In the four no-buff tries RMB was held 4.1 to 4.3 s and Ninja Step
(W held from about 1.8 s) started at 230 to 231 frames while RMB was still
held, so Dark Frenzy ends on its own and holding RMB longer does not extend
it. In the four Shadow Slash tries RMB was released at 101 to 115 frames
and Ninja Step still started only at 207 to 211, so releasing RMB early
does not end it either. Times are from the Red Rain press.

The Blade Spin try at 15:37.26 in the log counts as `none`: its Shadow Slash was
12.5 s earlier, and at 41.5 frames it matches the other unbuffed tries.

Three Fox Claw tries in the SS+FB part had Shift + A or Shift + D pressed
0.15 to 0.19 s before them, which is also Ghost Step (owner, 2026-12-16);
they are in the Ghost Step row. The plain Fox Claw tries had no Shift +
direction in the 1.5 s before.

## 2. How much each buff shortened the skill

`ratio` = median with buffs ÷ median without. `divide` = what dividing the
whole time by (1 + total attack speed) predicts, with the innate +12%
counted: 1.32 ÷ 1.47 = 0.898 for SS, 1.32 ÷ 1.57 = 0.841 for +57%.

| first skill | SS ratio | +57% ratio | divide (SS / +57%) |
|---|---|---|---|
| Red Rain alone | 0.909 | | 0.898 / 0.841 |
| Red Rain into Dark Frenzy | 0.911 | | 0.898 / 0.841 |
| Dark Frenzy alone | 0.909 (one try with SS) | | 0.898 / 0.841 |
| Fox Claw | 0.904 | 0.845 (Z), 0.858 (SS+FB) | 0.898 / 0.841 |
| Fox Claw after Ghost Step | 0.906 | 0.875 | 0.898 / 0.841 |
| Beheading the Dead | 0.923 | | 0.898 / 0.841 |
| Blade Spin | 0.848 | 0.790 (one try) | 0.898 / 0.841 |
| Black Moonlight | | 0.917 | 0.898 / 0.841 |
| Decapitation (S23, Ghost Greeting) | 0.914 | 0.870 | 0.898 / 0.841 |
| Moon Dive (S23, Ghost Greeting) | 0.900 | 0.869 | 0.898 / 0.841 |

Findings:

- No single rule fits every skill. Fox Claw and Red Rain come within about
  1% of dividing the whole time. Beheading the Dead, Decapitation and the
  Black Moonlight gain less, as if part of them were fixed. Blade Spin
  gains more than dividing predicts.
- The Z buff, and Shadow Slash with the Fatal Blow add-on, both +25% by the
  owner's numbers, gave Fox Claw almost the same time (50.4 and 51.2).
- Z and Shadow Slash together gave 51.1 and 51.4, no faster than Z alone,
  so these two do not seem to stack.

## Limits

- Two to six tries per cell; one-try cells are marked.
- The attack speed values of the levels and buffs are the owner's. The
  per-level values (level 4 +15%, level 5 +20%) match the in-game Ability
  tooltip values added on 2022-05-31 (patch notes mirrored at
  https://bdo.altarofgaming.com/patch/31-05-2022/, read 2026-12-16). That
  buffs, passives and crystals add into one total is likely (Global Lab
  notes 2021-12-13, https://www.blackdesertfoundry.com/global-lab-updates-13th-decemeber-2021/,
  describe one total capped at +150%) but not stated.
- All three sessions ran at 60 FPS in game (owner, 2026-12-16; shown on
  screen). Korean community tests (Inven,
  2024-04-16, https://www.inven.co.kr/board/black/3584/53554) found
  Succession Ninja combos about 9% faster at 144 FPS than at 60 FPS, and a
  smaller gap after a 2024 patch (Inven, 2024-06-13,
  https://www.inven.co.kr/board/black/3584/53954). So these times hold
  for 60 FPS; at a higher frame rate they may be shorter.
- Skill names for keys 1, Shift + C and S + C are the owner's (2026-12-16):
  Blade Spin, Black Moonlight, Dark Frenzy.
- Black Moonlight is listed as never used alone in S14 (`cancels.md`); here
  it was used alone, so its time may differ from Black Moonlight in a
  combo.
