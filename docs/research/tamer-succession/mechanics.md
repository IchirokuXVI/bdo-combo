# Tamer Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Heuklang

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Summon Heuklang |
| most, and how long | 60 min |
| what it changes | attacks with some skills: 1219% for each hit; 5 hits with Prime: Trample, 3 with Bolt Wave, 7 with Roaring, 3 and a last of x2 with Allround Spinner |
| used up or runs out | ends by himself |
| when it does not work | she is in water, or he is far |
| what the app does today | not counted: 7 hits of 4647% are all that Prime: Allround Spinner has in the app |
| source of each value | tooltips of 4486, 4490, 4500 and 4779; the 1219% is from 4477 |

## Combos

Both are from videos, by two players. The class sheet (S71) has a third combo in a note (B10), without a total that names its rows.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Succession Tamer PVE COMBO & ADDONS/Buff DEMO | LeSigh | S126, [video](https://www.youtube.com/watch?v=O8mdoL6F-04), description | 2026-08-26 | not given | not given | sure: written by the player |
| **B** | BDO Tamer Succ PvE COMBO & ADDONS | Borsty | S127, [video](https://www.youtube.com/watch?v=e0S-tba7cuk), description | 2025-10-07 | not given | not given | sure: written by the player |

**A**: 4500 Prime: Trample III, 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4494 Prime: Upward Claw IV, 4503 Prime: Surging Tide III, 1306 Dark Gaoler, 4504 Prime: Throat-Burn, 4506 Prime: Fearful Trembling, 4490 Prime: Roaring IV, 4486 Prime: Bolt Wave IV, 4779 Prime: Allround Spinner.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4494 Prime: Upward Claw IV, 2921 Absolute: Flash, 1306 Dark Gaoler, 4503 Prime: Surging Tide III, 4504 Prime: Throat-Burn, 4506 Prime: Fearful Trembling, 4490 Prime: Roaring IV, 4486 Prime: Bolt Wave IV, 4779 Prime: Allround Spinner.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4486 Prime: Bolt Wave IV, 4500 Prime: Trample III, 4486 Prime: Bolt Wave IV, 2921 Absolute: Flash, 2922 Absolute: Flash Pole Thrust, 4486 Prime: Bolt Wave IV, 4504 Prime: Throat-Burn, 1306 Dark Gaoler, 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4486 Prime: Bolt Wave IV, 4505 Prime: Jolt Wave, 2829 Jolt Stab, 4040 Breath Spike, 2923 Absolute: Flash Stance Shift, 4486 Prime: Bolt Wave IV, 4500 Prime: Trample III, 4486 Prime: Bolt Wave IV, 4494 Prime: Upward Claw IV, 4486 Prime: Bolt Wave IV, 2921 Absolute: Flash, 4490 Prime: Roaring IV. 8.68 s, 808 685% damage, 93 209 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| 4779 Prime: Allround Spinner: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 9 s, 28 532% a use), and our three combos leave it out: the search ranks others higher |
| 4506 Prime: Fearful Trembling: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 21 816% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2914 Absolute: Leaf Slash | 11 312 | 1 616 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2920 Absolute: Soaring Kick | 2 692 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| In Succession Heuklang comes from 4477 Prime: Summon Heuklang and does 1219% a hit, not the 933% of 1347 that the page had | files | text of 4477: `SUMMONHAETAE_0(1219)` |
| Heuklang is called once an hour and needs no orders in PvE | player | S216, 2025-07-22 |
| Bolt Wave is used three times a pass, also on cooldown: it is the second best damage for its time and keeps its add-ons on | player | S216, 2025-07-22; 4486 has no cooldown by its tooltip |
| Upward Claw is worth it only when its first attack is skipped | player | S216, 2025-07-22: 4494 was 3050% x2, then 6710% x2; since client 3569, 3538% x2, then 7784% x2 |
| Dark Gaoler is the best damage for its time when its end is cut | player | S216, 2025-07-22 |
| Prime: Trample (AP), Fearful Trembling and Allround Spinner are filler: too slow for their damage | player | S216, 2025-07-22 |
| Jolt Stab leads into another skill of the two choices with S+LMB after its second hit | player | S216, 2025-07-22; the transcript says 'burst spike', 4040 Breath Spike by its sound, unverified |

**C**, Adoro, S216, 2025-07-22, in keys: Shift+LMB, W+RMB, S+RMB, S+LMB (3 times), Shift+LMB, Shift+RMB, Shift+C, Shift+F, F, Shift+LMB, Shift+Z, S+LMB, S+RMB. By name: 4486 Prime: Bolt Wave, 4507 Lightning of Earth, 4494 Upward Claw, 2921 Flash, 4486, 4504 Throat-Burn, 4490 Roaring, 4503 Surging Tide, 1306 Dark Gaoler, 4486, 2829 Jolt Stab and what follows it, 4494.

**D**, the same guide, for the Tungrad Ruins: W+C, Space, Shift+LMB, W+RMB, Shift+RMB, Shift+C; or W+C, Space, Shift+LMB, S+LMB, Shift+F, F.

The combos of this page scored again with the app of 2026-12-27: A 8.78 s, 69 476 %/s; B 8.60 s, 65 005 %/s; Ours, made again on 2026-12-28, 8.68 s, 93 209 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: what Heuklang's 1219% is worth (question 47).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Heuklang does 28 573% of a combo of 660 203%: 4.3%. His attacks cut each other short, so not all of them land | sheet | S71, by Captcha. It answers question 47 roughly |
| 4494 Upward Claw from its second attack: 7784% x2 by the sheet, 13 420% in all by our spec | sheet | S71 |
| Jolt Wave does 55% on cooldown | sheet | S71 |
| The usual cancel is Bolt Wave, Legendary Beast's Power, Bolt Wave | sheet | S71 |
| A Korean video of 2026-11-05 shows a combo on a DPS meter without words | nothing found | video nKrYcTKgh-o, noted for later |

**In the app**: right, but for Heuklang: 4 to 5% too little. Jolt Wave can be used on cooldown, for 55%: the best loop of 14 s at most gives 92 073 %/s against 91 933, and no combo of 10 s gains (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built.

**Buffs, 2026-12-29** (`computed`): the Magic AP +22 that hits of 2923 set off (361) counts ([decision 0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md)). The player combos stay as they were. Best of the generator at 10 s: 90 894 %/s, against 90 098 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- What 1219% of his is worth against her own figures: he may use another attack value.
