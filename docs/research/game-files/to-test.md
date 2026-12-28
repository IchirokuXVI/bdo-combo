# Skills the files cannot settle

Checked: 2026-12-28. Client 3561, EU install. Region: NA/EU.
Figures are the damage of one use, `computed` by the app's code from
`game-skills.json`. The rules named here are in
[`dps-method.md`](../../../specs/dps-method.md), "A class from the game's files".

## To test on a scarecrow

One use, off cooldown, with the hits read one by one in the combat analyzer.
Compare critical hits only with critical hits, and normal ones with normal ones.
Until a test says otherwise the app counts the figure of "counted now".
Tested and closed: Explosive Jolt of Striker, whose tooltip is wrong, and Endless Explosion of Striker Awakening, 8 hits ([`corrections.md`](corrections.md)).

| class and spec | skill | keys | in the files | counted now | if the test shows | then |
|---|---|---|---|---|---|---|
| Witch, both | 2169 Earthen Eruption, "2452% x3, 3538% x4, 4046% x3" | F, played to its end | the last three attacks have lines 3, 2 and 2; another start of the skill has line 3 three times | 33646 | hits 9 and 10 weaker than hit 8 | 32630 |

## Skills that count 0, or part of their damage

Found 2026-12-28 ([`fixed-damage.md`](fixed-damage.md), "Third round"). One use, off cooldown, on one enemy.

| test | what to do | what to look at | what changes |
|---|---|---|---|
| 1451 Ultimate: Nemesis Slash (Musa) | ↑ + SPACE (Blind Thrust), then SPACE once (Nemesis Slash), then press nothing | the hits of that second SPACE, all critical or all normal: first 2 of Absolute: Nemesis Slash (2562%), then 3 a little stronger, 1.22 times as much (3120%) | 5 hits: right as it is. Only 2: 1451 goes back to 0. 3 more that are weaker, about half (1248%): it counts 3 744%, not 9 360% |
| 4244 Prime: Charged Stub Arrow (Maehwa Succession) | hold SHIFT + RMB and let go, as often as the game allows without a wait | how many charged shots come before the cooldown, and the hits of each | the number becomes the most shots for a cooldown of Stub Arrow, 6 388% each. Now it counts 0 |
| 1801 Flow: Cry of Darkness (Sorceress Awakening) | twice, on one enemy. A: SHIFT + RMB (Blade of Darkness) alone, and wait until the blades are gone. B: SHIFT + RMB, then at once SHIFT + SPACE with the enemy targeted | the number of hits in A and in B, and the hits named Cry of Darkness | 6 hits of Cry of Darkness: it counts 8 388%. 2: 2 796%. If the blades hit less often in B, Blade of Darkness loses those hits when 1801 follows |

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
| Musa, both | 1451 Ultimate: Nemesis Slash | the same as 1566 |
| Archer | 4851 Sunfall | follows Earth Shatter with no key and holds its attacks, but it can also go in a quick slot |
| Valkyrie, both | 1483 Ultimate: Severing Light | follows Severing Light with no key |
| Valkyrie, both | 775 Ultimate: Celestial Spear | follows Celestial Spear with no key and does its two hits once more. A step since 2026-12-28, only right after that skill |

Not looked at one by one: the other skills whose keys say "Auto-activated".
