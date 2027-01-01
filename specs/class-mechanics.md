# Class mechanics in a combo

Status: draft. Each class below says whether the owner has accepted it.
Last updated: 2026-12-27

What each class and spec builds up, uses or switches, and how that counts in a combo
([decision 0065](decisions/0065-class-mechanics-in-a-combo.md)). What is built is said below. What was found, with its sources, is on the page of each spec,
`docs/research/<class-spec>/mechanics.md`; the figures follow [dps-method.md](dps-method.md).

| Rule for every class | |
|---|---|
| The simplest rule that gives the right figure | what a normal rotation always keeps up is counted as always on |
| Skills | by number, never by name only |
| Numbers | client 3561, patch 2026-12-24, NA/EU, unless a row says otherwise |

| Class and spec | Mechanic | Status |
|---|---|---|
| [Kunoichi Succession](#kunoichi-succession) | the three jutsu and their release, Assassin's Mark | accepted by the owner, 2026-12-27 |
| [Ninja Succession](#ninja-succession) | Shadow Blade's poison; Concealment | draft, 2026-12-27 |
| [Musa Succession](#musa-succession) | Prime: Serene Mind; uses on cooldown | draft, 2026-12-27 |
| [Agent Awakening](#agent-awakening) | Soul Snatch; Blink; Piercing or Explosive Round | draft, 2026-12-27 |
| [Agent Succession](#agent-succession) | Gannicus's Gambit; Hexround Reaper; Piercing or Explosive Round | draft, 2026-12-27 |
| [Drakania Awakening](#drakania-awakening) | Hexeblood and Dragonblood | draft, 2026-12-27 |
| [Witch Awakening](#witch-awakening) | Keepers Gorr and Tett | draft, 2026-12-27 |
| [Maegu Succession](#maegu-succession) | Illusory double | draft, 2026-12-27 |
| [Guardian Awakening](#guardian-awakening) | Flame of the Calling | draft, 2026-12-27 |
| [Guardian Succession](#guardian-succession) | Flame of the Calling | draft, 2026-12-27 |
| [Seraph Ascension](#seraph-ascension) | Sacramentum and Purgatum; Unshakable Will; Sacra: Proclamatio; Focus: Crossing Slash | draft, 2026-12-27 |
| [Berserker Succession](#berserker-succession) | Bestial Rage; Prime: Berserk Form; Lava Piercer reset | draft, 2026-12-27 |
| [Woosa Succession](#woosa-succession) | Storm Clouds; Cloud of Cloudrise; Rain's Thirst | draft, 2026-12-27 |
| [Dosa Awakening](#dosa-awakening) | Elemental Circles | draft, 2026-12-27 |
| [Dark Knight Succession](#dark-knight-succession) | Imperious Command | draft, 2026-12-27 |
| [Witch Succession](#witch-succession) | Elemental arrows, one Prime of each pair | draft, 2026-12-27 |
| [Woosa Awakening](#woosa-awakening) | Sari Flowers | draft, 2026-12-27 |
| [Nova Awakening](#nova-awakening) | Accel | draft, 2026-12-27 |
| [Sage Awakening](#sage-awakening) | Overcharged | draft, 2026-12-27 |
| [Wizard Succession](#wizard-succession) | Quickened Spell, one Prime of each pair | draft, 2026-12-27 |
| [Warrior Awakening](#warrior-awakening) | Burning Moxie, Executioner | draft, 2026-12-27 |
| [Sorceress Succession](#sorceress-succession) | Shards of Darkness, Abyssal Vanguard | draft, 2026-12-27 |
| [Dark Knight Awakening](#dark-knight-awakening) | none that matters: see Dark Knight Succession | draft, 2026-12-27 |
| [Deadeye](#deadeye) | ammo, Switch 'N Load, Gunslinger's Standoff, Overcharge | draft, 2026-12-27 |
| [Shai](#shai) | Go! out of One-Two-Three | draft, 2026-12-27 |
| [Sorceress Awakening](#sorceress-awakening) | Shards of Darkness, Grim Reaper, Blades of Darkness | draft, 2026-12-27 |
| [Maegu Awakening](#maegu-awakening) | Spiritforged, Twirling Crane | draft, 2026-12-27 |
| [Dosa Succession](#dosa-succession) | Fog, Warriors of Fog | draft, 2026-12-27 |
| [Berserker Awakening](#berserker-awakening) | Titan Syndrome | draft, 2026-12-27 |
| [Scholar](#scholar) | alchemic circle | draft, 2026-12-27 |
| [Archer](#archer) | Watcher, Breath of the Spirit | draft, 2026-12-27 |
| [Ninja Awakening](#ninja-awakening) | Asura, stances | draft, 2026-12-27 |
| [Warrior Succession](#warrior-succession) | none that matters: Warrior's Spirit is always on | draft, 2026-12-27 |
| [Corsair Awakening](#corsair-awakening) | Scallywags, secret weapon | draft, 2026-12-27 |
| [Sage Succession](#sage-succession) | Overdrive, Reset, Dimensional Power | draft, 2026-12-27 |
| [Maehwa Awakening](#maehwa-awakening) | General's Might | draft, 2026-12-27 |
| [Tamer Awakening](#tamer-awakening) | Resonance, Heuklang | draft, 2026-12-27 |
| [Nova Succession](#nova-succession) | Thornwood Guards, Axian | draft, 2026-12-27 |
| [Tamer Succession](#tamer-succession) | Heuklang | draft, 2026-12-27 |
| [Mystic Awakening](#mystic-awakening) | Martial Spirit Shards, Prey Hunt | draft, 2026-12-27 |
| [Ranger Awakening](#ranger-awakening) | Seed of Nature | draft, 2026-12-27 |
| [Wizard Awakening](#wizard-awakening) | Keepers Marg and Arne | draft, 2026-12-27 |
| [Drakania Succession](#drakania-succession) | stored ions | draft, 2026-12-27 |
| [Hashashin Awakening](#hashashin-awakening) | Sand Twisters | draft, 2026-12-27 |
| [Hashashin Succession](#hashashin-succession) | Sand Twisters, as in the Awakening | draft, 2026-12-27 |
| [Wukong](#wukong) | Fighting Buddha, final versions, hair | draft, 2026-12-27 |
| [Mystic Succession](#mystic-succession) | Martial Spirit Shards | draft, 2026-12-27 |
| [Striker Succession](#striker-succession) | Martial Spirit Shards, Prey Hunt | draft, 2026-12-27 |
| [Striker Awakening](#striker-awakening) | Martial Spirit Shards, Prey Hunt, Echo Spirit | draft, 2026-12-27 |
| [Maehwa Succession](#maehwa-succession) | Red Petals and Red Blade, Tiger Blade | draft, 2026-12-27 |
| [Ranger Succession](#ranger-succession) | Spirit Arrows | draft, 2026-12-27 |

**Built** on 2026-12-28 with the values of [`class-mechanics.json`](../docs/research/damage/class-mechanics.json)
([decision 0080](decisions/0080-a-file-for-what-a-class-adds.md), `proposed`): all of Warrior, Mystic, Nova Succession,
Tamer Awakening's Heuklang, Corsair Awakening's Cap'n and Trio, Woosa Awakening's flowers of 7692,
Sorceress Succession's shard, and the Shadow Effect of Wukong's 9608. Dark Knight Awakening, Berserker Awakening,
Scholar, Archer, Ninja Awakening, Warrior Succession, Maehwa Awakening, Wizard Awakening and Ranger Succession need
nothing built: their figures were right.

**Built** on 2026-12-28 with states and versions
([decision 0081](decisions/0081-what-a-class-builds-up.md), `proposed`): Kunoichi Succession, Ninja Succession, Musa Succession, Agent Succession but for the pick
of its rounds (N10), Agent Awakening, Drakania Awakening, Nova Awakening, Seraph, Deadeye,
Berserker Succession, Woosa Succession but for its storm clouds, Dosa Awakening, Dark Knight Succession, Woosa Awakening,
Sage Awakening, Wizard Succession, Shai, Maegu Awakening, Corsair Awakening but for its secret weapon, Ranger Awakening,
both Hashashin, both Striker, Maehwa Succession, Wukong, Drakania Succession and Mystic Succession. Dosa Succession's fog
was built before, as a passive with levels ([decision 0060](decisions/0060-class-passives-in-a-combo.md), point 8). Witch Succession and Guardian Succession need nothing built.

## Exceptions that hold in one style only

A style ([decision 0064](decisions/0064-suggestions-and-the-combo-generator.md), point 4) works the
same for every class but for the rows of this table. They are easy to overlook: read it before changing a
style, the generator or the suggestions, and add a row for each new one.

| Class and spec | Style | Exception | Why |
|---|---|---|---|
| Kunoichi Succession only | Low APM only | never uses 4976 Prime: Ghost Step III (920), in generated combos or suggestions. Most damage and Flow sequences may use it | it is one more press that only cuts another skill short, which Low APM is there to avoid. It saves more than the 0.15 s that style takes for each skill, so the search picks it unless it is left out: with the owner's setup at 10 s, three combos had 1, 1 and 3 of them (owner, 2026-12-27; `computed` with a trial of the app) |

Whether another class gets the same exception is decided with that class, not taken from this row.

## What the shared system must do

A list of needs, not a design. The shared system is designed once the classes are solved.
Read as a whole on 2026-12-27, after the first pass over every class: N7 now holds what stood under
N7 and N8, and N2 and N3 also cover counters (shards, ions, petals). Most drafts need only N11, a fixed
addition to a skill, or nothing: the counters (N2, N3) are for Drakania Succession, Mystic Succession and
Dosa Succession alone.

| no. | need | asked for by | expected |
|---|---|---|---|
| N1 | **built** ([decision 0081](decisions/0081-what-a-class-builds-up.md), as N2, N3, N4, N7, N11 and N12): something with a time: a mark on the enemy, a buff, or a helper on the ground. A use off cooldown, a hit, or either gives it | Kunoichi S, Musa S, Woosa S, Dosa A, Dark Knight S, Woosa A, Hashashin A, Corsair A, Hashashin S | |
| N2 | a skill that asks for a mark, for several, or for enough of a counter (N3): it does other damage, may take another time, or sets off an attack of its own, and it uses up what it asked for | Kunoichi S, Woosa S, Dosa A, Dark Knight S, Witch S, Hashashin A, Drakania S, Mystic S, Hashashin S | |
| N3 | **built**: a counter or a level that skills and hits raise: how much each gives, the most it holds, how much a skill takes, and, where it fades, the time of each level and what it falls to | Dosa S, Drakania S, Mystic S | |
| N4 | a use on cooldown, with its own damage: free, or only with a mark. It does not start the cooldown again. A skill whose damage on cooldown is not known is not offered | Kunoichi S, only for the release of 4664, Ninja S, Musa S, Witch S, Sage A, Shai, Agent S, Ranger A, Maehwa S | |
| N5 | extra hits that come by themselves when something with its own cooldown is ready | Musa S, Corsair A | |
| N6 | a class buff toggle that also sets a state | Agent A, Agent S, Nova A | |
| N7 | another version of a skill while a state is on: more hits, other damage or another time. The state is a buff, or the skill before it (Maegu A) | Agent S, Berserker S, Woosa A, Striker A, Maegu A, Striker S, Wukong, Maehwa S, Drakania S, Corsair A | |
| N8 | a form with its own list of skills: which it allows, what switches it, a buff while in it | Drakania A, Seraph, Nova A, Deadeye | |
| N9 | a skill that repeats the damage of the one before it | Agent A, Guardian S | |
| N10 | **built** for Agent and Seraph: a pick made before the fight that changes damage. It is made with the skills that exclude each other (owner, 2026-12-28; [decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md)) | Agent S, Seraph, Witch S, Wizard S, Wukong | |
| N11 | what is up at the first step, and what a loop carries into its next pass | Kunoichi S, Musa S, Drakania A, Berserker S, Woosa S, Dosa A, Dark Knight S, Nova A, Wizard S, Sorceress S, Mystic A, Deadeye, Nova S, Sorceress A, Striker A, Maegu A, Striker S, Wukong, Dosa S, Drakania S, Mystic S, Maehwa S, Corsair A, Tamer A, Tamer S | all with a state |
| N12 | the search tells combos apart by their state, and keeps one that is still building it | Kunoichi S, Musa S, Drakania A, Seraph, Dosa A, Nova A, Deadeye, Maegu A, Drakania S, Mystic S | all with a state |
| N13 | the builder says why a skill does its lower damage, or cannot be used | Kunoichi S, Musa S, Drakania A, Seraph, Nova A, Drakania S, Mystic S | all; drawn and approved before it is built |
| N14 | a skill that nothing starts from standing is not the first of a combo and does not come after a wait. Built 2026-12-28 ([dps-method.md](dps-method.md), "What can start a combo"): a warning in the builder; a skill that begins out of a step, a run, a jump, a dodge or a guard waits 20 frames instead ([decision 0079](decisions/0079-what-can-start-a-combo.md)) | Kunoichi S (3114), Ninja S, Musa S, Agent A, Agent S, Drakania A, Witch A, Maegu S, Guardian A, Guardian S, Seraph, Berserker S, Woosa S, Dosa A, Dark Knight S, Witch S, Woosa A, Shai, Sorceress A, Sage S | flows of every class |
| N15 | a movement skill with no damage as a step: its time, which skills it can cut short and after how many hits, and which follow it. Built 2026-12-28 for the three classes named here | Kunoichi S (920), Woosa S, Sage A | most classes |
| N16 | a skill cannot follow another while a skill with the same keys is looked at first and can be used: that one comes out. On cooldown it still does when the game lets it be used then (N4). Not when the player has locked it, nor when one of the two fits a Quick Slot. Built 2026-12-28 ([dps-method.md](dps-method.md), "Skills that share their keys") | Kunoichi S, Ninja S | every class: the client has the order for each piece |
| N17 | a class and spec can leave a skill out of one style, in generated combos and in suggestions, while the other styles use it. Built 2026-12-28 for 4976 | Kunoichi S (4976 in Low APM) | unknown |
| N18 | **built**: a skill that is tapped or held: the ways out of both, so a combo holds it only as long as it needs ([decision 0057](decisions/0057-scoring-a-class-from-the-game-files.md), point 2). On the Timeline its number of hits shows how long to hold | Kunoichi S (3123), Agent A, Drakania A, Witch A, Guardian A, Guardian S, Berserker S, Witch S | every class |
| N19 | a cooldown that another skill shortens by some seconds, or ends | Wizard S, Deadeye | |
| N20 | **built**: a skill entered at a later attack. The skill before decides it, by the way the game's files give (`start` in [`dps-method.md`](dps-method.md), "Both ways of a skill") | Tamer S, Sorceress S, Mystic S | |
| N21 | **built**: a skill used a second time in a row at its full damage, before its cooldown counts; only the use after that is one on cooldown (N4) | Berserker S (5438). Tamer A (2555) only if a test shows it | a few classes: `class_second_attacks.py` lists them as AGAIN |
| N22 | **built** (`proposed`, 2026-12-28): a cooldown that starts with a later skill: the last arrow of a skill that loads several | Maehwa S | unknown |

**What the app can count today**, and which class waits for what, is in
[class-mechanics-app.md](../docs/research/class-mechanics-app.md). Known shares of damage on cooldown are in
[use-on-cooldown.md](../docs/research/damage/use-on-cooldown.md): the client's files have none.

**N4, which skills.** The game's skill table says which skills can be used on cooldown
(`usable_in_cooldown`, read by `game_files_tables.py`; `usable_on_cooldown` in `game-skills.json`). It
agrees with the tooltip's words "during cooldown" for 2163 of 2175 skills with a cooldown
and a start, each counted once for each spec that has it (`computed` with a one-off script
over the 58 files, 2026-12-27). Two of the 12 that differ are Prime: Blooming and Prime:
Gale of Musa, which need Serene Mind on cooldown. The damage on cooldown is not in the table.

**N12.** Of two combos with the same skills in another order and the same last skill, the search
keeps only the better one, unless what is built up differs (the `key` in `src/data/comboSearch.ts`).

## Kunoichi Succession

Status: accepted by the owner on 2026-12-27. Page: [mechanics.md](../docs/research/kunoichi-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Marks | three jutsu, one of each at most. Ghost: 4650, 4660, 4661. Soul: 4640, 4654, 4659. Spirit: 4643, 4646, 4662 |
| Given | when the skill is used off cooldown; no hit is needed, so a use left with 0 hits gives it too. A use on cooldown gives none |
| Length | 30 s, started again by each use that gives it |
| Release | 4664 Prime: Wheel of Wrath and 4663 Prime: Danse Macabre, used with all three up, do the damage of the release in place of the plain attack. With one or two up: the plain attack, and the marks stay |
| Ends | a release ends all three. A use of 4664 left before its first hit ends none |
| Assassin's Mark (4632 Prime: Shadow Brand, a passive) | a hit of 4640, 4650, 4654, 4659 or 4662 used off cooldown gives the target Monster DP -20 for 5 s, started again by each such hit. A use left before its first hit gives none. It shares its place with the -15 of 4031 Ninjutsu: Ankle Splitter: only the higher counts. The add-on of -20 is added to it (owner, 2026-12-29) |
| 4664 on cooldown | with all three up: the full release, and the cooldown is not started again. Without them: not offered |
| 4663 on cooldown | cannot be used |
| 3114 Absolute: Heart Aiming | needs Concealment. Only 3123 Absolute: Shadow Slash and 2754 Ninjutsu: Sinew Cut lead into it: never first, and never after a wait |
| 2754 into 3114 | 0.45 s after Sinew Cut starts, when she stands concealed; the data has this time. LMB pressed sooner gives 4030 Shackle Target, so the builder says: hold the Concealment for a moment, or do not learn Shackle Target |
| 4643 Prime: Fatal Blow III right after 3123, 2754, 2809 or 2810 | always possible. 3114 or 4030 has the same keys there and comes out first, but 4643 fits a Quick Slot (owner, 2026-12-27, in place of the rule of the same day that did not allow it) |
| 3123 Absolute: Shadow Slash | a tap is 1 hit; holding its keys goes on to a second. Every skill that can follow it can do so after 1 hit (owner, 2026-12-27; the client agrees) |
| 920 Ghost Step (Succession's lists show it as 4976, Prime: Ghost Step III: the same keys, cooldown and text) | a movement skill with no damage. It is a step of its own that can cut another skill short, before or after its hits. The generator may use it like any skill, and the user changes the combo as they like. **Never in the style Low APM**: see [the exceptions](#exceptions-that-hold-in-one-style-only) (owner, 2026-12-27) |
| A use left before its first hit | one of the nine skills, off cooldown, still gives its jutsu, also when Ghost Step cuts it short. The generator does this only with its switch "Cancels before the first hit" on, which stays off at first ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md), point 4; owner, 2026-12-27) |

**Simplification**

| what | why it changes little |
|---|---|
| the release takes the time of the plain attack | from play (owner, 2026-12-27). By the files 4664 is 0.7 of a 60th of a second shorter and 4663 0.3 longer, at +47% |
| on cooldown, no other skill is offered, and neither is 4664 without the jutsu | measured, none is worth its time (the page, "Skills used on cooldown") |
| Concealment before the fight (922) to start with 3114 is not counted | one hit pair of 5296% at the start of a combo |
| the bleeding of the release is not counted | as every bleed ([dps-method.md](dps-method.md)) |

**Values**

| skill | plain | release | source |
|---|---|---|---|
| 4664 | 3368% x2, then 3368% x2 = 13 472% | 4032% x2, then 10 478% x2 = 29 020% | tooltip; the owner measured all four on a scarecrow, off and on cooldown (2026-12-26) |
| 4663 | 5152% x2 = 10 304% | 7484% x2 = 14 968% | tooltip |
| the marks | | buffs 18679, 18680, 18681, groups 690, 691, 692, 30 s | client; the owner (2026-12-26) |
| Assassin's Mark | | Monster DP -20, 5 s, group 2069, level 134. 4031: -15, 10 s, group 2069, level 100 | tooltips of 4632 and 4031; client 3561 |

**Data**

| | |
|---|---|
| Already there | the marks (`buffs` of type 34, groups 690 to 692) on the nine skills, and what ends them (type 16) on 4663 and 4664 |
| To add | the percentages of the release for each attack of 4663 and 4664, and the three groups it asks for |
| | the ways out of 3123 after 1 hit: frame 23 of its second piece into 4654, 25 into the others that lack one. The data has them only after the second hit, as it keeps the held way (N18) |
| Added 2026-12-28 | that a skill can be used on cooldown, and what can start it (N14) |
| | the time of 920 Ghost Step and its links, both ways, under 4976 |
| Added 2026-12-29 | the value of Assassin's Mark on the five skills, which `game_skills_build.py` takes from the tooltip of the passive ([research-data-files.md](research-data-files.md), "A buff") |

**At the start.** No jutsu is up at the first step. A loop carries what is left into its next
pass, with its time. A loop that closes with a release carries none.

**Needs**: N1, N2, N4, N11, N12, N13, N14, N15, N16, N17, N18.

**Check**, `computed` with 2220 AP in Hermesia, 63% critical hit rate and the class's own, critical hit damage
279.5% and no toggles (`src/data/examplePlayer.ts`; a first visit has other stats since decision 0084) by
[`mechanics_kunoichi_succession.mjs`](../scripts/research/mechanics_kunoichi_succession.mjs),
and the damage by hand. 4664 has a critical chance of 100%. When it is used, All AP +20 and Assassin's Mark are up:

- plain: 13 472 × 2.795 × 285 / 245 = 43 802
- release: 29 020 × 2.795 × 285 / 245 = 94 353, and 87 732 (× 265 / 245) without the mark

`4660 4640 4643 4664 4661 4659 4662 4664`: two rounds of Ghost, Soul, Spirit and a release.

| step | start | damage without the mark | damage |
|---|---|---|---|
| 1 4660 | 0 s | 17 346, with its own melee AP +20 | 17 346: no hit has given the mark yet |
| 2 4640 | | 44 622 | 47 428: its first hit gives the mark to its other three |
| 4 4664 | 1.15 s | 87 732 | 94 353 |
| 8 4664 | 4.18 s, on cooldown | 87 732 | 94 353 |
| the whole combo | 5.78 s | 392 611, 67 935 %/s | 420 372, 72 739 %/s |

The hits of 4640, 4659 and 4662 come less than 5 s apart, so the mark is up for steps 3 to 8:
17 346 + 47 428 + (392 611 − 17 346 − 44 622) × 285 / 265 = 420 372.

| combo of the page | length | without the mark, before decision 0099 | %/s |
|---|---|---|---|
| A, of a player | 8.12 s | 80 011 | 85 993 |
| B, of a player | 8.94 s | 76 695 | 82 010 |
| ours, best of the generator at 16 s before the jutsu counted | 15.25 s | 83 741 | 87 222 |
| the best one found by changing combos step by step at 15.2 to 16 s, not by the generator, with five releases of 4664 and Ghost Step twice | 15.24 s | 90 343 | 95 186 |

Ghost Step: that last combo without its two Ghost Steps does the same damage in 15.78 s, 91 906 %/s, so they
are worth 3.6%. Leaving a skill before its first hit added nothing to it. It does pay in the short
combo above: with 4662 cut short by Ghost Step before it hits, 4.74 s and
351 802, 74 255 %/s, 2.1% more a second for less damage in all.

Measured: a hit of 3368% did 483.9, of 4032% 579.3 and of 10 478% 1505.6. That is 0.1437 for
each percent in all three, so the release has no other bonus.

## Ninja Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/ninja-succession/mechanics.md).

**Rule.** Nothing is built up that changes damage. The poison of 4693 is 140 a tick (420 while 4691 is on), a fixed number, so it is left out like every bleed. Concealment gives no damage.

| | |
|---|---|
| 6796 Prime: Heart Aiming | only right after 4701 Prime: Shadow Slash, or from Concealment (1701, 700, 2755). Never first, never after a wait |
| 945, 952, 3118 | 952 follows 4721 only. 945 comes out of Sky Stepping and 3118 out of a double jump, so they wait 20 frames, or are first |
| 4720 Prime: Fox Claw on cooldown | allowed, at 9396%: its second attack only, 3915% x4, at 60%. A figure of players' sheets (S01, S71), not measured by us. It loses the critical rate +50% |
| Other skills on cooldown | not offered: their share is not known |
| 4691 Prime: Malicious Cut | the class buff toggle; its poison is not counted |

**Data to add**: the share of 4720 on cooldown.

**At the start**: nothing is up. A loop carries nothing.

**Needs**: N4, N14, N16.

**Check**, `computed` by hand: 420 poison damage over 6 s is less than one hit of 3368% did on a scarecrow at Kunoichi's test (483.9). C1 does not change, since it has 4701 before 6796 and no use on cooldown.

## Musa Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/musa-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Mark | Serene Mind, 7 s, one at a time (buff 18627, group 682). A new one starts the time again |
| Given by a hit, off cooldown | 4744, 4748, 4759, 4765, 4757, 4756, 4762, 3165, 3154 (third attack), 424 |
| Given by the use, off cooldown | 4768, 2743, 3173 |
| Used up | by a use **on cooldown** of 4758 Prime: Blooming, 4755 Prime: Gale, 1465 Rising Storm: Blaze or 4767 Prime: Crust Crusher. A use off cooldown leaves it (a player's claim, S155) |
| On cooldown with Serene Mind | 4758 42%, 4755 60%, 1465 60% of the normal damage. 4767 not known: not offered |
| On cooldown without it | 4762 58.5%, 4744 45%, 4756 40%, 4752 34% |
| The cooldown | a use on cooldown does not start it again, and gives no Serene Mind |
| 1278 Carver: Typhoon | 2 hits of 3196% come with 4756 Carver by themselves when 1278 is ready (8 s, its own) |

**Simplification**

| what | why it changes little |
|---|---|
| Tiger Blade (1289) is not modelled | Serene Mind does not work with it, and no combo has it |
| all shares on cooldown but those of 4758 and 4762 may be left out of the search | the page works out that none of the others is above the average of a good combo |

**Data to add**: Serene Mind on the giving skills, with "on a hit" or "at the use"; the shares above; 1278 as hits of 4756 with a cooldown of 8 s; the start list of N14.

**At the start**: no Serene Mind, 1278 ready. A loop carries both.

**Needs**: N1, N4, N5, N11, N12, N13, N14.

**Check**, by hand from the owner's shares: Carver, first use: 6060 + 2 x 3196 = 12 452%, again 6 to 8 s later 6060%. Cyclone Slash then Blooming, both on cooldown: 12 784 x 0.585 + 24 466 x 0.42 = 7 479 + 10 276 = 17 755% before buffs, in 0.53 s.

## Agent Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/agent-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Soul Snatch | level 1, 2 (20 s each), then awakened (30 s; buffs 7518, 7523, 7524, group 2418). Each hit of 9147, 9162, 9164, 9166 or 9169 raises it by one and starts the time again. 9138 awakens at once. When the time ends it falls to nothing |
| Awakened changes | 9167 Wraithfire adds the Realm of the Dead: 29 344% of its 37 228%, and only that has its Critical Hit Rate +100% (owner's hit log, 2026-12-28). 9144 Wraith Round fires at full charge without the charge. 9139 does 8411% x2 for 1502% x2 |
| 9966 Blink | right after 9164 only: 16312% x2 again, 32 624%, critical hit rate as 9164. The next skill can start after 0.69 to 0.76 s (37% attack speed). Cooldown 14 s |

**Simplification**

| what | why it changes little |
|---|---|
| the scythe is counted as always awakened | three hits open it and every combo has three snatching skills or more; the class buff opens it at once. What is counted too much: the Realm of the Dead of a Wraithfire used before the third hit, once in a fight |
| 9139 To the Gallows is left out | about 7 200 %/s even awakened (`computed`) |
| 9141 March of the Dead | moves only, no damage |
| Piercing or Explosive Round | as Agent Succession: only the pistol skills |

**Data to add**: 9966 as a step with the hits of 9164, only after 9164; 9144 at full charge without the charge; the last attack of 9158 as held.

**At the start**: awakened (above). A loop carries it.

**Needs**: N6, N9, N14, N18. N3 is not needed with this simplification.

**Check**, by hand from the pieces: 9164 then 9966 is 65 248%, as the player's sheet counts the pair (S71). Combo A in the app today waits 5.12 s for a second 9164; with Blink that step takes about 0.7 s, so 19.00 s becomes about 12.6 s for the same damage: 847 933 in 19.00 s is 44 634 %/s, in 12.6 s about 67 000 %/s.

## Agent Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/agent-succession/mechanics.md).

**Rule**

| | |
|---|---|
| 9967 Prime: Hexround: Engage | 15 hits of 1818%, 27 270%. With the class buff 9968 on: 30 hits, 54 540% (the owner counted both) |
| Extra attacks of 9985 | always there, off cooldown: 1818% with 7987, 2836% and 4545% with 7988, 4545% with 7985, 1818% x2 and 4545% with 7984. They do not need the hexround of 9967 to be out (tooltip and files; not tested) |
| Piercing Round (9993) | monster DP -25 for 10 s on hits of 7987, 9936, 7988, 7986, off cooldown |
| Explosive Round (9994) | skill damage +10% on 7985 and 7984, not on the hits of the hexround. 7984 loses the bullets of its attack 4 for a stronger explosion; how much stronger is not known, so both count as they are, with +10% (`unverified`) |

| 7988 on cooldown | 11 167%: its first attack in full, its second at 30%, no critical hits (S71, S231) |

**Simplification**

| what | why it changes little |
|---|---|
| the 30 hits follow from the class buff toggle | 9968 is that toggle |
| the debuff of Piercing counts once with that of 7975 Death Ring and 7981 | all are group 2069, and only the highest of a group counts ([dps-method.md](dps-method.md)) |
| 15 or 30 hits always land | the enemy is near in a combo |

**Data to add**: the 30 hits of 9967 with the toggle; the pick of 9993 or 9994 and what it changes.

**At the start**: nothing. A loop carries the debuffs, as every class.

**Needs**: N4, N6, N7, N10, N14.

**Check**: 9967 with a critical chance and buffs left aside: 15 x 1818 = 27 270%, 30 x 1818 = 54 540%. In combo A (11.65 s, 920 052) 9967 does 63 003; with the toggle on, its own part doubles to 126 006, and the combo gains 63 003, 6.8%, beside what the buff does for the rest.

## Drakania Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/drakania-awakening/mechanics.md).

**Rule**

| form | skills that ask for it | skills that lead into it, from either form |
|---|---|---|
| Hexeblood | 6992 Tip of the Scale, 6996 Spiteful Soul, 6999 Savage Decree, 7002 Storm Piercer, 7008 Crackling Flame, 7013 Sundering Roar, 7014 Flow: Concealed Claw | 7009 Tectonic Slam, 7017 Storm Maul, 7019 Extinction, 7063 Flow: Obliterate |
| Dragonblood | 7024 Tip of the Scale, 7028 Spiteful Soul, 7031 Savage Decree, 7034 Storm Piercer, 7035 Crackling Flame, 7040 Sundering Roar, 7041 Flow: Cloud's Strife | 7020 Doombringer, 7036 Tectonic Slam, 7042 Aerial Burst |

| | |
|---|---|
| Any other skill | works in both forms and keeps the form |
| 7048 Legacy | goes to the other form, also from within a skill. 2 s, usable on cooldown |
| Buff of a form | All AP +18, attack speed +15%, always on (3600 s) |
| Cooldowns | each version has its own (the owner) |
| A skill in the wrong form | the other version comes out, so in the builder it is a break: "needs Dragonblood" |

**Simplification**

| what | why it changes little |
|---|---|
| the buff of the form is always on | every switch gives it for an hour |
| the pain and burn of the spears are not counted | as every bleed |

**Data to add**: the second pair of hits of 7013 (F, Hexeblood) and of 7035 (F): 29 328% and 17 148%; the form each skill asks for and leaves; the buff of the form in the Parameters (its attack speed competes with other buffs of the same kind only if [decision 0072](decisions/0072-class-buff-attack-speed-does-not-add.md) says so); the way from the end of 7040 into 7034.

**At the start**: the form the first skill asks for; Hexeblood when it asks for none, as when the trion is drawn. A loop must end in the form it starts in, or start with a skill that leads into its form.

**Needs**: N8, N11, N12, N13, N14, N18.

**Check**, by hand, the forms of combo B: 7024 D, 7036 D, 7031 D, 7028 D, 7041 D, 7040 D, 7034 D, 7048 to H, 7019 H, 7013 H, 7002 H, 6996 H, 7008 H, 7014 H, 7063 H, 7020 to D, 6983, 7046: no break. A: 7024 D, 7036 D, 7019 to H, 7013, 7002, 6996, 7008, 7014 H, 7063 H, 7020 to D, 7040 D: no break. C: 7036, 7031, 7040, 7034 D, 7048 to H, 7013, 7008, 7019, 6996, 7014, 7063 H, 7020 to D, 7031, 7028, 7024, 7041, 7040, 7034 D, 7019 to H, 6996, 7014 H: no break. 7013 right after 7024 is refused.

## Witch Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/witch-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Keeper | one of two, 1 hour, 6 s to call. With either out, 2189 has its stronger hits. The other four skills always use them |
| Keeper's own attack | with Tett out, 2196 brings 2136% x3 (the player's sheet and the files). Not counted until a test shows how often |

**Simplification**

| what | why it changes little |
|---|---|
| a Keeper is always out | nobody plays without one, and it lasts an hour. This is what the app counts today, so nothing has to be built |
| the Keeper's own attacks are left out | 6408% at each Voltaic Pulse is about 4% of combo A's damage before critical hits |

**Data to add**: none now; 2206 later as extra hits of 2196.

**At the start**: a Keeper is out.

**Needs**: N14, N18 (2189 and 2199 held).

**Check**: 2182 is 7714 x 3 + 2652 x 2 = 28 446%, and 2192 is 8283 x 2 + 2563 x 4 = 26 818%: both the figure of the player's sheet and of the app.

## Maegu Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/maegu-succession/mechanics.md).

**Rule**: the double changes places with her and does no damage.

**Simplification**: not counted. Nothing has to be built.

**At the start**: nothing. A loop carries nothing.

**Needs**: N14.

## Guardian Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/guardian-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Flame of the Calling | her Critical Hit Rate +5% a level, 10 levels, 20 s, started again by each attack that lands. One attack gives 1 level (battle axe) or 2 (jordun), whatever its number of hits |

**Simplification**

| what | why it changes little |
|---|---|
| +50% Critical Hit Rate, always on, as a buff of the class | five attacks build it, and any attack within 20 s keeps it. What is counted too much: the first four attacks of a fight |

**Data to add**: the buff, on by default in the Parameters.

**At the start**: full. A loop carries it.

**Needs**: N14, N18.

**Check**: a skill with Critical Hit Rate 50% of its own and 20% from gear: 70% before, 100% with it. With critical hits at 2.0 times the damage, that is 1.70 against 2.00: +17.6%. For a skill that has 100% by itself nothing changes.

## Guardian Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/guardian-succession/mechanics.md).

**Rule** and **simplification**: as [Guardian Awakening](#guardian-awakening): +50% Critical Hit Rate, always on.

**Data**: the buff is in [`class-passives.json`](../docs/research/damage/class-passives.json).

**At the start**: full. A loop carries it.

**Needs**: N14, N18.

**Check**: as Guardian Awakening.

## Seraph Ascension

Status: draft, not accepted. Page: [mechanics.md](../docs/research/seraph-ascension/mechanics.md).

**Rule**

| form | how | what it opens and closes |
|---|---|---|
| Normal | always | everything but Sacra: and Purga: |
| Sacramentum | absorb 100% or 200% of Black Spirit's Rage; 60 s | Sacra: skills take the place of 9723, 9727, 9731, 9735, 9739, 9743, 9747 and of the skills on Shift + X and Shift + Z. The rest stays |
| Purgatum | the same, the other pick; 60 s | Purga: skills, 9735 and 9855. Every other normal skill is closed |

| | |
|---|---|
| Unshakable Will | attack speed +10%, +15% from the third step, 10 s; needs no form. The steps are ways between skills, which the engine knows |
| 9856 to 9859 | the cooldown (8 s) of the skill whose key they use |

**Simplification**

| what | why it changes little |
|---|---|
| the form is picked before the combo and holds through it | 60 s against combos of 9 s |
| Unshakable Will: attack speed +15%, always on | its three steps are in every combo read, twice each time round. The app has a limit for attack speed, so it changes the time, not the damage |
| Proclamatio is a buff of 30 s, as any other | Back Attack Extra Damage only |
| Focus: Crossing Slash is not counted | PvP only |

**Data to add**: the form of each skill; the piece of 9708 (9503% x3); the cooldown of 9856 to 9859.

**At the start**: the picked form.

**Needs**: N8, N10, N12, N13, N14.

**Check**: our own best combo today mixes both forms or takes Sacra: skills with none open. By the table: 9853 in Sacramentum becomes 9858's key and can not come as itself; 9783, 9855, 9773, 9795 are of Sacramentum; 9858 twice in 9 s is refused by the 8 s unless they are 8 s apart. Combo A: 9783, 9776, 9773, 9691, 9719, 9712, 9707, 9708, 9795, 9787, 9685: all open in Sacramentum.

## Berserker Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/berserker-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Bestial Rage | 20 s, given by 5411 (180 s) and 5442 (45 s), and by 5435, 5440 (13 s), 2905, 2906, 2907. With it 5425 Prime: Fierce Strike adds 4539% x2, at most 4 hits |
| Berserk Form | Critical Hit Rate +30% for 30 s: a buff of 180 s, as others |
| Lava Piercer | ready again after 1294 or an evasion. 212%: only a way to move |

| 5438 Prime: Tackling Rock | a second use right after the first has its full damage: 2 x 12 580%. The third is on cooldown |

**Simplification**

| what | why it changes little |
|---|---|
| 5442 does not give it in the app: it has no start in our data | 5440 every 13 s or 5435 every 20 s keep it, and combos have them |
| the reset of 5441 is left out | 212% |

**Data**: 5425 has 34 610% with Bestial Rage, which is 4 x 6383 + 2 x 4539, so with one of the two extra pairs, and 25 532% without.

**At the start**: on: the skills that give it can be used before the fight. A combo that never gives it again loses it after 20 s, and a loop without any of them has it only in its first pass.

**Needs**: N7, N11, N14, N18, N21.

**Check**: 4 x 6383 = 25 532% plain; 25 532 + 2 x 4539 = 34 610% with one extra attack, 43 688% with both.

## Woosa Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/woosa-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Storm cloud | left by 7610 Thunderstroke, 7609 Cloudcarve and Cloud Flower: 2 at most, 15 s |
| Set off by | 7607, 7608, 7616, 7627, 7630, 7546: the cloud attacks, 1120%, at most 10 hits: 11 200% |
| Cloud of Cloudrise | 7633 left early with 7624's keys, Flitting Step, Yangban Step or 7612: 5202%, at most 7 hits (36 414%), Critical Hit Rate 100%, no add-ons. Its time is that of the movement, not of the skill |
| 7546 Flow: Stormbolt | needs the cloud of Cloudrise |
| Rain's Thirst | depends on the damage taken: not counted |

**Simplification**

| what | why it changes little |
|---|---|
| each skill that sets clouds off brings one attack of 11 200%, if a cloud skill came in the 15 s before it | combos have a cloud skill every 5 s, so all four Sagoonja have one |
| the DP -20 of the clouds is the debuff already counted from other skills when of the same group | only the highest counts |

**Data to add**: the attack of the storm clouds. Until then none is counted, and Checks says so ("Not counted").

**At the start**: no cloud. A loop carries it.

**Needs**: N1, N2, N11, N14, N15.

**Check**: combo A has 7610 before 7627, and 7609 before 7608, 7616 and 7607: 4 attacks of clouds, 44 800%. A player's sheet counts all 10 hits too (S71). A guide says the cloud does little because it is a summon (S269), so **not to be built before question 42 is answered**: up to a sixth of the combo depends on it. Whether one cloud can be set off twice is part of that question; until then, once.

## Dosa Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/dosa-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Circle | each skill of an element leaves one of its element: 2 at most, 10 s. A second of the same place replaces the first |
| Set off | wood sets off fire, fire earth, earth metal, metal water, water wood: 1945%, 5 hits in 2.0 s, 9725%. Then the circle is gone |
| Element skill | All AP +22 for 5 s |

**Simplification**

| what | why it changes little |
|---|---|
| a circle attacks once | the second attack is a trick with strict timing, perhaps a fault of the game |
| a flow (Flood, Alloy, Burst) counts as a skill of its element that renews the circle | it comes at once after its skill, from the same place |

**Data**: the All AP +22 is Elements: Generate (8769) in [`class-passives.json`](../docs/research/damage/class-passives.json), counted since 2026-12-29 ([decision 0087](decisions/0087-ap-and-monster-dp-of-passives.md)).

**Not counted**: the monster DP -20 of a circle: it needs a buff tied to a state (0087, point 4).

**At the start**: no circle. A loop carries the last two.

**Needs**: N1, N2, N11, N12, N14.

**Check**, combo A by hand, in a loop: Water, Water, Metal (1, water), Earth (2, metal), Fire (3, earth), Metal, Metal, Earth (4, metal), Fire (5, earth), Wood (6, fire), Fire, Wood (7, fire), then Water of the next pass (8, wood). 8 circles, 8 x 9725 = 77 800%, against the 14 the players count with second attacks. The sheet's 262 670% has 14.

## Dark Knight Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/dark-knight-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Mark | one on the enemy, 10 s. Each use of 3075, 2341, 3076, 4791, 4809, 4794 or 2346 puts it (515%, once for each swing) and starts its time again |
| Explosion | 4801, 4798 or 4808 with a mark: 1029%, Critical Hit Rate 100%, once, and the mark is gone |

**Simplification**

| what | why it changes little |
|---|---|
| none is needed: the damage is fixed and small | 515% and 1029% against skills of 10 000 to 45 000% |

**Data**: the swings that mark: 3 for 4791, or 2 out of the skills that lead into its second attack; 1 for the six others.

**At the start**: no mark. A loop carries it.

**Needs**: N1, N2, N11, N14.

**Check**, combo C: marks from 3075, 4809, 4794, 4791 (two swings): 5 x 515 = 2575%. 4808 explodes the mark of 4794, and 4798 finds none; 4801 finds none: 1029%. In a loop nothing more. 3604% of some 250 000%: 1.4%.

## Witch Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/witch-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Arrows after a skill of an element | 4978 straight out of a fire, ice, lightning or earth Prime: the attack of the element, 10 410% x2, comes at once |
| Arrows after anything else | the plain arrows, then the extra attack only while the key is held |
| Arrows on cooldown (3 s) | the cooldown attack, no element |
| Pairs | one Prime of each pair in the whole combo (decision 0066) |

**Simplification**

| what | why it changes little |
|---|---|
| the four elements count the same | only the effect on the enemy differs, not the damage |
| the extra attack always counts when 4978 is ready | nearly every step of this class is a Prime of an element |

**Data**: the files have a start of 4978 of its own out of a Prime of an element, so no state is needed. To add: 4964 in place of 4963 in the compared combos.

**At the start**: 4978 first is the plain one.

**Needs**: N2, N4, N10, N14, N18.

**Check**, combo B: 4978 comes after 4964 (lightning) and 5306 (ice), more than 3 s apart: 2 x 20 820 = 41 640% by the sheet, 2 x 21 204 = 42 408% in the app. The same rule in both.

## Woosa Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/woosa-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Flower | the skill that plants it has the damage of the flower too: all its hits |
| 7692 | 7705, 7687, 7701 and 7712 used off cooldown plant one more: 1537% x4 |
| 7687 | a second use within 10 s: 3114% x2 |

**Simplification**

| what | why it changes little |
|---|---|
| a flower goes off at once | with a pack around it does; the delay moves damage by a second or two, not away |
| the waiting time and a most number of flowers are left out | they matter only for flowers planted before the fight |

**Data**: 7690 counts all 6 hits of its flower, and the flowers of 7692 were added on 2026-12-28. The second use of 7687 takes the time of the first.

**At the start**: no flowers. Flowers planted before the pull are worth much (rows 10 and 13 of the sheet), but only once: leave them out of a loop.

**Needs**: N1, N7, N14.

**Check**, combo A, flowers only: 7690 6 x 1827 = 10 962, 7685 7 x 1537 = 10 759, 7686 6 x 3005 = 18 030, 7689 4 x 1537 = 6148 (the sheet counts two flowers: 12 296). Sum 45 899% of the sheet's 230 214%: 20%.

## Nova Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/nova-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Accel | from En Garde (5908), 30 s: All AP +40, Casting Speed +15%, and each of 7 skills is its Accel version |
| Without Accel | the 7 are their plain versions |
| To enter | Star's Breath full and En Garde off its 30 s cooldown |

**Simplification**

| what | why it changes little |
|---|---|
| Accel counts as always on | cooldown and length are the same 30 s, players fill the bar before the pull, and all three combos read are in Accel |
| Star's Breath is not counted | it only decides whether Accel can start again |

**Data to add**: which 7 are one skill in two versions, and that a combo takes the Accel ones.

**At the start**: in Accel, as an option of the combo that can be turned off.

**On cooldown**: 5913 Lunge may be used for 40% of its damage, by the sheet (S71).

**Needs**: N6, N8, N11, N12, N13.

**Check**, combo A, all in Accel. Remise 5 x 7407 = 37 035% where the app has 22 221%: the sum goes from 144 827% to 159 641%, 10% more, before the AP +40.

## Sage Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/sage-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Overcharged | changes time only, never damage. It comes from using one skill after another, so a combo without waits always has it |
| 6338 Bolt | may be used on cooldown |
| 6336 Shock Relay, 6332 Lightning Surge | may be used on cooldown, for 60% and 70% of their damage (class sheet, S71) |

**Simplification**

| what | why it changes little |
|---|---|
| the state is not kept: the time of a step is the one of the way from the skill before | that is where the client keeps the faster starts, and no combo leaves the state |
| Reset (600 s) is left out | once in 10 minutes |

**Data**: the last attack of 6323 is one of two, by its way in, never both: right as it is.

**At the start**: nothing.

**Needs**: N4, N15.

**Check**, combo A: no step changes its damage. The app gives 15.09 s; if a test shows a skill faster after Bolt, only that time changes.

## Wizard Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/wizard-succession/mechanics.md).

**Rule**

| skill of tier 3, 30 s | made shorter by |
|---|---|
| Meteor Shower (4944, 4945) | 4 s: Fireball. 6 s: Fireball Explosion, Bolide, Rain of Fire |
| Voltaic Discharge (4998, 4999) | 4 s: Lightning. 6 s: Lightning Storm, Residual Lightning, Voltaic Pulse |
| Earthquake (4959, 4960) | 3 s: Earth Arrow, Earth's Response. 6 s: Equilibrium Break |
| Blizzard (4949, 4950) | 2 s: Freezing. 5 s: Frigid Fog, Aqua Jail Explosion |

Each use takes the seconds off once, only while the skill of tier 3 is on cooldown. One Prime of each pair (decision 0066).

**Simplification**

| what | why it changes little |
|---|---|
| none: the seconds are exact and decide how often the strongest skills come | 30 s becomes 9 to 14 s |

**Data**: the table above.

**At the start**: every skill of tier 3 is ready. In a loop the seconds taken off in the last round count.

**Needs**: N10, N11, N19.

**Check**, combo A: 4999 at step 3, then Voltaic Pulse (6), Lightning (4), Lightning Storm (6), Residual Lightning (6): 22 s off, so 8 s must pass before its second use at step 13. The sheet's time between them is about 7 to 8 s: it fits. The app waits 22.77 s there: 35.72 s in place of about 13 s, so 24 652 %/s becomes 65 591 %/s (`computed`, 2026-12-28).

## Warrior Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/warrior-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Burning Moxie | Attack Speed +15% with a pack of more than 5, always on after the first attack |
| Executioner | the class buff, 30 s: Reckless Blow (1758) has its full charge at once, 12 601% x2 |

**Simplification**

| what | why it changes little |
|---|---|
| Burning Moxie is an attack speed buff that is always on, if the owner wants it in Parameters | it only matters under the speed cap; the app already takes the speed at its cap of 47% |
| Executioner is left out: the app takes the charge that is best | same damage, a little faster for 30 s |

**Data to add**: none.

**At the start**: nothing.

**Needs**: none beyond what is built.

**Check**, combo A: 1758 counts 25 202% = 2 x 12 601, the full charge. Nothing else depends on a state.

## Sorceress Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/sorceress-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | a counter of 0 to 40, 10 for a shard. Hits add to it; the strong version of a skill takes 10 |
| Strong versions | 4568 14 050%, 4604 21 076%, 4595 x1.4: they come out when 10 or more are there |
| Shard Explosion (1356) | takes all of them: 2805, 6270, 10 395 or 15 180% for 1 to 4 |
| Abyssal Vanguard (4564) | the class buff, 30 s: All AP +45 and 30 fragments |

**Simplification**

| what | why it changes little |
|---|---|
| A normal rotation always has a shard, so 4568, 4595 and 4604 count their strong version always | 4568 pays for itself, and at least 8 skills of the rotation give fragments (S194) |
| 1356 and the absorptions are left out | they spend what the strong versions need |

**Data**: added 2026-12-28 for 4568, 4595, 4604 (played as 1500) and 4840 (played as 94), x1.4 by the sheet, and one hit more for 4604. How much more 4603 (played as 2883) does with a shard is not known, so it counts plain.

**At the start**: 4 shards, by Dark Trade before the fight (S194, a player).

**Needs**: N2 and N3 only if the simplification is refused; N11.

**Check**: 4568 once: 10 taken, 2 hits x 5 = 10 earned. It counts 14 050%, not 14 050 / 1.4 = 10 036%.

## Dark Knight Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/dark-knight-awakening/mechanics.md).

**Rule**: the mark of [Dark Knight Succession](#dark-knight-succession), with the same numbers.

**Simplification**: left out. No combo that we have uses a skill that marks or explodes. If one does, the rule of the Succession holds without a change.

**Data to add**: none.

**At the start**: nothing.

**Needs**: none of its own.

**Check**: combos A and B hold 0 marks and 0 explosions, so they lose nothing.

## Deadeye

Status: draft, not accepted. Page: [mechanics.md](../docs/research/deadeye-ascension/mechanics.md).

**Rule**

| | |
|---|---|
| Ammo | a form: Regular or Marni. 8990 changes it. Nearly every skill has a line for each |
| Switch 'N Load | straight out of Sunset Piercer, Bulletstorm, Mayhem, Run 'N Gun, Suppressing Fire, Perfect Storm or Dust Devil: Kaboom it makes that skill ready again |
| Gunslinger's Standoff (9043) | 30 s of 180: AP +10, +26, +40, and one reset frees all seven |
| Overcharge | the rocket of 9037 does twice as much when the magic is full |

**Simplification**

| what | why it changes little |
|---|---|
| Marni Rounds do a share of the damage with Regular Ammo, in the same time | the pieces of both have the same length for the eight skills that were compared |
| 9043 is left out, as the class buffs of 180 s are for other classes | up for a sixth of the time |

Every use of 8990 swaps the ammunition, also the one that makes a skill ready again (files: its pieces `_Reloaded` put buff 12801 in, or take it out).
So after one reset the next skills do the damage of Marni Rounds, until 8990 is used again.

**Data to add**: for each skill the line of Regular and that of Marni, apart; the ones on cooldown apart.

**At the start**: Regular Ammo. A loop must end with it. Started with Marni Rounds the best combo of 10 s does 1.7% less and the best loop of 14 s at most 2.5% less (`computed` with a one-off run of the generator, 2026-12-28).

**On the screen**: a stance, as the forms of Drakania (owner, 2026-12-28).

**Needs**: N8, N11, N12, N19.

**Check**: Bulletstorm, 8990, Bulletstorm: the second one is off cooldown. Bulletstorm, another skill, 8990: it is not.

## Shai

Status: draft, not accepted. Page: [mechanics.md](../docs/research/shai-talent/mechanics.md).

**Rule**

| | |
|---|---|
| One-Two-Three (3866), first throw, then Go! (4204) | the third attack comes at once, 6595% up to 9 hits |
| Cooldown | that of 3866 goes on |
| We're Gonna Win! (6471) | changes how songs are aimed, not their damage: left out |

**Simplification**: Go! is a flow of 3866, with its own damage and time, that starts after 1 hit (decision 0067).

**Data**: 3866 used on cooldown has its full damage for its first throw, and so has 4204 after it (S71, S258, players). Out of 4204 the files lead only into the second throw of 3866: another skill must come between.

**At the start**: nothing.

**Needs**: N4 (3866 on cooldown), N14.

**Check**: 3866 left after its first throw, then 4204: the first throw, and 9 x 6595 = 59 355% if every hit lands.

## Sorceress Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/sorceress-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | the counter of [Sorceress Succession](#sorceress-succession): 10 for a shard, 4 at most |
| 1796 Grim Reaper's Judgment | takes a shard for one more charge, 10 607% x3 |
| 1804 Violation, 1806 Flow: Requiem | take one too: one more spin, a stronger attack |
| 1800 Blade of Darkness | leaves 3 blades for 6 s, which hit one enemy 4 times, 928% each. None of the 4 when 1801 comes straight after (measured 2026-12-28) |
| 1801 Flow: Cry of Darkness | makes the 3 blades explode, 2 hits of 1398% each: 8 388%. Without them it does nothing |
| Grim Reaper (1792) | the class buff, 30 s: AP +45 |

**Simplification**

| what | why it changes little |
|---|---|
| A shard is always there for 1796 and 1804 | nearly every hit gives fragments, and a pass has 2 or 3 skills that spend |
| 1801 only comes after 1800, with its 3 blades | nothing else uses them |

**Data to add**: the extra charge of 1796, the extra spin of 1804 (38 262% by the sheet, S71).

**At the start**: 4 shards.

**Needs**: N11; N14 for 1806.

**Check**: 1796 with its charge: 18 040 + 3 x 10 607 = 49 861%, its tooltip. 1800 then 1801: 2 x 5187 + 6 x 1398 = 18 762%.

## Maegu Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/maegu-awakening/mechanics.md).

**Rule**: the version of a fan skill is chosen by the skill before it. Out of an Emberclaw skill (7332, 7336, 7344, 7350, 7366) or 7354 or 7356 it is Spiritforged, and so is the fan skill after that one. A break in the chain ends it.

| skill of the fans | Spiritforged, by the sheet |
|---|---|
| Fleche, Ambush | x1.4 |
| Cleave | x1.45 |
| Rhapsody | x1.35 |
| Encore | x1.25 |

**Simplification**

| what | why it changes little |
|---|---|
| A fan skill is Spiritforged when the skill before leads into its Spiritforged start in the files | the files keep the chain themselves: those starts are reached from the Emberclaw skills, Hazy Path and Spiritforged fan skills |
| Twirling Crane, AP +12, is not counted | [decision 0060](decisions/0060-class-passives-in-a-combo.md), point 1 |

**Data**: the factors above. The time of a Spiritforged start is in the files.

**At the start**: not Spiritforged.

**On cooldown**: 7347, 7353 and 7365 may be used for 50% of their damage, by the sheet (S71). A Spiritforged one is that share of the Spiritforged damage: the state is kept through skills on cooldown (S232, a player).

**Needs**: N7, N11, N12.

**Check**, by the sheet's factor: Encore 5 x 2972 = 14 860% plain, 18 575% Spiritforged.

## Dosa Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/dosa-succession/mechanics.md).

**Rule**

| level of fog | lasts | All AP | Critical Hit Rate |
|---|---|---|---|
| 1 | 3 s | +20 | +7% |
| 2 | 6 s | +20 | +12% |
| 3 | 10 s | +20 | +28% |
| 4 | 20 s | +20 | +42% |

A skill that gives fog raises the level by one and starts its time; at 4 it starts the 20 s again. When the time runs out there is no fog.

**Simplification**: in a loop the fog is always at level 4 (the owner). A single pass without fog before it starts at 0 and climbs.

**Data**: which skills give fog is in [`class-passives.json`](../docs/research/damage/class-passives.json). Its AP counts since 2026-12-29 ([decision 0087](decisions/0087-ap-and-monster-dp-of-passives.md)).

**At the start**: a loop: level 4. A single combo: none.

**Needs**: N3, N11.

**Check**: skills with fog at 0, 2, 4 and 6 s: levels 1, 2, 3, 4, then 20 s to the next one. At 0, 4 and 8 s: 1, 1, 1, since level 1 lasts 3 s.

## Berserker Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/berserker-awakening/mechanics.md).

**Rule**: Titan Syndrome (1844) is the class buff, 30 s of 180: Melee AP +35, 1843 charged at once, 1853 loses nothing on cooldown.

**Simplification**: left out, as the class buffs of 180 s of other classes. The app takes the charged line of 1843 already.

**Data to add**: none.

**At the start**: nothing.

**Needs**: none of its own.

**Check**: no combo of the page changes.

## Scholar

Status: draft, not accepted. Page: [mechanics.md](../docs/research/scholar-ascension/mechanics.md).

**Rule**: a circle gives 30 fixed damage on critical hits for 10 s. The two weapons only decide what can follow ([decision 0090](decisions/0090-the-weapon-in-hand.md)).

**Simplification**: left out. It is on for the whole combo and the same for every critical hit, so it can only favour skills with many small hits, and by little.

**Data to add**: none.

**At the start**: nothing.

**Needs**: none.

**Check**: a skill of 10 critical hits gains 300 of damage at most.

## Archer

Status: draft, not accepted. Page: [mechanics.md](../docs/research/archer-ascension/mechanics.md).

**Rule**: Watcher (3915) is the class buff, 30 s of 180: AP +20, Critical Hit Rate +100%, and 3941 and 3932 charged at once.

**Simplification**: left out, as the class buffs of 180 s of other classes. Breath of the Spirit is left out: it adds no attack.

**Data to add**: the lines of 3941 and 3932, plain and full.

**At the start**: nothing.

**Needs**: none of its own.

**Check**: 3941 held to its full charge does the same 22 608% without Watcher; it only takes longer.

## Ninja Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/ninja-awakening/mechanics.md).

**Rule**: Asura (2109) is the class buff, 30 s of 180: AP +20, and 2094 charged at once.

**Simplification**: left out, as for other classes. Stances only decide what can follow ([decision 0090](decisions/0090-the-weapon-in-hand.md)).

**Data to add**: none.

**At the start**: nothing.

**Needs**: none of its own.

**Check**: no combo of the page changes.

## Warrior Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/warrior-succession/mechanics.md).

**Rule**: Warrior's Spirit (4062) adds 3032% to Slash, Prime: Forward Slash and Deep Ground Slash, always.

**Simplification**: it is part of those skills. Already so in the app.

**Data to add**: none.

**At the start**: nothing.

**Needs**: none.

**Check**: Prime: Forward Slash 5049 + 3032 = 8081%, as the app counts.

## Corsair Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/corsair-awakening/mechanics.md).

**Rule**

| helper | called by | its damage |
|---|---|---|
| Actin' Cap'n | the 5 Patraca skills | 1962% x2, once |
| Trio | 6692, 6698, Entangling Vortex | 2632% x2, once |
| Cannoneer Duo | 6700, 6695 | 1846% x2, 6 shots in about 25 s |
| all three | 6701 | |

With the secret weapon (6700) each does 25 or 30% more, but for one time in four.

**Simplification**

| what | why it changes little |
|---|---|
| The Cap'n and the Trio are a fixed addition to the skill that calls them | each attacks once and leaves |
| A call of the Duo counts its first two shots, 4 x 1846 = 7384%, and one within 10 s of the last call counts none | it is called again every 10 s or so: 7384% each time is close to 22 152% in 25 s, and a combo of 10 s does not get the shots of 25 s |
| The secret weapon is left out or an average: + 0.75 x 25% = 18.75% | it fails one time in four |

**Data**: added 2026-12-28: 3924% to 6682, 6689, 6697, 6703 and 7402, 5264% to 6692, 6698 and 6707, both to 6701. The Duo is built since then: 7384%, its first two shots, for a call, and nothing for a call within 10 s of the one before. The secret weapon is not.

**At the start**: no helper.

**On cooldown**: 6704 Pirate's Life For Me may be used for 30% of its damage, by the sheet (S71). Succession does not have it ([decision 0088](decisions/0088-succession-has-no-awakening-skills.md)).

**Needs**: N1 for the time of the Duo, N5 for its shots, N7 for the secret weapon, N11.

**Check**: 6703, a Patraca, adds 2 x 1962 = 3924%; 6692 adds 2 x 2632 = 5264%; 6695 adds 4 x 1846 = 7384% for the Duo, all of whose shots are 12 x 1846 = 22 152%.

## Sage Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/sage-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Overdrive | Casting Speed +10%, always full after 5 skills |
| Reset (6307) | 600 s, 3 s less for each Overdrive over 10 stacks |
| Dimensional Power | 5 s in which 6229 Flow: Form Recall can be repeated |

**Simplification**

| what | why it changes little |
|---|---|
| Overdrive counts as always on, if the owner wants it in Parameters | 2 stacks a skill, 10 s: any combo keeps it. It only matters below the speed cap |
| Reset is left out | even at 3 s less for each skill it is minutes, and it serves the class buff |
| 6229 once after 6287 | no player that we read repeats it |

**Data to add**: none.

**At the start**: Overdrive full.

**Needs**: N14.

**Check**: 5 skills x 2 = 10 stacks: from the sixth skill on the speed does not change.

## Maehwa Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/maehwa-awakening/mechanics.md).

**Rule**: General's Might (2065) is the class buff, 30 s of 180: 2063 Petal Bloom is charged at once.

**Simplification**: left out, as for other classes.

**Data to add**: none.

**At the start**: nothing.

**Needs**: none of its own.

**Check**: 2063 charged: 3 x 12 164 = 36 492%, as the app counts.

## Tamer Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/tamer-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Resonance | the last of 8 skills sets the beast, 1 hour. 2555 Echo asks for one: 8075% x2 for the Dragon, the Tiger or the Turtle, 4038% x4 for the Bird |
| Heuklang | 933% for each hit, at the highest level, with the skills that have a Heuklang Effect, 2 to 8 hits |

**Simplification**

| what | why it changes little |
|---|---|
| Echo is always ready after its cooldown, and the Dragon is on | it is not used up, and all beasts do the same total: 16 150 or 16 152% |
| Heuklang is always out and near: his hits are a fixed addition to each skill | 1 hour, and a fight stays in one place |

**Data**: added 2026-12-28, by the tooltip of each: 1916 2, 1921 5, 1926 3 (the Dragon), 1935 10, 2924 8, 2928 7, 2929 11, 2930 2.

**At the start**: the Dragon and Heuklang.

**Needs**: N11.

**Check**: Allround Spinner: 3 hits and a last of x2 = 5 x 933 = 4665% more.

## Nova Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/nova-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Thornwood Guards | two, called by 5988, 30 s, longer with each order. A skill that gives an order makes both guards attack, 774% a hit each |
| Hits of each guard, by the tooltip | 5970 1; 5967, 5969 2; 5958, 5964, 5999 3; 5859, 5975 4; 5974 6. 5758 has 2 of both together by the sheet, out of two of its three starts |
| Axian | called by 5996, 1 hour: attacks with nine skills, 868% a hit, 3 hits by the sheet. Seven of them can be used in a combo: 5958, 5964, 5967, 5969, 5970, 5999, 5859. In the files 5958, 5964, 5967 and 5969 order him only from some of their starts |

**Simplification**: both are always out. Their damage is a fixed addition to each skill that gives an order, so nothing is tracked.

**Data**: added 2026-12-28. The sheet has other numbers of guard hits: 12 for 5967 and 5859, 6 for 5974 and 5964, 5 for
5999, 3 for 5958, 2 for 5970. The tooltip comes first ([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md),
point 3); a test in the game settles it. The Damage Reduction -20 for 10 s on the hits of both counts since
2026-12-29 (`overrides.json`): given with the use of 5859, 5958, 5964, 5967, 5969, 5970, 5974, 5975 and 5999. Not for 5758,
where the guards attack from two of the three starts only.

**At the start**: guards and Axian are out.

**Needs**: N11.

**Check**: 5970 with one hit of each guard gains 2 x 774 = 1548%, and 3 x 868 = 2604% from Axian. 5967 has 2 x 5034 + 2 x 9975 = 30 018% of its own, 4 x 774 = 3096% from the guards and 2604% from Axian: 35 718%.

## Tamer Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/tamer-succession/mechanics.md).

**Rule**: Heuklang as in [Tamer Awakening](#tamer-awakening), but called by 4477 Prime: Summon Heuklang: 1219% for each of his hits: 5 with 4500 Trample, 3 with 4486 Bolt Wave, 7 with 4490 Roaring, 6 with 4494 Upward Claw, 5 with 4779 Allround Spinner.

**Simplification**: always out and near: a fixed addition to each skill.

**Not built.** With all the hits of each tooltip the generator made combos of Bolt Wave, 3 hits of him at each press, and the
best one gained 28% (`computed`, 2026-12-28). The sheet has him at 4.3% of a combo and says that his attacks cut each other
short, so that is far too much. Until a test says how many land, he is left out: 4 to 5% too little.

**Data to add**: his hits for each skill, once it is known how many land.

**At the start**: Heuklang is out.

**On cooldown**: 4505 Jolt Wave may be used for 55% of its damage, by the sheet (S71).

**Needs**: N11. Upward Claw (4494) begins at its second attack after 4507 and 4779, as the files have it: 15 568%.

**Check**: 4490: 6 x 4601 = 27 606%, and 7 x 1219 = 8533% from him.

## Mystic Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/mystic-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | a counter of 0 to 30 fragments, 10 for a shard |
| With 1 | 2802 Rising Dragon + 12 597%; 2790 Sea Burial + 5038% x2; each takes 1. Without: the plain skill |
| With 2 | 2786 Wave Orb brings the Sea Dragon (7339% x2) at once and takes 2. With fewer: 9698% x2. Charged by holding it has it without shards; let go early with 2, it takes them |
| With 3 | 2671, 3069, 3057, 3058 do more, by an unknown amount; each takes 1. Counted plain |
| 2673 Flow: Prey Hunt | comes out only with 3 shards and takes none. Attack Speed +20% for 20 s |
| 2806 Tranquility | fills all 3. It has no time in our data, so it is no step |

**Shards**: counted in fragments. Each hit gives its own amount, read from the game's files by [`game_files_shards.py`](../scripts/research/game_files_shards.py), which also checks our data against them. Not tested in the game yet.

| fragments a hit | Awakening |
|---|---|
| 4 | 6455, 6794 |
| 3 | 2685, 2787, 2791, 2792, 2795, 2803, 2935, 3066; 3054, its first hit only |
| 2 | 2671, 2679, 2686, 2690, 2761, 2798, 2936, 3055, 3056, 3061, 3064, 3067, 3071, 3258, 6765 |
| 1 | 2670, 2684, 2689, 2705, 3063; 2732 when it begins at its second attack (start b) |
| hit by hit | 2779: 4, 4, 4, then 10; begun later 4, 4, 10 or 5, 10. 2805: 3, 3, 3, 2, 2. 3058: 0, 3, 3. 3062: 1, 0, 0, 0, 3, 3. 4059: 0, 3, 4, 4, 4 |
| 30 with the use | 4058 Raging Wolf |

**Simplification**

| what | why it changes little |
|---|---|
| the four skills that ask for 3 count plain, until question 45 is answered | they are pre-awakening skills, few in a combo |
| the longer charge of a held Wave Orb with fewer than 2 shards is not counted | our data has its time with the shards |

**Data**: the shards are counted since 2026-12-29. Before, 2802, 2790 and 2786 always had theirs. 2672 Crouching Wolf does no damage and has no time, so it is no step.

**At the start**: 3 shards.

**Needs**: N2, N3, N11.

**Check**: with a shard 2802 does 2 x 8723 + 12 597 = 30 043%, without one 17 446%; 2790 does 20 152% or 10 076% (`src/data/classMechanics.test.ts`).

**Open questions**: does a second Hurricane Kick with no wait at the main weapon give 6 a hit, as in Succession? The files can be read so; 3 are counted.

## Ranger Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/ranger-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Regeneration (1897) | leaves a seed |
| One of Wailing Wind, Elven Rage, Nature's Tremble, Wind Blade, Vine Knot, Spirit's Haven | the seed grows: 3092% x2, max 2 hits |

**Simplification**: the seed's damage counts once, with 1897 itself. In every known combo one of the six follows, so there is nothing to track.

**Data to add**: none. The app counts the 4 hits of the seed (12 368%) with 1897, as the sheet does.

**At the start**: nothing.

**Needs**: N4. N2 only if question 25 says that each of the six makes it attack.

**Check**: 1897 then Wind Blade: 3092 x 2 x 2 = 12 368% from the seed, once.

## Wizard Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/wizard-awakening/mechanics.md).

**Rule**: a keeper is always out. 2242 Hellfire does 2380% x4 and not x2, 2235 Cataclysm x3 and not x2, 2245 Bolide of Destruction 846% x3 more, and 2228 Aqua Jail explodes with its strong form.

**Simplification**: only the strong forms exist for the app. Which keeper is out does not matter.

**Data to add**: none for 2242 and 2235: the app counts their strong form alone. 2228 is to be compared hit by hit.

**At the start**: a keeper is out.

**Needs**: N10, if the plain form should ever be shown; else none.

**Check**: the effect of Hellfire counts 4 x 2380 = 9520%, and the app has it so.

## Drakania Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/drakania-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Ions | a counter of 0 to 18 |
| Give | 6921, 6923 9; 6919, 7046 6; 7067, 6911 3 |
| Take 3 each, for the full charge at once | 6900 14 975% x2, 6917 14 226% x2, 6980 13 359% x2, 6904, 6908, 6981 |
| Fewer than 3 | the plain line: 6900 7194% x2, 6917 6844% x2, 6980 7070% x2 |

**Simplification**: none for the count: six skills spend 18 a pass and the givers give 9 + 9 + 6 + 6 at most, so a combo without them runs dry. A loop that uses 6921 and 6923 once each pays for all six.

**Data**: added 2026-12-28: both lines of the six skills, and the ions of five givers; 7067 is not in our data. The way in takes the same time with ions or without. A start that charges in full does the full damage and takes no ion.

**At the start**: 18 ions.

**Needs**: N2, N3, N7, N11, N12, N13.

**Check**: 18 ions, the six skills once each: 0 left, all charged. 6921 and 6923 then give 18 again.

## Hashashin Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/hashashin-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Aal's Breath (5598, in Succession 5667) | five twisters, 10 s |
| Hourglass of Death, Purge or Arid Assault within the 10 s | all five become one of the highest level: 12 hits of 1840%, 22 080% |
| None of them | at most 800% a hit, spread about |

**Simplification**: Aal's Breath counts 22 080% when one of the three follows within 10 s, and 9600% (one small twister that stays on the enemy, as the sheet counts) when none does.

**Data**: added 2026-12-28: 9600% for 5598 and 5667, and 12 480% more for the skill that joins the twisters.

**At the start**: no twister.

**Needs**: N1, N2.

**Check**: 12 x 1840 = 22 080%; 12 x 800 = 9600%.

## Hashashin Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/hashashin-succession/mechanics.md).

**Rule**: that of [Hashashin Awakening](#hashashin-awakening), with 5667 for 5598. 5702 Succession: Arid Assault on cooldown takes every AP buff away: it is not offered on cooldown.

**Simplification**: the same.

**Data to add**: none.

**At the start**: no twister.

**Needs**: N1, N2.

**Check**: combo B, 5667 then 5673 Prime: Purge: 22 080% from the twisters.

## Wukong

Status: draft, not accepted. Page: [mechanics.md](../docs/research/wukong-ascension/mechanics.md).

**Rule**

| | |
|---|---|
| Do energy | 0 to 100%. C (9618) gives 10% a hit (its tooltip): 50% from standing and 30% right after another skill, where it has 3 hits of its 5 (S265, a player, says the same). An empowered skill takes 2.5% (the tooltips of 14 skills) |
| Fighting Buddha | while there is Do energy: 11 skills are empowered (9544 8334% x2 becomes 9626 9667% x2; 9608 10 551% x2 becomes 13 190% x2 and 3087% x4), with a critical hit rate of +100% for +50%. Every "Fighting Buddha-empowered" skill gives All AP +22 for 10 s on hits (tooltip of 9605) |
| Final version | picked when learned: takes the place of rank III |
| Hair (9601) | 10 s: a shadow adds 3087% a hit on some skills |

**Rule of the combo** (the owner, 2026-12-28; [decision 0085](decisions/0085-a-state-that-may-never-run-out.md)): Fighting Buddha is always on, and only the empowered versions count. A combo starts with all the Do energy and is not valid once it reaches 0%. The generator and the suggestions keep 20% or more.

**Simplification**: the energy that hits of other skills give is not counted: no source says how much. The hair's shadows on skills that have no "Shadow Effect" of their own are not counted.

**Data**: the shadow hits of 3087%, 4 of 9608 (38 728% in all) and 2 of 9611 (27 476%), are in `class-mechanics.json`, with no critical hit bonus: their part of the tooltip gives none. The final versions stand in the list of skills in place of rank III, 15 of them, all the ones with the same keys; rank III is gone from the app, and so is the plain Ignite! (9545).

**At the start**: full Do energy.

**Needs**: N7, N10, N11.

**Check**: 12 empowered skills take 12 x 2.5 = 30%, what one C in the middle of a combo gives back (S265). From standing, or with the core Drain, it is 50%: 20 skills. From full, the 40th skill takes the last of it (`src/data/classStates.test.ts`).

## Mystic Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/mystic-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | a counter of 0 to 30 fragments, 10 for a shard |
| Skills in a row | up from the use of a Succession skill until a wait. While it is up, the hits of the next ones give more. A wait ends the row and leaves the fragments |
| With 30 | 5404 13 556% x2, 5406 14 081% x2, 5408 17 137% x2: each takes all 30 |
| With fewer | 6259% x2, 6226% x2, 6552% x2, and nothing is taken |
| 5408 charged by holding | strong without shards too; it then takes those there are |
| 2671 Savage Fang with 30 | does more, by an unknown amount, and takes 10. Counted plain |
| 2673 Flow: Prey Hunt | comes out only with 30 and takes none, so a spender right after it is strong. Attack Speed +20% for 20 s |

**Shards**: each hit gives its own amount, read from the game's files by [`game_files_shards.py`](../scripts/research/game_files_shards.py), which also checks our data against them. "Additional" in the tooltips: what a row gives comes on top. Not tested in the game yet.

| skills | fragments a hit | in a row |
|---|---|---|
| 2787, 5384, 5403, 5405 | 3 | 6 |
| 3056, 3064, 5394, 5398; 3258 from the main weapon (starts a, b) | 2 | 4 |
| 3063 | 1 | 2 |
| 3065, 3068 | 0 | 2 |
| 3059, 3060 | 0 | 1 |
| 3054, its first hit only | 3 | 6 |
| 5387 | 0 | 2, 2, 3, 3; begun later (starts c, d) 3, 3 |
| 5390 | 0, then 3 | 1, 6, 4, 4, 6, 6; from start b 1, 6, 4, 6, 6 |
| 5402 | 1, six of 0, then 5, 5 | 2, 1, 0, 1, 1, 0, 1, 8, 8 |
| 2679 | 4 | 4 |
| 2684, 2685, 2935 | 3 | 3 |
| 2671, 2686, 2690, 2936, 3055 | 2 | 2 |
| 2670, 2689, 2705; 2732 from start b | 1 | 1 |
| 4059 | 0, 3, 4, 4, 4 | the same |
| 4058 Raging Wolf | 30 with the use | the same |

What starts or keeps the row: 2679, 2787, 3054, 3056, 3059, 3060, 3063, 3064, 3065, 3068, 3258 (starts a, b), 5384, 5387, 5390, 5394, 5398, 5402, 5403, 5404 (starts a, b, c), 5405, 5406, 5407 and 5408. The other skills neither add to it nor end it.

**Simplification**

| what | why it changes little |
|---|---|
| 3055 Triple Flying Kick gives 2 a hit always | to one side the files give it no more in a row, to the other 4; which side our start is cannot be told |
| the longer charge of a held 5408 with fewer than 30 is not counted | our data has its time with the shards |
| a dodge does not end the row | a dodge is no step of a combo |

**At the start**: a single combo: none, and no row. A loop: what its last pass leaves.

**Needs**: N2, N3, N11, N12, N13.

**Check** (`src/data/classStates.test.ts`): 2787 Hurricane Kick and 5384 Tornado Kick give 4 x 3 + 2 x 6 = 24 from nothing, so 5404 is weak; right after a spender 4 x 6 + 2 x 6 = 36, so it is strong. That is what S219 says: three skills from nothing, two after a spender. Pansy's loop has 4 strong spenders, 2 x 27 112 + 34 274 + 28 162 = 116 660%, when 5394 Hidden Claw lands all 6 hits before the first 5404: left after 4 of them there are 28.

## Striker Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/striker-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | as in [Mystic Awakening](#mystic-awakening): 3 at most |
| 2481 Crouching Wolf with 3 shards | becomes Prey Hunt (2482), 30 s |
| Prey Hunt | 5358 5898% for 4213% a hit, 5372 charged at once (6528% x3), 4042 4214% for 3571% a hit |
| 5357 Prime: Roaring Tiger with 3 | all 3 hits at 1.211: 7647% x2 and 9175%, 24 466% (measured by the owner, 2026-12-28). It takes 1 |
| 2482 Flow: Prey Hunt | needs 3 and takes 3 |
| Takes 1 of 3 | 2490 and 3047 do more with 3 shards. How much more is not known, so it is not counted, but they take the shard and set off Bloody Fang |
| 3045 Absolute: Rock Smash | takes none, though its tooltip says 1 (tested by the owner, 2026-12-29), so it does not set off Bloody Fang either |
| 3037 Absolute: Taebaek Kick | its charged kick takes one. The starts of our data are the kick without the charge, which gives 2 fragments a hit |

**Shards**: counted in fragments, 10 for a shard. Each hit gives its own amount, read from the game's files by [`game_files_shards.py`](../scripts/research/game_files_shards.py), which also checks our data against them. The owner's tests in the game agree (2026-12-29, the page's "Measured by the owner"). More targets give no more. A use on cooldown gives for the hits it has.

| fragments a hit | Succession |
|---|---|
| 6 | 5352 Prime: Fist Fury (30 for the 5 hits of a full hold) |
| 4 | 2911 |
| 3 | 2553, 2557, 2910, 3046, 4042, 5341, 5348, 5372; 3031, its first hit only |
| 2 | 2551, 3032, 3034, 3037, 5356 |
| 1 | 2549 |
| hit by hit | 3052: 2, 1. 4043: 2, 3, 3 |
| the last hit with those of Prime: Discharge Energy (5330), which follows by itself | 2490: 2, 8. 2550 and 2554: 2, 6. 3035: 3, 5. 3036: 2, 4 |

**Simplification**: Prey Hunt is always on. One Crouching Wolf in each pass of less than 30 s keeps it, and combo C has it. This is our answer to question 35, from the files and a player; the owner can confirm it.

**Data**: added 2026-12-28: the version of 4042 under Prey Hunt (4214% a hit), 5372 charged in every start, and the shards of 5357. Since 2026-12-29 the shards are counted, and 5357 sets off Bloody Fang (2546, Critical Hit Rate +30% for 10 s), as 2482 did, and 2482 gives Attack Speed +20% for 20 s. Since the same day the attacks of Prime: Discharge Energy (5330) after 2490, 2550, 2554, 3035 and 3036 are in our data, as `passive_hits`. They count damage and no fragments: theirs are in the table, with the skill's last own hit.

**At the start**: 3 shards and Prey Hunt.

**Needs**: N7, N11.

**Check**: 4042 counts 4214% a hit and not 3571%, 1.18 times as much. 5357 straight after 2482 has no shard: 20 203% x 2.795 = 56 467%, all critical under Bloody Fang. A second 2482 with no skill between them cannot come out; after 5 uses of 5356 (6 fragments each) it can, after 4 it cannot. 2490 with 3 shards takes one and gives 10 fragments back, so 3 are left. 2490 does 2 x 3647% + 3 x 3647% = 18 235%, the last three from Prime: Discharge Energy.

**Open questions**: Flash Step used on cooldown takes a shard by the game's files. The app does not count it.

## Striker Awakening

Status: draft, not accepted. Page: [mechanics.md](../docs/research/striker-awakening/mechanics.md).

**Rule**

| | |
|---|---|
| Shards | the counter of [Mystic Awakening](#mystic-awakening): 10 for a shard, 3 at most |
| With 2 | 2643 Fallout, 2582 Rampaging Predator and 2573 Skull Crusher do more; each takes 1. 2573 at 1.24, its extra attack too: 6850% x2 and 8883% x2. 2582 at 1.30: 8726% x2. 2643 at 1.20: 7949% x2 (measured by the owner, 2026-12-28). The Echo Spirit Effect gains nothing |
| With 3 | 2482 takes all 3 and starts Prey Hunt, 30 s: 3040 5381% x2 for 3690% x2, 4042 4214% for 3571% a hit, 3039 3672% for 3060%, 5372 charged at once |
| Takes 1 of 3 | 2490, 3047 and 3048 do more with 3 shards. How much more is not known, so it is not counted, but they take the shard and set off Bloody Fang |
| 3045 Absolute: Rock Smash | takes none, though its tooltip says 1 (tested by the owner, 2026-12-29), so it does not set off Bloody Fang either |
| 3037 Absolute: Taebaek Kick | its charged kick takes one. The starts of our data are the kick without the charge, which gives 2 fragments a hit |
| Echo Spirit (2648) | more hits: 2582 1226% x5, 2573 1132% x3, 6458 943% x2 |

**Shards**: counted in fragments, 10 for a shard. Each hit gives its own amount, read from the game's files by [`game_files_shards.py`](../scripts/research/game_files_shards.py), which also checks our data against them. The owner's tests in the game agree (2026-12-29, the page's "Measured by the owner"). More targets give no more. A use on cooldown gives for the hits it has.

| fragments a hit | Awakening |
|---|---|
| 4 | 2647, 2911 |
| 3 | 2569, 2643 without its shards, 2910, 3046, 4042, 5372; 3031, its first hit only |
| 2 | 2490, 2550, 2551, 2554, 2557, 2560, 2576, 2579, 3032, 3033, 3034, 3037, 3041, 3049 |
| 1 | 2549, 2553, 3051, 3052 |
| hit by hit | 2565: 3, 3, 3, 4, 4. 4043: 2, 3, 3 |

**Simplification**

| what | why it changes little |
|---|---|
| Prey Hunt and Echo Spirit are buffs of a fixed time that their skills renew | combo C has both skills in each pass |

**Data**: added 2026-12-28: the shard versions of 2643, 2582 and 2573, and the Prey Hunt versions of 3040, 4042, 3039 and 5372. Prey Hunt is not up at the start: 2482 has a start, and a combo can begin with it. Since 2026-12-29 the shards are counted, the skills that take one set off Bloody Fang (2546, Critical Hit Rate +30% for 10 s), and 2482 gives Attack Speed +20% for 20 s.

**At the start**: 3 shards.

**Needs**: N7 for Prey Hunt and Echo Spirit, N11.

**Check**: 3040 in Prey Hunt: 2 x 5381 = 10 762%, against 7380% without it.

**Open questions**: Flash Step used on cooldown takes a shard by the game's files. The app does not count it.

## Maehwa Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/maehwa-succession/mechanics.md).

**Rule**

| | |
|---|---|
| Petals | 0 to 3; 4687, 4177 and Chase give them |
| Red Blade | the third petal starts it, 30 s; 4687 and 4177 start its time again |
| With it | Prime: Carver, Divider, Decapitation, Red Moon and Blooming do their second set of attacks, and Blooming is much faster |

| Arrows | 3183 Absolute: Stub Arrow loads three and fires a charged shot of its own, 2 × 3194%. Each 4244 Prime: Charged Stub Arrow uses one, for the same damage. 3183 loads again only when none is left, 14 s after the last (measured 2026-12-28) |

**Simplification**: Red Blade is always on: a buff of 30 s that its skills renew (the owner, 2026-12-26). The second set of attacks counts, and All AP +24 ("during Red Blade", tooltip of 4176). The AP is up at the start, and for 30 s after each 4687 or 4177. Tiger Blade (150 s) and Blade of Maehwa (180 s) are left out.

**Data**: added 2026-12-28: damage and time of the second set. The time matters as much: 4674 ends about 55 frames sooner.

**At the start**: Red Blade is on: two dashes and S+LMB before the fight (S142, a player). No arrow is on the bow (`proposed`).

**Needs**: N3, N4, N7, N11, N22.

**Check**: 4687 once in 30 s keeps it on: no pass of a combo is longer than 14 s here. `3183 4244 4244 4244` is 4 × 6388 = 25 552%, a fourth 4244 is refused, and after a wait 3183
comes 14 s after the last 4244. `3183` alone, always critical, with the AP of Red Blade: 6388 × 2.795 × 269 / 245 = 19 603.

## Ranger Succession

Status: draft, not accepted. Page: [mechanics.md](../docs/research/ranger-succession/mechanics.md).

**Rule**: off cooldown four skills fire extra arrows of 953%: 4193 Razor Wind 26, 4196 Tearing Arrow 10, 4188 Blasting Gust 6, 4199 Penetrating Wind 2.

**Simplification**: they are part of the four skills. Call of the Earth is left out.

**Data to add**: none. The app counts all of them; the damage of 12 arrows of 4193 is the class sheet's
([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md)):

| skill | arrows | in the app |
|---|---|---|
| 4193 | 26 x 953 = 24 778% | all: 92 521%, the sheet's figure |
| 4196 | 10 x 953 = 9530% | all: 35 765% |
| 4188 | 6 x 953 = 5718% | all: 44 296% |
| 4199 | 2 x 953 = 1906% | all: 16 228% |

**At the start**: nothing.

**Needs**: none; N4 already keeps a use on cooldown apart.

**Check**: 4193: 13 x 5211 + 26 x 953 = 92 521%, the sheet's figure and the app's.

## Open questions

- None for Kunoichi Succession.
