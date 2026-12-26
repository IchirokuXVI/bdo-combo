# Skills the files cannot settle

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU.
Figures are the damage of one use, `computed` by the app's code from
`game-skills.json`. The rules named here are in
[`dps-method.md`](../../../specs/dps-method.md), "A class from the game's files".

## To test on a scarecrow

One use, off cooldown, with the hits read one by one in the combat analyzer.
Compare critical hits only with critical hits, and normal ones with normal ones.
Until a test says otherwise the app counts the figure of "counted now".

| class and spec | skill | keys | in the files | counted now | if the test shows | then |
|---|---|---|---|---|---|---|
| Striker, both | 4043 Explosive Jolt, "2606% x1, 5241% x2" | quick slot, or LMB after Combo: Final Blow or Roaring Tiger | 3 attacks of line 1; no attack of the class has line 2. The buffs of the last two are those of "attack 2" | 13088 | 3 equal hits | 7818 |
| Wizard, both | 6141 Elvia: Unbalanced Eye, "3870% x2, 7740% x2" | quick slot | 4 attacks of line 1; no attack of the class has line 2 | 23220 | 4 equal hits | 15480 |
| Witch, both | 2169 Earthen Eruption, "2452% x3, 3538% x4, 4046% x3" | F, played to its end | the last three attacks have lines 3, 2 and 2; another start of the skill has line 3 three times | 33646 | hits 9 and 10 weaker than hit 8 | 32630 |

## Left unchanged

| class and spec | skill | what is wrong or not known | what it needs |
|---|---|---|---|
| Striker Awakening | 2579 Endless Explosion III | counts 17324, the sum of its tooltip lines, because it has a summon. "Attacks 1, 2, and 3 damage 3199% x2" is one line there, but its start has 8 attacks of 3199%: with the 4 hits of 1132% of the Echo Spirit that is 30120. Probably too low | the rule for a skill with `summons` to count a line once for each attack it names |
| Musa Succession | 4756 Prime: Carver | counts 6060 always; 12452 when 1278 Carver: Typhoon is ready, every 8 s (measured by the owner, 2026-12-26) | the engine of [decision 0065](../../../specs/decisions/0065-class-mechanics-in-a-combo.md) |
| Musa Awakening | 3160 Absolute: Carver | the same passive adds 2 hits of 1263%; not measured | the same engine |

## Skills that say "Auto-activated"

Only 1278 is written as `part_of`. These may have the same problem: the game
starts them by itself, but the app lets a combo begin with them.

| class and spec | skill | what the files say |
|---|---|---|
| Maehwa, both | 1566 Ultimate: Nemesis Slash | follows Nemesis Slash with no key |
| Maehwa, both | 1619 Backstab | follows Blind Thrust with no key, once a hit has connected |
| Maehwa, both | 1521 Whirlwind Cut: Cyclone | not settled: no piece of its own was found |
| Maehwa, both | 1520 Ultimate: Whirlwind Cut | no problem: a way into it asks for D + LMB, so it is a key press |
| Musa, both | 1451 Ultimate: Nemesis Slash | not settled: quick slot only, and no attack of it was read |
| Archer | 4851 Sunfall | follows Earth Shatter with no key and holds its attacks, but it can also go in a quick slot |
| Valkyrie, both | 1483 Ultimate: Severing Light | follows Severing Light with no key |
| Valkyrie, both | 775 Ultimate: Celestial Spear | follows Celestial Spear with no key and holds its attacks. No problem today: with no damage in the data it has no time, so no combo is made with it |

Not looked at one by one: the other skills whose keys say "Auto-activated".
