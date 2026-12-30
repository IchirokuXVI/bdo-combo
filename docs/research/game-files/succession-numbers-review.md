# Review of the points left open by decision 0089

Checked: 2026-12-29. Region: NA/EU. Client 3561, on `main` at `eacf827`. Pull requests 170 and 172 are merged.

It answers "Still open" of [succession-numbers.md](succession-numbers.md). It decides nothing. Part 1 is built since
2026-12-29, and parts 2 and 4 since 2026-12-30, after the owner's go-ahead; the rest is not. "Today" and "the app has" are of before that. Effects on the generator are `computed` in a copy of the repository, with [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs)
(`generate <spec> 10` unless another length is given). "Files" means the action file and tables of the client, read with
[`game_files_lib.py`](../../../scripts/research/game_files_lib.py).

## What to do, in order

| order | change | why | size | state |
|---|---|---|---|---|
| 1 | Count the attacks we miss: Valkyrie 1483, Striker 2557, and one factor of Striker 2551 | wrong damage today: 1483 counts half, 2557 four fifths | small: two or three places in `game_files_class.py`, then the data of three specs made again | **built** 2026-12-29 |
| 2 | Dark Knight 2348 is no skill of its own | the app counts Enforcement twice | small: one rule in the script or one line in `overrides.json`, two specs made again | **built** 2026-12-30, [decision 0091](../../../specs/decisions/0091-enforcement-is-one-skill.md) |
| 3 | Do not list a row that another skill replaces: 69 in Succession, 36 elsewhere | the lists show skills the player does not have and the app cannot use | medium: one rule where the app lists skills, a field in the data, the spec of the data files | **built** 2026-12-30, [decision 0092](../../../specs/decisions/0092-replaced-skills-are-not-listed.md) |
| 4 | Two tooltip files: Drakania Awakening and Guardian Awakening | seven usable skills have no tooltip | small: two files made again | needs a go-ahead |
| 5 | `twins` for Witch and Wizard, and the ranks of Lahn's 3253 | the next run of the script would write wrong files | small: the table, then their tooltip files | needs a go-ahead |
| 6 | Wukong, Valkyrie and Lahn tooltip files | 15 pages were missing | small | pages downloaded 2026-12-29; the files are not made again yet; Lahn after its ranks |
| any time | the Nova test below | the files do not settle it | about five minutes in the game | the owner's Nova |

## 1. Attacks that were not counted

### Valkyrie 1483 Ultimate: Severing Light

**Finding: the second attack needs LMB held. It does not follow by itself.**

| what | source |
|---|---|
| the first piece, `BT_skill_UP_Lightcut_S`, hits at frames 17 and 20 | files |
| it goes on to `BT_skill_UP_Lightcut_S2`, which hits at frames 29 and 32, only between frames 23 and 42, with LMB down and none of Shift, S and W | files |
| all four hits carry the same attack, line 2 of 7745, 5439% | files |
| "Hold LMB to perform attack 2" | tooltip of 5325, its Succession version |

So a full use is 5439% x4 = 21 756%, where the app has 5439% x2 = 10 878%. The script takes only the factor from the Succession version's text,
not its further attack lines, so it stops at two hits.

**Fix**: in `lent_lines` of [`game_files_class.py`](../../../scripts/research/game_files_class.py), also take the attack lines that only the Succession version has. The held way then becomes the usual one and
the short way stays beside it, which the generator can still choose where the next skill can cut it.

| generator, Valkyrie Succession | today | with the fix |
|---|---|---|
| best at 10 s | 89 984 %/s | 90 380 (+0.4%) |
| best at 7 s | 91 687 %/s | 91 569 (-0.1%) |
| today's best 10 s combo, scored again | 89 984 %/s | 89 579: it now plays the longer way |

**Built** with the two Striker fixes below. All 56 data files (58 specs) were made again and compared skill by skill: only 1483, 4222 (which leads into it),
2557, and 2551 in both Striker specs change.

### The same in other skills

I compared the damage lines of every Succession version with its base: 38 differ.

| skill | finding | how sure |
|---|---|---|
| **Striker 2557 Rising Blast Combo** | **a fifth hit is in our data but marked as one that does not count.** The Succession version (2587) says 2 + 2, and "Discharge Energy ... x1". The app has 3907% x4 = 15 628%; it should be x5 = 19 535% | files, tooltip, and the owner's shard test, below |
| Striker 2551 Combo: Hurricane, Succession and Awakening | entered at its second attack (starts b and c), that attack has 3259% a hit where the long way has 4367.1%: 2216% too little a use. In Awakening 1431 against 1908. The script gives the factor by the order of the hits, not by their line | files, our data |
| 3302, 3112, 3113, 5611 | the further attacks are in the skill's `form` | our data |
| 1465, 94, and the Discharge Energy of 2490, 2550, 2554, 3035, 3036 | counted already | our data |
| 5611 Hourglass of Defiance, shown with 0 damage; Nova 5830, "Passed Pawn damage x2" | seen, not looked into | `unverified` |
| Archer 3942 Light's Path | its tooltip gives x1.8, x2.25 and x3 for the ranks I to IV, V to VIII and IX to X of Greatbow Training. The script read them as three attacks and added up their three critical hit bonuses. **Built**: [below](#archer-3942-lights-path) | files, tooltip |
| Hashashin 5533 | two percentages for one line; not looked into | `unverified` |

**The shard test settles 2557.** The files give 3 fragments for each hit of 5341 and 2557, so five hits give 15 and four give 12; 10 make a shard.
The owner's test ([Striker's page](../striker-succession/mechanics.md), "Martial Spirit Shards") fits only five:

| test | seen | with 15 | with 12 |
|---|---|---|---|
| 5341 twice | 1, 3 | 1, 3 | 1, 2 |
| 5356, 5341, 5356, 5356 | 0, 2, 2, 3 | 0, 2, 2, 3 | 0, 1, 2, 3 |

The cause: a rule for attacks written twice on one frame (Flow: Termination) compares frame numbers across pieces. Frame 14 of 2557's first piece
and frame 14 of its last are different moments. It only looks when a skill has more hits
than its tooltip promises, so the fix is to count the attacks of the Succession version, as for 1483.

**Built**: 2557 counts x5, and each start of 2551 takes the factor of its line, read from the way that has every attack. Neither changes the best three combos of the generator at 10 s (91 677 %/s before and after). A combo made by hand
gains: 5356, 5341, 2557, 5344 goes from 19 589 to 21 502 %/s.

### Archer 3942 Light's Path

| | before | now | source |
|---|---|---|---|
| damage of an arrow | 1591.2% (x1.8, rank I) | 2652% (884% x3, rank X) | the tooltip's `ELFMAN_SHOOT_ADDDAM(1.8,20,2.25,50,3,100,30,45,60)`; the arrows carry the number of 3914 Greatbow Training X |
| Critical Hit Rate | +170% (20 + 50 + 100) | +100% | the same |
| the way with a key held | LMB: shots of Greatbow Training, counted as this skill's | RMB: four arrows, 10608% | files: with LMB the pieces are Greatbow Training's own, with RMB they are this skill's |

**How many arrows.** A tap fires one, the fourth shot in a row two. With RMB held every shot goes on to four, in three pieces (files):

| piece of the first shot | arrows | the same piece of Greatbow Training, in its tooltip |
|---|---|---|
| `..._F_SHOOT_00` | 1 | attack 1, "x1, max 1 hits" |
| `..._F_SHOOT_01` | 2 | attack 2, "x1, max 2 hits" |
| `..._F_SHOOT_END` | 1 | last attack, "x1" |

So the tooltip does give the number: that of Greatbow Training, whose damage it applies. The held way is the usual one and the tap stays beside it
("Both ways of a skill", [`dps-method.md`](../../../specs/dps-method.md)).

**What an arrow does.** Greatbow Training's arrows have line 1 (884%), and those of its last attack line 2 (1149%). Light's Path has line 3 for every
arrow, the last one too, and no other piece on foot has that line. So its four arrows do the same damage. `unverified`: that this is 3 x 884% = 2652%, and not 3 x 1149% = 3447%;
the files hold no percentage for a line. The test is in [`to-test.md`](to-test.md#to-test-on-a-scarecrow).

Only 3942, 3914 and 3923 change of all 58 specs: the last two get other starts, as a held shot can go on into them. The generator's best stays as it was: 115 001 %/s at
10 s and 114 093 at 7 s.

## 2. Dark Knight 2348 Ultimate: Enforcement

**Finding: the files settle it, so there is no test.** Every piece that uses 2348 uses a rank of Enforcement in the same moment, 4794 for a player with
the Primes and 3086 in Awakening; no way uses 2348 alone. Both have 5 s of cooldown and neither can be used on cooldown. It also plays 4794's
own piece with 4794's own attacks. So it is a further way to press Enforcement, not a second one. That one cooldown blocks the way for both is
my reading of the files, not a line in them.

The app gives 2348 its own cooldown and damage (5353% x2 in Succession, 2704% x2 in Awakening), so a combo can count Enforcement twice within 5 s.

| generator, Dark Knight Succession, 10 s | %/s |
|---|---|
| today | 83 181 |
| 2348 no step of its own | 83 472 (+0.3%) |

The best gets higher because the search is not exhaustive: 2348 only took room in it.

**Recommendation**: leave 2348 out in both specs, with 4794 or 3086 in its place. 4794 already has nearly all its ways in: one pair is missing in
Succession (4811) and four in Awakening; add them. This goes against point 3 of decision 0089, so it needs a new record.

**Built** 2026-12-30 ([decision 0091](../../../specs/decisions/0091-enforcement-is-one-skill.md)). No pair had to be added: each way into 2348 is one into 4794 or 3086 at the same frame or sooner.
Only Enforcement into itself goes, which its cooldown forbids. Six more "Ultimate: ..." skills are always used with a version of their name, but have no damage and no start:
95, 378, 201, 376, 780 and 5480. They are left as they are.

The same check finds other skills always used together with one more: Berserker 5459 with 2902, eight Primes of Sage with the passive 6263,
Seraph 9856 to 9859 with 9850 to 9853, Scholar 8031 and 8065 with 8028. Not looked into: `unverified`.

## 3. Older tooltip files

Made again in the copy with [`class_skill_data.py`](../../../scripts/research/class_skill_data.py), `--partial` and the kept pages, and compared skill by skill. Every file not
named here comes out identical.

| file | what would change | right? | recommendation |
|---|---|---|---|
| Drakania Awakening | adds the Hexeblood versions 6992, 6996, 6999, 7002, 7008, 7013 and 7036, now hidden in the `ranks` of seven other skills | **yes**: each has its own entry in the skill window, action, damage and cooldown (files) | make it again |
| Guardian Awakening | 5186 out, 5153 Omua's Blessing in | **yes**: 5153 is in the skill window with an action and 180 s; 5186 is in no window and has no action (files) | make it again |
| Witch and Wizard, both specs of each | both Protected Areas, 864 and 2219, in each class | **no**: 864 is only in the Witch's window (150 s), 2219 only in the Wizard's (210 s) (files). Today the Witch has the tooltip of the Wizard's | first correct the table, then make them again |
| Lahn, both specs | Zephyr XX (3253) would go | **no**: the table takes 4848 for its last rank, and 4848 is another skill, about jumping and moving forward (files) | first correct the table |
| Valkyrie Awakening | 1945 leaves the `ranks` of 1954 and is listed as having no page | **yes**, but not complete without the page: 1945 is a skill of its own | make it again |
| Wukong Ascension | 34 rows go and 12 skills have no tooltip | **no** without the pages | make it again, and compare once more |

**Table, for Witch and Wizard**: `twins` in [`skill-versions.json`](../skill-versions.json). The Witch loses 2219. The Wizard loses 864 and also 4935 to 4939 (Elemental Flow, Burning Pulse, Freezing Gaze,
Luminous Touch, Magnificent Steps), the Witch's numbers beside its own 4981 to 4985. This is point 4 of decision 0089, so it needs no new one. Two more of the same
kind, not looked into: Maehwa lists 1258 (Musa's Forward Roll) beside 1501, and Valkyrie lists 611 (Warrior's Muscle Training).

**The 15 pages that were not kept** (BDO Codex, downloaded 2026-12-29 to the kept pages): Valkyrie 1945; Lahn 3301 Absolute: Pendulum Kick and 4848; Wukong 9522, 9536, 9540, 9544,
9545, 9553, 9557, 9561, 9568, 9608, 9611, 9614.

## 4. Rows that another skill replaces

**Finding**: 69 rows of 13 Succession specs have no data because another skill of the list replaces them. Our own files already say so:
`left_out` of `docs/research/game-files/<class>.json` has "replaced by N" for each. In all 69, N is listed and has data. 36 more are in the other specs, where an
Absolute replaces the skill.

**Built** 2026-12-30 ([decision 0092](../../../specs/decisions/0092-replaced-skills-are-not-listed.md)): none of the 105 is listed now. All 105 were checked again first: the other skill is listed and has data.

Two causes: the Prime has another name, so the table does not join them; or it stands for two older skills and the table joins only one.

| what the files say of the pair | rows |
|---|---|
| the new skill's text names the old one under "Skills you cannot learn after learning this skill" | 40 |
| the new skill asks for the old one to be learned first | 25 |
| only the name and the same earlier skill: Ninja 3124 and 3125 | 2 |
| by chain: 3139 Absolute: Blizzard asks for 846, and 4949 names 3139 | 2 |

**Proposed rule**: *a skill with no data in a spec, which the game's files say another listed skill of that spec replaces, is not listed there. The other one stands for it.*

- It is a rule for each spec: 3139 stays in Awakening, where nothing replaces it.
- A skill with data is never hidden by it.
- `ignored` with `use` in `game-skills.json` does nearly this, but the Skills page shows those as skills to avoid. A field of its own is better.
- A saved combo or layout with an old number must still open, as [`saved-data.md`](../../../specs/saved-data.md) asks.
- The generator does not change: it never uses a skill without data.

Not covered by the rule, and not looked into: 151 rows that nothing starts (passives, mostly), 10 passives that add attacks, and 112 without a reason, among them
386 "Test", 3233 "Access Awakening Requirement" and 4834 "Not in Use".

| class | old row, still listed | replaced by | the files say of the new one |
|---|---|---|---|
| Berserker | 243 Ultimate: Elastic Force | 2899 Absolute: Elastic Force | it asks for the old one |
| Berserker | 2895 Absolute: Fierce Strike | 5425 Prime: Fierce Strike IV | its text names the old one |
| Berserker | 2904 Absolute: Beastly Wind Slash | 5429 Prime: Beastly Wind Slash IV | its text names the old one |
| Dark Knight | 2362 Hidden Strike III | 3076 Absolute: Hidden Strike | it asks for the old one |
| Lahn | 3321 Absolute: Spring Breeze | 4901 Prime: Spring Breeze III | its text names the old one |
| Maehwa | 1531 Ultimate: Upper Kick | 3178 Absolute: Upper Kick | it asks for the old one |
| Maehwa | 1532 Ultimate: Blunt Kick | 3179 Absolute: Blunt Kick | it asks for the old one |
| Maehwa | 1533 Ultimate: Sweep Kick | 3180 Absolute: Sweep Kick | it asks for the old one |
| Maehwa | 1534 Ultimate: Roundhouse Kick | 3181 Absolute: Roundhouse Kick | it asks for the old one |
| Maehwa | 1544 Charged Stub Arrow: Enhanced | 4244 Prime: Charged Stub Arrow | it asks for the old one |
| Maehwa | 1559 Ultimate: Dragon Claw | 3186 Absolute: Dragon Claw | it asks for the old one |
| Maehwa | 1567 Blooming: Phantom | 4674 Prime: Blooming III | it asks for the old one |
| Maehwa | 3182 Absolute: Carver | 4677 Prime: Carver IV | its text names the old one |
| Maehwa | 3184 Absolute: Divider | 4682 Prime: Divider III | its text names the old one |
| Maehwa | 3189 Absolute: Blooming | 4674 Prime: Blooming III | its text names the old one |
| Maehwa | 3191 Absolute: Red Moon | 4684 Prime: Red Moon III | its text names the old one |
| Maehwa | 3193 Absolute: Blind Slash | 4181 Prime: Blind Slash | its text names the old one |
| Maehwa | 3194 Absolute: Decapitation | 4687 Prime: Decapitation IV | its text names the old one |
| Musa | 418 Whirlwind Cut IV | 3154 Absolute: Whirlwind Cut | it asks for the old one |
| Musa | 1271 Upper Kick | 3156 Absolute: Upper Kick | it asks for the old one |
| Musa | 1272 Blunt Kick | 3157 Absolute: Blunt Kick | it asks for the old one |
| Musa | 1273 Sweep Kick | 3158 Absolute: Sweep Kick | it asks for the old one |
| Musa | 1274 Roundhouse Kick | 3159 Absolute: Roundhouse Kick | it asks for the old one |
| Musa | 1284 Charged Stub Arrow: Enhanced | 3230 Absolute: Charged Stub Arrow | it asks for the old one |
| Musa | 1300 Ultimate: Dragon Claw | 3164 Absolute: Dragon Claw | it asks for the old one |
| Musa | 1323 Blooming: Phantom | 4758 Prime: Blooming | it asks for the old one |
| Musa | 3171 Absolute: Blind Slash | 4759 Prime: Blind Slash | its text names the old one |
| Musa | 3172 Absolute: Gale | 4755 Prime: Gale III | its text names the old one |
| Ninja | 1677 Shuriken: Malice III | 4711 Prime: Shuriken Malice IV | it asks for the old one |
| Ninja | 1680 Shuriken: Flight III | 4715 Prime: Shuriken Flight IV | it asks for the old one |
| Ninja | 3124 Absolute: Shuriken Malice | 4711 Prime: Shuriken Malice IV | name only |
| Ninja | 3125 Absolute: Shuriken Flight | 4715 Prime: Shuriken Flight IV | name only |
| Ranger | 1253 Evasive Shot III | 2860 Absolute: Evasive Shot | it asks for the old one |
| Ranger | 2855 Absolute: Charging Wind | 4186 Prime: Charging Wind III | its text names the old one |
| Ranger | 2856 Absolute: Extreme Charging Wind | 4117 Prime: Extreme Charging Wind | its text names the old one |
| Ranger | 2858 Absolute: Tearing Arrow | 4196 Prime: Tearing Arrow IV | its text names the old one |
| Ranger | 2862 Absolute: Razor Wind | 4193 Prime: Razor Wind IV | its text names the old one |
| Sorceress | 2882 Absolute: Crow Flare | 4585 Prime: Crow Flare III | its text names the old one |
| Sorceress | 2885 Absolute: Midnight Stinger | 4592 Prime: Midnight Stinger | its text names the old one |
| Tamer | 42 Flash: Stance Shift II | 2923 Absolute: Flash Stance Shift | it asks for the old one |
| Tamer | 87 Flash: Pole Thrust III | 2922 Absolute: Flash Pole Thrust | it asks for the old one |
| Tamer | 128 Leaf Slash X | 2914 Absolute: Leaf Slash | it asks for the old one |
| Valkyrie | 752 Righteous Charge III | 3220 Absolute: Ultimate Righteous Charge | it asks for the old one |
| Valkyrie | 1493 Sharp Light IV | 3209 Absolute: Sharp Light | it asks for the old one |
| Valkyrie | 3202 Absolute: Sword of Judgment | 4220 Prime: Sword of Judgment IV | its text names the old one |
| Warrior | 313 Jump Slash | 4084 Prime: Spinning Slash IV | its text names the old one |
| Warrior | 2847 Absolute: Forward Slash | 4126 Prime: Forward Slash III | its text names the old one |
| Witch | 846 Ultimate: Blizzard | 4949 Prime: Blizzard: Domain | by chain |
| Witch | 3130 Absolute: Earthquake | 5315 Prime: Earthquake: Evade | its text names the old one |
| Witch | 3131 Absolute: Meteor Shower | 4988 Prime: Meteor Shower: Areal | its text names the old one |
| Witch | 3134 Absolute: Residual Lightning | 5320 Prime: Residual Lightning: Combo III | its text names the old one |
| Witch | 3135 Absolute: Lightning Chain | 4998 Prime: Voltaic Discharge: Focus | its text names the old one |
| Witch | 3136 Absolute: Lightning Storm | 4996 Prime: Lightning Storm: High Voltage | its text names the old one |
| Witch | 3138 Absolute: Frigid Fog | 5304 Prime: Frigid Fog: Disrupt III | its text names the old one |
| Witch | 3139 Absolute: Blizzard | 4949 Prime: Blizzard: Domain | its text names the old one |
| Witch | 3141 Absolute: Concentrated Magic Arrow | 5314 Prime: Earth Arrow III | its text names the old one |
| Witch | 3143 Absolute: Fireball Explosion | 4993 Prime: Fireball Explosion: Areal III | its text names the old one |
| Witch | 3146 Absolute: Earth's Response | 4957 Prime: Earth's Response: Flow | its text names the old one |
| Wizard | 846 Ultimate: Blizzard | 4949 Prime: Blizzard: Domain | by chain |
| Wizard | 3130 Absolute: Earthquake | 4959 Prime: Earthquake: Evade | its text names the old one |
| Wizard | 3131 Absolute: Meteor Shower | 4944 Prime: Meteor Shower: Areal | its text names the old one |
| Wizard | 3134 Absolute: Residual Lightning | 5310 Prime: Residual Lightning: Combo III | its text names the old one |
| Wizard | 3135 Absolute: Lightning Chain | 4998 Prime: Voltaic Discharge: Focus | its text names the old one |
| Wizard | 3136 Absolute: Lightning Storm | 4954 Prime: Lightning Storm: High Voltage | its text names the old one |
| Wizard | 3138 Absolute: Frigid Fog | 5304 Prime: Frigid Fog: Disrupt III | its text names the old one |
| Wizard | 3139 Absolute: Blizzard | 4949 Prime: Blizzard: Domain | its text names the old one |
| Wizard | 3141 Absolute: Concentrated Magic Arrow | 5314 Prime: Earth Arrow III | its text names the old one |
| Wizard | 3143 Absolute: Fireball Explosion | 4993 Prime: Fireball Explosion: Areal III | its text names the old one |
| Wizard | 3146 Absolute: Earth's Response | 4957 Prime: Earth's Response: Flow | its text names the old one |

## 5. Tests in the game

| asked | result |
|---|---|
| Dark Knight 2348 | removed: the files settle it (part 2) |
| Valkyrie 1483 | removed: the files settle it (part 1) |
| Striker and Mystic 2554, and the first attack of 2551 | removed: their hits carry line 1 of 5348 Prime: Crimson Fang, 3259%, as its own first hits do |
| the second attack of 2551, and 2684 | removed: the line is in the files (line 3 of 5348 and of 5402), the factor (x1.34 and x1.9) in the game's own text of 2586 and 5464. That text is the only place with the factor |
| Nova's four Absolutes | **kept** |

### Nova: do the four Absolutes go away?

Why the files do not settle it: the ways into 5736, 5796 and 5802 do not ask that the Prime is not learned, 5775 has no keyed way at all, and no text of
the four Primes says that the Absolute can no longer be learned.

| Absolute | cooldown | its Prime | cooldown |
|---|---|---|---|
| 5736 Stamma's Mate | 15 s | 5958 | 9 s |
| 5775 Frozen Earth | 16 s | 5970 | 10 s |
| 5796 Fianchetto | 8 s | 5964 | 7 s |
| 5802 Frozen Darkness | 8 s | 5969 | 7 s |

1. Take a Nova in Succession with the four Primes learned. Hide the chat.
2. Open the skill window, main weapon tab, and look for the four "Absolute: Command: ..." skills. Take a screenshot.
3. For each one still there as learned, drag it to a quick slot.
4. Use the Prime, and at once the Absolute from the quick slot. Record this, with both cooldowns in view.

| result | what it means |
|---|---|
| the Absolutes are not in the window, or cannot be learned | the app is right: point 5 of decision 0089 is confirmed |
| one is there, but does not come out while the Prime is on cooldown | one skill with two numbers: the app is right |
| one comes out while the Prime is on cooldown | it is a skill of its own: it must be listed again, with its own cooldown |
