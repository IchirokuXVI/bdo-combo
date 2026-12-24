# Succession Ninja: Decapitation and Moon Dive at four attack speeds (S22, S23)

Checked: 2026-12-16. Region: EU. Mode: PvE, four Scarecrows in the Battle
Arena. Patch: live on 2026-12-16, after the 2026-12-10 notes (S19).

Times are `measured` by us from S22 and S23 (see
[`../sources.md`](../sources.md)); the fit in section 3 is `computed`.
Frame counts are at 60 frames per second, from the first skill's key press
(input log) to the first frame Ghost Greeting's tracker icon goes dark,
with Ghost Greeting held from early on, as in
[`practice-ghost-greeting-2026-12-16.md`](practice-ghost-greeting-2026-12-16.md).
Ghost Greeting cannot cut either skill short, so each time is the whole
skill.

## The recording (S23)

| item | value |
|---|---|
| File | The project owner's own recording, 2026-12-16 13:38, 11:18 long, 3440x1440 at 60 frames per second, and its input log `inputs-2.csv`. Not published |
| Sync | Video time = log time − 0.440 s, from 8 presses seen on the key overlay (all within 1 frame) |
| Parts, from the owner's notes typed in the log | 1: attack speed 5, no buff. 2: attack speed 5 and Shadow Slash (D + LMB) before each try. 3: the same plus Fatal Blow (W + LMB + RMB) for its +10% attack speed add-on, which lasts 12 s (owner, 2026-12-16). After part 3 the owner tried other follow-ups; those tries are not marked and not used |
| Marking | Boss Slaughter (Shift + F) after each good try: 27 tries |
| Read | Each marked try at every frame (no dropped frames) |

Attack speed totals use the owner's values (2026-12-16, `unverified`
against tooltips): level 4 = +15%, level 5 = +20%, Shadow Slash +15%,
the Fatal Blow add-on +10%, and they are assumed to add up. On top of
these the character always has +10% from Ninja's innate passive (Shining
Blade) and +2% from crystals (owner); the game shows no combined attack
speed figure, so other hidden modifiers are possible. The `listed` column
leaves those 12% out; `with innate` adds them.

In parts 2 and 3 Shadow Slash was used 0.5 to 7.1 s before every try, and
Fatal Blow 1.4 to 4.4 s before every part 3 try, so both buffs were up.

## 1. Results

| condition | listed | with innate | Decapitation (frames) | median | Moon Dive (frames) | median |
|---|---|---|---|---|---|---|
| Level 4, no buff (S22) | +15% | +27% | 79.2, 79.3, 79.7, 79.7, 79.8, 79.9, 81.4 | 79.7 | 65.1, 65.2, 65.4, 65.8 | 65.3 |
| Level 5, no buff | +20% | +32% | 76.5, 76.7, 76.9, 77.3, 77.4 | 76.9 | 62.7, 63.2, 63.3 | 63.2 |
| Level 5 + Shadow Slash | +35% | +47% | 69.6, 69.7, 70.3, 70.8, 70.9 | 70.3 | 56.7, 56.9, 56.9, 57.1 | 56.9 |
| Level 5 + Shadow Slash + Fatal Blow add-on | +45% | +57% | 66.4, 66.5, 66.9, 67.0, 67.1 | 66.9 | 54.4, 54.8, 55.0, 55.3 | 54.9 |

Level 5 + Shadow Slash is the attack speed baseline of
`../../../specs/dps-method.md`. At that baseline, whole and with nothing
cutting them, Decapitation took 70 frames and Moon Dive 57.

Left out:

- Moon Dive at 1:33.59 in the log, level 5, no buff (60.9 frames): it came
  10.2 s after the previous Ghost Greeting, whose +5% buff was probably
  still up. It is 2 frames faster than the other three.
- One part 3 Moon Dive (6:36.22) also came 10.3 s after a Ghost Greeting,
  but it is not faster than the others, so it is kept.

All other tries came 11 s or more after the previous Ghost Greeting.

## 2. What attack speed does

| step | Decapitation | Moon Dive |
|---|---|---|
| +15% → +20% (one level) | −2.8 frames (−3.5%) | −2.1 frames (−3.2%) |
| +20% → +35% (Shadow Slash) | −6.6 frames (−8.6%) | −6.3 frames (−10.0%) |
| +35% → +45% (Fatal Blow add-on) | −3.4 frames (−4.8%) | −2.0 frames (−3.5%) |

Each step saves fewer frames than dividing the whole time by the attack
speed would. For example, from +20% to +35% that rule predicts 76.9 × 1.20
÷ 1.35 = 68.4 frames for Decapitation, where 70.3 was measured.

## 3. A fit: part fixed, part scaled

`frames = fixed + scaled ÷ (1 + attack speed)`, least squares over the
medians (`../../../scripts/research/attack_speed_fit.py`; the medians come
from `video_log_tries.py`). `computed`, from 4 points and 2 parameters, so
`thin`.

| skill | attack speed counted | fixed | scaled | largest miss | largest miss of plain division |
|---|---|---|---|---|---|
| Decapitation | listed only | 17.8 | 71.1 | 0.1 | 2.1 |
| Decapitation | with innate (+12%) | 12.6 | 85.0 | 0.2 | 1.4 |
| Moon Dive | listed only | 13.3 | 59.8 | 0.6 | 1.9 |
| Moon Dive | with innate (+12%) | 8.9 | 71.5 | 0.7 | 1.4 |

Both fits predict S20 (level 4 + Shadow Slash, another session):
Decapitation 72.4 (measured 71 to 73) and Moon Dive 59.2 (57 and 59).

These four points cannot tell a fixed part from attack speed we do not
know about: if the character had about +40% more than the listed values,
plain division would fit both skills within 0.7 frames
(`attack_speed_fit.py 0.4`). Two later results point to a fixed part that
differs between skills:

- The same times came out with Ninja Step as the follow-up (S24), so the
  fixed part is not a quirk of Ghost Greeting's tracker icon.
- In S24, with the same character and buffs, some skills (Fox Claw, Red
  Rain) shortened almost as much as plain division predicts and others
  (Beheading the Dead, Black Moonlight) much less
  (`practice-ninja-step-2026-12-16.md`). A hidden attack speed would act on
  all skills alike.

No published formula or frame measurement at several attack speeds was
found (web search 2026-12-16; sources in `practice-ninja-step-2026-12-16.md`).

## 4. Turning a time into another attack speed

Added 2026-12-23. Sections 2 and 3 were written before every bonus was known.
With Shining Blade 10, Shadow of Darkness 3, Vell's Heart 5 and crystals 2,
level 5 and Shadow Slash make **+55%**, not +35%
([`check-ninja.md`](../game-files/check-ninja.md), "The missing attack speed").
With the full total, plain division works, and Beheading the Dead is the only
measured skill with a part that attack speed does not change: its last piece,
29.2 frames, as the game's files say.

```
frames = fixed + (measured - fixed) × (1 + measured speed) / (1 + new speed)
```

`computed` by
[`attack_speed_scaling.py`](../../../scripts/research/attack_speed_scaling.py):
the time with Shadow Slash's buff predicts the others (35 medians of S22 to S24,
S36 and S37; +40% is the start where Shadow Slash was not measured).

| rule | within 2 frames or 5% | mean miss | without Blade Spin |
|---|---|---|---|
| the formula above | 29 of 35 (83%) | 2.0% | 21 of 22 (95%) |
| the game's files, scaled to our time | 29 of 35 (83%) | 1.9% | 21 of 22 (95%) |

- Five of the six misses are Blade Spin, 2 to 4 frames too short at less attack
  speed. The other is Black Moonlight: 51.2 for 55.4, where two sessions are
  compared.
- Measured from +35% to +65% in all. Above that, as with Black Spirit's Rage, it
  is `unverified`.

## Limits

- One player; three sessions over two days (S20, S22, S23).
- All sessions ran at 60 FPS in game (owner); community tests found combo
  speed changes with frame rate (see `practice-ninja-step-2026-12-16.md`),
  so these times hold for 60 FPS.
- Ghost Greeting was the follow-up throughout, and its +5% buff was
  handled by spacing tries 11 s or more apart, not by avoiding it.
- The attack speed values per level and per buff are the owner's, not read
  from a tooltip, and are assumed to add up.
