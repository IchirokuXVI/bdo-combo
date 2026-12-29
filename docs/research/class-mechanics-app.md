# What the app can count of each class's mechanic

Checked: 2026-12-27, with the app's code of that day (`src/data/dpsMethod.ts`, `gameMethod.ts`, `comboSearch.ts`).
For the 27 specs whose mechanic was not clear enough to build, in the order of how much they are played. The other specs were ready
after the second look: their drafts are in [`specs/class-mechanics.md`](../../specs/class-mechanics.md), which also has the list of needs (N1 to N21).

**Today the generator and the builder can count:** cooldowns, the ways from one skill into another, leaving a skill after some of its hits,
what can start a combo or follow a wait, skills that share their keys, movement skills as steps,
buffs and debuffs with a time, passives, the class buff and Black Spirit's Rage as switches, add-ons, zones, and skills that cannot be learned
together. The builder uses the same method, so what the generator cannot count, the builder counts wrong too.

**Both can since 2026-12-28:** remember a state, a mark or a counter from one step to the next, use a skill on cooldown, and take another version of
a skill because of a state ([decision 0081](../../specs/decisions/0081-what-a-class-builds-up.md)). A class needs its values for it; the rows below say which have them.

"Can the app?": **yes** = right today; **partly** = the combo can be made, with a wrong figure; **no** = it cannot be made.

| spec | mechanic | can the app? | what is missing | what was found about it |
|---|---|---|---|---|
| Ninja Succession | poison of 4693, Concealment | yes | nothing: neither changes a combo | a fixed 420 damage |
|  | Fox Claw again on cooldown | yes, since 2026-12-28 | nothing | 60% of its second attack, 9 396% (S71). Nothing for the other eight |
| Musa Succession | Serene Mind | yes, since 2026-12-28 | nothing | what gives it and what uses it up is known (files, owner) |
|  | uses on cooldown | yes, since 2026-12-28 | nothing | shares of 7 skills measured by the owner; 4767 not known, not worth a test |
|  | Carver: Typhoon comes by itself every 8 s | yes, since 2026-12-28 | nothing | 2 x 3196%, every 8 s |
| Agent Succession | Hexround: 15 hits, 30 with the class buff | yes, since 2026-12-28 | nothing | 27 270% or 54 540% (owner) |
|  | Piercing or Explosive Round | yes, since 2026-12-28 | nothing; how much stronger the explosion of 7984 gets is not known | with Piercing Round the best combo of 10 s does 3.1% more than with neither (`computed` with the generator of the app): its debuff comes earlier than that of Death Ring |
|  | Mozambique Drill again on cooldown | yes, since 2026-12-28 | nothing | 11 167% (S71) |
| Drakania Awakening | two forms with their own skills | yes, since 2026-12-28 | nothing | each skill's form and what switches it (files), confirmed by every guide |
|  | second attack of 7013 and 7035 | yes, since 2026-12-28 | nothing | F held or pressed; 29 328% and 17 148% |
|  | 6992 entered at its third attack | yes | nothing | after 7017, 7019, 7009 and 7045, and at its fourth after 6999, 7002 and 7014, as the files have it. No known combo uses it |
| Berserker Succession | Bestial Rage | yes, since 2026-12-28 | nothing | given again every 13 to 20 s |
|  | Tackling Rock twice in a row | yes, since 2026-12-28 | nothing | the second use has its full damage (files, S71): 25 160% in 31 frames |
|  | Lava Piercer's reset | no | nothing: 212% | only a way to move |
| Woosa Succession | Storm Clouds of 7662 | no, and Checks says so | how many hits land (question 42) | 10 hits of 1120%, 15 s, one a place (files, S231, S71) |
|  | Cloud of Cloudrise | yes, since 2026-12-28 | nothing | 36 414%, while she already does the next skill |
|  | Wingbeat's second attack | yes, since 2026-12-28 | nothing | 32 542% with SPACE |
|  | Rain's Thirst | no | nothing: it depends on damage taken | 33% of it comes back, 12 s |
| Dosa Awakening | Elemental Circles | yes, since 2026-12-28 | nothing | 5 hits of 1945%, 10 s, two at most; one attack each (files, S71) |
|  | a second attack of the same circle | no | nothing: leave it out | strict timing, perhaps a fault of the game; players count 6 in 14 |
|  | All AP +22 after an element skill | partly | the buff in our data | 5 s, renewed by each skill |
| Woosa Awakening | Flowers that attack later | yes, since 2026-12-28 | nothing | their damage can be a fixed part of the skill that plants them: 20% of combo A |
|  | Extra flowers of 7692 | yes, since 2026-12-28 | nothing | 1537% x4 more with 4 skills off cooldown |
|  | Second use of 7687 within 10 s | yes, since 2026-12-28 | nothing | 3114% x2 |
|  | Flowers planted before the pull | no | nothing: they count once | leave out of a loop |
| Nova Awakening | Accel: 7 skills change to another version | yes, since 2026-12-28 | nothing | both versions' damage (S71) |
|  | Star's Breath fills the bar | no | N3, only if Accel is not counted as always on | each skill's gain (S231). Two skills and Fuse Gravity bring back most of it |
|  | All AP +40 of En Garde | partly | N6 | 30 s of 30 |
|  | Lunge on cooldown | yes, since 2026-12-28 | nothing | 40% (S71) |
| Sage Awakening | Overcharged | partly | the time of a step after Bolt | it changes no damage; one skill uses it up (S253) |
|  | Bolt and two attacks on cooldown | yes, since 2026-12-28 | nothing | 60 and 70% (S71). The last attack of 6323 is one of two, never both |
|  | Two buffs of the same kind | yes | nothing: the app counts the highest one (`ofSkills` in `dpsMethod.ts`) | S71 counts the highest too |
| Sorceress Succession | Shards that make a skill stronger | yes, since 2026-12-28, but for 4603 | N2, N3 only for an exact count | x1.4 on four skills (S71), and a normal rotation never runs out |
|  | Second attacks of 4579, 4593, 4582 | 4582, since 2026-12-28 | the fifth hit of 4593 and the second attack of 4579 are not read | 29 516, 48 840 and 40 176% |
|  | Entering a skill at its last hit | yes | nothing | Turn-back Slash after Shadow Ignition or Crow Flare, Claws after Midnight Stinger, as in combo D: the files give the start |
| Mystic Awakening | Shards: 2802, 2790 and 2786 | yes, counted since 2026-12-29 | nothing | the fragments of each hit, from the game's files |
|  | Crouching Wolf needs 3 shards for its speed buff | no | N2, N3, or count it as always so | 30 s, once in each pass (S232, S255, S256) |
|  | Four skills stronger with 3 shards | no | N2 | amount not known; not in any combo read |
| Deadeye | Two ammunitions | yes, since 2026-12-28 | nothing | each skill's two lines (S71, S231) |
|  | Switch 'N Load makes the last skill ready again | yes, since 2026-12-28 | nothing | which seven skills, and that it must come straight after |
| Ranger Awakening | The seed of Regeneration | yes | nothing | counted with the skill, as players do |
|  | Breezy Blade and two others on cooldown | yes, since 2026-12-28 | nothing | 80% for one, "no loss" for two (S71) |
| Shai | One-Two-Three again before its cooldown ends | yes, since 2026-12-28 | nothing | three in a row at full damage (S71, S258) |
|  | AP buff of songs over that of leaves | yes | nothing: the app counts the highest one | S259 |
| Nova Succession | Guards and Axian attack with her | yes, since 2026-12-28 | a test: the tooltip and S71 give other numbers of hits | always out |
| Sorceress Awakening | Shards for one more charge or spin | partly | the stronger line in the data; N2, N3 only for an exact count | 49 861% for 1796, 38 262% for 1804 |
|  | Ghosts of Blade of Darkness | partly | their real number of hits | a tenth of the tooltip by the sheet: about 5100% |
| Striker Awakening | Shards make three skills stronger | yes, counted since 2026-12-29 | nothing: the fill is by the game's files | Skull Crusher x1.24, Rampaging Predator x1.30, Fallout x1.20, measured by the owner (2026-12-28) |
|  | Prey Hunt | yes, since 2026-12-28 | nothing | the stronger version of four skills (files) |
|  | Echo Spirit's extra hits | partly | N7 | hits known, its time not (question 34) |
| Maegu Awakening | Spiritforging: another version after some skills | yes, since 2026-12-28 | nothing | factors of 5 skills (S71) |
|  | Three skills on cooldown | yes, since 2026-12-28 | nothing | 50% (S71) |
|  | Fleche after Torrent or Hazy Path | no | a third of the damage for that pair | S71; a fault that may be put right |
| Striker Succession | Roaring Tiger and Savage Fang with shards | yes, counted since 2026-12-29 | nothing: the fill is by the game's files | Roaring Tiger x1.211 on all 3 hits, measured by the owner (2026-12-28); Savage Fang x1.3 on the first attacks (S71) |
|  | Prey Hunt | yes, since 2026-12-28 | nothing | counted for two of three skills already |
| Wukong | Fighting Buddha | yes, since 2026-12-28 | nothing | always on; a combo may not use up the Do energy; 12 empowered skills use what one C in a combo gives back |
|  | Final version in place of rank III | yes, since 2026-12-28 | nothing | 15 skills with the same keys (tooltips) |
|  | The gourd out of another skill | yes | nothing: it has a start of its own | 3 hits, not 5 |
| Drakania Succession | Ions | yes, since 2026-12-28 | nothing | who gives and who takes (tooltips, S71); only on hit (S260) |
|  | Two waves or one | no | N7, by the counter | S260 |
| Mystic Succession | Shards: a spender is strong only when they are full | yes, since 2026-12-28; the fragments of each hit since 2026-12-29 | nothing | both lines of each spender, and what each hit gives, alone and in a row |
|  | Entering a skill at its last hits | yes | nothing | Fist Fury after Roaring Tiger, as in combo D: the files give the start |
| Maehwa Succession | Red Blade | yes, since 2026-12-28 | nothing | damage (S71) of the five skills; times in the files |
|  | Four skills on cooldown | yes, since 2026-12-28 | nothing | 30 to 47% (S71) |
| Corsair Awakening | Helpers that attack once | yes, since 2026-12-28 | nothing | 3924 or 5264% (tooltips, S71) |
|  | Cannoneer Duo | yes, since 2026-12-28 | nothing | 22 152% in about 25 s for one call |
|  | Secret weapon, one kind at a time | no | N7, or an average | S267 |
|  | Pirate's Life on cooldown (Awakening only, decision 0088) | yes, since 2026-12-28 | nothing | 30% (S71) |
| Tamer Awakening | The beast's resonance | yes | nothing | always the Dragon |
|  | Heuklang attacks with her | yes, since 2026-12-28 | nothing: every hit of the tooltip counts | about 2.5% of a combo |
|  | Echo twice | no | a test: the 32 302% are the lines of two beasts, not two uses | the files have no second use of it that is not one on cooldown |
| Tamer Succession | Heuklang attacks with her | no | a test: how many of his hits land | 4.3% of a combo (S71); every hit of the tooltip would be 28% |
|  | Upward Claw from its second attack | yes | nothing | after Lightning of Earth, as in combos A, B and C: 13 420% |
|  | Jolt Wave on cooldown | yes, since 2026-12-28 | nothing | 55% (S71) |

## What is missing, the most asked for first

Counted on 2026-12-27, before plan 30 was built: 27 specs, 71 mechanics. 6 are right today, 26 give a combo with a wrong figure, 39 cannot be counted.
The size is our own estimate from the figures on each class's page (`computed`), not a measurement.

**Only data is missing.** No new part of the app is needed: the line of the tooltip or the helper's hits become a fixed part of the skill.

| what | specs | size |
|---|---|---|
| second attacks that ask for a key more | Drakania A, Woosa S, Sorceress S, Nova A, Sage A, Nova S, Striker A, Striker S, Maehwa S, Corsair A, Tamer A, and others in [class-data-figures.md](class-data-figures.md) | a skill up to 2 to 3 times stronger |
| helpers that attack with her | Tamer S. Nova S, Corsair A and Tamer A are built | 4% of a combo |
| shards that are always there | Sorceress A, Striker S. Sorceress S and Mystic A are built | 4263 to 31 821% each time |
| Go! of Shai | Shai: built | more than half of a combo |

**A new part of the app is needed**, the most asked for first:

| need | what the app must learn | specs | what is known | what is not |
|---|---|---|---|---|
| N7 | another version of a skill in a state | Striker A, Striker S, Wukong, Drakania S, Maehwa S, Corsair A | both versions. For Striker S, Wukong and Maehwa S the state can count as always on: then it is only data | nothing |
| N4 | a use on cooldown | Built: Ninja S, Musa S, Agent S, Sage A, Shai, Ranger A, Maehwa S, Maegu A, Nova A, Tamer S, both Corsairs | shares of 30 to 100% from sheets, those of Musa from the owner; see [use-on-cooldown.md](damage/use-on-cooldown.md) | the client's files have no share |
| N1, N2 | something with a time on the ground or on the enemy, that a later skill uses | Corsair A. Built: Musa S, Dosa A, and Woosa S but for its storm clouds | what gives it, how long it stays, what it does | the size of a cloud's hit (question 42), a second call of the cannoneers (question 46) |
| N3 | a counter that skills fill and use | Drakania S, Mystic S | who gives and who takes | nothing |
| N8 | forms with their own skills | built: Drakania A, Nova A, Seraph, Deadeye | everything | |
| N10 | a version picked before the fight | Agent S, Wukong | everything | |
| N5 | extra hits by themselves | Corsair A. Built: Musa S | everything | |
| N19 | a cooldown that another skill ends | built: Deadeye, Wizard S | everything | |

N12 and N13 (the search tells states apart, the builder says why a skill is weak) come with N1, N3, N7 and N8, so they are not counted apart.
N6 is small: Nova A's and Agent S's class buff.
