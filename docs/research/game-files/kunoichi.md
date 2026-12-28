# Kunoichi from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client.
`computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py); data
in [`kunoichi.json`](kunoichi.json). Every value
comes from the game's files. The first version was committed before any other
research on Kunoichi was opened (decision
[0047](../../../specs/decisions/0047-reading-the-game-files.md), point 7).
Where things are in the files: [`timing.md`](timing.md),
[`cancels.md`](cancels.md), [`effects.md`](effects.md).

**The times are estimates.** They did not pass the test with footage, for
Kunoichi (below) or for Ninja ([`check-ninja.md`](check-ninja.md)).

## How her skills were found

Nothing is listed by hand. `ui_skillgroup_combat.bss`,
`ui_skillgroup_awakening.bss` and `skillgroup.bss` hold the skill window of
every class: each skill with its ranks in order. `skillfusionslotlist.bss`
holds the enhanced skills a class can choose. Only the last rank counts. A
skill that needs the passive Succession: Lament of Silence is Succession; one
of the awakening window that costs skill points is Awakening; the others belong
to both unless a newer version replaces them. So Succession has the Prime version of
a skill, else the Absolute one, else the skill itself.

The first version of this file, committed before the comparison (`ec19dd8`),
took the skills from the action file alone and wrongly gave her seven Ninja
skills in Succession and seven in Awakening. The comparison showed the error;
the fix, the skill windows, is again from the game's files. It holds for every
class:
[`game_files_skill_lists.py`](../../../scripts/research/game_files_skill_lists.py)
finds 6,964 pairs of skill and class the same as in
[`skill-classes.json`](../skill-classes.json) and none in conflict, over 32
classes.

## Coverage

| | Kunoichi Succession | Kunoichi Awakening | Ninja Succession | Ninja Awakening |
|---|---|---|---|---|
| active skills | 56 | 69 | 57 | 69 |
| with damage | 34 | 47 | 37 | 47 |
| hits explained | 34 | 47 | 37 | 47 |
| hits not explained | 1 | 1 | 0 | 0 |
| with ways into other skills | 34 | 47 | 37 | 47 |
| starts (slow, fast, other) | 46 | 63 | 49 | 78 |
| pairs "start of A into B" with a way in | 1099 | 1554 | 1356 | 1818 |
| of them only with a condition that could not be judged | 43 | 60 | 46 | 73 |

Ninja's numbers are the same script's, in [`ninja.json`](ninja.json). Both were
built again when the script learned the other classes; what changed is in
[`classes.md`](classes.md), "Ninja and Kunoichi built again".

"Explained" is more than a plain equal count: skills that go on when a key is
held or pressed again; skills whose tooltip says "max n hits"; and two skills
whose hits belong to a shadow she summons. Those shadows have action files of
their own: `kunoichicut_normal` holds the 9 hits of Sinew Cut and
`kunoichialter_normal` the 2 of Assassin's Trail. The skill's own buffs name
them ([`effects.md`](effects.md), "Summons").

Wind Slash, Prime: Wheel of Wrath, and Ninja's Sura Katana Training and Sudden
Decapitation were not explained at first. Each count of their tooltips is found when
every piece that hits under their number is looked at, and the ways that use the
skill again are followed ("over all its pieces" in [`classes.md`](classes.md)).

Not explained:

| skill | files | tooltip | likely reason, `unverified` |
|---|---|---|---|
| Hidden Dagger Jutsu | 3 on one frame | 2 | one of the three is marked `extra` ([`effects.md`](effects.md), "How many attacks reach one enemy") |

## Against our other research

Opened only after `ec19dd8`.

| compared with | result |
|---|---|
| tooltips, Succession (`skill-tooltips.json`, S04) | 95 of 95 names and cooldowns, 210 of 210 key lines, 681 lines the same; 2 differ only by an "x" the website dropped |
| tooltips, Awakening | 99 of 99 names and cooldowns, 219 of 219 key lines, 675 the same; 4 differ by the "x", 2 heading lines only in ours |
| skills with damage | all of hers are in ours, except Godslayer: Force Palm, which ours lack |
| only in ours | lower versions, the two "Succession: ..." versions of other skills, and Elvia: Melting Moon in Succession |
| Frame Atlas (S28) | 7 pieces of Tendon Cutter and Wheel of Wrath: same frames, speeds and times, so the same gaps. The rest was not compared |
| the time rule against the lengths stored in her file | 4,464 of 4,468; 68 with slow motion left out |

Elvia: Melting Moon is in the awakening window and plays an awakening piece. It
costs no skill points, so the data gives it to both specs
([`classes.md`](classes.md), "Awakening skills in Succession").

### Footage of Succession

One run of a video (S32 of the Kunoichi research, not merged yet), measured
there frame by frame. By
[`game_files_footage_kunoichi.py`](../../../scripts/research/game_files_footage_kunoichi.py),
which carries a copy of the start frames. The attack speed in the video is unknown, so one total is fitted, always
without the link it is tested on: +52% to +60%.

**8 of 19 links are within 2 frames or 5%.** A skill's wanted attacks all land.

| link | measured | files | |
|---|---|---|---|
| Crescent Slash, Fox Claw | 17 to 28 | 27.8 | same |
| Fox Claw, Fatal Blow | 19, 20 | 20.4 | same |
| Ankle Cutter, Shackles | 23 to 26 | 26.2 | same |
| Shackles, Shadow Explosion | 24, 25 | 26.7 | same |
| Shadow Explosion, Wheel of Wrath | 75 to 78 | 74.3 | same |
| Shadow Clone, Shadow Stomp | 27 to 29 | 29.5 | same |
| Hidden Dagger Jutsu, Smokescreen | 19, 20 | 21.1 | same |
| Smokescreen, Flash Slash | 13 | 13.9 | same |
| Fatal Blow, Wheel of Wrath | 35 to 37 | 23.5 | later in the video |
| Shadow Stomp, Wheel of Wrath | 39 to 43 | 25.1 | later in the video |
| Wheel of Wrath, Tendon Cutter | 31, 36 | 28.2 | later in the video |
| Wheel of Wrath, Hidden Dagger Jutsu | 37 | 28.2 | later in the video |
| Flash Slash, Crescent Slash | 88 | 82.5 | later in the video |
| Fox Claw on cooldown into three skills | 35 to 41 | 14.4 to 20.1 | later in the video |
| Wheel of Wrath, Ankle Cutter | 46 to 48 | 50.9 | **earlier in the video** |
| Wheel of Wrath, Crescent Slash | 46 | 50.9 | **earlier in the video** |
| Tendon Cutter, Shadow Clone | 55, 56 | 65.3 | **earlier in the video** |

- **Later** can be the player pressing late. For the first two something
  supports the files: the community sheet that research uses has 25 frames
  for both skills. It is not proof.
- **Earlier** cannot be. The two after Wheel of Wrath are 3 to 5 frames
  short; the start of Wheel was measured from its rune indicator with a fixed
  12 frames taken off, so its error is shared by both.
- **Tendon Cutter is not explained.** The files have no way out of it before
  its last piece ends, also with W held (63.5 frames). It is made of seven
  short pieces: without the extra frame for each piece it gives 58.0, 3 too
  long, and 10 of 19 links are within the limit in place of 8. Ninja's
  recordings do not decide whether that extra frame is real.

### The owner's recordings

S38 to S40, [`../kunoichi-succession/practice-game-files-2026-12-23.md`](../kunoichi-succession/practice-game-files-2026-12-23.md).
By [`game_files_practice_kunoichi.py`](../../../scripts/research/game_files_practice_kunoichi.py).
**The attack speed is not fitted**: it is the sum of what the owner wore
(Shining Blade +10%, Vell's Heart +5%, crystals +2%, add-on +10%). Files: with
half a frame for each piece, the value that fits Ninja best.

| pair | attack speed | measured | files |
|---|---|---|---|
| Shadow Explosion, Wheel of Wrath | +17% | 102.0 | 100.7 |
| | +15% | 103.7 | 102.4 |
| Wheel of Wrath, Ankle Cutter or Crescent Slash | +17% | 64 | 63.7 |
| | +15% | 65 | 64.8 |
| Wheel of Wrath, Ankle Cutter, hitting nothing | +17% | 64 | 63.7 |
| | +15% | 65 | 64.8 |
| Wheel of Wrath, Crescent Slash, add-on running | +27% | 58.5 | 58.8 |
| Tendon Cutter, Shadow Clone | +17% | 87.9 | 91.0 |
| | +15% | 92.8 | 92.6 |
| Tendon Cutter from a sprint, Shadow Clone | +15% | 78.1 (one try) | 79.2 |

- **12 of 12 within 2 frames or 5%**, also with 0 or 0.25 extra frames; 11 of
  12 with 0.75. With S40, below: 16 of 16, and 15 of 16 with 0.75.
- **Tendon Cutter plays as the files say**, both its starts: the slow one from
  standing and the fast one from a sprint.
- **Wheel of Wrath takes the same time when it misses**, as expected: its
  slow-down is on the same frame as its hit and is not lost. Only a change that
  comes after the hit, as in Blade Spin, is.
- Wheel of Wrath can be cancelled from its first frame, as the files say:
  Smokescreen came out within one frame of its key in 4 of 4 tries.
- One Ankle Cutter came 8 frames early (S39 at 272 s) and is not explained.

**The attack speed the owner did not tell:** 27.5 to 30.6% in all with 0 to
0.5 extra frames, 12.5 to 15.6 points more than without crystals. Guessed as
+15%, attack speed level 4. **Right**, the owner said afterwards.

**The video again.** Links pressed late pull the fitted total down. At any fixed total from +52% to
+58%, with no extra frame, no link is faster than the files by more than the
limit; at +55%: Tendon Cutter into Shadow Clone 56.2 (video 55 and 56), Wheel
into Ankle Cutter and Crescent Slash 47.0 (46 to 48, and 46). So the three
"earlier in the video" pairs above came from the fitted speed and the extra
frame, not from the files (one-off check). 9 or so links stay later in the video,
10 of 19 are within the limit: probably late presses, which cannot be shown
without the player's keys.

**So nothing of hers is faster than the files allow, and her own recordings
pass the limit.** Awakening has no footage.

### Prediction without Vell's Heart

Expected times written 2026-12-23 before the recording (S40) existed. Only
Shining Blade, +10%; with 0 and 0.5 extra frames per piece. **All four are
within the limit.**

| pair | expected | measured |
|---|---|---|
| Shadow Explosion, Wheel of Wrath | 106.5 to 107.0 | 108.4 |
| Wheel of Wrath, Ankle Cutter or Crescent Slash | 66.2 to 67.7 | 67 and 66 |
| Tendon Cutter, Shadow Clone | 93.1 to 96.6 | 94.3 |

## Predictions to test

With +50% attack speed in total and one frame for each piece, from
the action file. Written before any recording exists.

| spec | skill | next | frames | attacks landed |
|---|---|---|---|---|
| Succession | Prime: Crescent Slash | Prime: Fox Claw | 28 | 2 |
| Succession | Prime: Fox Claw | Prime: Fatal Blow | 30 | 4 |
| Succession | Prime: Fatal Blow | Prime: Wheel of Wrath | 24 | 2 |
| Succession | Prime: Wheel of Wrath | Prime: Ankle Cutter | 52 | 4 |
| Succession | Prime: Ankle Cutter | Prime: Shackles | 27 | 2 |
| Succession | Prime: Shackles | Prime: Shadow Explosion | 55 | 2 |
| Succession | Prime: Shadow Explosion | Prime: Wheel of Wrath | 79 | 3 |
| Succession | Prime: Tendon Cutter | Prime: Shadow Clone | 76 | 12 |
| Succession | Prime: Shadow Clone | Prime: Shadow Stomp | 30 | 2 |
| Succession | Prime: Shadow Stomp | Prime: Wheel of Wrath | 72 | 2 |
| Awakening | Half Moon Slash | Halo | 29 | 2 |
| Awakening | Halo | Lunatic Discus | 21 | 2 |
| Awakening | Lunatic Discus | Chain Crash: Sah Chakram | 42 | 2 |
| Awakening | Chain Crash: Sah Chakram | Sah Spree of Sonan | 77 | 4 |
| Awakening | Sah Spree of Sonan | Moon Storm | 43 | 4 |
| Awakening | Moon Storm | Lethal Spin Spree | 27 | 2 |
| Awakening | Lunar Dash | Wheel of Wrath | 3 | 0 |
| Awakening | Wheel of Wrath | Lunar Dash | 34 | 2 |
| Awakening | Lethal Spin Spree | Lunar Dash | 103 | 8 |
| Awakening | Delighted Blast | Wheel of Wrath | 33 | 2 |

The first skill is started from standing still, the slow start. Lunar Dash
shows 0 attacks because its attacks are in a later piece that follows only
when it hits something: the 3 frames are its earliest way out, not a time to
plan with.

## What to record

PvE, one skill pair at a time, five tries each, 60 frames per second or more,
the keys on screen, no food, elixir or crystal with attack speed, and a note
of every attack speed source worn.

**The short list, enough for now** (Succession, agreed 2026-12-23):

| chain | tries | why |
|---|---|---|
| Shadow Explosion, Wheel of Wrath, Ankle Cutter | done, 9 | Wheel into Ankle Cutter is too fast in the video; the first pair gives the attack speed |
| Wheel of Wrath, Crescent Slash | done, 19 | too fast in the video. Leaves Wheel at the same frame as Ankle Cutter |
| Tendon Cutter (W let go), Shadow Clone | done, 15 | too fast in the video |
| Wheel of Wrath, Ankle Cutter, hitting nothing | done, 12 | the same time as when it hits. Written before the recordings: its hit at frame 14 freezes for 0.10 s, on the same frame as a slow-down. At +50%: 50 frames if the slow-down acts, 42 if it is lost, 46 to 48 in the video |

Not used before a try: Shadow Slash or Ghost Greeting (10 s, +5% attack
speed), Prime: Ninjutsu Commence (30 s, +20%), Crimson Eclipse (20 s, +10%),
Heart Snatch and Flash Slash.

The full list:

1. Every pair of the tables above.
2. Succession: Tendon Cutter into Shadow Clone, with W released and with W held.
3. Succession: Wheel of Wrath into Ankle Cutter and into Crescent Slash, with
   the runes ready and without.
4. Both specs: Hidden Dagger Jutsu, Wheel of Wrath and Flow: Pinwheel Fury on
   one dummy with damage numbers on, to count the hits.
5. The Elvia skill in Succession: can it be used at all?

## Succession: skills with damage

Frames at 60 per second with no attack speed bonus, each start played to its
end, with nothing cutting it.

| no | skill | cooldown | damage | hits check | full time of each start |
|---|---|---|---|---|---|
| 945 | Flow: Kick Down | 10 | 953% x1 | same | 95 |
| 952 | Flow: Fatal Blow Combo | 6 | 4565% x2 | same | 125 |
| 2079 | Hidden Dagger Jutsu | 15 | 5028% x2 | same, line by line, on one enemy | 159, 126 |
| 2139 | Sah Chakram Training V | 0 | 2040% x1, 2040% x1, 2040% x1 | same, with a key held or pressed | 282 |
| 2754 | Ninjutsu: Sinew Cut | 30 | 839% x6, 1133% x3 | same, line by line, by its summon | 111 |
| 2809 | Assassin's Trail | 20 | 1982% x2 | same, line by line, by its summon | 85 |
| 2810 | Ninjutsu: Heart Snatch | 30 | 3112% x2 | same | 63 |
| 3101 | Absolute: Wind Slash | 0 | 2374% x1, 2374% x1, 2374% x1, 2374% x2, 2374% x1, 2374% x1, 2374% x1 | same, line by line, over all its pieces | 119, 140 |
| 3103 | Absolute: Kunai Throw | 0 | 662% x1 | same | 50, 50, 76 |
| 3104 | Absolute: Shuriken Throw | 0 | 822% x1 | same | 117, 75 |
| 3105 | Absolute: Throwing Kick | 5 | 1080% x1, 1080% x2 | same, with a key held or pressed | 79 |
| 3106 | Absolute: Floor Sweeping | 5 | 1120% x1 | same | 67 |
| 3107 | Absolute: Death's Descent | 15 | 3724% x1 | same, with a key held or pressed | 47 |
| 3114 | Absolute: Heart Aiming | 20 | 2648% x2 | same | 76 |
| 3117 | Absolute: Ghost Greeting | 9 | 1635% x2 | same | 112 |
| 3118 | Absolute: Ground Thrust | 9 | 2250% x2 | same, with a key held or pressed | 28 |
| 3120 | Absolute: Tragic Blade | 10 | 893% x2, 2300% x2 | same | 158 |
| 3121 | Absolute: Black Moonlight | 12 | 4746% x2 | same | 136 |
| 3123 | Absolute: Shadow Slash | 0 | 1648% x1 | same | 64 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 502 |
| 4030 | Shackle Target | 30 | 1988% x2 | same | 110 |
| 4031 | Ninjutsu: Ankle Splitter | 15 | 1560% x2, 3120% x2 | same | 143 |
| 4640 | Prime: Fox Claw III | 7 | 2460% x2, 4920% x2 | same | 111, 97 |
| 4643 | Prime: Fatal Blow III | 6 | 4565% x2 | same | 116, 107 |
| 4646 | Prime: Tendon Cutter III | 9 | 2627% x2, 1840% x2, 1840% x2 | same, with a key held or pressed | 102, 87 |
| 4650 | Prime: Shadow Stomp IV | 6 | 8740% x2 | same | 136, 67 |
| 4654 | Prime: Shadow Clone IV | 8 | 7842% x2 | same | 92 |
| 4658 | Prime: Flash Slash IV | 12 | 6268% x2 | same, with a key held or pressed | 318 |
| 4659 | Prime: Shackles | 8 | 7774% x2 | same | 159, 119 |
| 4660 | Prime: Crescent Slash | 7 | 3611% x2 | same | 82, 67 |
| 4661 | Prime: Ankle Cutter | 7 | 2781% x2 | same | 112, 112 |
| 4662 | Prime: Shadow Explosion | 8 | 7030% x3 | same | 137 |
| 4663 | Prime: Danse Macabre | 11 | 5152% x2, 7484% x2 | same, line by line | 301 |
| 4664 | Prime: Wheel of Wrath | 7 | 3368% x2, 3368% x2, 4032% x2, 10478% x2 | same, line by line, over all its pieces | 141 |
| 6132 | Elvia: Melting Moon | 15 | 4699% x5 | same | 202 |

## Awakening: skills with damage

Frames at 60 per second with no attack speed bonus, each start played to its
end, with nothing cutting it.

| no | skill | cooldown | damage | hits check | full time of each start |
|---|---|---|---|---|---|
| 945 | Flow: Kick Down | 10 | 953% x1 | same | 95 |
| 952 | Flow: Fatal Blow Combo | 6 | 3084% x1 | same | 125 |
| 2079 | Hidden Dagger Jutsu | 15 | 5028% x2 | same, line by line, on one enemy | 159, 126 |
| 2124 | Sah Spree of Sonan IV | 6 | 3865% x2, 3865% x2, 6626% x2 | same, with a key held or pressed | 276, 262 |
| 2127 | Wheel of Wrath III | 7 | 5022% x2 | same | 106 |
| 2128 | Halo | 7 | 4585% x2 | same | 197 |
| 2139 | Sah Chakram Training V | 0 | 2040% x1, 2040% x1, 2040% x1 | same, with a key held or pressed | 282 |
| 2142 | Lunar Dash III | 4 | 2900% x1, 2900% x2 | same, with a key held or pressed | 260, 264 |
| 2143 | Flow: Chakram Rise | 5 | 6306% x2 | same | 145 |
| 2144 | Danse Macabre | 6 | 2124% x2, 2124% x2 | same | 169 |
| 2148 | Lethal Spin Spree IV | 8 | 4246% x8 | same | 363, 340 |
| 2149 | Flow: Indignation | 8 | 8917% x2 | same | 255 |
| 2151 | Chain Crash: Sah Chakram | 8 | 5656% x4 | same | 175 |
| 2152 | Penumbral Blade | 6 | 3470% x2 | same | 210 |
| 2157 | Half Moon Slash IV | 3 | 2781% x1 | same, with every max used | 286 |
| 2158 | Lunatic Discus | 8 | 10055% x2 | same | 168 |
| 2159 | Flow: Pinwheel Fury | 8 | 3725% x8 | same, line by line, by its summon | 284 |
| 2162 | Delighted Blast III | 6 | 1833% x2, 4067% x1, 4067% x1 | same, with a key held or pressed | 242 |
| 2754 | Ninjutsu: Sinew Cut | 30 | 839% x6, 1133% x3 | same, line by line, by its summon | 111 |
| 2809 | Assassin's Trail | 20 | 1982% x2 | same, line by line, by its summon | 85 |
| 2810 | Ninjutsu: Heart Snatch | 30 | 3112% x2 | same | 63 |
| 3101 | Absolute: Wind Slash | 0 | 2374% x1, 2374% x1, 2374% x1, 2374% x2, 2374% x1, 2374% x1, 2374% x1 | same, line by line, over all its pieces | 119, 140 |
| 3103 | Absolute: Kunai Throw | 0 | 662% x1 | same | 50, 60, 76 |
| 3104 | Absolute: Shuriken Throw | 0 | 822% x1 | same | 117, 75 |
| 3105 | Absolute: Throwing Kick | 5 | 1080% x1, 1080% x2 | same, with a key held or pressed | 79 |
| 3106 | Absolute: Floor Sweeping | 5 | 1120% x1 | same | 67 |
| 3107 | Absolute: Death's Descent | 15 | 3724% x1 | same, with a key held or pressed | 47 |
| 3108 | Absolute: Fatal Blow | 6 | 3084% x1 | same | 140, 131 |
| 3109 | Absolute: Shadow Explosion | 12 | 2870% x1 | same, with every max used | 157 |
| 3110 | Absolute: Fox Claw | 7 | 509% x2, 3304% x2 | same | 107, 92 |
| 3111 | Absolute: Shadow Stomp | 6 | 4628% x2 | same | 136, 67 |
| 3112 | Absolute: Ankle Cutter | 7 | 864% x2 | same | 107, 97 |
| 3113 | Absolute: Crescent Slash | 7 | 825% x2 | same | 90, 68 |
| 3114 | Absolute: Heart Aiming | 20 | 2648% x2 | same | 76 |
| 3115 | Absolute: Flash Slash | 15 | 3116% x2 | same | 361, 361 |
| 3116 | Absolute: Shadow Clone | 10 | 3170% x2 | same | 92 |
| 3117 | Absolute: Ghost Greeting | 9 | 1635% x2 | same | 112 |
| 3118 | Absolute: Ground Thrust | 9 | 2250% x2 | same, with a key held or pressed | 28 |
| 3119 | Absolute: Shackles | 20 | 2224% x3 | same | 218 |
| 3120 | Absolute: Tragic Blade | 10 | 893% x2, 2300% x2 | same | 158 |
| 3121 | Absolute: Black Moonlight | 12 | 4746% x2 | same | 136 |
| 3123 | Absolute: Shadow Slash | 0 | 1648% x1 | same | 64 |
| 3127 | Absolute: Tendon Cutter | 9 | 1431% x2, 1134% x2 | same, with a key held or pressed | 103, 91 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 502 |
| 4030 | Shackle Target | 30 | 1988% x2 | same | 110 |
| 4031 | Ninjutsu: Ankle Splitter | 15 | 1560% x2, 3120% x2 | same | 143 |
| 6132 | Elvia: Melting Moon | 15 | 4699% x5 | same | 202 |
| 6453 | Moon Storm | 8 | 9919% x2 | same | 239, 243 |
