# Class mechanics: what each class builds up, and how hard it looks

Checked: 2026-12-27 (the overview and the differences: 2026-12-26). Region: NA/EU. Patch: 2026-12-24 (client 3561).
What it is for: to plan how the app counts class mechanics ([decision 0065](../../specs/decisions/0065-class-mechanics-in-a-combo.md)). It decides nothing.
One page for each of the 58 specs, `<class-spec>/mechanics.md`, holds the values, the combos and their sources; this page sums them up.

## In short

- 109 mechanics in 51 specs; 7 specs have none (Corsair Succession, Kunoichi Awakening, Lahn Awakening, Lahn Succession, Musa Awakening, Valkyrie Awakening, Valkyrie Succession).
- By kind: `state` 65, `cooldown` 19, `choice` 9, `form` 6, `toggle` 5, `mark` 5.
- By difficulty: `none` 19, `shared` 27, `own` 12, `unknown` 0.
- 134 combos of players; 2 specs have only one (Dosa Succession, Musa Succession): their pages say what was searched.
- A second look at every spec on 2026-12-27 is on each page, with its draft in [`specs/class-mechanics.md`](../../specs/class-mechanics.md). Where it differs from the overview below, it is the newer one. The seven specs without a mechanic still have none.
- Many differences are not mechanics but gaps in our data: 48 skills in the combos have no time (nearly all are flows), and 106 skills count 0 damage though their tooltip has some.

## How to read a page

- **Kinds.** `state`: something built up and spent, or on for a time. `form`: a set of skills that replaces another. `toggle`: on until turned off. `mark`: put on the enemy or the ground. `cooldown`: a skill changes the cooldown of another, or something only works off cooldown. `choice`: the player picks one of several versions.
- **Reasons.** `mechanic`: the app does not count it. `our data`: something was not read, or read wrong. `our search`: the app counts the skill, the generator does not pick it. `cut short`: the player leaves the skill early. `charge`, `variant`: the tooltip lists ways to use a skill that exclude each other. `not known`: on the review list.
- **Who assigned them.** A mechanic and its reasons were looked at one by one. Most reasons in the second table (skills below their tooltip) and "no time in our data" were assigned by a script from the words of the tooltip and the figures, and were only read over.
- **Order.** "Sure" means the player wrote the order, in a description or in a note of the sheet. The others are the order of the names in a formula.
- **Numbers.** "Base" is the sum of the hits; "with critical hits" uses the sheet's own assumptions, which are not ours. Do not compare a total of a sheet with a total of ours: compare rows.
- **Skills written as keys** in a video were turned into numbers by us, from the keys of `game-skills.json`.
- **A break** ("cannot follow", "on cooldown") is what the app says about the combo in that order; the player has done it in the game.

## Overview

`none`: nothing to build, or a buff of 30 s that changes little. `shared`: counters, levels, marks and times that several classes have. `own`: needs something no other class has.

| spec | mechanics | combos | difficulty | why |
|---|---|---|---|---|
| [Agent Awakening](agent-awakening/mechanics.md) | Soul Snatch (Wraith Scythe) `state`; Blink after Grim Reaper's Judgment `cooldown`; Piercing Round or Explosive Round `choice` | 2 | `own` | levels that several skills raise are shared; Blink, which repeats the damage of the skill before it, is not |
| [Agent Succession](agent-succession/mechanics.md) | Prime: Gannicus's Gambit `state`; Hexround Reaper `state`; Piercing Round or Explosive Round `choice` | 2 | `own` | a summoned bullet that other skills make attack |
| [Archer Ascension](archer-ascension/mechanics.md) | Watcher `state`; Breath of the Spirit `choice` | 2 | `none` | one 180 s buff that skips two charges |
| [Berserker Awakening](berserker-awakening/mechanics.md) | Titan Syndrome `state` | 2 | `none` | one 180 s buff |
| [Berserker Succession](berserker-succession/mechanics.md) | Bestial Rage `state`; Prime: Berserk Form `state`; Lava Piercer reset `cooldown` | 2 | `shared` | a 20 s state that some skills open and five skills change in |
| [Corsair Awakening](corsair-awakening/mechanics.md) | Scallywags `state`; Secret weapon `toggle` | 2 | `shared` | helpers that add an attack to some skills: a plain extra hit in most cases |
| [Corsair Succession](corsair-succession/mechanics.md) | none | 3 | `none` | no mechanic |
| [Dark Knight Awakening](dark-knight-awakening/mechanics.md) | Imperious Command `mark` | 2 | `shared` | a mark that some skills put and others explode, for little damage |
| [Dark Knight Succession](dark-knight-succession/mechanics.md) | Imperious Command `mark` | 2 | `shared` | a mark that some skills put and others explode, for little damage |
| [Deadeye Ascension](deadeye-ascension/mechanics.md) | Regular Ammo or Marni Rounds `toggle`; Reset by Switch 'N Load `cooldown`; Gunslinger's Standoff `state`; Overcharge `state` | 3 | `own` | two lists of damage for a skill, by the ammo, and a skill that resets the last one used, when it follows at once |
| [Dosa Awakening](dosa-awakening/mechanics.md) | Elemental Circles `state` | 4 | `own` | what counts is the order of five elements and two circles on the ground: the choice of the next skill depends on the last two |
| [Dosa Succession](dosa-succession/mechanics.md) | Fog `state`; Warriors of Fog `state` | 1 | `shared` | a level from 1 to 4 that many skills raise; in a loop always 4, and each of them starts its 20 s again |
| [Drakania Awakening](drakania-awakening/mechanics.md) | Hexeblood and Dragonblood `form` | 3 | `shared` | two forms with a version of seven skills each, every version with a cooldown of its own; our data hides one of each two. The owner finds it easy to handle |
| [Drakania Succession](drakania-succession/mechanics.md) | Stored ions `state` | 3 | `shared` | a counter that five skills fill and six spend, 3 at a time; the charge falls away, so times change too |
| [Guardian Awakening](guardian-awakening/mechanics.md) | Flame of the Calling `state` | 2 | `none` | a stack of critical rate that is full after a few skills |
| [Guardian Succession](guardian-succession/mechanics.md) | Flame of the Calling `state` | 3 | `none` | a stack of critical rate that is full after a few skills |
| [Hashashin Awakening](hashashin-awakening/mechanics.md) | Sand Twisters `state`; Way of Aal `cooldown`; Arid Assault takes the AP away `toggle` | 2 | `own` | only for combos with Aal's Breath: twisters that act alone and grow by meeting. The rest of the class has no mechanic |
| [Hashashin Succession](hashashin-succession/mechanics.md) | Sand Twisters `state`; Way of Aal `cooldown`; Arid Assault takes the AP away `toggle` | 2 | `own` | only for combos with Aal's Breath: twisters that act alone and grow by meeting. The rest of the class has no mechanic |
| [Kunoichi Awakening](kunoichi-awakening/mechanics.md) | none | 3 | `none` | no mechanic |
| [Kunoichi Succession](kunoichi-succession/mechanics.md) | Ninjutsu: Ghost, Soul and Spirit `state` | 2 | `shared` | three marks with a time, asked for and ended by two skills |
| [Lahn Awakening](lahn-awakening/mechanics.md) | none | 2 | `none` | no mechanic |
| [Lahn Succession](lahn-succession/mechanics.md) | none | 3 | `none` | no mechanic |
| [Maegu Awakening](maegu-awakening/mechanics.md) | Spiritforged `state`; Twirling Crane `state`; Foxspirit Conduit `state` | 2 | `shared` | not a state but a chain: a fan skill that follows an Emberclaw skill, or another such fan skill, without a break is stronger; a combo keeps it on nearly always |
| [Maegu Succession](maegu-succession/mechanics.md) | Illusory double `state` | 2 | `none` | the only mechanic is a change of place |
| [Maehwa Awakening](maehwa-awakening/mechanics.md) | General's Might `state` | 3 | `none` | one 180 s buff; the rest is a skill our data misses |
| [Maehwa Succession](maehwa-succession/mechanics.md) | Red Petals and Red Blade `state`; Tiger Blade `state`; Prime: Blade of Maehwa `state`; Maehwa's Will `cooldown` | 3 | `shared` | a counter to 3 that opens a 30 s state; in a loop it is close to always on |
| [Musa Awakening](musa-awakening/mechanics.md) | none | 2 | `none` | no mechanic |
| [Musa Succession](musa-succession/mechanics.md) | Prime: Serene Mind `cooldown` | 1 | `shared` | a buff that lets four skills break their cooldown; Blooming then does 42% of its damage, Blaze and Gale 60% |
| [Mystic Awakening](mystic-awakening/mechanics.md) | Martial Spirit Shards `state`; Prey Hunt `state` | 2 | `shared` | a counter to 3 (the same as Striker's) that some skills fill and others spend for an extra attack |
| [Mystic Succession](mystic-succession/mechanics.md) | Martial Spirit Shards `state` | 2 | `shared` | the counter to 3 of Mystic and Striker; here three skills spend it all and more than double |
| [Ninja Awakening](ninja-awakening/mechanics.md) | Asura `state`; Stances `form` | 3 | `none` | one buff of 30 s in every 180 s; the stances are only ways to go on |
| [Ninja Succession](ninja-succession/mechanics.md) | Shadow Blade's poison `mark`; Concealment `state` | 5 | `none` | a poison of a fixed 420 damage |
| [Nova Awakening](nova-awakening/mechanics.md) | Accel `form`; Stars `state`; Lunge resets two skills `cooldown` | 2 | `shared` | a gauge that opens a form of 30 s: a combo is all in the form or all out of it |
| [Nova Succession](nova-succession/mechanics.md) | Thornwood Guard `state`; Axian `state`; Quoratum's Protection with guards `state` | 2 | `shared` | helpers that add an attack to 13 skills; they are out all the time, so a fixed extra for each skill is enough |
| [Ranger Awakening](ranger-awakening/mechanics.md) | Seed of Nature `mark` | 2 | `shared` | a mark that one of six skills sets off; every combo uses one right after |
| [Ranger Succession](ranger-succession/mechanics.md) | Spirit Arrows `cooldown`; Spiritual Enhancement `state` | 2 | `shared` | extra arrows for four skills off cooldown: a fixed extra |
| [Sage Awakening](sage-awakening/mechanics.md) | Overcharged `state`; Reset `cooldown` | 2 | `own` | the state changes the time of the next skill, not its damage: it needs times of its own |
| [Sage Succession](sage-succession/mechanics.md) | Overdrive `state`; Overdrive shortens Reset `cooldown`; Dimensional Power `state` | 2 | `none` | a stack of casting speed that is full after a few skills |
| [Scholar Ascension](scholar-ascension/mechanics.md) | Alchemic circle `state`; Two weapons `form` | 3 | `none` | one effect that is on nearly always |
| [Seraph Ascension](seraph-ascension/mechanics.md) | Sacramentum and Purgatum `form`; Unshakable Will `state`; Sacra: Proclamatio `state`; Focus: Crossing Slash `choice` | 3 | `own` | normal skills always work, and one of two more sets is open at a time; a chain that stays open through other skills |
| [Shai Talent](shai-talent/mechanics.md) | We're Gonna Win! `toggle`; Go! repeats One-Two-Three `cooldown` | 3 | `shared` | not a state, but one skill used again through its flow: needs the flow's damage and its way back |
| [Sorceress Awakening](sorceress-awakening/mechanics.md) | Fragments and Shards of Darkness `state`; Grim Reaper `state`; Blades of Darkness `state`; Nightmare and Requiem `state`; Sinister Omen called sooner `cooldown` | 2 | `shared` | a counter that most skills fill and some empty; the number built differs by skill |
| [Sorceress Succession](sorceress-succession/mechanics.md) | Fragments and Shards of Darkness `state`; Grim Reaper / Abyssal Vanguard `state`; Sinister Omen called sooner `cooldown` | 2 | `shared` | a counter that most skills fill and some empty; the number built differs by skill |
| [Striker Awakening](striker-awakening/mechanics.md) | Martial Spirit Shards `state`; Prey Hunt `state`; Echo Spirit `state` | 2 | `shared` | the counter to 3 shared with Mystic, and a 30 s state it opens |
| [Striker Succession](striker-succession/mechanics.md) | Martial Spirit Shards `state`; Prey Hunt `state`; Prime: Discharge Energy `cooldown` | 2 | `shared` | the counter to 3 of Mystic and Striker, and Prey Hunt |
| [Tamer Awakening](tamer-awakening/mechanics.md) | Resonance `state`; Heuklang `state` | 2 | `own` | the last skill used picks the form and the effect of Echo; four marks that replace each other |
| [Tamer Succession](tamer-succession/mechanics.md) | Heuklang `state` | 2 | `shared` | a helper that is always out and adds hits to some skills: a plain extra |
| [Valkyrie Awakening](valkyrie-awakening/mechanics.md) | none | 2 | `none` | no mechanic |
| [Valkyrie Succession](valkyrie-succession/mechanics.md) | none | 2 | `none` | no mechanic |
| [Warrior Awakening](warrior-awakening/mechanics.md) | Burning Moxie `state`; Executioner `state` | 2 | `none` | speed by the number of enemies, and one buff of 30 s |
| [Warrior Succession](warrior-succession/mechanics.md) | Warrior's Spirit `cooldown` | 2 | `none` | one extra attack for three skills |
| [Witch Awakening](witch-awakening/mechanics.md) | Keepers Gorr and Tett `choice` | 2 | `shared` | a spirit that is always out: take the stronger form of five skills always |
| [Witch Succession](witch-succession/mechanics.md) | Elemental arrows `state`; Elemental Flow `cooldown`; One Prime of each pair `choice` | 2 | `shared` | one skill asks what was used just before it; 11 pairs of which a combo may use one skill |
| [Wizard Awakening](wizard-awakening/mechanics.md) | Keepers Marg and Arne `choice` | 2 | `shared` | a spirit that is always out: take the stronger form of the skills always |
| [Wizard Succession](wizard-succession/mechanics.md) | Quickened Spell `cooldown`; One Prime of each pair `choice` | 2 | `own` | 11 pairs of which a combo may use one skill; a skill shortens the cooldown of another: the engine must keep cooldowns that change in the middle of a combo, and the search must see them coming |
| [Woosa Awakening](woosa-awakening/mechanics.md) | Sari Flowers `mark`; Second Perilous Waltz `cooldown` | 2 | `own` | damage that comes later than the skill, and that a player can prepare before the fight |
| [Woosa Succession](woosa-succession/mechanics.md) | Storm Clouds `state`; Cloud of Cloudrise `state`; Rain's Thirst `state` | 2 | `own` | helpers on the ground with a place and an end, and one skill whose damage goes on after she has left it |
| [Wukong Ascension](wukong-ascension/mechanics.md) | Fighting Buddha `form`; Final version of a skill `choice`; Wukong's Hair `state`; Gourd after another skill `state` | 4 | `shared` | a form with its own damage for 11 skills. The owner keeps it on all the time with ease: it may be enough to count its values always |

## Shapes that come back

Grouped by us, from the pages; the numbers are on them.

| shape | specs |
|---|---|
| A counter that skills fill and others spend | Sorceress (both), Mystic (both), Striker (both), Drakania Succession, Nova Awakening, Maehwa Succession, Agent Awakening, Dosa Succession, Wukong |
| Several marks that are asked for together, or replace each other | Kunoichi Succession, Tamer Awakening, Dosa Awakening, Woosa Succession |
| A form with its own list of skills | Drakania Awakening, Seraph, Nova Awakening, Wukong; Deadeye by its ammo |
| A helper that adds hits | Corsair Awakening, Nova Succession, Tamer (both), Agent Succession; always out, so a fixed extra may do |
| Damage that comes later, from the ground or a mark | Woosa (both), Hashashin (both), Ranger Awakening, Dark Knight (both) |
| A skill that changes a cooldown | Wizard Succession, Deadeye, Berserker Succession, Musa Succession, Agent Awakening, Shai |
| A choice made before the fight | Witch and Wizard (all four specs), Agent (both), Archer, Seraph, Wukong |
| What was used just before | Witch Succession, Sage Awakening, Tamer Awakening |

## Findings about our data

They touch many classes, and some change a figure more than any mechanic does.
**Put right on 2026-12-26**, all seven rows: the causes and what is left are in
[`game-files/fixed-damage.md`](game-files/fixed-damage.md). The figures called "ours" on this page, on the
pages beside it and in each `mechanics.md` are from before that.

| what | example | specs seen |
|---|---|---|
| A skill that points at its other form as its `top` in `skill-classes.json` is dropped from the skill list as a lower rank | 6992 of Hexeblood; 9522 of Wukong | Drakania Awakening, Wukong |
| A flow whose tooltip gives its damage as a multiple of another skill's has no time or counts 0 | 7341 Flow: Foxflare Encore, 18 575% in the sheet | 28 specs |
| Both forms of a skill are added up where only one can come | 2182 Equilibrium Break: 43 874% for 28 446% | Witch and Wizard Awakening |
| A skill counts far above its tooltip | 4978 Prime: Multiple Magic Arrows: 63 036% for a tooltip of 42 024% | Witch Succession, whose best combo is the highest of all for that reason |
| Skills with a charge or with many arrows or meteors count 0 | 4193 Prime: Razor Wind: 67 743% in the sheet | Ranger, Witch and Wizard Succession, among others |
| One hit is counted where the skill hits for seconds | 2166 Toxic Flood: 635% for 14 605% | Witch and Wizard Awakening |
| The first of several hits is counted, "max N hits" is not | 4909 Prime: Blooming Nether Flower: 17 676% for 85 167% | Lahn Succession, Nova Awakening, Warrior Succession |

## Review list

Rows whose reason is `not known`, or that a person should look at. The first ones matter most; the rest, with the skills below their tooltip, are in [class-mechanics-review.md](class-mechanics-review.md).

| what | why it matters |
|---|---|
| Witch and Wizard Succession: our best combos use both skills of two pairs | they can not be played; the figures of both, 131 180 and 81 456 %/s, are too high. Solved since #117 ([decision 0066](../../specs/decisions/0066-skills-that-cannot-be-learned-together.md)): the best at 16 s, with #119 too, are 83 009 and 81 129 %/s |
| Witch Succession 4978: where 63 036% comes from | the best combo of the spec, 131 180 %/s, the highest of all, rests on it |
| Tamer Awakening: the skills of the shortsword without a cooldown | our best is over 105 000 %/s, the players' combos in the same engine about 70 000 |
| Wukong and Drakania Awakening: the skills hidden by `top` | most of the damage of both is missing from the skill list |
| Lahn Succession: 4909, 4913, 4898 and 4901 count a fifth to two fifths of their tooltip | the spec has the second lowest best combo, 57 804 %/s; the lowest is Dosa Awakening, 55 049 |
| Ranger Succession: 4188, 4193 and 4196 | three of the nine skills of the players' combo count 0 |
| Nova Succession 5932 Rime Ice, Guardian Succession 5063 Black Blood Eruption | in the players' combos, without a time in ours |
| Seraph: the sheet of the class could not be downloaded | its combos come from other sources |

## Times of steps

437 steps of the sheets' combos are more than 10% apart from ours: [class-mechanics-times.md](class-mechanics-times.md).

## Questions only the game can answer

For the owner, together. Each is a short test. A question that is answered stays, so that the numbers do not change; the answers are the owner's, from the game.

1. Agent Awakening: let the awakened scythe run out. Does it fall to Lv. 2, or to nothing? **Answered**: to nothing (2026-12-26).
2. Agent Succession: count the hits of Prime: Hexround: Engage on one monster, with and without Gannicus's Gambit. **Answered**: 15 without it, 30 with it (2026-12-26).
3. Berserker Succession: does Beast Form ever end in your normal rotation? **Answered**: no test needed: it is counted as a buff of 20 s that its skills renew (2026-12-26).
4. Corsair Awakening: use No Mercy, Scallywags! once next to one monster and stand still: how many hits do the two cannoneers do? **Answered**: 12, a pair each 5 s; the others attack once, and only on the order of a skill (2026-12-26).
5. Dark Knight: does every hit of Enforcement show the mark's damage, or one for each skill? **Answered**: one skill marks, another explodes it, once (2026-12-26); by the files the mark stays 10 s and its damage comes once a swing.
6. Deadeye: does Switch 'N Load also reset the last skill when it was used some seconds before, with other skills after it? **Answered** by the files: no, only when it comes straight out of that skill (2026-12-26).
7. Dosa Awakening: does one circle generate twice? **Answered** by the files and by players (2026-12-26): once, and then it goes; a second skill at the right moment can start it again, likely by mistake of the game. Count one.
8. Dosa Succession: in a loop, does the fog stay at level 4? **Answered**: yes, and each skill that gives fog starts its 20 s again; the lower levels are much shorter (2026-12-26).
9. Drakania Awakening: use Sundering Roar in Hexeblood, switch with Legacy, and use it again: is it on cooldown? **Answered**: no, each form has its own version and its own cooldown (2026-12-26).
10. Drakania Succession: what is the largest number of ions the shard can show? **Answered**: 18 (2026-12-26).
11. Hashashin: how many levels does a Sand Twister have, and does moving all five into one place always give the highest? **Answered**: 3, and yes (2026-12-26). By the files it is also the best use of them.
12. Kunoichi Succession: use Prime: Wheel of Wrath with only one or two jutsu. Does the release come? **Answered**: no, only with all three, and it uses all three up, on cooldown too (2026-12-26).
13. Maegu Awakening: which skills put you in Spiritforged, how long does it last, and does one skill of the fans use it up? **Answered** by the files: any Emberclaw skill; no time and not used up: it lasts as long as the skills follow each other without a break (2026-12-26).
14. Maegu Awakening: how much more damage does Foxflare Cleave do while Spiritforged? **Answered** by a class sheet (2026-12-27): Cleave 1.45 times, Fleche and Ambush 1.4, Rhapsody 1.35, Encore 1.25; the other fan skills the same as before.
15. Maehwa Awakening: under General's Might, does Flow: Moonlight Dash also hit harder? **Answered** by the files: no (2026-12-26).
16. Maehwa Succession: does Red Blade ever drop in a normal rotation at a spot, or do Decapitation and Dragon Bite always keep it on? **Answered**: no test needed: it is counted as a buff of 30 s that its skills renew (2026-12-26).
17. Musa Succession: with Serene Mind on, how much less does Prime: Blooming do on cooldown than off it? **Answered**: it does 42% of its normal damage; Rising Storm: Blaze and Prime: Gale do 60% (2026-12-26).
18. Musa Succession: can two skills be used on cooldown in one Serene Mind, or does the first end it? **Answered** by the tooltip: the first ends it (2026-12-26).
19. Mystic: from no shards, how many skills does it take to have 3? **Answered** by two players (2026-12-27): three skills in a row, two right after a skill that spends. See Mystic Succession.
20. Mystic Awakening: do shards fade when you stop fighting?
21. Mystic Succession: how many Succession skills in a row until every hit gives a shard? **Answered** by the same players (2026-12-27): hits that follow a spender without a break already give one more; 2 or 3 skills fill all three.
22. Nova Awakening: from empty, how many skills fill Star's Breath, and can Accel be kept on without a break? **Narrowed** (2026-12-27): the files give the share of each hit; what is left is question 44.
23. Nova Succession: how many Thornwood Guards can be out at once, and do they all attack with each command? **Answered** by the files (2026-12-27): two, and both attack at each order.
24. Nova Succession: does Axian do damage of his own, and how much against one of your skills? **Answered** by the files (2026-12-27): yes, 868% a hit; the sheet counts 3 hits an order.
25. Ranger Awakening: after Regeneration, does the seed attack once, or with each of Wailing Wind, Elven Rage and the others? **Answered** by a class sheet (2026-12-27): the seed counts once, with Regeneration.
26. Ranger Succession: with Call of the Earth on, do your skills show more hits? Which ones? **Narrowed** (2026-12-27): no attack and no skill asks for its buff, so extra hits can only be of the helper that it calls. Low value: 60 s of cooldown.
27. Sage Awakening: which skills are visibly faster after Bolt, and does one skill use Overcharged up?
28. Scholar: does Defense Nullifying Damage +30 show as a number in the fight, and once for each hit? **Narrowed** (2026-12-27): by the files it is a fixed 30 of damage on a critical hit. It changes little, so no test is needed.
29. Seraph: the cooldown of Sacra: and Purga: Judgment of Justice. **Narrowed** (2026-12-27): by the files 9858 has no cooldown of its own but asks for 9852, so 8 s.
30. Seraph: do skills of the normal form still work during Sacramentum, and with which damage? **Answered**: yes, with their normal damage (2026-12-26). The form adds no stacking buff that we could find; the one that stacks is Unshakable Will, with or without a form.
31. Shai: after One-Two-Three (part 1) and Go!, can you use One-Two-Three again at full damage, or does it do its cooldown damage? **Narrowed** (2026-12-27): the files have a version of Go! for the use on cooldown, so the cooldown goes on. The damage of that use is still open. **Answered** by players (2026-12-27): a class sheet and a guide of 2026-09-29 do Go! three times in a row at full damage. One look in the game would confirm it.
32. Sorceress: how many Fragments make one Shard (watch the counter while using one skill)? **Answered** by the files (2026-12-27): 10.
33. Striker: what does Skull Crusher do with 2 shards against 0, on the same training dummy? **Answered** by tests of the owner (2026-12-28): Skull Crusher x1.24, its extra attack too, Rampaging Predator x1.30, Fallout x1.20.
34. Striker Awakening: how long does Echo Spirit stay?
35. Striker Succession: can Prey Hunt be kept on all the time in a normal rotation? **Answered**, if you agree (2026-12-27): yes; it lasts 30 s, and a player has the skill that starts it once in each pass.
36. Tamer Awakening: after Legendary Beast Dance: Echo, can you use Echo again without another of the 8 skills? **Answered** by the files (2026-12-27): yes, after its 5 s; Echo takes no resonance away.
37. Wizard Succession: can Lightning (S+F) be used again within its 5 s, and does that use still take 4 s off Voltaic Discharge? This was asked for Fireball and Meteor Shower; the owner could not use skills on cooldown (2026-12-26), and Fireball's tooltip has no line about it. Until the test, we take it that a use on cooldown shortens nothing.
38. Woosa Awakening: how long does a Sari Flower wait if no enemy comes, and is there a most?
39. Woosa Succession: with a storm cloud out, how much more does Sagoonja: Plum do than without?
40. Wukong: from full Do energy, how many empowered skills can you use before the Fighting Buddha state ends? **Answered**: 20 or more, and C fills half of it or more, so it can always be on (2026-12-26).

**New on 2026-12-27**, from the first pass over every class. Each is one short test on a scarecrow, with the combat analyzer.

| no. | class | what to do | what to look at | our guess | what changes |
|---|---|---|---|---|---|
| 41 | Drakania Awakening | **Answered** by a class sheet (S71, 2026-12-27): 5, as guessed. No test needed. 7040 Dragonblood Sundering Roar, once, on one scarecrow | how many hits it shows | 5 | the damage of 7040, up to 5 times |
| 42 | Woosa Succession | **Half answered** (2026-12-27): a class sheet counts all 10 hits, and official fixes of the number of hits point the same way. Open: how big a hit is (a guide of 2026-12-10, S269, says that the cloud is a summon and does little) and the second try. 7662 Prime: Quiet Waters for a cloud, then set it off; try to set it off again within 15 s | the damage of one hit of the cloud next to one hit of a skill, both critical or both normal; whether the second try gives more | in proportion to 1120%, and no | up to 11 200% for each cloud; if yes, a cloud pays again in the same combo |
| 43 | Dosa Awakening | **Answered** by players (2026-12-27): their sheet counts all 5. A test would only confirm it.  let one circle go off on one scarecrow | how many hits the circle shows | all 5 | the damage of every circle, 8 of them in a loop |
| 44 | Nova Awakening | **Mostly answered** (2026-12-27): players fill the bar with five skills and play loops that stay in Accel (S232, S250), so count it as always on. Of use only to know how it fills on one enemy.  Swooping Ring once on one enemy, then once on a pack of about 10 | how much Star's Breath each gives | the same: once a hit, not once an enemy | if 10 times, Accel is always on and only its versions count |
| 45 | Mystic and Striker | **Mostly answered**: Striker Succession x1.211 on all 3 hits (the owner's test, 2026-12-28), Mystic Succession by its tooltip. Still open: four skills that Mystic Awakening does not use.  3069 Roaring Tiger (Mystic) or 5357 Prime: Roaring Tiger (Striker Succession) with 0 shards, then with 3 | the damage of one critical hit, both times | a fifth to a third more: players say +20 and +30% for other skills | the shard version of nine or so skills. With question 33 it settles both classes |
| 46 | Corsair Awakening | **Narrowed** (2026-12-27): by a guide (S234) a new call moves the cannoneers or turns their gun.  6700 No Mercy, Scallywags!, wait 6 s, then 6700 again and stand still | how many hits the cannoneers do in all | 12 to 16: a new call only starts the time again | if 24, calling them often is worth 22 152% each time |
| 47 | Tamer, either | **Answered roughly** (2026-12-27): a class sheet has him at 4 to 5% of a combo (S71).  4486 Prime: Bolt Wave (or 1921 Allround Spinner in Awakening) with Heuklang out | the damage of one of his hits and of one of hers, both critical or both normal | his is less than a third of hers | 4000 to 9000% for each skill, or next to nothing if he uses a lower attack value |
| 48 | Mystic Succession | **Answered by the game's files**, 2026-12-29: Crouching Wolf with 3 shards becomes 2673 Flow: Prey Hunt, which asks for 3 and takes none, so 5404 right after it is strong. To confirm: fill 3 shards, then 5465 Crouching Wolf, then 5404 Prime: Roaring Tiger at once | the shards after Crouching Wolf, and the damage of one hit of 5404 | it is strong: the skills before gave more than was needed, or Crouching Wolf fills as it hits | whether Crouching Wolf costs a spender its 14 594% |
| 49 | Agent Succession | 7967 Prime: Last Words, once, on one scarecrow | how many hits it shows | 4, as the tooltip and the files; a class sheet says 3 | 10 920% each time, in every combo of the spec |
