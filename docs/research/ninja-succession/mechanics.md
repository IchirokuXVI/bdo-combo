# Ninja Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.
This spec was researched before the others: its combos, times and cancels are in [`combos.md`](combos.md)
and the files beside it, and are only pointed to here.

## Mechanics

None that changes a combo. Looked at: every passive, every tooltip, and the buffs that a skill asks for
in the client. Two small things:

### Shadow Blade's poison

| field | value |
|---|---|
| kind | `mark` |
| built by, how much | hits off cooldown of 9 skills (4693, a passive): Shadow Slash, Fatal Blow, Heart Aiming, Fox Claw, Blade Spin, Dark Frenzy, Crescent Slash, Ankle Cutter, Cut Throat |
| most, and how long | 6 s |
| what it changes | 140 damage, 3 times over 6 s; 420 while 4691 Prime: Malicious Cut is on (30 s, every 180 s). A fixed number, not a percent |
| used up or runs out | runs out |
| when it does not work | the skill is on cooldown |
| what the app does today | not counted; a fixed 420 is nothing next to a skill's damage |
| source of each value | tooltips of 4691 and 4693 |

### Concealment

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1701 Ninjutsu: Concealment, 700 Block Jump, 2755 Oni Shadow |
| most, and how long | 5 s in Succession (buff 8789), 15 s for the others (buffs 4823, 10191) |
| what it changes | monsters do not see him; no damage in the tooltips |
| used up or runs out | any action but movement ends it |
| when it does not work | monsters have seen him already |
| what the app does today | not counted; no damage |
| source of each value | tooltips of 700, 1701, 2080 and 2755; buff group 531 |

## Combos

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Elmermol DPS combo (`B1` of `combos.md`) | ElmermolBDO | S06, [video](https://www.youtube.com/watch?v=kvdDqevN6NA), description | 2026-01-22 | 8.72 s without the first step | 840 079% with critical hits, ours, from the times of S01 | sure: written by the player |
| **B** | Generic combo (`A1` of `combos.md`) | Quiw | S01, tab `28/8/25` | tab dated 28/8/25 | 8.68 s | 799 294% with critical hits | `unverified`: read from the formula |

**A**: 4719 Beheading the Dead (first hit), 4711 Shuriken Malice, 4721 Fatal Blow, 4701 Shadow Slash, 6796 Heart Aiming, 4723 Evasive Shuriken Malice, 4707 Blade Spin, 4720 Fox Claw, 4704 Black Moonlight, 4038 Ghost Claw, 4715 Shuriken Flight, 4711 Shuriken Malice, 3111 Shadow Stomp, 2078 Cut Throat, 2811 Decapitation, 2756 Moon Dive, 4722 Smokescreen, 4721 Fatal Blow, 4724 Red Rain, 4711 Shuriken Malice, 4723 Evasive Shuriken Malice.

**B**: 19 rows of the sheet, in the order of its formula: `combos.md`, "A1".

More, by three other players: `B2` (Leistar, adapted from A), `B3` (AdoSGames) and `B4` (Recknin Gaming)
in `combos.md`. These were already in the repository before this page.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4719 Beheading the Dead (first hit), 4711 Shuriken Malice, 4723 Evasive Shuriken Malice, 4701 Shadow Slash, 4721 Fatal Blow, 4707 Blade Spin, 4720 Fox Claw, 4704 Black Moonlight, 4715 Shuriken Flight, 4038 Ghost Claw, 4701 Shadow Slash, 6796 Heart Aiming, 4711 Shuriken Malice, 3111 Shadow Stomp, 2811 Decapitation, 2756 Moon Dive, 2078 Cut Throat, 4724 Red Rain, 4720 Fox Claw, 4721 Fatal Blow, 4711 Shuriken Malice, 4723 Evasive Shuriken Malice. 8.85 s, 1 054 578% damage, 119 174 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A in the app: 9.16 s, 1 011 503%, 110 404 %/s; ours is 8% higher | `our search` | the same skills but for the order, a second Fox Claw in place of Smokescreen, and Fox Claw ready again for it |
| A in the app is worked out at 43% attack speed, not the 50% of the Parameters | `our data` | at more than 43% a skill comes before its cooldown is over, by our times; the app then takes the highest speed that works |
| B: Fox Claw twice within its cooldown, a wait of 4.40 s in the app | `not known` | the order is `unverified`; `combos.md` reads the second as the use on cooldown, which the app does not put in by itself |
| The app's damage is higher than that of the sheets for the same skills | `our data` | the app adds what the effects of the skills before give to each step (Fatal Blow's first use 22 154%, the later one 23 826%); the sheet has one figure for a row |

The skills below their tooltip are not listed: this spec has its own `skills.json`, checked skill by skill in
[`skills.md`](skills.md), and `combo_compare.mjs scan` does not read it.

## Open questions

None new. Those of the times and cancels are in `combos.md` and `cancels.md`.
