# The number of a skill in Succession

Checked: 2026-12-29. Region: NA/EU. Client 3561, on `main` at `0fc1dc0`. Nothing here was tested in the game for this page.

The app lists a class's skills from [`skill-classes.json`](../skill-classes.json) and can use one only when the
`game-skills.json` of the spec has that number. With the skills joined by their names alone, it often listed another number of the same skill in
Succession, so the builder and the generator could not use the skill. Since 2026-12-29 [`skill-versions.json`](../skill-versions.json) corrects
the table, and every skill of the lists below is listed by the number of the data. "Listed today" in them is what the names alone give. The rule: [decision 0089](../../../specs/decisions/0089-one-number-for-a-succession-skill.md).

Every list and table here is `computed` by [`skill_versions_check.py`](../../../scripts/research/skill_versions_check.py): the app's list
(`classSkills`, then `withoutIgnored`) against the skills of each Succession `game-skills.json`, with `--table` and the table of
`skill_classes.py --by-name`. Run without `--table` it reads the corrected table: only 2378 is left, on purpose. "Usable" means with damage and a start.

| usable skills of the data that the app does not list, 26 Succession specs | number |
|---|---|
| listed by the number of their "Succession: ..." version | 33 |
| hidden by an old Absolute | 18 |
| hidden by a passive of the same name | 2 |
| hidden by the number of another class | 1 |
| missing on purpose | 5 |

3559 Godslayer: Force Palm is not counted: every class has it, and `skill-classes.json` leaves out the skills of every class. Corsair,
Dosa, Maegu, Sage and Wizard lose no usable skill.

## Is it the same skill?

| evidence | what it says | how sure |
|---|---|---|
| the pointer in the game's skill table (`link_tooltip`) | the base number points to the "Succession: ..." one, so that the game shows its tooltip there | files, for each pair of the first list but two |
| what starts it | no key and no piece of the action file belongs to the "Succession: ..." number ([`classes.md`](classes.md), "Passives of Succession that do damage") | files |
| what goes into a slot | 5321 Succession: Crescent Slash does not work in a cooldown slot; 3113, its base, does | the owner, 2026-12-18 ([`quickslot-skills.md`](../ninja-succession/quickslot-skills.md)) |
| what the game writes | the slot of Crescent Slash holds 3113. Only the slot's note is kept under 5321 | the owner's file, 2026-12-23 ([`edit-experiments.md`](../ui-file/edit-experiments.md)) |

So the number of the data is the one the player uses, and the other is what the game shows of it. The two tests of slots are of one skill; that
it holds for the others is read from the files.

## Listed by the "Succession: ..." number

The same skill. The game's pointer joins them, except 2900 and 3104: nothing points to 1815 or 5324, versions no longer in the game
([`corrections.md`](corrections.md)), and the base is what is left.

| class | in the data, to list | listed today |
|---|---|---|
| Agent | 9936 Flow: Dash 'N Fire | 7992 Succession: Flow: Dash 'N Fire |
| Berserker | 389 Ultimate: Frenzied Destroyer | 1813 Succession: Ultimate: Frenzied Destroyer |
| Berserker | 2900 Falling Rock IV | 1815 Succession: Falling Rock |
| Dark Knight | 2377 Phantasmal Snare | 2376 Succession: Phantasmal Snare |
| Dark Knight | 3084 Absolute: Flow: Ravage Rake | 2274 Succession: Flow: Ravage Rake |
| Drakania | 6826 Flow: Brimbolt Wave | 6978 Succession: Flow: Brimbolt Wave |
| Drakania | 6932 Absolute: Azure Onslaught | 7067 Succession: Azure Onslaught |
| Guardian | 5099 Juggernaut III | 5240 Succession: Juggernaut |
| Hashashin | 5604 Arid Assault | 5702 Succession: Arid Assault |
| Kunoichi | 3103 Absolute: Kunai Throw | 4861 Succession: Kunai Throw |
| Lahn | 3302 Absolute: Pendulum Kick II | 4928 Succession: Flow: Pendulum Kick |
| Musa | 1465 Rising Storm: Blaze | 6121 Succession: Rising Storm: Blaze |
| Mystic | 2679 Flow: Blowdrive | 5463 Succession: Flow: Blowdrive |
| Mystic | 2684 Combo: Hurricane | 5464 Succession: Combo: Hurricane |
| Ninja | 3104 Absolute: Shuriken Throw | 5324 Succession: Shuriken Throw |
| Ninja | 3112 Absolute: Ankle Cutter | 5322 Succession: Ankle Cutter |
| Ninja | 3113 Absolute: Crescent Slash | 5321 Succession: Crescent Slash |
| Nova | 5790 Absolute: Affliction | 5972 Succession: Affliction |
| Nova | 5830 Absolute: Command: Rime Ice | 5932 Succession: Rime Ice |
| Sorceress | 163 Dark Backstep | 4605 Succession: Dark Backstep |
| Sorceress | 1500 Ultimate: Shadow Eruption | 4604 Succession: Ultimate: Shadow Eruption |
| Sorceress | 2870 Absolute: Signs of Agony | 4862 Succession: Signs of Agony |
| Sorceress | 2883 Absolute: Beak Kick | 4603 Succession: Beak Kick |
| Striker | 2490 Flow: Savage Fang | 5368 Succession: Flow: Savage Fang |
| Striker | 2550 Combo: Final Blow | 5369 Succession: Combo: Final Blow |
| Striker | 2551 Combo: Hurricane | 2586 Succession: Combo: Hurricane |
| Striker | 2554 Flow: Bombardment | 5367 Succession: Flow: Bombardment |
| Striker | 2557 Rising Blast Combo | 2587 Succession: Rising Blast Combo |
| Striker | 3035 Absolute: Ankle Hook | 5365 Succession: Ankle Hook |
| Striker | 3036 Absolute: Martial Deva | 5366 Succession: Martial Deva |
| Valkyrie | 784 Flow: Spinning Shield | 4836 Succession: Flow: Spinning Shield |
| Valkyrie | 1483 Ultimate: Severing Light | 5325 Succession: Ultimate: Severing Light |
| Warrior | 2835 Absolute: Charging Thrust | 4831 Succession: Charging Thrust |

## Hidden by an old Absolute

Two different skills. The table joins an Absolute to every skill whose name ends like its own, so Absolute: Whirlwind Cut (3176) counts
as a version of both Whirlwind Cut and Ultimate: Whirlwind Cut (1520). The Prime takes the place of the first, and the Absolute, which
that Prime replaces too, is listed for the second. In the game's skill table each Absolute asks for the first one only (3176 for 1518).
"Listed today" is the old skill, which Succession does not have.

| class | in the data, to list | listed today |
|---|---|---|
| Dark Knight | 2348 Ultimate: Enforcement | 3086 Absolute: Enforcement |
| Maehwa | 1520 Ultimate: Whirlwind Cut | 3176 Absolute: Whirlwind Cut |
| Maehwa | 1526 Retaliation: Decapitation | 3194 Absolute: Decapitation |
| Ranger | 375 Ultimate: Charging Wind | 2855 Absolute: Charging Wind |
| Sorceress | 94 Ultimate: Dark Flame | 2877 Absolute: Dark Flame |
| Tamer | 32 Heuklang: Void Lightning | 2924 Absolute: Void Lightning |
| Tamer | 33 Heuklang: Scratch | 4842 Succession: Scratch |
| Tamer | 1237 Heuklang: Throat-Burn | 2927 Absolute: Throat-Burn |
| Tamer | 1238 Heuklang: Lightning of Earth | 2932 Absolute: Lightning of Earth |
| Tamer | 1239 Heuklang: Surging Tide | 2929 Absolute: Surging Tide |
| Tamer | 1240 Heuklang: Roaring | 2928 Absolute: Roaring |
| Tamer | 1302 Heuklang: Fearful Trembling | 2933 Absolute: Fearful Trembling |
| Tamer | 1303 Heuklang: Trample | 2925 Absolute: Trample |
| Tamer | 1305 Heuklang: Upward Claw | 2931 Absolute: Upward Claw |
| Valkyrie | 743 Ultimate: Divine Power | 3214 Absolute: Divine Power |
| Valkyrie | 775 Ultimate: Celestial Spear | 3218 Absolute: Celestial Spear |
| Warrior | 577 Ultimate: Ground Smash | 2836 Absolute: Ground Smash |
| Woosa | 7532 Chain: Fan Kick | 7577 Absolute: Fan Kick |

- 2348 is no skill beside 4794 Prime: Enforcement III: every way that uses it uses that one too. The app has only 4794 since 2026-12-30 ([decision 0091](../../../specs/decisions/0091-enforcement-is-one-skill.md)).
- The nine Heuklang skills are used while riding him. In the data only other Heuklang skills lead into them, so no combo can reach them. They can go in a slot of a layout.

## Hidden by a passive of the same name

Two different skills. 4780 is the passive that gives Succession, and 4176 a passive buff (All AP +24 during Red Blade). Both the passive and
the skill belong in the list.

| class | in the data, to list | listed today |
|---|---|---|
| Dark Knight | 2758 Wrath of Vedir | 4780 Succession: Wrath of Vedir |
| Maehwa | 2821 Blooming Stride | 4176 Prime: Blooming Stride |

## Hidden by the number of another class

The files give the Wizard and the Witch a number each for four Primes; BDO Codex lists the Wizard's for both. The other three are below, listed twice.

| class | in the data, to list | listed today |
|---|---|---|
| Witch | 4964 Prime: Voltaic Pulse | 4963 Prime: Voltaic Pulse |

## Missing on purpose

| class | skill | listed today | why |
|---|---|---|---|
| Dark Knight | 2378 Imperious Command | 4973 Succession: Imperious Command | a passive: its marks come with the hits of other skills |
| Nova | 5736 Absolute: Command: Stamma's Mate | 5958 Prime: Stamma's Mate IV | the same keys and the same text in the game: the Prime replaces it |
| Nova | 5775 Absolute: Command: Frozen Earth | 5970 Prime: Frozen Earth | the Prime asks for Command: Frozen Earth V, and has the same text |
| Nova | 5796 Absolute: Command: Fianchetto | 5964 Prime: Fianchetto III | the same first keys and the same text |
| Nova | 5802 Absolute: Command: Frozen Darkness | 5969 Prime: Frozen Darkness | the Prime asks for Command: Frozen Darkness V, and has the same keys |

The four of Nova left her data on 2026-12-29 (`game_files_class.py`): our reading compares names, and "Command:" hid that the Prime replaces them. No text of the game says
so in words, as it does for 186 other Primes. `unverified` in the game.

## The same fault where no usable skill is lost

35 more. "No damage or no start": a move, a guard or a buff, so only its name, its tooltip and its number in a slot are wrong. "Listed twice": the
usable number is listed, and beside it one with no data.

| class | in the data | also or only listed |
|---|---|---|
| Corsair | 6492 Flow: Wave Skedaddle | 6653 Succession: Flow: Wave Skedaddle |
| Dark Knight | 3077 Absolute: Shadow Bullet | 2375 Succession: Absolute: Shadow Bullet |
| Dosa | 8686 Absolute: Airy Piercer | 8831 Succession: Airy Piercer |
| Hashashin | 5480 Ultimate: Sand Warp | 5704 Succession: Sand Warp |
| Hashashin | 5611 Hourglass of Defiance III | 7151 Succession: Hourglass of Defiance |
| Hashashin | 5668 Prime: Sand Warp | 5704 Succession: Sand Warp |
| Kunoichi | 700 Ninjutsu: Block Jump | 4860 Succession: Block Jump |
| Lahn | 2961 Flow: Nimbus Stride | 4930 Succession: Flow: Nimbus Stride |
| Lahn | 2999 Nimbus Stride III | 5452 Succession: Nimbus Stride |
| Maehwa | 3229 Absolute: Maehwa's Will | 6793 Succession: Maehwa's Will |
| Mystic | 2633 Flash Step III | 5458 Succession: Flash Step |
| Mystic | 2636 Silent Step III | 6476 Succession: Silent Step |
| Mystic | 2672 Crouching Wolf | 5465 Succession: Crouching Wolf |
| Ninja | 700 Ninjutsu: Block Jump | 5323 Succession: Block Jump |
| Ninja | 1701 Ninjutsu: Concealment | 2080 Succession: Ninjutsu: Concealment |
| Nova | 5831 Quoratum's Opening | 5997 Succession: Quoratum's Opening |
| Nova | 5838 Absolute: Quoratum's Protection | 5976 Succession: Quoratum's Protection |
| Ranger | 381 Flow: Call from Sky | 4833 Succession: Call from Sky |
| Ranger | 1401 Twisting Wind | 7153 Succession: Twisting Wind |
| Sorceress | 161 Dark Trade III | 5326 Succession: Dark Trade |
| Sorceress | 1209 Imminent Doom | 4859 Succession: Imminent Doom |
| Striker | 2445 Flash Step III | 5371 Succession: Flash Step |
| Striker | 2481 Crouching Wolf | 5370 Succession: Crouching Wolf |
| Tamer | 2919 Absolute: Tree Climb | 4843 Succession: Tree Climb |
| Tamer | 2926 Absolute: Scratch | 4842 Succession: Scratch |
| Valkyrie | 785 Flow: Sharp Counter | 4835 Succession: Flow: Sharp Counter |
| Valkyrie | 3215 Absolute: Heaven's Echo | 6475 Succession: Absolute: Heaven's Echo |
| Valkyrie | 3220 Absolute: Ultimate Righteous Charge | 4857 Succession: Ultimate Righteous Charge |
| Warrior | 995 War Cry III | 6760 Succession: War Cry |
| Warrior | 1019 Guard | 4832 Succession: Guard |
| Witch | 876 Magical Evasion V | 4980 Succession: Magical Evasion |
| Witch | 4962 Prime: Equilibrium Break | 4961 Prime: Equilibrium Break |
| Witch | 4966 Prime: Aqua Jail Explosion | 4965 Prime: Aqua Jail Explosion |
| Witch | 4968 Prime: Bolide of Destruction | 4967 Prime: Bolide of Destruction |
| Wizard | 876 Magical Evasion V | 4980 Succession: Magical Evasion |

## In Awakening

The old Absolute hides skills there too, `computed` by the same script. With the names joined as proposed, each of these takes the place of the lower
version that is listed now and has no data: 389 (Berserker), 3084 (Dark Knight), 1526 (Maehwa), 375 (Ranger), 94 (Sorceress), 32, 33, 1238, 1239 and
1240 (Tamer), 577 (Warrior), 7532 (Woosa). No other spec changes.

## Effect on the generator

`combo_compare.mjs generate <spec> 10`, before and after with `--table` and the trial table of the script. Best of the three combos, "Most damage",
default Parameters.

| spec | before, %/s | after, %/s | change | new skills in the best combo |
|---|---|---|---|---|
| Agent | 87,041 | 87,041 | +0.0% | - |
| Berserker | 91,660 | 96,072 | +4.8% | 389 Ultimate: Frenzied Destroyer |
| Dark Knight | 76,275 | 83,181 | +9.1% | 2377 Phantasmal Snare |
| Dosa | 70,757 | 70,757 | +0.0% | - |
| Drakania | 75,368 | 77,396 | +2.7% | 6826 Flow: Brimbolt Wave |
| Guardian | 76,348 | 76,348 | +0.0% | - |
| Hashashin | 94,083 | 93,768 | -0.3% | - |
| Kunoichi | 107,184 | 106,691 | -0.5% | 3103 Absolute: Kunai Throw |
| Lahn | 75,405 | 75,405 | +0.0% | - |
| Maehwa | 83,696 | 84,187 | +0.6% | - |
| Musa | 93,249 | 94,374 | +1.2% | 1465 Rising Storm: Blaze |
| Mystic | 89,192 | 89,192 | +0.0% | - |
| Ninja | 110,203 | 110,203 | +0.0% | - |
| Nova | 91,347 | 91,347 | +0.0% | - |
| Ranger | 92,234 | 92,234 | +0.0% | - |
| Sorceress | 96,270 | 99,434 | +3.3% | 94 Ultimate: Dark Flame, 1500 Ultimate: Shadow Eruption |
| Striker | 75,915 | 87,273 | +15.0% | 2551 Combo: Hurricane, 2554 Flow: Bombardment |
| Tamer | 90,894 | 90,894 | +0.0% | - |
| Valkyrie | 80,354 | 89,984 | +12.0% | 1483 Ultimate: Severing Light, 784 Flow: Spinning Shield, 775 Ultimate: Celestial Spear |
| Warrior | 86,235 | 86,286 | +0.1% | - |
| Witch | 86,399 | 91,678 | +6.1% | 4964 Prime: Voltaic Pulse, 4962 Prime: Equilibrium Break |
| Woosa | 72,064 | 72,064 | +0.0% | - |

- Hashashin and Kunoichi lose up to 0.5%: the search keeps a limited number of combos at each moment, and more skills push others out. The combo from before
  scores the same with the new list (`score`): 94,083 and 107,184.
- The eight Awakening specs that change were run too: each best stays the same.
- Corsair, Maegu, Sage and Wizard were not run: no usable skill is added.
- Striker with the attacks of Prime: Discharge Energy (commit `47e06ef`, not merged then): 95,818 %/s. With the factors of the next part as
  well: 91,677. Both with the trial table; the 87,676 written with that commit offered only five of the seven skills.
- As built, with the factors of the next part and Nova's four skills gone, on `main` at `61b5692`: Striker 83,571, Mystic 88,237 (with the shards of
  that `main`), Nova 91,347, Valkyrie 89,984, Dark Knight 83,181, Witch 91,678.
- With the attacks of Prime: Discharge Energy, built the same day after this: Striker 91,677, as in the trial.

## Flow: Bombardment does 3259% a hit in Succession

2554 counted 4888.5% a hit in our data until 2026-12-29, 1.5 x 3259%. **It is 3259%, twice.** Not measured in the game.

| source | says |
|---|---|
| the game's skill table, client 3561 | 2554 has `RED_TOOTH_2_RATE(1.5,2)` ("x1.5 x2"), and points to 5367, which has `RED_TOOTH_2(2)` ("x2"). With Succession learned the game shows 5367 |
| the class sheet (S71), read again 2026-12-29 | the row "Deathstrike Flow" is 21 728%. It does not name Bombardment, but the sum fits: Deathstrike 2 x 3259 + Bombardment 2 x 3259 + 2 x 4346 of Discharge Energy = 21 728. With the factor 1.5 it would be 24 987 |
| the action file | the attacks carry the number and line of 5348 Prime: Crimson Fang, 3259%, and no factor |
| official patch notes | one web search on 2026-12-29 found nothing about it |

By hand, a use off cooldown with Discharge Energy: 2 x 3259 + 2 x 4346 = 15 210%, not 18 469%.

The cause was general: for a skill that does another's damage, our reading took the factor from the base's tooltip. It now takes it from
the Succession version's (`FACTOR_OF` of `game_files_class.py`). Three skills changed:

| skill | before | by its Succession version | |
|---|---|---|---|
| Striker 2554 Flow: Bombardment | 4888.5% x2 | 3259% x2 | too much |
| Striker 2551 Combo: Hurricane | 4888.5% x2, in each start | first attack 3259% x2; second, x1.34, 4367% x2 | too much |
| Mystic 2684 Combo: Hurricane | 2577.5% x2 (x1.25) | 3917.8% x2 (x1.9) | too little |

2551 and 2684 rest on the game's table alone.

Only the factor is taken. The Succession version of some skills also names more attacks. Those of Prime: Discharge
Energy (Striker) are in our data since the same day ([how](../striker-succession/mechanics.md#the-attacks-of-discharge-energy)), and so are the second
attack of Valkyrie's 1483 Ultimate: Severing Light, with LMB held, and the fifth hit of Striker's 2557 ([how](succession-numbers-review.md#1-attacks-that-were-not-counted)).
The starts of 2551 at its second attack have 4367.1% since then too: they had 3259%.

## Quick slots: the line is on the page of the base

Added 2027-01-01, from the BDO Codex pages (S04) kept on 2026-12-21 and 2026-12-22. The tooltip of a "Succession: ..." version often leaves out "Can be
added to a Quick Slot", because that version starts by itself. The base is what goes into the slot, and its own page has the line for
these ten, so their `quickslot` is `true` since then
([`class_skill_data.py`](../../../scripts/research/class_skill_data.py)). All are in Succession files.

| class | skill | page with the line | version shown, without it |
|---|---|---|---|
| Sorceress | 161 Dark Trade III | 161 | 5326 |
| Sorceress | 2870 Absolute: Signs of Agony | 2870 | 4862 |
| Tamer | 2919 Absolute: Tree Climb | 2919 | 4843 |
| Valkyrie | 3220 Absolute: Ultimate Righteous Charge | 3220 | 4857 |
| Kunoichi | 700 Ninjutsu: Block Jump | 700 | 4860 |
| Kunoichi | 920 Ghost Step III | 920 | 5409 |
| Ninja | 1701 Ninjutsu: Concealment | 1701; the owner, 2026-12-15 ([`quickslot-skills.md`](../ninja-succession/quickslot-skills.md)) | 2080 |
| Ninja | 3112 Absolute: Ankle Cutter | 3112 | 5322 |
| Ninja | 3113 Absolute: Crescent Slash | 3113; the same file | 5321 |
| Lahn | 3302 Absolute: Pendulum Kick II | 3302 | 4928 |

No skill with a Succession version has the line on the version's page only.

## Inputs: the key is on the page of the base

Added 2027-01-01, from the same kept pages. Where the version starts by itself, its page names a key for later or none, so `input` comes from the
page of the base ([rule](../../../specs/research-data-files.md#skill-tooltipsjson)). What changed:

| class | skill | before | now |
|---|---|---|---|
| Warrior | 1019 Guard | none | Q |
| Sorceress | 161 Dark Trade III | none | quick slot |
| Sorceress | 2870 Absolute: Signs of Agony | none | S + E |
| Tamer | 2919 Absolute: Tree Climb | none | W + F |
| Tamer | 2926 Absolute: Scratch | quick slot | A + RMB or D + RMB |
| Valkyrie | 1483 Ultimate: Severing Light | Hold LMB to perform attack 2 | none: it starts by itself with Severing Light |
| Kunoichi | 700 Ninjutsu: Block Jump | Shift + Q to activate combo during Ghost Step | Shift + Q |
| Kunoichi | 920 Ghost Step III | none | Shift + A, the first of its lines |
| Kunoichi | 3103 Absolute: Kunai Throw | none | RMB with your kunai equipped |
| Ninja | 1701 Ninjutsu: Concealment | W + Shift while concealed to sprint | Space after Smokescreen |
| Ninja | 3112 Absolute: Ankle Cutter | RMB to perform extra attacks | Shift + LMB |
| Ninja | 3113 Absolute: Crescent Slash | RMB to perform extra attacks | S + LMB |

## Still open

Looked into on 2026-12-29: [succession-numbers-review.md](succession-numbers-review.md). Two of its questions are decided since 2026-12-30 ([0091](../../../specs/decisions/0091-enforcement-is-one-skill.md), [0092](../../../specs/decisions/0092-replaced-skills-are-not-listed.md)). What is left:

| question | how to answer it |
|---|---|
| Which add-on tier have the skills that replace one under another name? The planner (S56) has the tier of the old skill, and no name joins the two, so the app gives them no add-ons: 2922 (Tamer, both), 3220 (Valkyrie, both), 3124 and 3125 (Ninja Awakening), and nine Primes of the Witch and of the Wizard, such as Prime: Blizzard: Domain | read the add-ons of one of them in the game: with the tier of the old skill, `replaced` of `skill-classes.json` can join all of them |
| Do the four "Absolute: Command" skills of Nova go away with the Primes? | the skill window of a Nova in Succession |
