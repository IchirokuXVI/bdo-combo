# Succession Ninja: cancels, fast casts and flows

Checked: 2026-12-14. Region: NA/EU. Mode: PvE.
Patch: sources published between 2026-01-22 and 2026-10-06.

What players say about how skills link, gathered in one place. Statements
are from transcripts and descriptions; frame counts, where given, are
`measured` by us (see [`frame-measurements.md`](frame-measurements.md),
[`freestyle.md`](freestyle.md), [`combos.md`](combos.md)). Sources:
[`../sources.md`](../sources.md).

Terms as S17 uses them:

| term | meaning |
|---|---|
| Slow cast | The skill used on its own, with its full start-up animation |
| Fast cast | The skill used right after one of a set of other skills, which removes or shortens its start-up |
| Cancel | Cutting the end of a skill short by starting another |
| Alert stance | A dash with no cooldown, entered with RMB after certain skills. Forward after Evasive Malice and Smokescreen; backward after Beheading, Black Moonlight and Cut Throat. It has no collision |
| Input buffering | The next skill can be pressed at any point after the current one has started; it comes out as soon as it can |

## Fast casts (S17)

S17 covers five skills that should "never" be slow cast, except Beheading.
The spoken lists are below; the video also shows each list on screen, which
was not read.

| skill | fast cast after | why it matters |
|---|---|---|
| Shadow Stomp | Malice, Evasive Malice, Shuriken Flight (first part and both flows), alert stance, Cut Throat, Smokescreen, Ghost Step, Ghost Greeting, Fatal Blow. Also Floor Sweeping, Shadow Clone, Shuriken Throw (called useless) | A slow cast leaves the character standing in a frontal guard |
| Crescent Slash | Ghost Step (any direction), Shadow Slash, Cut Throat, Beheading (including a fast cast Beheading) | The first part, before the RMB flow, is unprotected and slow |
| Black Moonlight | Ghost Greeting, Shadow Slash, alert stance (either direction), Fox Claw (Shift + C, or LMB to flow), Smokescreen, Ghost Slash, Moon Dive, Decapitation, Beheading. These work even when the first skill is on cooldown | Removes the wind-up of the sword arm |
| Beheading the Dead | Ghost Greeting, Shadow Slash, alert stance, Smokescreen, Fox Claw (Shift + E, or RMB to flow), Moon Dive | See the Beheading rules below |
| Fox Claw | Almost any skill. NOT after: Cut Throat, the first part of Shuriken Flight (without its flow), Fatal Blow, Heart Aiming, Malice, Evasive Malice, Concealment, and the Rabam skills except Ghost Slash | A fast cast Fox Claw can be cancelled at any time; a slow cast cannot until its first slashes |

Beheading the Dead has two modes (S17):

| mode | can be cancelled by | use |
|---|---|---|
| Slow cast | Malice, Evasive Malice, Ghost Step | Opening a pull: apply the defence debuff with the first hit, then cancel with Malice to stack add-ons. Measured: 14 to 15 frames before the Malice (S06, S12) |
| Fast cast | Alert stance only (RMB); otherwise it has to finish | Mid-combo damage. Measured after Fox Claw: 52 to 61 frames (S12, S13, S14) |

General rules from S17:

- Any cancel in the video can be pre-input.
- "Almost always, what is cancellable with Ghost Step is also cancellable by
  Smokescreen, Malice and Evasive Malice." Example given: Dark Frenzy.
- Smokescreen is called the best cancel tool in the kit and "flows well
  from basically any skill".
- Malice, Smokescreen and Ghost Step cancels are not listed in full because
  there are too many and they depend on the situation.

## End-of-skill cancels stated by sources

| skill | cut short by | source | measured_frames |
|---|---|---|---|
| Shuriken Malice | Evasive Shuriken Malice | S01, S12, S14 | 2 to 4 (S13, S14, S15); 8 to 12 (S06, S12) |
| Shuriken Malice | Shadow Stomp | not stated; seen | 13 (S06, S12) |
| Heart Aiming | Malice, Fatal Blow | S01, S02, S12 | 11 before Evasive Malice (S06) |
| Decapitation | Cut Throat, Malice, Moon Dive, Smokescreen | S02, S12 | 45 (S12) and 57 (S06) before Moon Dive |
| Moon Dive | Smokescreen, Cut Throat | S02, S12 | 38 before Smokescreen (S06) |
| Moon Dive | nothing (Ghost Claw follows) | S16 | 59 to 76 |
| Dark Frenzy | Cut Throat, Malice, Smokescreen, Ghost Step (before the final explosion) | S12, S17 | not measured alone |
| Cut Throat | Smokescreen | seen in S13 | 16 to 18 |
| Red Rain | Dark Frenzy (hold RMB) | S14, S16, tooltip | 64 to 80 (S13, S14, S16) |
| Ghost Claw | Can be interrupted after the second hit; sources say let the third land | S02, S12 | 46 to 50 in full |
| Fatal Blow | The W + LMB + RMB version cancels the previous skill faster than the standing one | S12 | 10 to 13 |
| Black Moonlight | Enter from Fox Claw, Fatal Blow, Malice or Evasive Malice, never alone | S14 | 32 to 39 after Fox Claw or Beheading |
| Ninjutsu skills from the quick slot | Cancel more slowly than from the Shift + Z and Shift + X keys | S02 | |

## Open questions

- The on-screen lists in S17 were not read; the spoken lists may be
  incomplete.
- Slow cast against fast cast has not been measured in frames for any of the
  five skills. S17 shows each skill alone, with no following skill to mark
  where it ends.
- Moon Dive has an exact start in S16 (quick slot bar): 59 to 76 frames
  when Ghost Claw follows it without a cancel. S16's attack speed is outside
  the baseline, so this is a reference, not an optimized time.
- Decapitation is timed only when cancelled by Moon Dive: 45 frames (S12)
  and 57 (S06), starts read from each player's quick slot bar. No footage
  times it with another follower or in full.
