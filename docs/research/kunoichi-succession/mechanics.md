# Kunoichi Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Ninjutsu: Ghost, Soul and Spirit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Ghost: 4650, 4660, 4661. Soul: 4640, 4654, 4659. Spirit: 4643, 4646, 4662. One use off cooldown gives its jutsu; a use on cooldown gives none (the owner, 2026-12-26). No hit is needed: 4662 Prime: Shadow Explosion gives Spirit even when Ghost Step cancels it at frame 1 (the owner, 2026-12-26). The files agree: buff 692 of 4662 is not among those its attacks give, and its first way out has 0 hits |
| most, and how long | one of each; 30 s each, started again by using a skill that gives it (the owner, 2026-12-26) |
| what it changes | 4663 Prime: Danse Macabre: 7484% x2 in place of 5152% x2, and a longer reach. 4664 Prime: Wheel of Wrath: 4032% x2 and 10478% x2 in place of 3368% x2 and 3368% x2 |
| used up or runs out | 4663 and 4664 end all three at once, also when they are used on cooldown, and the added damage is then the same (the owner, 2026-12-26); or runs out after 30 s. So the combo of the class is: fill the three, then Wheel of Wrath at once |
| when it does not work | both ask for all three at once, else the plain attack comes and nothing is used up (4663 by the files, 4664 by the owner, 2026-12-26). The tooltip of 4629 says a jutsu and its release are lost while the skill that gives it is on cooldown |
| what the app does today | the plain attacks only: 4663 counts 10 304%, 4664 counts 13 472% |
| source of each value | tooltips of 4629, 4663, 4664; buffs 18679, 18680, 18681 in groups 690, 691, 692; the way into 4663 asks for all three buffs; the owner: both skills use them up |

The release takes the place of the normal attack, it is not added to it: 2 hits of 4032% and 2 of 10478%, 29 020% in all. Measured by the owner on a scarecrow (2026-12-26): 579.3 x2 and 1505.6 x2 off cooldown, and the same four figures 6 s later, on cooldown. So with the three jutsu Prime: Wheel of Wrath loses no damage on cooldown (about 204 000 %/s, `computed` with the time and criticals of our best combo).

The release takes exactly the same time as the plain attack, for both skills (the owner, 2026-12-27: known from play; only the damage was measured).

### Skills used on cooldown

Measured by the owner on a scarecrow (2026-12-26), damage of one hit in the combat analyzer, critical unless said. "Needs" is the share from which the use is worth its time against the best combo of the generator at 16 s on `main` with #118 (75 237 %/s), `computed`:

| skill | hits | off cooldown | on cooldown | ratio | needs | worth it |
|---|---|---|---|---|---|---|
| 4640 Prime: Fox Claw III, 2460% | 2 | 346.1 | 138.4 | 0.40 | 0.51 | no |
| 4640 the same, extra attack, 4920% (normal hits) | 2 | 295.2 | 118.0 | 0.40 | | |
| 4664 Prime: Wheel of Wrath without jutsu, 3368% | 4 | 483.9 | 222.5 | 0.46 | 0.75 | no |
| 4643 Prime: Fatal Blow III, 4565% | 2 | 642.2 | 192.7 | 0.30 | 0.65 | no |
| 3114 Absolute: Heart Aiming, 2648% | 2 | 372.5 | 186.2 | 0.50 | 0.66 | no |
| 4660 Prime: Crescent Slash, 3611% (normal hits) | 2 | 216.6 | 108.3 | 0.50 | above 1 | no |
| 4661 Prime: Ankle Cutter, 2781% | 2 | 391.2 | 195.7 | 0.50 | above 1 | no |
| 4662 Prime: Shadow Explosion, 7030% | 3 | 989.1 | 271.9 | 0.275 | above 1 | no |

Without the three jutsu, Prime: Wheel of Wrath does 6 194% on cooldown for 13 472% (`computed`). Its very first hit was 473.8, 2% below the others: the critical damage of the owner's character is a little higher after the first hits (cause not known), so the later hits are compared.

Heart Aiming was tested as 3123 Absolute: Shadow Slash, Heart Aiming, Fatal Blow, twice: it needs Concealment, so it cannot follow Fatal Blow (the owner, 2026-12-26). Shadow Slash did 1 hit (98.8, 1648%) before Heart Aiming both times; the app counts 2 there. The app refuses Fatal Blow straight into Heart Aiming, but lets it come after a wait, with no Concealment.

Fatal Blow did 4 hits off cooldown in both tests, not 2: the 2 more are 952 Flow: Fatal Blow Combo ("Hold LMB or RMB after stabbing", "Applies Fatal Blow's damage"), 2 hits of 4565% with a cooldown of its own of 6 s (`BT_UP_Skill_Lunge_Double`). The owner confirmed it with one more test (2026-12-26): the 2 more hits come from the flow, and a use on cooldown has only 2. So Fatal Blow with its flow is 18 260%. `game-skills.json` has these hits since the second round of [`fixed-damage.md`](../game-files/fixed-damage.md).

## Combos

The class sheet (S71) has no combo, only tested groups of 3 to 5 skills. Both combos are from the web.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Kunoichi Succ PvE COMBO & ADDONS | Borsty | S103, [video](https://www.youtube.com/watch?v=I14UneilKG4), description | 2025-09-16 | not given | not given | sure: written by the player |
| **B** | PVE)전승 쿠노이치 침소 (SUCCESSION KUNOICHI Darkseekers' Retreat) | kof007 | S104, [video](https://www.youtube.com/watch?v=hDzsFIsYlaE), description | 2025-04-18 | not given | not given | sure: written by the player |

**A**: 4660 Prime: Crescent Slash, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 4664 Prime: Wheel of Wrath, 4661 Prime: Ankle Cutter, 4659 Prime: Shackles, 4662 Prime: Shadow Explosion, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4654 Prime: Shadow Clone IV, 4650 Prime: Shadow Stomp IV, 4664 Prime: Wheel of Wrath.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Three rounds of three skills, each closed with Prime: Wheel of Wrath. Shift+E (4658) is named as a filler.

**B**: 3123 Absolute: Shadow Slash, 4663 Prime: Danse Macabre, 4660 Prime: Crescent Slash, 4662 Prime: Shadow Explosion, 4659 Prime: Shackles, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4654 Prime: Shadow Clone IV, 4650 Prime: Shadow Stomp IV, 4664 Prime: Wheel of Wrath, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 4661 Prime: Ankle Cutter, 4664 Prime: Wheel of Wrath.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. They mark each S+C (4664) as "3 stack".

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 4660 Prime: Crescent Slash, 4640 Prime: Fox Claw III, 3123 Absolute: Shadow Slash, 4643 Prime: Fatal Blow III, 4650 Prime: Shadow Stomp IV, 4654 Prime: Shadow Clone IV, 2754 Ninjutsu: Sinew Cut, 4664 Prime: Wheel of Wrath, 4646 Prime: Tendon Cutter III, 4662 Prime: Shadow Explosion, 4659 Prime: Shackles, 4031 Ninjutsu: Ankle Splitter, 2079 Hidden Dagger Jutsu, 3101 Absolute: Wind Slash, 2810 Ninjutsu: Heart Snatch, 4663 Prime: Danse Macabre, 4661 Prime: Ankle Cutter, 4660 Prime: Crescent Slash, 4640 Prime: Fox Claw III, 3117 Absolute: Ghost Greeting, 4650 Prime: Shadow Stomp IV, 3123 Absolute: Shadow Slash, 3114 Absolute: Heart Aiming, 4643 Prime: Fatal Blow III, 4664 Prime: Wheel of Wrath, 4658 Prime: Flash Slash IV, 4646 Prime: Tendon Cutter III, 4662 Prime: Shadow Explosion, 4659 Prime: Shackles, 4654 Prime: Shadow Clone IV, 3105 Absolute: Throwing Kick, 4640 Prime: Fox Claw III, 4643 Prime: Fatal Blow III, 4650 Prime: Shadow Stomp IV. 15.98 s, 1 236 353% damage, 77 375 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 4664 closes every group of three different jutsu in both combos; ours uses it only when its plain damage pays | `mechanic` | the release is 29 020% against 13 472%, and the search does not know it |
| A, 4664 Prime: Wheel of Wrath: on cooldown, ready in 3.97 s; put a wait before it | `mechanic` | both players close every three skills with it, in less than its 7 s by our times. Either they wait, or their skills take longer than ours |
| 3101 Absolute: Wind Slash: we repeat it, no player does | `our search` | cooldown 0 s, 7 122% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4663 Prime: Danse Macabre | 25 272 | 10 304 | `mechanic`: the release with the three jutsu |
| 3107 Absolute: Death's Descent | 3 724 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3118 Absolute: Ground Thrust | 4 500 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3105 Absolute: Throwing Kick | 3 240 | 1 080 | `not known`: the tooltip lists three kicks; one is read |
| 4664 Prime: Wheel of Wrath | 42 492 | 13 472 | `mechanic`: the release with the three jutsu |
| 3101 Absolute: Wind Slash | 18 992 | 7 122 | `variant`: attacks in several directions, one a use |

## Open questions

- None on the jutsu.
