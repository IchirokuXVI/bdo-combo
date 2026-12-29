# Ninja Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4719 Beheading the Dead (first hit), 4711 Shuriken Malice, 4723 Evasive Shuriken Malice, 4701 Shadow Slash, 4721 Fatal Blow, 4707 Blade Spin, 4720 Fox Claw, 4704 Black Moonlight, 4715 Shuriken Flight, 4038 Ghost Claw, 4701 Shadow Slash, 6796 Heart Aiming, 4711 Shuriken Malice, 3111 Shadow Stomp, 2811 Decapitation, 2756 Moon Dive, 2078 Cut Throat, 4724 Red Rain, 4720 Fox Claw, 4721 Fatal Blow, 4711 Shuriken Malice, 4723 Evasive Shuriken Malice. 11.22 s, 1 101 151% damage, 98 152 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A in the app: 9.16 s, 1 011 503%, 110 404 %/s; ours is 8% higher | `our search` | the same skills but for the order, a second Fox Claw in place of Smokescreen, and Fox Claw ready again for it |
| A in the app is worked out at 43% attack speed, not the 50% of the Parameters | `our data` | at more than 43% a skill comes before its cooldown is over, by our times; the app then takes the highest speed that works |
| B: Fox Claw twice within its cooldown, a wait of 4.40 s in the app | `not known` | the order is `unverified`; `combos.md` reads the second as the use on cooldown, which the app does not put in by itself |
| The app's damage is higher than that of the sheets for the same skills | `our data` | the app adds what the effects of the skills before give to each step (Fatal Blow's first use 22 154%, the later one 23 826%); the sheet has one figure for a row |

The skills below their tooltip are not listed: this spec has its own `skills.json`, checked skill by skill in
[`skills.md`](skills.md), and `combo_compare.mjs scan` does not read it.

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 6796 Prime: Heart Aiming cannot start a combo: nothing leads into it from standing and it has no Quick Slot. In the client only 4701 Shadow Slash and a concealed stand lead to it, as for 3114 of Kunoichi Succession | files | `class_mechanics_facts.py`, FIRST; keys of 6796 |
| The same for 945 Flow: Kick Down, 952 Flow: Fatal Blow Combo and 3118 Absolute: Ground Thrust | files | `class_mechanics_facts.py`, FIRST |
| Usable on cooldown: 3105, 3106, 3112, 3113, 3117, 4701, 4720, 4721, 6797. Only Fox Claw's (4720) share is known, from a sheet: 9396% for 19 574%, 48% | files; sheet | `class_mechanics_facts.py`; `combos.md`, T35 of S01 |
| Same first keys: 2078 Cut Throat and 3105 Throwing Kick (F); 2811 and 2812 (Shift + Z, one of the two can be learned) | files | `class_mechanics_facts.py`, KEYS |
| The buffs 531 (Concealment) and 666 (Malicious Cut) are the only marks an attack or a way in asks for: 666 only for the poison | files | `class_mechanics_facts.py`, STATES |
| 4701 Shadow Slash, 4721 Fatal Blow and 4720 Fox Claw are used off cooldown in all five written combos; only the freestyle of S14 uses Fox Claw again on cooldown, to reach Beheading faster | player | S01, S06, S12, S14, S16 |

The combos of this page scored again with the app of 2026-12-27: A 10.95 s, 95 917 %/s; Ours 11.22 s, 98 152 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: the shares on cooldown of the other eight skills. (3107 Death's Descent and 3118 Ground Thrust count since 2026-12-28.)

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 4720 Prime: Fox Claw on cooldown: attack 2 only, 3915% x4 at 60%: 9 396% | sheet | S71, S01 |
| The game's files have no figure for any skill on cooldown, so the other eight can only be known by a test | files | [use-on-cooldown.md](../damage/use-on-cooldown.md) |
| The spec is played freely, by priority, with no fixed order: strongest ready skill first. 945's attack after 4701 is cut after its first hit | player | S232, written by Elmermol |
| 2078 Cut Throat: about 70% of its hits land on a pack | sheet | S71 |
| Heart Aiming "from Malicious Cut or Fatal Blow" (S01, S232) means that those two cut it short, not that they lead into it: the files let it start only after 4701 or from Concealment | files | [cancels.md](cancels.md) |

**In the app**: right. Fox Claw can be used again on cooldown since 2026-12-28, with 9 396%; no other skill can, as its share is not known. A free order by priority is what the generator already does. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 952 gives the Melee AP +20 of Fatal Blow. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

Still missing: the shares on cooldown of the other eight skills. They are worth little: players use only Fox Claw that way.

## Open questions

None new. Those of the times and cancels are in `combos.md` and `cancels.md`.
