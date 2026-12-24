# Game files: how long a skill takes

Checked: 2026-12-23. Client 3554, EU install. How the files are opened:
[`access.md`](access.md). Everything here is `computed` from the game's files
unless a source is named. Class file used: Ninja and Kunoichi share
`ninjawomenaction_noweaponmain`; the counts are for Ninja's.

## Where the times are

A skill is a chain of pieces ("action elements"). Each piece plays part of an
animation. Its parameter block (247 bytes) holds:

| value | place | form |
|---|---|---|
| start frame | `0x7C` | 16-bit whole number, 30 frames a second |
| end frame | `0x7E` | the same; -1 = to the end of the animation |
| speed | `0x9C` | 16-bit whole number, percent (140 = 1.4 times) |
| speed kind | `0xB4` | 0 to 2: attack speed changes the piece; 3: it does not |
| skill number | `0x5C` | 16-bit |
| stamina | `0x62` | 32-bit |

## The rule

Time of a stretch = file frames / 30 / (speed × (1 + attack speed bonus)).
Three events change the speed during a piece:

| event | meaning |
|---|---|
| `0x19` | speed change: new speed and seconds. It replaces the piece's speed. 0 seconds = from there on; after a later change that lasts some seconds, this speed comes back, not the piece's own. Its length shrinks with attack speed |
| `0x2B` | slow motion: seconds and rate, multiplied with the speed, in real time |
| hit freeze | attacks of type 1 store a freeze time for the attacker. Adding it makes every footage comparison worse, so it does **not** lengthen a skill. It may cancel a speed change: see below |

**One addition, `computed` from footage and not in the files:** a lasting
speed change (0 seconds) that comes while the freeze of a hit runs is lost. It
explains Blade Spin and needs no other exception
([`check-ninja.md`](check-ninja.md), "Blade Spin hitting nothing"). Without a hit
the change acts, so Blade Spin takes 5 to 11 frames longer when it misses.
`time_to(..., lands=True)` uses it.

The rule is `time_to` in
[`game_files_lib.py`](../../../scripts/research/game_files_lib.py).

## Checks

| check | result | script |
|---|---|---|
| start, end, speed and speed kind against Frame Atlas (S28, client 3444) | 636 of 636 pieces agree on all four | `game_files_timing_check.py` |
| the rule against the length the game itself stores with a piece | 4,573 of 4,577 within 0.75 file frame, 4 more when counted in steps (below); 82 with slow motion left out | `game_files_timing_check.py` |
| the rule against S28's own timing at two attack speeds | 9,213 of 9,342 points within 0.15 frame; the rest are in 10 pieces with slow motion or overlapping speed changes | one-off, not kept |
| footage | see [`check-ninja.md`](check-ninja.md) | `game_files_footage.py` |

S28 reads the same files, so agreeing with it shows the files are read
correctly, not that the game plays them that way. Only footage shows that.

**The stored lengths are counted in steps of 1/100 second.** Counting the rule
that way, with a speed change acting from the next step on, gives the stored
length to 0.02 frame for 3,937 of Ninja's 4,577 pieces, 3,852 of Kunoichi's
4,468 and 3,362 of Agent's 3,904; all but 4 of Agent's others are one step off. It explains every
piece of Ninja, Kunoichi, Agent and Witch that differs from the plain rule (4,
4, 6 and 4 pieces). Each piece then lasts up to one step (0.6 of a display frame) longer than
the plain rule says. That could be the half frame per piece seen in the
recordings below: `unverified`.

## Worked examples from game-skills.json

Checked: 2026-12-24. Client 3554. `computed` by
[`game_skills_times.py`](../../../scripts/research/game_skills_times.py), which reads the
pieces of `docs/research/<class-spec>/game-skills.json` and uses `time_to`. For a port of
the rule to another language to be tested against.

The variant is the plain rule above: no hit freeze, no speed change lost to a hit's freeze
(`lands` off: `game-skills.json` does not hold the freeze times that would say which), and
nothing added per piece. Times in 60ths of a second, from the start of the skill.

- To a cut `[piece, frame, ...]`: every piece before `piece` played to its `end`, then that
  piece from its `start` to `frame`.
- To its end: every piece played to its `end`.

| skill | pieces | has | to | +0% | +20% | +55% |
|---|---|---|---|---|---|---|
| Hashashin Succession, 5493 Absolute: Hourglass of Death, start `a` | 4 | a speed change | cut into 5523 Absolute: Shadow Splitter: piece 3, frame 18 | 177.344 | 147.787 | 114.416 |
| Hashashin Succession, 5493 Absolute: Hourglass of Death, start `a` | 4 | a speed change | its end | 325.144 | 270.954 | 209.771 |
| Dark Knight Awakening, 2402 Seed of Catastrophe IV, start `a` | 2 | a speed change | cut into 2377 Phantasmal Snare: piece 1, frame 37 | 51.000 | 42.500 | 32.903 |
| Dark Knight Awakening, 2402 Seed of Catastrophe IV, start `a` | 2 | a speed change | its end | 219.833 | 183.194 | 141.828 |
| Valkyrie Awakening, 1971 Verdict: Lancia Iustitiae IV, start `a` | 3 | a speed change, slow motion | cut into 1954 Lancia Training V: piece 2, frame 50 | 197.417 | 164.814 | 128.004 |
| Valkyrie Awakening, 1971 Verdict: Lancia Iustitiae IV, start `a` | 3 | a speed change, slow motion | its end | 371.817 | 310.147 | 240.520 |
| Warrior Awakening, 1762 Grave Digging IV, start `a` | 3 | a piece attack speed does not change, a speed change, slow motion | cut into 1138 Upper Shield Strike II: piece 1, frame 20 | 107.500 | 91.833 | 74.145 |
| Warrior Awakening, 1762 Grave Digging IV, start `a` | 3 | a piece attack speed does not change, a speed change, slow motion | its end | 400.300 | 356.233 | 306.481 |

What each example tries: Hourglass of Death has only speed changes that last (0 seconds).
Seed of Catastrophe has two that last 0.4 s and 0.25 s and run out inside their piece, so
the piece's own speed comes back; their length shrinks with attack speed. Lancia Iustitiae
has slow motion among lasting changes. Grave Digging has changes of 1 s, slow motion, and a
last piece with `scales` false, so its end shortens less with attack speed than its cut.

Hand check of the first row at +0%, piece by piece (file frames / speed x 2):
28.1 / 1.2 x 2 = 46.833; 31.2 / 1 x 2 = 62.4; 18 / 1.2 x 2 + 9.3 / 1.35 x 2 = 43.778; and
to frame 18 of the last piece 10 / 2 x 2 + 5 / 1.2 x 2 + 3 / 1 x 2 = 24.333. Sum 177.344.

Hand check of the third row at +0%. Piece 0, speed 1.2, to its end at 18: frame 0 to 1
takes 1 / 36 s; then 0.4 s at speed 1.4 reaches frame 17.8; the last 0.2 frame at 1.2
takes 0.2 / 36 s: 0.4333 s, 26 sixtieths. Piece 1 from 19: 0.25 s at speed 1.6 reaches
frame 31; 6 frames at 1.2 take 6 / 36 s: 0.4167 s, 25 sixtieths. Sum 51. At +20% the
0.4 s and 0.25 s become 0.333 s and 0.208 s, and the sum is 51 / 1.2 = 42.5.

## Attack speed levels

| level | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| attack speed | +0% | +5% | +9% | +12% | +15% | +20% |

Source: the in-game tooltip of Attack Speed, a screenshot by the owner on
2026-12-23. Not from the files: they store the level (buff type 67) and the
limit (5), and the percentages were not found in the tables read or in the
English text file.

## How bonuses combine

The level, passives, items, crystals and buffs **add up** (`computed`): with only
the bonuses the owner names, 48 of 53 Ninja times and 12 of 12 Kunoichi times
are within 2 frames or 5%; with the level multiplied, 26 to 48 of the Ninja
ones ([`check-ninja.md`](check-ninja.md), "The missing attack speed"). Each
piece costs about half a display frame more than its own time.

## Open questions

- Whether other skills lose a speed change to a hit's freeze as Blade Spin does:
  the files say so for 6 of Ninja's 139 pieces and 5 of Kunoichi's 163.
