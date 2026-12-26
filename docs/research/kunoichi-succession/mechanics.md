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
| built by, how much | Ghost: 4650, 4660, 4661. Soul: 4640, 4654, 4659. Spirit: 4643, 4646, 4662. One use gives its jutsu |
| most, and how long | one of each; 30 s each |
| what it changes | 4663 Prime: Danse Macabre: 7484% x2 in place of 5152% x2, and a longer reach. 4664 Prime: Wheel of Wrath: 4032% x2 and 10478% x2 in place of 3368% x2 and 3368% x2 |
| used up or runs out | used up by 4663 and 4664, which end all three; or runs out after 30 s |
| when it does not work | 4663 asks for all three at once, else its plain attack comes. The tooltip of 4629 says a jutsu and its release are lost while the skill that gives it is on cooldown |
| what the app does today | the plain attacks only: 4663 counts 10 304%, 4664 counts 13 472% |
| source of each value | tooltips of 4629, 4663, 4664; buffs 18679, 18680, 18681 in groups 690, 691, 692; the way into 4663 asks for all three buffs; the owner: both skills use them up |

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
| 3107 Absolute: Death's Descent | 3 724 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3118 Absolute: Ground Thrust | 4 500 | 0 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3105 Absolute: Throwing Kick | 3 240 | 1 080 | `not known`: the tooltip lists three kicks; one is read |
| 4664 Prime: Wheel of Wrath | 42 492 | 13 472 | `mechanic`: the release with the three jutsu |
| 3101 Absolute: Wind Slash | 18 992 | 7 122 | `variant`: attacks in several directions, one a use |

## Open questions

- Does 4664 release with one or two jutsu, or only with all three? The way into 4663 asks for three; for 4664 the check is inside the action and was not settled.
- Does a jutsu built twice start its 30 s again? The files give one level for each, so nothing adds up; the new start is `unverified`.

For the game (a test by the owner):

- Kunoichi Succession: use Prime: Wheel of Wrath with only one or two jutsu. Does the release come?
