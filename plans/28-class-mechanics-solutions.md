# Plan 28: a solution for each class's mechanics, then the shared system

Written: 2026-12-26. This plan is disposable. Durable results go to `specs/` and
`docs/research/`.
Status: accepted by the owner on 2026-12-27, with decision 0072.

Plan 25 found what each class builds up. This plan decides, class by class, how that
counts in a combo. The shared system is designed only after that, from what the
classes turned out to need (the owner, 2026-12-26). **No class mechanic is built in
this plan**; the build gets its own plan (step 4).

Read `AGENTS.md` first, then decision
[0065](../specs/decisions/0065-class-mechanics-in-a-combo.md),
[class-mechanics.md](../docs/research/class-mechanics.md), the class's own
`mechanics.md`, and [dps-method.md](../specs/dps-method.md) ("A class from the game's
files").

## Goal

1. A solution for each of the 51 specs that have a mechanic: what the app must count,
   with which values, and how we know it is right.
2. One list of what the shared system must be able to do, each line with the classes
   that need it.
3. From that list: a decision record for the shared system, and the plan to build it.

## What a solution is

One section for each spec in a new spec, `specs/class-mechanics.md` (`draft` until the
owner accepts a section; each section says whether it is accepted). Short, tables first:

| part | says |
|---|---|
| Rule | what is given, by what, for how long, what it changes, what ends it, and what happens on cooldown |
| Simplification | what we count as always on or leave out, and why that changes little |
| Values | each number and its source. Skill numbers, never names only |
| Data | what `game-skills.json` already holds, and what must be added or read from the game's files |
| At the start | what is up at the first step of a combo, and in the next pass of a loop |
| By style | whether a skill must be left out of one style (Low APM, Flow sequences), as Ghost Step is for Kunoichi Succession in Low APM: a row in the spec's table "Exceptions that hold in one style only" |
| Needs | the lines of "What the shared system must do" it uses |
| Check | a worked example by hand: a short combo with its damage before and after, and a measured figure where there is one |

**Prefer the simplest rule that gives the right figure.** Something a normal rotation
always keeps up is counted as always on, not simulated. That is the owner's answer
already for Wukong's Fighting Buddha and for the 20 s and 30 s states of Berserker
and Maehwa.

## Step 0: attack speed, on its own

The owner, 2026-12-26: the class buff's attack speed does not add to that of a skill's
buff, only the biggest counts; Black Spirit's Rage and add-ons do add. It is
[decision 0072](../specs/decisions/0072-class-buff-attack-speed-does-not-add.md)
(accepted). It needs nothing from the rest of this plan: build it first, in a pull
request of its own. Of the first six it touches Kunoichi
Succession, and Drakania Awakening once the +15% of her forms counts.

## Step 1: for each class

1. **Bring the page up to date.** Run `combo_compare.mjs` `scan` and `score` again for
   the spec: the pages were written before #118 to #128, so "what the app does today"
   and "ours" may be old. Correct those rows.
2. **Answer what is open**, in this order: the tooltip, the game's files, footage we
   have. Ask the owner only what those cannot say, as one precise test. The owner does
   not play most classes.
3. **Write the solution**, as above.
4. **Try it** on the two player combos of the page: work out the changed steps by hand
   or with a one-off script. The app's code is not changed.
5. **Add its needs** to the list in `specs/class-mechanics.md`, or reuse a line. A new line is a finding: say
   which class forced it.
6. **Show the owner** the solution in a few lines. The first six one at a time; later
   ones in groups of about five.

When both specs of a class, or two classes, have the same mechanic (Martial Spirit
Shards of Mystic and Striker, the Keepers of Witch and Wizard, Imperious Command of
Dark Knight), solve it once at the first of them and only check the other.

## Status

The first pass of the night of 2026-12-27, one row for each spec, in the order it was done. All 58
specs are through: Kunoichi Succession was solved before, 50 have a draft here, and the 7 without a
mechanic (plan 25 lists 7, not 8) still have none. Figures to put right are in
[`class-data-figures.md`](../docs/research/class-data-figures.md). "Done": a draft is in
[`specs/class-mechanics.md`](../specs/class-mechanics.md); nothing is accepted.

| spec | state | sources read | missing |
|---|---|---|---|
| Ninja Succession | done | S01, S06, S12, S14 to S17 (read before), files | the shares on cooldown of the other eight skills; the tooltip damage of 3107 Death's Descent and 3118 Ground Thrust, which count 0 in the app and are in no combo. |
| Musa Succession | done | S105, S155, owner's tests, files | the shares on cooldown of 4767 Prime: Crust Crusher and of the extra attack of 4744 Prime: Divider; the time of 1465 Blaze when it is cut. |
| Agent Awakening | done | S71, S157, S158, S159, files | whether the level goes up once for each hit or once for each skill (9164 hits twice), which only moves the start by one skill; what Piercing Round is worth, see Agent Succession. |
| Agent Succession | done | S71, S160, S161, S162, files | why a hit of the hexround was the same with and without All AP +30 in the owner's test; what Piercing Round's monster DP -25 is worth beside Death Ring's. |
| Drakania Awakening | done | S71, S145, S163, S164, files | why 7048 counts twice the damage of the sheet; how many hits of 7040 reach one enemy (question 41). |
| Witch Awakening | done | S71, S166, S167, S168, files | how often a Keeper's own attacks come: 2206 with each Voltaic Pulse by the sheet, the others unknown. |
| Maegu Succession | done | S71, S169, files | nothing for the mechanic. |
| Guardian Awakening | done | S112, S113, S170, files | nothing for the mechanic. 5174 Flow: Suppress after 5164 Searing Fang is a way our data does not have (combo A). |
| Guardian Succession | done | S71, S146, S171, files | the time and the damage of 5063 Flow: Black Blood Eruption; 5204 counts 22 112% of 34 384%. |
| Seraph Ascension | done | S71 (closed), S140, S141, S172, S173, S174, files | nothing that keeps it from being built. The owner can still try whether 9858 comes again before 8 s (question 29). |
| Berserker Succession | done | S71, S175, S176, S177, files | why the app counts 113 225% for 5432 Prime: Raging Thunder, eight times its tooltip (14 259%): the rows of the sheet should be compared first. The reset of 5441 was not found in the files. |
| Woosa Succession | done | S71, S178, S179, S180, files | how many of the 10 hits of a cloud and of the 7 of Cloudrise land on one enemy, and whether a cloud can be set off more than once in its 15 s (question 42). |
| Dosa Awakening | done | S71, S154, S181, S182, files | how many of the 5 hits of a circle land on one enemy (question 43); how many of the 14 circles of combo A are second attacks. |
| Dark Knight Succession | done | S71, S108, S183, S184, S185, files | nothing for the mechanic. The time of 2274 Succession: Flow: Ravage Rake. |
| Witch Succession | done | S71, S186, S187, files | nothing for the mechanic. The damage of 4989 Meteor Shower: Focus and 4950 Blizzard: Storm (the app counts 0), and the time of 4964. |
| Woosa Awakening | done | S71, S188, files | how many hits of a flower land on one enemy (the sheet counts all), and how long a flower waits with no enemy (question of plan 25). |
| Nova Awakening | done | S71, S189, files | whether a hit on 10 enemies gives Star's Breath once or 10 times. It decides whether Accel is always on (question 44). |
| Sage Awakening | done | S120, S152, S190, files | how much faster a skill is after Bolt or Lightning Surge: the files show no number for it and no source gives one (old question 27). |
| Wizard Succession | done | S71, S191, S192, files | nothing. |
| Warrior Awakening | done | S134, S135, S193, files | nothing that changes damage. 1755 and 1768 count twice their tooltip in the app (20 172 for 10 086%, 20 356 for 10 178%): to check. |
| Sorceress Succession | done | files, S194 | the damage of 4603 and 4840 with a shard. In our data 4604, 4840 and 1209 have no time or count nothing, and 4579, 4593, 4576, 4572 and 1356 differ from their tooltip: to check. |
| Dark Knight Awakening | done | files, S196 | nothing that changes damage. 2394 counts 26 674% for a tooltip of 14 122% in the app: to check. |
| Deadeye | done | files, S197 | how much magic Overcharge needs (its tooltip gives no number), and which ammo each figure of our data is for: 63 096% against 10 033% for Bulletstorm shows that lines of several versions are added together. |
| Shai | done | files, S121, S199 | the damage of a use of One-Two-Three on cooldown (question 31), and times for 3859 and 4204 in our data. The leaf stacks were not found in our data of the class: which skill Space is there is unverified. |
| Sorceress Awakening | done | files, S201, S122 | how much 1806 gains from a shard. In our data 1796 counts 18 040% of 49 861%, 1810 106 554% for 71 036%, and 2869 24 750% for 4950%: to check. |
| Maegu Awakening | done | files, S204, the sheet | the factors, by a test (question 14). In our data 7340, 7365 and 7388 count 3 times their tooltip: to check. |
| Dosa Succession | done | the owner, files, S109 | nothing that changes damage in a loop. |
| Berserker Awakening | done | files, S139 | nothing. Combo A has two steps that the app does not let follow (1849 after 1829, 1848 after 2739). |
| Scholar | done | files, S208 | nothing that changes a combo. |
| Archer | done | files, S111 | nothing that changes a normal combo. |
| Ninja Awakening | done | files, S212 | the combo of the video of 2026-09-17, in frames. 2094 counts 25 304% in the app, which is the charged line without its second part (40 454% by the tooltip). |
| Warrior Succession | done | files, S213 | nothing. |
| Corsair Awakening | done | the owner, files, S214 | whether calling the Duo again starts its 6 shots again (question 46). 6695 counts 19 394% of 45 256% in our data. |
| Sage Succession | done | files, S215 | whether Form Recall is used many times in its 5 s; the guide S215 does not do it. |
| Maehwa Awakening | done | files, S143 | nothing. The page says that 2063 counts 0; it counts 36 492% now, the charged line. |
| Tamer Awakening | done | files, S129 | what Heuklang's 933% is worth against her own figures: the attack value of a helper is not in what we read (question 47). |
| Nova Succession | done | files, the sheet, S200, S222 | whether all 3 hits of Axian land on one enemy, and the combo of S222 in frames. The combos of S200 are in console keys, not matched to numbers. 5932 has no time in our data. |
| Tamer Succession | done | files, S216 | what Heuklang's 1219% is worth (question 47). |
| Mystic Awakening | done | files, S195, S224 | what 2671, 3069, 3057 and 3058 do with 3 shards (question 45). 2672 has no time in our data. |
| Lahn Awakening | done | files, S226 | nothing: still no mechanic. |
| Lahn Succession | done | files, S114 | nothing: still no mechanic. F is left after its first kick, which decision 0067 covers. |
| Musa Awakening | done | files, S227 | nothing: still no mechanic. |
| Kunoichi Awakening | done | the owner, files, S228 | nothing: still no mechanic. |
| Valkyrie Awakening | done | files, S229 | nothing: still no mechanic. |
| Valkyrie Succession | done | files, S132, S133 | nothing: still no mechanic. In our data 4220 counts 27 868% for a tooltip of 23 649%, and 4226 38 880% for 46 670%: to check. |
| Corsair Succession | done | files, S230, S153 | nothing: still no mechanic. That 6700 and 6731 call helpers is not settled: neither guide uses them for that. |
| Ranger Awakening | done | files, S198 | whether the seed attacks once or with each of the 6 skills (question 25), and how long it waits. |
| Wizard Awakening | done | files, S202 | nothing. |
| Drakania Succession | done | files, the owner, S209, S210 | a combo of 2026 by name: both videos have no text. 6978 has no time in our data. |
| Hashashin Awakening | done | the owner, files, S207 | nothing to ask. 5598 counts 9600% in the app (one small twister, 12 hits) for 22 080%. |
| Hashashin Succession | done | the owner, files, S217 | nothing to ask. |
| Wukong | done | the owner, files, S206 | which final versions exclude each other. Our best combo mixes rank III and final versions, which one player cannot have. |
| Mystic Succession | done | files, S211, S219, S220, S221 | the pieces of each skill, one by one; and whether Crouching Wolf leaves enough for the next spender (question 48). |
| Striker Succession | done | files, S205 | what Roaring Tiger gains with 3 shards (question 45). 5368 has no time in our data. |
| Striker Awakening | partly | files, S125, S203, S223 | how much a shard adds (question 33), and how long Echo Spirit stays (question 34). 2481 has no time in our data. |
| Maehwa Succession | done | the owner, files, S142 | the damage of the second set of attacks for each skill, line by line; the sheet has it in its "Red" rows, whose sums are not always a whole number of hits. |
| Ranger Succession | done | files, the sheet, S218 | what the helper of Call of the Earth does (question 26, narrowed): 60 s of cooldown, so little. |

## The first six

The owner's order. "Known" is from the pages and from `game-skills.json`, client 3561.

### 1. Kunoichi Succession

Solved, and accepted by the owner on 2026-12-27: [`specs/class-mechanics.md`](../specs/class-mechanics.md#kunoichi-succession).
The client has the release as pieces of its own. That may hold for other classes: look there first.

| | |
|---|---|
| Known | Everything about the jutsu, tested by the owner, on cooldown too: **no more tests are needed**. Three marks of 30 s (groups 690, 691, 692), given by a use off cooldown, no hit needed. 4663 and 4664 ask for all three, do their release damage in place of the plain one, and end all three, on cooldown too |
| | the release takes exactly the time of the plain attack (the owner, 2026-12-27; known from play, not measured). So only the damage changes: 4032% and 10478% in place of 3368% twice for 4664, 7484% in place of 5152% for 4663 |
| In the data | the marks (buffs of type 34) and what asks for them (type 16). The release percentages are in `damage`, but no attack of a piece has them |
| To solve | how the data says it: the release percentages on the attacks of the plain way |
| | the rule for use on cooldown: 4664 with the jutsu loses nothing on it. The shares of 6 other skills are measured, none worth it |
| | 3114 Heart Aiming needs Concealment: the app lets it come after a wait without it |
| | 4662 left with 0 hits by Ghost Step (920) still gives Spirit, but 920 has no start in the data |
| Check | 4664 with three jutsu: 29 020% off and on cooldown (13 472% now); used on cooldown without them: 6 194% |

### 2. Ninja Succession

Probably nothing to build.

| | |
|---|---|
| Known | the poison is a fixed 420 damage, and Concealment gives no damage |
| To solve | confirm it. The page was written when the app scored Ninja from footage; since decision 0071 it uses the game's files, so its skills were never scanned like those of the other classes. A scan on 2026-12-26 shows three with a gap: 3107 and 3118 count 0, and 3102 counts one of its directions |
| | whether Heart Aiming needs Concealment here too, as for Kunoichi |
| | Fox Claw on cooldown has a known figure (9396%); it uses the same need as Kunoichi's |
| Check | the figures of C1 do not change |

### 3. Musa Succession

| | |
|---|---|
| Known | Serene Mind: 7 s, given by hits of 17 skills off cooldown. It lets one of four skills be used on cooldown, and that use ends it. Measured: Blooming 42%, Blaze and Gale 60%. Others go on cooldown without it: Cyclone Slash 58.5%, Divider 45%, Carver 40%, Rising Storm 34% |
| | Carver does 2 more hits of 3196% whenever Carver: Typhoon (1278) is ready; that has its own 8 s, against 6 s for Carver |
| | a use on cooldown does not start the cooldown again (the owner, 2026-12-26): the next full use comes when it would have come without it |
| In the data | 1278 is marked `part_of`. Neither Serene Mind nor any share on cooldown is there |
| To solve | the list of the 17 skills by number, and which hit gives the buff |
| | Prime: Dragon Bite, which gives Serene Mind, counts 6106% of 12 090%: see why |
| Check | Carver 12 452% then 6060% when used again within 8 s; Blooming on cooldown 10 276% |

### 4. Agent Awakening

| | |
|---|---|
| Known | Soul Snatch: each hit of a snatching skill raises the scythe by one level, to 2 (20 s), then awakened (30 s); when that ends it falls to nothing. 9138 awakens it at once |
| | Blink (9966, 14 s) repeats the damage of Grim Reaper's Judgment (9164): 65 248% for the pair |
| In the data | the marks of 9138 and 9141, not those of the snatching skills. 9139 To the Gallows counts 0, though its plain attack is 1502% x2. 9167 Wraithfire always counts its full 37 228%, the Realm of the Dead with it. 9966 has no start |
| To solve | **9138 is also the class buff toggle.** With the toggle on, is the scythe awakened for the whole combo? A first proposal: yes |
| | the damage, and the time, of 9139, 9144 and 9167 with and without the awakened scythe |
| | how Blink is a step: its time, and that it only follows 9164 |
| | 9141 March of the Dead is ready again when the scythe awakens: worth counting, or too rare in 40 s? |
| | Piercing or Explosive Round: see Agent Succession |
| Check | combo A of the page, "Awakened Scythe active": 281 893% base by the player's sheet |

### 5. Agent Succession

| | |
|---|---|
| Known | Hexround: Engage (9967) does 15 hits, and 30 while Gannicus's Gambit is on (the owner's test). The app counts the 15 since #118 |
| | **Gannicus's Gambit (9968) is the class buff toggle**, so the 30 hits follow from the toggle |
| In the data | the hexround's extra attacks: their damage lines are in the skills (Mozambique Drill, Run 'N Gun), and the moments are in the pieces (`passive_hits` of 9985, `calls`). The app counts them always |
| To solve | whether those extra attacks need the hexround of 9967 to be out, or always come. If they need it: how long it stays |
| | Piercing or Explosive Round. The generator can already hold such a pick (decision 0066), and a pick then has to change damage: Piercing gives monster DP −25 for 10 s on hits of four skills, Explosive skill damage +10% on two. The data has the −25 on those skills (group 2069) but not as something that counts. Death Ring gives the same debuff to everyone, so Piercing may add little beside it |
| | what an owner's test showed and nobody explained: a hit did the same damage with and without the buff, though it gives All AP +30 |
| Check | 9967: 27 270% without the toggle, 54 540% with it |

### 6. Drakania Awakening

| | |
|---|---|
| Known | two forms. Some skills work in one only, some switch to one by themselves, and 7048 Legacy switches from within a skill. Seven skills have a version for each form with its own cooldown |
| | in either form: All AP +18, attack speed +15% (tooltip of 7048) |
| In the data | the form is in the texts of `keys` ("in Hexeblood", "Switch to Dragonblood when performed"). The buff of the forms is not counted. Both versions are in the skill list since #118 |
| To solve | for each skill, by number: the form it asks for and the form it leaves her in, from the keys and checked in the files (groups 2314, 2315, 2322) |
| | how long the forms' buff lasts. A combo is always in one form, so a first proposal is: always on |
| | which form a combo starts in: a first proposal is the one its first skill needs |
| | a skill in the wrong form: a break in Checks, as "cannot follow" is |
| | 7034 cannot follow 7040 in our data, though the tooltip says to hold F; 7048 counts twice the damage of the sheet (10 238% for 5119%) |
| Check | the three player combos play in the order of their forms, and a combo that breaks the forms is refused |

## The rest, by popularity

Share of logged grinding sessions on
[Garmoth](https://garmoth.com/grind-tracker/class-popularity) (S44), the last four full
weeks, 101 712 sessions, read 2026-12-26. It counts players who log their sessions there,
not all players.

| no. | spec | share | mechanics | how hard, by plan 25 |
|---|---|---|---|---|
| 7 | [Witch Awakening](../docs/research/witch-awakening/mechanics.md) | 8.69% | Keepers Gorr and Tett (choice) | `shared` |
| 8 | [Maegu Succession](../docs/research/maegu-succession/mechanics.md) | 7.95% | Illusory double (state) | `none` |
| 9 | [Guardian Awakening](../docs/research/guardian-awakening/mechanics.md) | 6.82% | Flame of the Calling (state) | `none` |
| 10 | [Guardian Succession](../docs/research/guardian-succession/mechanics.md) | 3.86% | Flame of the Calling (state) | `none` |
| 11 | [Seraph Ascension](../docs/research/seraph-ascension/mechanics.md) | 3.77% | Sacramentum and Purgatum (form); Unshakable Will (state); Sacra: Proclamatio (state); Focus: Crossing Slash (choice) | `own` |
| 12 | [Berserker Succession](../docs/research/berserker-succession/mechanics.md) | 3.51% | Bestial Rage (state); Prime: Berserk Form (state); Lava Piercer reset (cooldown) | `shared` |
| 13 | [Woosa Succession](../docs/research/woosa-succession/mechanics.md) | 3.32% | Storm Clouds (state); Cloud of Cloudrise (state); Rain's Thirst (state) | `own` |
| 14 | [Dosa Awakening](../docs/research/dosa-awakening/mechanics.md) | 3.10% | Elemental Circles (state) | `own` |
| 15 | [Dark Knight Succession](../docs/research/dark-knight-succession/mechanics.md) | 2.75% | Imperious Command (mark) | `shared` |
| 16 | [Witch Succession](../docs/research/witch-succession/mechanics.md) | 2.27% | Elemental arrows (state); Elemental Flow (cooldown); One Prime of each pair (choice) | `shared` |
| 17 | [Woosa Awakening](../docs/research/woosa-awakening/mechanics.md) | 2.17% | Sari Flowers (mark); Second Perilous Waltz (cooldown) | `own` |
| 18 | [Nova Awakening](../docs/research/nova-awakening/mechanics.md) | 1.62% | Accel (form); Stars (state); Lunge resets two skills (cooldown) | `shared` |
| 19 | [Sage Awakening](../docs/research/sage-awakening/mechanics.md) | 1.57% | Overcharged (state); Reset (cooldown) | `own` |
| 20 | [Wizard Succession](../docs/research/wizard-succession/mechanics.md) | 1.52% | Quickened Spell (cooldown); One Prime of each pair (choice) | `own` |
| 21 | [Warrior Awakening](../docs/research/warrior-awakening/mechanics.md) | 1.41% | Burning Moxie (state); Executioner (state) | `none` |
| 22 | [Sorceress Succession](../docs/research/sorceress-succession/mechanics.md) | 1.40% | Fragments and Shards of Darkness (state); Grim Reaper / Abyssal Vanguard (state); Sinister Omen called sooner (cooldown) | `shared` |
| 23 | [Mystic Awakening](../docs/research/mystic-awakening/mechanics.md) | 1.34% | Martial Spirit Shards (state); Prey Hunt (state) | `shared` |
| 24 | [Dark Knight Awakening](../docs/research/dark-knight-awakening/mechanics.md) | 1.31% | Imperious Command (mark) | `shared` |
| 25 | [Deadeye Ascension](../docs/research/deadeye-ascension/mechanics.md) | 1.30% | Regular Ammo or Marni Rounds (toggle); Reset by Switch 'N Load (cooldown); Gunslinger's Standoff (state); Overcharge (state) | `own` |
| 26 | [Ranger Awakening](../docs/research/ranger-awakening/mechanics.md) | 1.28% | Seed of Nature (mark) | `shared` |
| 27 | [Shai Talent](../docs/research/shai-talent/mechanics.md) | 1.13% | We're Gonna Win! (toggle); Go! repeats One-Two-Three (cooldown) | `shared` |
| 28 | [Nova Succession](../docs/research/nova-succession/mechanics.md) | 1.03% | Thornwood Guard (state); Axian (state); Quoratum's Protection with guards (state) | `shared` |
| 29 | [Sorceress Awakening](../docs/research/sorceress-awakening/mechanics.md) | 0.99% | Fragments and Shards of Darkness (state); Grim Reaper (state); Blades of Darkness (state); Nightmare and Requiem (state); Sinister Omen called sooner (cooldown) | `shared` |
| 30 | [Wizard Awakening](../docs/research/wizard-awakening/mechanics.md) | 0.81% | Keepers Marg and Arne (choice) | `shared` |
| 31 | [Striker Awakening](../docs/research/striker-awakening/mechanics.md) | 0.78% | Martial Spirit Shards (state); Prey Hunt (state); Echo Spirit (state) | `shared` |
| 32 | [Maegu Awakening](../docs/research/maegu-awakening/mechanics.md) | 0.78% | Spiritforged (state); Twirling Crane (state); Foxspirit Conduit (state) | `shared` |
| 33 | [Striker Succession](../docs/research/striker-succession/mechanics.md) | 0.73% | Martial Spirit Shards (state); Prey Hunt (state); Prime: Discharge Energy (cooldown) | `shared` |
| 34 | [Wukong Ascension](../docs/research/wukong-ascension/mechanics.md) | 0.73% | Fighting Buddha (form); Final version of a skill (choice); Wukong's Hair (state); Gourd after another skill (state) | `shared` |
| 35 | [Dosa Succession](../docs/research/dosa-succession/mechanics.md) | 0.70% | Fog (state); Warriors of Fog (state) | `shared` |
| 36 | [Hashashin Awakening](../docs/research/hashashin-awakening/mechanics.md) | 0.69% | Sand Twisters (state); Way of Aal (cooldown); Arid Assault takes the AP away (toggle) | `own` |
| 37 | [Berserker Awakening](../docs/research/berserker-awakening/mechanics.md) | 0.68% | Titan Syndrome (state) | `none` |
| 38 | [Scholar Ascension](../docs/research/scholar-ascension/mechanics.md) | 0.66% | Alchemic circle (state); Two weapons (form) | `none` |
| 39 | [Drakania Succession](../docs/research/drakania-succession/mechanics.md) | 0.60% | Stored ions (state) | `shared` |
| 40 | [Mystic Succession](../docs/research/mystic-succession/mechanics.md) | 0.54% | Martial Spirit Shards (state) | `shared` |
| 41 | [Archer Ascension](../docs/research/archer-ascension/mechanics.md) | 0.53% | Watcher (state); Breath of the Spirit (choice) | `none` |
| 42 | [Ninja Awakening](../docs/research/ninja-awakening/mechanics.md) | 0.51% | Asura (state); Stances (form) | `none` |
| 43 | [Warrior Succession](../docs/research/warrior-succession/mechanics.md) | 0.51% | Warrior's Spirit (cooldown) | `none` |
| 44 | [Maehwa Succession](../docs/research/maehwa-succession/mechanics.md) | 0.49% | Red Petals and Red Blade (state); Tiger Blade (state); Prime: Blade of Maehwa (state); Maehwa's Will (cooldown) | `shared` |
| 45 | [Corsair Awakening](../docs/research/corsair-awakening/mechanics.md) | 0.45% | Scallywags (state); Secret weapon (toggle) | `shared` |
| 46 | [Sage Succession](../docs/research/sage-succession/mechanics.md) | 0.40% | Overdrive (state); Overdrive shortens Reset (cooldown); Dimensional Power (state) | `none` |
| 47 | [Maehwa Awakening](../docs/research/maehwa-awakening/mechanics.md) | 0.35% | General's Might (state) | `none` |
| 48 | [Tamer Awakening](../docs/research/tamer-awakening/mechanics.md) | 0.30% | Resonance (state); Heuklang (state) | `own` |
| 49 | [Tamer Succession](../docs/research/tamer-succession/mechanics.md) | 0.25% | Heuklang (state) | `shared` |
| 50 | [Hashashin Succession](../docs/research/hashashin-succession/mechanics.md) | 0.25% | Sand Twisters (state); Way of Aal (cooldown); Arid Assault takes the AP away (toggle) | `own` |
| 51 | [Ranger Succession](../docs/research/ranger-succession/mechanics.md) | 0.18% | Spirit Arrows (cooldown); Spiritual Enhancement (state) | `shared` |

Not here, because plan 25 found no mechanic: Lahn (both), Musa Awakening, Kunoichi
Awakening, Valkyrie (both), Corsair Succession. They still take part in needs that are
not about a mechanic, such as use on cooldown.

Those marked `none` should take minutes: confirm that nothing, or "always on", is
enough, and write that down.

**Checkpoint after no. 16** (Witch Succession): the specs up to there, with the seven that need
nothing, are about 70% of the sessions. Tell the owner which needs were new in the last five
classes. If none were, the owner may choose to start the shared system then, with the rest
solved beside it. Otherwise go on.

## What the shared system must do

The list is in [`specs/class-mechanics.md`](../specs/class-mechanics.md), "What the shared
system must do": the specs may not point at a plan. It began as a guess from the first six;
each class solved in step 1 confirms its lines there or adds one.

## Step 2: keep the list true

After each group of classes, read the list again as a whole: join lines that are the
same thing, and drop those nobody needs any more.

## Step 3: the shared system

1. A decision record: what the main engine does for every class, what a class gives as
   data, and what still needs code of its own. It checks points 2 and 3 of decision 0065
   against the list.
2. For each solution: does the system hold it? A class it does not hold is named.

## Step 4: the plan to build it

A plan of its own, in small parts: the data, the scoring, the checks, then the search,
then what the user sees. The first class to build is Kunoichi Succession: nearly
everything about it was tested in the game.

## Done when

| check | pass |
|---|---|
| every spec of the 51 has a section in `specs/class-mechanics.md` | accepted by the owner |
| every section has a worked example | worked out by hand, or with a script it names |
| every line of the needs list | names at least one spec, and every need of a section is on it |
| the shared system | holds each solution, or says which not and why |

## Watch out for

- **The update of 2026-12-31** changes a few classes. A class it changes is checked again
  before its section is accepted.
- Never write a player's combo into a `combos.json` (plan 25).
- A solution is a decision, so it goes in `specs/`; what was found goes on the class's page.
- Work on a branch and worktree of its own, one for each group of classes.
