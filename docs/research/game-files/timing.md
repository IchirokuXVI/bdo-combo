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
