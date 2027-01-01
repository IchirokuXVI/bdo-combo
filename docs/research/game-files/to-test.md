# Skills the files cannot settle

Checked: 2026-12-30. Client 3561, EU install. Region: NA/EU.
Figures are the damage of one use, `computed` by the app's code from
`game-skills.json`. The rules named here are in
[`dps-method.md`](../../../specs/dps-method.md), "A class from the game's files".

## To test on a scarecrow

One use, off cooldown, with the hits read one by one in the combat analyzer.
Compare critical hits only with critical hits, and normal ones with normal ones.
Until a test says otherwise the app counts the figure of "counted now".
Tested and closed: Explosive Jolt of Striker, whose tooltip is wrong, and Endless Explosion of Striker Awakening, 8 hits ([`corrections.md`](corrections.md));
Ultimate: Nemesis Slash of Musa, 3 hits of 3120% as the files have it, the blades of Sorceress Awakening and the bow of Maehwa Succession
([`fixed-damage.md`](fixed-damage.md), "Third round").

| class and spec | skill | keys | in the files | counted now | if the test shows | then |
|---|---|---|---|---|---|---|
| Witch, both | 2169 Earthen Eruption, "2452% x3, 3538% x4, 4046% x3" | F, played to its end | the last three attacks have lines 3, 2 and 2; another start of the skill has line 3 three times | 33646 | hits 9 and 10 weaker than hit 8 | 32630 |
| Archer | 3942 Light's Path, x3 of Greatbow Training X | RMB, beside one LMB arrow that is not the last | every arrow has line 3, which has no percentage | 2652 an arrow, 3 times the LMB one | 3.9 times the LMB arrow | 3447 an arrow |

### A skill's own buffs

For [decision 0099](../../../specs/decisions/0099-a-skill-gains-from-its-own-buffs.md). Hits vary by about 2.5%, so
repeat each step a few times. First land some hits with a skill that gives no debuff: the very first hit was about 2%
low in an earlier test.

| class and spec | skill | do | counted now | if the test shows | then |
|---|---|---|---|---|---|
| Kunoichi Succession | 4662 Prime: Shadow Explosion, 3 equal hits, monster DP -20 for 5 s from each | 1: with no debuff up. 2: with that of 4659 Prime: Shackles still up | in 1, hit 1 is lower than hits 2 and 3, which are as in 2 | all three in 1 lower than in 2 | no gain from its own debuff |
| | | | | all three in 1 as in 2 | the giving hit gains too |

### Cooldown slots that do not count down

Seen in the game by the owner (reported 2027-01-02) with the layout
`agent-awakening:rows` of [`layouts.json`](../ui-layout/layouts.json): the slots
below show no cooldown after the skill is used. The cause is not known: an error
of the game, or the wrong skill number in the slot. Each is one of a pair of which
a character has only one ([`choices.json`](choices.json)), so the character may have
the other one. The owner tests it later.

| class and spec | keys | in the slot | the other skill with the same keys | what to try |
|---|---|---|---|---|
| Agent Awakening | Shift + X | 9970 Sin (7 s) | 9971 Penance (8 s) | look which of the two is learned; put the skill in the slot by hand in the game and use it |
| Agent Awakening | Shift + Z | 9992 Letusa (10 s) | 9991 Nantusa (8 s) | the same |

If a skill put in by hand counts down, save and compare the number the game
wrote in the slot with ours. If it does not either, it is the game.

## Left unchanged

| class and spec | skill | what is wrong or not known | what it needs |
|---|---|---|---|
| Musa Succession | 4756 Prime: Carver | counts 6060 always; 12452 when 1278 Carver: Typhoon is ready, every 8 s (measured by the owner, 2026-12-26) | the engine of [decision 0065](../../../specs/decisions/0065-class-mechanics-in-a-combo.md) |
| Musa Awakening | 3160 Absolute: Carver | the same passive adds 2 hits of 1263%; not measured | the same engine |

## Skills that say "Auto-activated"

Only 1278 is written as `part_of`. These may have the same problem: the game
starts them by itself, but the app lets a combo begin with them.

| class and spec | skill | what the files say |
|---|---|---|
| Maehwa, both | 1566 Ultimate: Nemesis Slash | follows Nemesis Slash with no key. Its own step with its own attacks since 2026-12-28, and only right after that skill |
| Maehwa, both | 1619 Backstab | follows Blind Thrust with no key, once a hit has connected |
| Maehwa, both | 1521 Whirlwind Cut: Cyclone | not settled: no piece of its own was found |
| Maehwa, both | 1520 Ultimate: Whirlwind Cut | no problem: a way into it asks for D + LMB, so it is a key press |
| Musa, both | 1451 Ultimate: Nemesis Slash | the same as 1566. Confirmed in the game: 3 hits of 3120% after the 2 of Nemesis Slash (the owner, 2026-12-28) |
| Archer | 4851 Sunfall | follows Earth Shatter with no key and holds its attacks, but it can also go in a quick slot |
| Valkyrie, both | 1483 Ultimate: Severing Light | follows Severing Light with no key. In Succession its second attack asks for LMB held (files, 2026-12-29) |
| Valkyrie, both | 775 Ultimate: Celestial Spear | follows Celestial Spear with no key and does its two hits once more. A step since 2026-12-28, only right after that skill |

Not looked at one by one: the other skills whose keys say "Auto-activated".
