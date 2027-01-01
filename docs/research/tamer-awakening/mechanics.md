# Tamer Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Resonance

| field | value |
|---|---|
| kind | `state` |
| built by, how much | the last of 8 skills decides the beast: Skybound Stab and Flow: Ascension the Vermillion Bird; Beast Rampage and Flow: Intimidation the White Tiger; Allround Spinner and Flow: Soaring Strike the Black Turtle; Moonlight Strike and Flow: Full Moon the Azure Dragon |
| most, and how long | 1 at a time, 1 hour |
| what it changes | 2555 Legendary Beast Dance: Echo has a form for each beast: 4038% x4 for the Bird, 8075% x2 for the others, and an effect: burn; All Evasion +48; the enemy's Damage Reduction -25; Magic AP +28 |
| used up or runs out | Echo: `unverified` |
| when it does not work | no beast: Echo cannot be used |
| what the app does today | not checked: the app lets Echo follow by its ways in alone |
| source of each value | tooltip of 2555; buffs 8006 to 8009 in groups 2218, 2224, 2225 and 2226, asked for by the start of 2555 |

### Heuklang

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1347 Summon Heuklang |
| most, and how long | 60 min |
| what it changes | attacks with some skills: 933% for each hit, at the highest level, 2 to 8 hits |
| used up or runs out | ends by himself |
| when it does not work | she is in water, or he is far |
| what the app does today | not counted: 6 hits of 6123% are all that Allround Spinner has in the app |
| source of each value | tooltips of 1347, 1916 and 1921 |

## Combos

Both are from videos, by two players. The class has no sheet of this spec in the list of S71.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Tamer Awakening BDO: Combo PvE de 12 golpes com bastão e besta 🐾 | YuskeCodex | S128, [video](https://www.youtube.com/watch?v=Wao5SC0xyUw), description | 2026-12-23 | not given | not given | sure: written by the player |
| **B** | BDO Tamer Awakening PvE COMBO & ADDONS | Borsty | S129, [video](https://www.youtube.com/watch?v=OjJHbrxSufE), description | 2025-10-07 | not given | not given | sure: written by the player |

**A**: 1932 Moonlight Strike III, 1940 Flow: Full Moon, 1916 Beast Rampage IV, 1912 Skybound Stab III, 1934 Flow: Ascension, 1921 Allround Spinner IV, 1939 Flow: Soaring Strike, 2555 Legendary Beast Dance: Echo, 1926 Legendary Beast Dance IV, 1927 Cloud Stomping, 6454 Celestial Slam.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The first is named (Moonlight Strike, from the quick slot). The plain LMB before F has no sure skill and is left out.

**B**: 1932 Moonlight Strike III, 1912 Skybound Stab III, 1934 Flow: Ascension, 6454 Celestial Slam, 1921 Allround Spinner IV, 1939 Flow: Soaring Strike, 1940 Flow: Full Moon, 1929 Echo Pierce III, 2555 Legendary Beast Dance: Echo, 1916 Beast Rampage IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. "Hold Resonance: Azure Dragon stance active".

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 1932 Moonlight Strike III, 1940 Flow: Full Moon, 2555 Legendary Beast Dance: Echo, 2915 Absolute: Bolt Wave, 2921 Absolute: Flash, 1306 Dark Gaoler, 2829 Jolt Stab, 4040 Breath Spike, 2923 Absolute: Flash Stance Shift, 1921 Allround Spinner IV, 1939 Flow: Soaring Strike, 1927 Cloud Stomping, 1932 Moonlight Strike III, 1940 Flow: Full Moon, 1929 Echo Pierce III, 2555 Legendary Beast Dance: Echo, 2915 Absolute: Bolt Wave, 2921 Absolute: Flash, 2922 Absolute: Flash Pole Thrust, 2923 Absolute: Flash Stance Shift, 2931 Absolute: Upward Claw. 8.62 s, 877 744% damage, 101 883 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| Our three combos have over 105 000 %/s, among the most of any spec; the two of the players give 68 816 and 71 828 in the same engine | `our search` | skills of the shortsword with little or no cooldown (2915, 2829, 2923, 2921) fill every gap; neither player uses them. Whether they are as fast in the game is not checked |
| 1916 Beast Rampage IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 4 s, 15 484% a use), and our three combos leave it out: the search ranks others higher |
| 2915 Absolute: Bolt Wave: we repeat it, no player does | `our search` | cooldown 0 s, 1 450% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 1909 Celestial Bo Staff Training V | 6 816 | 1 704 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2914 Absolute: Leaf Slash | 11 312 | 1 616 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1926 Legendary Beast Dance IV | 52 042 | 17 944 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2555 Legendary Beast Dance: Echo | 32 302 | 16 152 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 2920 Absolute: Soaring Kick | 2 692 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 2931 Absolute: Upward Claw | 5 796 | 2 898 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Echo does not use the resonance up: none of its effects takes a buff away, and the resonance lasts 1 hour. So it can be used again as soon as its 5 s are over | files | effects of 2555; its ways in ask for one of the buffs 8006 to 8009 |
| Each beast has its own Echo, and out of the same place the ways are looked at in this order: Dragon, Turtle, Tiger, Bird | files | ways into 2555 |
| The Azure Dragon is kept on | player | S129, 2025-10-07: its Echo gives Magic AP +28 |
| Heuklang is two helpers: one that follows (60068) and one that attacks (60048); the text of the summon has 933 | files | effects of 1347 |

**C**, Borsty, S129, in keys: W+F, F (held for 2 skills), Shift+F, Shift+RMB (held for 2), LMB, Space, Shift+Q, S+LMB (held for 2). The Azure Dragon resonance is kept on.

The combos of this page scored again with the app of 2026-12-27: A 9.59 s, 74 349 %/s; B 8.31 s, 73 427 %/s; Ours, made again on 2026-12-28, 8.62 s, 101 883 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: what Heuklang's 933% is worth against her own figures: the attack value of a helper is not in what we read (question 47).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 2555 Echo with the Dragon is used twice: 32 302%, where the app has one use. Also for its add-ons while it is on cooldown | files; player | [class-data-figures.md](../class-data-figures.md); S232 |
| 1926 Legendary Beast Dance has further attacks: 52 042%, app 17 944% | files | the same page |
| The resonance lasts 1 hour, so the choice is made once | tooltip; player | S232 |
| Core: Skybound Stab, Ascension, Allround Spinner, Soaring Strike, with Echo as often as it is ready; opener Moonlight Strike into Flow: Full Moon | player | S240, 2025-05-02, before later changes |
| Heuklang's skills changed on 2026-03-12. A larger change of the class is only on the Global Lab so far | official; player | S231; video 4Top4onCIYc, 2026-12-24 |
| A Korean guide of 2026-11-15 has no speech and no written combo | nothing found | video b9Fq4N_Zo64 |

**In the app**: right, but for the second attacks. Heuklang's hits count since 2026-12-28. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 1937 gives the monster DP -25 of 1916. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

Still missing: how big one of Heuklang's hits is here. In Succession players count 4 to 5% of a combo.

## Open questions

- What 933% of his is worth against her own figures: he may use another attack value.
- Whether Echo uses the resonance up.

For the game (a test by the owner):

- Tamer Awakening: after Legendary Beast Dance: Echo, can you use Echo again without another of the 8 skills?
