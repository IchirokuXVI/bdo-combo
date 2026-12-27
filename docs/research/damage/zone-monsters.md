# Monsters of each zone, and their HP

Checked: 2026-12-25; Nymphamaré and Aetherion Castle 2026-12-27. Region: NA/EU install, client 3561. **Read again once the
update of 2026-12-31 is live.**

Findings, not decisions. The table and the counts are `computed` by
[`game_files_zones.py`](../../../scripts/research/game_files_zones.py), unless a
row says otherwise. How the files are opened:
[`access.md`](../game-files/access.md). Asked for by the owner on 2026-12-25.

The HP read from footage is also data the app reads:
[`monster-hp.json`](monster-hp.json). Change both together. Not in it yet: the single
Coral Nagas and Aetherion Castle, found 2026-12-27, which wait for the choice of a whole pack
([decision 0077](../../../specs/decisions/0077-whole-pack-in-the-generator.md), not built yet).

## Result

| Question | Answer |
|---|---|
| Is the HP of zone monsters in the files we can read? | **no**: the character tables have a field for it, and it is 1 for all 867 monsters of the 112 zones |
| Which characters do have an HP there? | 642 of 9,085 monsters: none of a hunting zone; the ones looked at are guards, objects, summons and event characters |
| Which monsters does a zone have? | yes: the game's own list of zones (Monster Zone Info) names them, 112 zones |
| Which of them are bosses? | yes, by the rank the game gives each monster: 31 monsters, in 27 zones |
| When does a boss appear? | no: none of the 867 is in the client's map of spawn points (95,796 points, nearly all NPCs; one-off count, script not kept) |
| Is the list of zones read right? | yes: 91 of the app's 103 zones are found in it, and 88 of those have the same AP Cap as [`parameters.json`](parameters.json), which comes from another source |

The other tables were searched too, 2026-12-25 (one-off, scripts not kept): 774
of the 777 data tables, all but three of items, for the ids of the zone monsters,
and every byte of the full character record (`characterstatic.dbss`) that differs
between them.

- One number there looks like HP and is not: it is the **experience** of a kill.
  Olun's Golem has 305,670 and the small golems 137,551 to 160,476. But Kzarka has
  10 and Garmoth 0, Rock Elephants have 230 and 304 where one took over 41,000
  damage ([`effects.md`](../game-files/effects.md)), and BDOlytics calls the same
  number `exp`.
- No other field that differs between the monsters can be HP.

## Reading the tables

| Table | What changed from the program's documentation |
|---|---|
| `charactersimply.bss` | rows of 121 bytes, not 119: the character id has 4 bytes, not 2, so every field after it is 2 bytes later. HP is at `0x21`, rank at `0x4F` |
| `dropuihuntinggroundinfo.bss` | the monster ids of a zone have 4 bytes, not 2 |

The program of `access.md` reads the first one wrong without saying so, and
stops on the second. Both are read by the script above, which stops when the
layout is not this one.

## Where an HP can come from

| Source | What it has | Use |
|---|---|---|
| BDO Codex, list of monsters | 9,085 monsters, 5,094 with an HP above 1; values from about April 2022 (below) | **research only**, to compare with other sources. [`codex_monsters.py`](../../../scripts/research/codex_monsters.py) downloads the list; read 2026-12-25 |
| BDOlytics | the same HP for Olun's Golem. Of three monsters read, the two of newer zones (Dehkia, Event Horizon) have experience only | not to be used: its terms forbid scripts and use in another app |
| Altar of Gaming, [monster database](https://bdo.altarofgaming.com/monsters/) | HP of over a thousand monsters, almost all from December 2019 | not used: from before the monsters were reworked. Hystria has a damage reduction of 160 there and 373 in the app, Kratuga 150 and 332. Zones since then are missing or have 0 |
| Garmoth, [patch notes by grind spot](https://garmoth.com/patch-notes/spots) | no HP, but every official note about each of 100 spots since 2021, in full | the index for the changes below |
| Official patch notes | how much the HP of a zone changed, in percent | brings an old HP up to date (below) |
| Garmoth, [combat simulator](https://garmoth.com/character/default/combat-simulator) | no monster HP in its page code | none |
| [BDO PvE Damage](https://docs.google.com/document/d/1ikkAhwMTdrz1Z7PMuzRBjyGttrk20eFdMTstMTOunqo/), a document of a testing group, about August 2022 to February 2023 | no list of HP. It says Codex's damage reductions match what the group measured in the game, except for monsters changed or added later, and brings them up to date with the patch notes, as below | supports the dating of Codex below |
| [Its sheet of zones](https://docs.google.com/spreadsheets/d/1mTPUGVLvp-yaZPSQMHEQ9kOY5DV-NlKsyvAvqtOktPM/) and [data](https://github.com/honuamea/bdo_grindspot_data), last changed 2023-02-26 | HP of Black Shrine bosses only; no Edania | none |
| [Official forum, analyzer results of 32 class specs](https://www.naeu.playblackdesert.com/en-us/Forum/ForumTopic/Detail?_topicNo=77441&_page=1), 2026-08-23; the same test in Korean, [Arca Live](https://arca.live/b/blackdesert/179016961), 2026-08-05 | DPS on a scarecrow for 30 s, no monster of a zone | none for HP |
| Footage of Edania's spots with the analyzer and the loot log on screen | the damage of each pack and how many monsters it had | **the HP of its monsters**: "From the analyzer", below |
| Footage of a pack being killed | the HP bar and the time, so a rough HP ("From footage", below) | a check of the size only |
| Web searches in English, Korean, Japanese, Portuguese and Spanish, 2026-12-25 | no sheet or post with the HP of an Edania monster. Reddit could not be searched | none |

### Time limits in Edania 2

Some spots start over when a pack takes too long, so their packs die within that
time for anyone who clears them. `community`, read 2026-12-25.

| spot | limit | source |
|---|---|---|
| Magaia Temple | about 4 minutes for 15 packs, so 16 s each with the walking; twice | [Migdelta](https://migdelta.com/guides/grind-magaia-temple) |
| Aphrodon Temple | about 20 s for each wave | [Migdelta](https://migdelta.com/guides/grind-aphrodon-temple), [Orbit Games](https://orbit-games.com/en/black-desert-en/pve-bdo-en/guide-aphrodon-temple-in-black-desert-farming-mechanics-drops/) |
| Hermesia | 5 groups killed twice each while a buff lasts; how long is not said | [Migdelta](https://migdelta.com/guides/grind-hermesia-inner-castle) |
| Scales of Judgment | phase 2: 3 groups; the time is not said | [Migdelta](https://migdelta.com/guides/grind-scales-of-judgment) |
| Aresion Temple | none | [Migdelta](https://migdelta.com/guides/grind-aresion-temple) |

### From the analyzer

How it is read, step by step, with the scripts: [`reading-footage.md`](reading-footage.md).
The readings: [`meter-readings/`](meter-readings/). The videos and who made them:
[`../videos.md`](../videos.md). The DPS of each player:
[`dps-from-footage.md`](dps-from-footage.md).

| spot | monster | HP | how sure |
|---|---|---|---|
| Orbita Castle | normal monsters of the single packs, average | about 2.3 million | 2 videos, 2 classes; 1 pack of 8 counted, and the owner says 8 |
| Orbita Castle | Titan, the last boss | about 18 million (17 to 19) | 2 fights, 2 classes, from its health bar |
| Orbita Castle | Gravekeeper Golem | about 7 million, less sure | 1 video, from short pieces of its health bar |
| Nymphamaré Castle | Coral Nagas, average of a pack | about 1.88 million | the owner's recording, 22 packs; 2 videos, 2 other classes, agree |
| Nymphamaré Castle | Coral Naga Chief Shaman, 1 in a pack | about 2.4 million (2.39 to 2.42) | the owner's recording: the damage to one of them |
| Nymphamaré Castle | Coral Naga Lookout, 2 in a pack | about 1.87 million (1.84 to 1.90) | the same |
| Nymphamaré Castle | Coral Naga Trickster, 5 in a pack | about 1.8 million (1.77 to 1.83) | the same |
| Aetherion Castle | Darktouched Spirit Knight, Spirit Shaman and Young Spirit, average | about 2.0 million (2.0 to 2.06) | the owner's recording: 88 kills counted by the game |
| Aetherion Castle | Possessed Muraka | about 12 million (10.7 to 13), less sure | the same recording, 1 fight |
| Tenebraum Castle | Remnants of the Architect, Seer and Watcher, average | about 2.15 million | 1 video; 7 kills in each of 2 packs |
| Tenebraum Castle | Manticore | about 9 million, less sure | the same video; the rest of a pack with it |
| Jade Starlight Forest | average of everything, elites included | about 0.83 million | 1 video; 403 kills counted by the game |
| Sycraia Ruins Lower Zone | average of everything, towers included | about 1.3 million, **or a little more** | 1 video, a whole hour |
| Zephyros Castle | Thebe | about 2.55 million | 2 videos, 2 classes; the kills counted by the game |
| Zephyros Castle | Shadow Knights and Priests, average | about 2.1 million or more, less sure | the same videos, which do not agree (1.7 and 2.1) |
| Gavinya Coastal Cliff | Rock and Boulder Golems, average | about 1.8 million | 2 videos, 2 classes; the kills counted by the game in one |
| Gavinya Coastal Cliff | Sulfur Volcano Golem | about 35 million (31 to 37) | the same videos, from its health bar while it is the only target |
| Aphrodon Temple | normal monsters, average of a pack | about 2.1 million | 3 videos, 3 classes; the kills counted by the game |
| Aphrodon Temple | the weak ones that come in between | about 0.2 million | 1 video, 2 groups counted |
| Hermesia | average of a pack, the Overseer included | about 2.45 million | 3 videos, 3 classes; 1 pack counted |
| Hermesia | boss (Markthanan's Daughter) | about 10 to 11 million | 3 fights in 3 videos |
| Magaia Temple | Sinners, average of a pack | about 2.48 million | 3 classes, 4 videos, before and after the change of September; 3 packs counted |
| Magaia Temple | boss (Priest of the End) | about 20.6 million | 1 fight, 2026-08-29 |
| Aresion Temple | normal monsters, average of a wave | about 16.4 million | 4 videos, 4 classes; the flame's part is an estimate |
| Aresion Temple | Core of Evil, the flame | about 8.5 million (7 to 10) | from its health bar |
| Aresion Temple | the tougher ones of phase 2 | at least 12 million | what is left over; see below |
| Scales of Judgment | average of everything in the packs | **about 30 million, much less sure** (20 to 45) | 2 videos of groups; only one player's damage is seen, taken as a third |
| Event Horizon | normal (Despair-Consumed) | about 12.4 million | 4 videos, 3 classes and an unknown one |
| Event Horizon | elite (Despairbringer) | about 33 million | 3 of those videos |
| Event Horizon | boss (Ibedor) | about 61.2 million | 5 fights in 3 videos |

### From the analyzer: Event Horizon

| monster | HP | from |
|---|---|---|
| normal (Despair-Consumed) | **about 12.4 million** | packs of 6 to 8 with no elite, in two clips |
| elite (Despairbringer) | **about 32.9 million** | what is left of the packs with elites |

Source: Aru, "BDO Event Horizon Rotation Comparison",
<https://www.youtube.com/watch?v=FVfFcyr4Qzg>, 2026-09-28, after the HP +100% of
2026-08-27. Five clips side by side; two were read, one value a second (`measured`,
2026-12-25): the one at the bottom right (3 minutes) and at the top left (2 minutes).

- The analyzer shows the average DPS and whole seconds. DPS x seconds is the damage
  dealt so far. It stops between packs: 6,632,779 x 15, 6,218,231 x 16 and 5,852,452.5
  x 17 are all 99.4917 million.
- The loot log has one line for each kill, x4, x6 or x8, and x16 for an elite.

| clip | pack | damage, millions | kills | gives |
|---|---|---|---|---|
| bottom right | 1 | 99.49 | 8, counted | 12.44 each |
| bottom right | 2 | 74.48 | 6, counted | 12.41 each |
| bottom right | 3 | 140.24 | 6 and 2 elites, counted | 32.9 for an elite |
| bottom right | 4, 5 | 74.50, 74.51 | 6, not counted | 12.42 each |
| bottom right | 6, 7 | 86.59, 98.72 | 7 and 8, not counted | 12.37, 12.34 each |
| top left | 1 | 74.30 | 6, counted | 12.38 each |
| top left | 2, 3 | 74.21, 140.17 | not counted | as packs 2 and 3 above |

Packs of the same size agree within 0.4%, so the analyzer hardly counts damage beyond
the HP. Two later sums also fit: 115.97 is 4 and 2 elites, 82.67 is 4 and 1 elite.

**Read again, and three more videos** (`measured`, 2026-12-25, by
[`footage_auto.js`](../../../scripts/research/footage_auto.js), every second). Of 297
seconds of Aru's clips read by hand and by the script, two differ by one digit, and every
pack is the same.

| video | class | read | normal | elite | Ibedor |
|---|---|---|---|---|---|
| [CooGe](https://www.youtube.com/watch?v=l0eYNTJnos4) (S72), 2026-11-06 | Ranger, Awakening | 24:22 | packs of 6, 8 and 10 counted: 12.40, 12.47, 12.40 | 6 and 2 elites, 139.0: 32.3 | 61.14, 61.09, 61.04 |
| [nihesu](https://www.youtube.com/watch?v=VYzGr8lWcHM) (S73), 2026-10-02 | Hashashin, Awakening | 12:14 | not counted, but the packs are whole numbers of 12.4: 14, 11, 13, 20 | 21 and 2 elites, 326: 33 | 61.00 |
| [Tarly](https://www.youtube.com/watch?v=xSeT6RsqU4o) (S74), 2026-09-22 | Maegu, Succession | 6:44, a whole round | the same: 13, 16, 10 and 8 | not told apart | 61.47 |

- The HP does not depend on the class, and did not change from September to November.
- **Ibedor** comes alone, so his HP is the damage from the first hit to the last.
- A first round of CooGe, 1,651.7 million, is 117 normal monsters and 6 elites: 33.1
  million for an elite.
- Damage over time goes on between packs, about 0.07 million a second for CooGe. That is
  why some packs come out 1 to 3% high. The lowest ones are the best.

**On Ibedor alone our formula misses more than x4** (`computed`, 2026-12-25,
[`footage_formula.mjs`](../../../scripts/research/footage_formula.mjs)). The range is from
typical stats to the best stats with Rage and the class buff all the time.

| class, AP | video, million a second | formula, no multiplier | times missing |
|---|---|---|---|
| Ranger, 2,770 | 3.5 | 0.43 to 0.74 | 4.7 to 8.2 |
| Hashashin, 2,583 | 2.5 | 0.37 to 0.57 | 4.4 to 6.8 |
| Maegu, 2,640 | 2.6 | 0.30 to 0.42 | 6.1 to 8.6 |

So here the blessing is more than x4, or the boss takes more damage than the others, or the
stars' critical damage counts for more. Which one is not known.

### The blessing of the three hardest spots

Aresion Temple, Scales of Judgment and Event Horizon have a buff from an NPC at the
spot that multiplies the damage to their monsters. **About x4** today (`unverified`:
one player's words, and our own checks here and under Aresion Temple).

| what | value | source |
|---|---|---|
| Names | Blessing of Crimsonflare, of Everlight, of Voidreach; 2 hours | the game's files, buffs 46005 to 46007 |
| Displayed AP needed | 413, 413, 418 | [Migdelta](https://migdelta.com/guides/grind-aresion-temple), RaiseYourChicken (below), owner for 418 |
| Its size in the files | not there: the buff names entry 67, 68 or 69 of a list the client does not have | buff type 180 of `buff.dbss`, client 3554 |
| Its size | without it "around a fourth of the damage" at Aresion; at Event Horizon almost none | RaiseYourChicken, [Aresion](https://www.youtube.com/watch?v=9BQkF7dosIw), 2026-10-12, and [Event Horizon](https://www.youtube.com/watch?v=Vdv6AWKnlvg), 2026-11-09 |
| Another view | the attack is doubled | a player on [Inven](https://www.inven.co.kr/board/black/3583/2024337), 2026-10-12. May mean the doubling of the next row |
| Change | its extra damage x2, and the HP of the monsters x2 with it | [official, 2026-08-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10514&countryType=en-US) |
| Side effect | "buff effects targeting specific monsters will not activate" while it is up. Which ones is not said; a draught against Edania monsters may be one | its text in the game |

Event Horizon also gives, from the purple stars, critical damage +20% for 2 minutes with
less DP (buff 46011).

**Checked against our formula** (`computed`, one-off, 2026-12-25). The player shows 2,695
AP. An elite went from full to dead in about 10.5 s: 3.1 million a second. C1 of
Succession Ninja on one monster, with that AP:

| setup | million a second | with x4 |
|---|---|---|
| the app's default stats | 0.46 | 1.8 |
| every hit a critical and from behind, best lightstones, monster DP -20 | 0.61 | 2.4 |
| and Black Spirit's Rage and the class buff all the time | 0.65 | 2.6 |
| and critical damage +20% of the stars | 0.70 | 2.8 |

So the formula with x4 comes within about 10 to 15% of the video, and without it misses
by more than four times. The player's class is not known, so this does not prove the
formula or the x4. Normal monsters lost about 1 million a second, from the first hit on
a pack to the last: that counts the gathering too.

The app does not count this buff: in these three spots its damage in hit points is about
a quarter of the real one. DPS in %/s and the order of combos do not change.

### From the analyzer: Magaia Temple

**About 2.48 million HP for each monster of a normal pack**, as an average: a pack
mixes several kinds of Sinner, and their HP was not told apart. **The Priest of the End
has about 20.6 million**: one fight of 73 s in the first video, 2026-08-29.

| video | class | read | normal packs, million | average after an hour | monsters in the game's report |
|---|---|---|---|---|---|
| [RedCore](https://www.youtube.com/watch?v=Zfc_tN-xvy4) (S67), 2026-08-29 | Lahn, Succession | 12:08, a whole round | 16 in a row, 22.2 to 22.5 | 1.37 after 66:07 | about 2,770 |
| [Kslpx](https://www.youtube.com/watch?v=DhbYqZECbvw) (S82), 2026-09-09 | Berserker, Succession | 6:22 | most 22.3 to 22.9 | 1.85 | 3,459 |
| [Kslpx](https://www.youtube.com/watch?v=MYfUPkUKUIE) (S81), 2026-09-10 | Berserker, Succession, same gear | 10:25, a whole round | most 22.2 to 22.9 | 1.65 | 3,149 |
| [Netherax](https://www.youtube.com/watch?v=zvdtyaExasA) (S83), 2026-10-02 | Maehwa, Awakening | 8:56, a whole round | most 22.4 to 22.8 | 1.64 | 3,172 |

**The change of 2026-09-10 did not touch their HP.** The packs before and after take the same
damage. The [official note](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10577&countryType=en-US)
says the wait before a new group is longer and some loot is lower, and nothing about HP. The
DPS of the same player fell 11% because of the longer walk and wait.

**Do not divide by the monsters in the game's report here.** That gives 1.9 million each, too
low: after the fight the Knights kill about 100 monsters a round while the player stands still.
They give loot and count, with no damage on the analyzer. Seen in the loot log of the first
video, 10:36 to 11:50.

A whole round takes 847 million (first video) or 887 million (the two later ones, the same
within 0.1). The last 3 million of those are Elion's Tears, not a boss.

The rest of this section is of the first video, 2,276 AP in the title, read one value a second
(`measured`, 2026-12-25). The first 2.5 minutes were read twice, by hand and by the script: of
134 seconds in common, 2 differ, by a slip of 100 in the hand reading.

- Eight packs in a row, in millions: 22.33, 22.47, 22.33, 22.20, 22.27, 22.29, 22.24,
  22.28.
- 9 kills in the loot log in each of the three packs counted (1, 2 and 7).
- The average on the analyzer is 1.33 million a second after 2:29 and 1.27 million
  after 14:29, walking included. From the first hit on a pack to the last it is 1.7 to
  2.5 million, 2.1 on average: 0.19 to 0.28 million on each of the 9, 0.23 on average.

**No blessing is needed there.** The three buffs above name Aresion Temple, Scales of
Judgment and Event Horizon only, and neither the guide nor the official notes ask for
one at Magaia. It does have short effects of its own, from the game's files and the
[guide](https://migdelta.com/guides/grind-magaia-temple):

| effect | gives | when |
|---|---|---|
| Unbroken Oath (buff 44203) | extra damage to the monsters there, size not in the files; 1 minute | one of the forms of the third phase ([official, 2026-09-03](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10550&countryType=en-US)), not in the packs measured |
| buffs 44206 and 44207 | critical damage +5% or back attack damage +5%; 20 s | when a Knight leaves |
| Purifying Sacred Power (buff 44205) | the monsters' DP -100; 10 s | not known, so it may have been up in these packs |

**Checked against our formula** (`computed`, one-off, 2026-12-25): the best 10 s combo a
search found for Succession Lahn with the app's own method, on one monster of Magaia
Temple, add-ons always up, no multiplier. The analyzer gives 0.19 to 0.28, on average 0.23.

| setup | AP 2,276 | AP 2,318, as shown in the fight |
|---|---|---|
| typical stats | 0.18 | 0.22 |
| every hit a critical and from behind, best lightstones | 0.22 | 0.26 |
| typical stats, Rage and the class buff all the time | 0.26 | 0.30 |
| both of the last two | 0.31 | 0.36 |

So the formula is of the right size with no multiplier. The combo is not the one the
player used, which was not read.

### From the analyzer: Aresion Temple

Source: RedCore - Archive, Succession Lahn, <https://www.youtube.com/watch?v=oWfP--8dw0c>,
2026-10-10: the same player and class as Magaia Temple, six weeks later, and after the HP
+100% of 2026-08-27. The top left shows 2,512 to 2,554 AP in the fight. The first round of
the spot was read, one value a second (`measured`, 2026-12-25).

| phase of the round | analyzer | what it is | damage, millions |
|---|---|---|---|
| 1 | 0:04 to 3:01 | 8 waves of 9 monsters and a flame, the Core of Evil | 1,244.7: 155.6 a wave |
| 2 | 3:06 to 4:41 | 4 waves of 5 tougher monsters and 9 normal ones, no flame | 833.1: 208.3 a wave |
| 3 and 4 | 4:45 to 9:03 | waves with the flame again, then waves as in phase 2 | 1,825.6 |
| 5 | about 2 minutes | monsters run into the brazier: they drop loot, but the analyzer counts nothing | 0 |

- The first five waves, in millions: 155.9, 155.3, 154.4, 156.4, 156.8. Waves 6 to 8 ran
  into each other. 9 kills in the loot log in each of waves 1 to 4.
- **The flame**: at the start of a wave only the flame is hit. Its bar against the
  damage dealt gives 7 to 10 million, on three flames.
- **A normal monster**: (155.6 - 8.5) / 9 = 16.3 million; 16.2 to 16.5 with a flame of 10
  or 7.
- **The tougher ones** drop about 5 times the loot (20 to 30 against 4 to 6). Phase 2
  leaves (208.3 - 147.1) / 5 = 12 million for each, which is less than a normal one. So
  part of the HP is probably lost in a way the analyzer does not count: 12 million is the
  least it can be.
- The waves of phase 3 that could be told apart are lower, 120 to 142 million. A player
  on [Inven](https://www.inven.co.kr/board/black/3583/2024337) says its monsters explode
  when they die, which would take HP from the others in the same way.
- He starts the analyzer again after each round. The first round ended at 3,903.4
  million: 7.2 million a second while there was something to hit.

**The size of the blessing.** A normal monster lost 1.2 to 1.5 million a second, 1.34 on
average, from the first hit on the monsters of a wave to the last. The formula for the
same class, as for Magaia Temple (`computed`, one-off, 2026-12-25,
[`footage_formula.mjs`](../../../scripts/research/footage_formula.mjs)):

| setup, 2,532 AP | million a second | times missing |
|---|---|---|
| typical stats | 0.26 | 5.1 |
| every hit a critical and from behind, best lightstones | 0.31 | 4.3 |
| typical stats, Rage and the class buff all the time | 0.31 | 4.4 |
| both of the last two | 0.37 | 3.7 |

The same comparison at Magaia Temple misses nothing, so what is missing here is the
blessing: **between x3.7 and x5**, which agrees with the "fourth of the damage" of the
other player. Not counted: the flame knocks the monsters down when it breaks, so more of
the hits are down attacks than at Magaia.

**Read again, and three more videos** (`measured`, 2026-12-25). The first round of the Lahn
ends at 3,903.42 million in both readings.

| video | class | AP in the fight | first 8 waves, each | whole first round |
|---|---|---|---|---|
| RedCore - Archive, above | Lahn, Succession | 2,512 to 2,554 | 155.6 | 3,903.4 |
| [CooGe](https://www.youtube.com/watch?v=sZ3bdT8Fe-c) (S75), 2026-09-06 | Ranger, Awakening | 2,490 shown before the fight | 156.4 | read to 9:54: 4,082.4 |
| [Tarly](https://www.youtube.com/watch?v=hrzd_27XzHg) (S76), 2026-09-20 | Maegu, Succession | 2,632 to 2,637 | 156.9 | 4,000.2 |
| [CaliGGtv](https://www.youtube.com/watch?v=_BdXO7Ox6pQ) (S77), 2026-09-07, filmed before the HP +100% | Ninja, Succession | 2,354 to 2,384 | 76.9, seven waves | not read whole |

- 9 kills in the loot log in each of the three of CooGe's waves where it can be read.
- A normal monster: (156.3 - 8.5) / 9 = **16.4 million**.
- A round is not always the same: monsters that explode take HP the analyzer does not count.
- Waves with the tougher ones: 215 on average for CooGe, four in a row, and 181 to 217 for
  Tarly, against 208 for the Lahn.

**The Ninja had no blessing and half the HP.** He says the video is from before the nerf and
that he had not tried the spot with the NPC's buff. His waves are half of the others',
exactly what HP +100% of 2026-08-27 makes of them: a normal monster had 8.2 million.
It lost 0.17 to 0.24 million a second. The formula with **no** multiplier gives 0.23 to 0.26
for the start of his own combo with typical stats, and 0.35 to 0.40 with Rage and the class
buff (`computed`, `dps_method.py`, Aresion Temple's monsters). So without the blessing
nothing is missing at Aresion either: what the others have on top is the blessing.

| with the blessing | video, on one monster | formula, no multiplier | times missing |
|---|---|---|---|
| Maegu, 2,620 AP | 1.0 to 1.6 | 0.31 to 0.43 | 2.3 to 5.2 |
| Ranger, 2,540 AP | 0.9 to 1.3 | 0.42 to 0.73 | 1.2 to 3.1 |

The ranger's figures count the time spent on the flame and on bringing the monsters
together, so they are the least it can be.

### From the analyzer: Scales of Judgment

**About 30 million HP for each monster, anywhere from 20 to 45 million.** This is much less
sure than the other spots, and must not be used as if it were one of them. The spot is
for groups of three, and the analyzer shows one player.

**The analyzer counts only the player who records.** Alone, packs of the same kind take the
same damage within 1%. Here they go from 100 to 128 million in one video and from 144 to 176
million in the other, as each pack is shared in another way. So the group's damage is taken as
three times the player's (decided by the owner, 2026-12-25). It is an assumption: the Wizard
does more than the Drakania in the same packs, so neither did exactly a third.

| video | class recording | group | packs of one kind, that player's damage | wait between packs |
|---|---|---|---|---|
| [Mitchell M](https://www.youtube.com/watch?v=Dw_0HHrIbAw) (S79), 2026-09-19 | Wizard, Succession, 2,487 AP | Maegu, Dosa | 132 to 176 million, most 144 to 161 | 3 to 5 s |
| [Quendya](https://www.youtube.com/watch?v=Ip1Ok3EBEGg) (S80), 2026-09-13 | Drakania, Awakening, 2,516 AP | Dosa, Witch | 100 to 128 million, most 106 to 119 | 4 to 6 s |

Every kill gives loot to each member, so one player's loot counts the kills of all.

| way | sum | HP |
|---|---|---|
| one pack counted, Drakania | 118.7 x 3 / 10 or 11 kills | 32 to 36 million |
| a usual pack, Wizard, with the same kills | 150 x 3 / 10 or 11 | 41 to 45 million |
| the hour, Drakania | 6.57 million x 3,600 s x 3 = 71,000 million; about 16,000 loot at 5 or 6 a kill is 2,700 to 3,200 kills | 22 to 26 million, elites and bosses included |

`computed` from the readings. The elites, the Priests of the End and Elion were not told apart.
Seen from another side, a group does about 20 to 23 million a second here.

### From the analyzer: Hermesia

**A pack takes about 27 million, in all three videos, whatever the class.** The one pack counted
in the loot log has 11 kills, so about **2.45 million each on average**. One of the eleven gave
x10 and is taken as the Overseer; his HP was not told apart, so he may have more and the others
less.

| video | class | read | packs killed in full, million | average after an hour, million |
|---|---|---|---|---|
| [RedCore](https://www.youtube.com/watch?v=eL08l_8HCjc) (S85), 2026-08-27 | Lahn, Succession | 7:05 | 26.1 to 27.6; two together 53.7 | 1.05 |
| [ryouomoi](https://www.youtube.com/watch?v=Jl3OV2hyMRM) (S86), 2026-08-21 | Nova, Awakening | 8:38 | 26.5 to 27.4 | 1.22 |
| [Kslpx](https://www.youtube.com/watch?v=exy6ZnVpvwE) (S87), 2026-09-09 | Berserker, Succession | 8:45 | 26.5 to 28.3; two together 53.8 | 1.19 |

- **Many packs take less, 17 to 24 million**: the Porters explode and kill others
  ([Migdelta](https://migdelta.com/guides/grind-hermesia-inner-castle)), and that damage is not
  the player's. So do not divide the damage of an hour by the monsters in the game's report:
  that gives 1.6 million.
- **Markthanan's Daughter: 10.0 million** in the Berserker's video, where her name shows and her
  bar goes from full to empty (1:31 to 1:47). The slow stretch at the same place of the round
  takes 11.1 million for the Nova and about 12 for the Lahn, perhaps with other monsters hit.
- Markthanan's Servant, the dragon, was not measured: other monsters are hit at the same time.

### From the analyzer: Aphrodon Temple

**A pack is 10 monsters and takes about 21 million: 2.1 million each.** This is the surest of
the counts: the Lahn's video has the game's own counter of kills on screen, and it goes up by
exactly 10 from pack to pack, ten times in a row.

| video | class | read | packs, million | average after an hour, million |
|---|---|---|---|---|
| [CooGe](https://www.youtube.com/watch?v=BqxeGlQDDMA) (S88), 2026-08-13 | Ranger, Awakening | 10:02 | 20.7 to 22.9, most 20.8 to 21.7 | 0.90 |
| [RedCore](https://www.youtube.com/watch?v=lw3OejEx9kw) (S89), 2026-09-06 | Lahn, Succession | 8:38 | 20.3 to 23.1, most 20.6 to 21.5 | not known |
| [Kslpx](https://www.youtube.com/watch?v=BHOVpDbw2pI) (S90), 2026-09-09 | Berserker, Succession | 1:42 to 9:55 | 20.0 to 24.0, most 20.5 to 21.7 | 0.99 |

- Now and then about 18 weak monsters come at once, 3.4 to 3.9 million for all of them, so
  about **0.2 million each**. The game's report counts them too, so do not divide by it.
- The Ranger's and the Lahn's packs are the same, though he has 2,140 AP and the Lahn 2,340.
- The monsters are Goldfield Harvesters, Keepers and Tillers. Their HP was not told apart.
- The last video is of the day before the [change of 2026-09-10](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10577&countryType=en-US).
  No video read is later.

### From the analyzer: Gavinya Coastal Cliff

| video | class | read | average, million |
|---|---|---|---|
| [lQA3Iw0xqiM](https://www.youtube.com/watch?v=lQA3Iw0xqiM) (S91), 2026-08-06, the day of a change of the spot | Berserker, Succession, 1,990 AP | 9:21 | 0.83 after 60:32 |
| [55oMy_LWl34](https://www.youtube.com/watch?v=55oMy_LWl34) (S102), 2026-08-11 | Seraph, spec not said, 1,983 AP | 4:53, by hand | 0.77 after 58:40 |

- **A Rock or Boulder Golem has about 1.8 million**, the two not told apart. With the Berserker a
  pack takes 14.0 to 14.9 million, eleven times, and the one that could be counted has 8 kills. With
  the Seraph the game counts 45 kills for 79.8 million, 1.77 each, from video 96 to 196, a
  stretch with no Volcano Golem.
- **The Volcano Golem has about 35 million.** While it is the only target, a full bar is worth
  37.2, 35.3 and 36.6 million in three moments of the Seraph's video, where the bar is sharper, and
  about 31 and 33 in two of the Berserker's.
- This replaces 15 million, written here on 2026-12-25. That was what was left of the damage
  after taking off the packs, and it counted every extra piece of loot as a Volcano Golem's. The
  golems that come out when a Sulfur Stalagmite breaks also drop more: x35 to x49.
- The Berserker's hour fits: 3,017 million for 1,380 monsters is about 16 Volcano Golems
  and 1,364 others. (`computed`)
- The Seraph's title says "Soluns". The map says Gavinya Volcano Zone, and the owner confirms it.
- Whether the HP changed after those days was not checked.

### From the analyzer: Zephyros Castle

**Thebe has about 2.55 million.** The Witch's video has the game's counter of kills on screen:
it goes up by 8 with each of the first packs, and those take the same in both videos.

| video | class | read | packs of 8 Thebe, million | average, million |
|---|---|---|---|---|
| [9Gi9Lu3P4vw](https://www.youtube.com/watch?v=9Gi9Lu3P4vw) (S92) | Witch, Succession | 10:15 | 20.2 to 20.7, six in a row | 1.09 after 10:15 |
| [WdxEEIB3U4I](https://www.youtube.com/watch?v=WdxEEIB3U4I) (S93), 2026-08-11 | Seraph | 9:50 | 20.4 to 20.8, six in a row | 0.99 after 41:31 |

- After them come Shadow Knights and Shadow Priests, mixed. By the counter that is **2.06 million
  each** for the Witch (265 kills) and 1.73 for the Seraph (203 kills, from 4:51 on). The two do
  not agree, so something other than the player probably kills some of them (not checked), and
  the higher number is nearer the truth.

### From the analyzer: Sycraia Ruins Lower Zone

One video only: [Netherax](https://www.youtube.com/watch?v=OEOwpvKOtko) (S94), Agent, Succession,
1,972 AP, 2026-08-12.

- The monsters stand spread out and there are no packs, so only the hour can be divided: 1.277
  million a second for 3,600 s is 4,597 million, over the 3,501 monsters of the game's report:
  **about 1.31 million each**, the towers included (`computed`).
- It is a little too low: the orb of a random event kills monsters near it, and the report
  counts them.

### From the analyzer: Tenebraum Castle

One video only: [UBack](https://www.youtube.com/watch?v=qsOjN0xHTys) (S95), Archer, 2026-08-16.
Read: 9:40.

- **A pack takes 15.1 million**: the damage comes in pieces of 15, 30, 45 and 60 million.
- **It has 7 monsters**: 7 lines of loot for the first pack and 7 for the second, read every half
  second. So a Remnant has **about 2.15 million**, the three kinds not told apart.
- From 7:43 of the video on, six pieces of 22 to 24.5 million. A Manticore is among the
  targets there, and a line of 86 loot shows up: what is left over a pack is **about 9 million**.
  That a normal pack stands beside it was not counted.

### From the analyzer: Jade Starlight Forest

One video only: [Netherax](https://www.youtube.com/watch?v=g3AHLZSKpWY) (S96), Maegu, Succession,
2026-12-23. The game's counter of kills is on screen.

- **403 kills took 333.1 million: 0.83 million each** (`computed`), over 4:51 of grind. It mixes
  the three Keepers and their elites, and what is done to totems, lamps and braziers.
- A pack has 8 to 11 monsters and takes 6 to 9 million. The kinds were not told apart: their
  loot differs (Brazier the least, Winter the most), so their HP may too.

### From the analyzer: Orbita Castle

Three videos of fwengli, two classes. How the round goes is from the owner, who has played it
(2026-12-26), and the videos agree: the Graves of Light and Faith with their packs, a
Gravekeeper Golem after each grave, then single packs of 8, then a far bigger pack with the
Titan.

| video | class | read | single packs, million | average, million |
|---|---|---|---|---|
| [mWN7A3fPuRM](https://www.youtube.com/watch?v=mWN7A3fPuRM) (S97), 2026-09-30 | Ninja, Awakening | 14:00 | 16.4 to 20.2, five; 18.5 on average | 0.98 after 18:25 |
| [Cm3q9ECm7jA](https://www.youtube.com/watch?v=Cm3q9ECm7jA) (S98), 2026-09-06 | Agent, Succession | 18:21 | 17.6 to 19.1, four, two at a time | 0.74 after 18:21 |
| [HTi9XnqVcwI](https://www.youtube.com/watch?v=HTi9XnqVcwI) (S99), 2026-08-13 | Ninja, Awakening | 13:29 | none: the player dies before | 0.90 after 13:29 |

- **A normal monster has about 2.3 million**: 18.5 million for a pack of 8. The one pack counted
  in the log has 8 lines and takes 18.6 million. The kinds were not told apart.
- **The Titan has about 18 million.** Once the others are dead its bar and the damage go
  together: 17.4 million for a full bar with the Ninja, 17 to 19 with the Agent.
- **The Gravekeeper Golem has about 7 million, less sure**: it is the only target for a few
  seconds at a time (0.7 million for a tenth of its bar).
- The part with the graves gives no HP: the graves take damage too, and are not counted.
- **Two short buffs.** The white lightning gives DP. The orange one gives +5% attack speed and +5%
  critical hit damage. Neither damages monsters. Both tooltips say "Can deal heavy damage to
  certain monsters", probably the golems and the Titan; the owner noticed no more damage on normal
  monsters. So keep the DPS on the Titan apart from the usual DPS of a class. Source: the owner,
  in the game, 2026-12-26.

### From the analyzer: Nymphamaré Castle

| monster | in a pack | damage dealt to one | its last hit | HP |
|---|---|---|---|---|
| Coral Naga Chief Shaman | 1 | 2,419,152 | about 32,000 | **about 2.4 million** (2.39 to 2.42) |
| Coral Naga Lookout | 2 | 1,898,505 | 55,903 | **about 1.87 million** (1.84 to 1.90) |
| Coral Naga Trickster | 5 | 1,862,916 | 96,774 | **about 1.8 million** (1.77 to 1.86; to 1.83 by the packs) |

**A pack is always these 8, and has about 15 million**: 1.88 million each on average.

Source: the owner's recording (S272), Succession Kunoichi, total AP 1,797, EU, 2026-12-27
(`measured`). The owner reset the analyzer before a pack, killed it, then chose one monster
of each kind in the analyzer's list, which shows the damage dealt to that one alone.

- **The analyzer counts the last hit whole**, also the part beyond the HP. So the HP is at most
  the damage dealt, and more than the damage without the last hit. The middle is used here.
- One monster of each kind was read. The packs check the three together: by the table above
  the HP of a pack is 14.9 to 15.5 million, and a pack cannot have more than the least damage
  that killed one, 15.2 million. That leaves 14.9 to 15.2, so a Trickster has at most
  1.83 million (`computed`).
- Who is in a pack: the analyzer numbers each monster of a kind. At pack 16 it was at Chief
  Shaman 16, Lookout about 32 and Trickster about 80. The game's counter goes up by 8 a pack.
- These 8 are always together, and the Chief Shaman always has the most HP. Source: the owner,
  2026-12-27. So a pack is dead once each monster took about 2.4 million.
- The Coral Naga Frontliner (elite) and the Coral Dreamfish were not met.

| reset | packs | damage, million | a pack, million |
|---|---|---|---|
| 1 | 2 | 31.17 | 15.6 |
| 2 | 19, in 5:11 | 295.04 | 15.53 on average, 15.2 to 15.9 |
| 3 | 1 | 15.72 | 15.72, the one read monster by monster |

**Two videos agree.** Both are from after the HP -10% of 2026-06-18. Their average was taken
as 1.93 million until 2026-12-27; that counted the part of each last hit beyond the HP, about
0.06 million a monster here.

| video | class | read | packs of 8, million | average, million |
|---|---|---|---|---|
| [kEHqich_aNc](https://www.youtube.com/watch?v=kEHqich_aNc) (S100), 2026-08-19 | Mystic, Awakening | 8:47 | 14.6 to 15.6 | 1.00 after 6:09; 0.87 near 59 min |
| [yiw0z__bjkA](https://www.youtube.com/watch?v=yiw0z__bjkA) (S101), 2026-08-10 | Ninja, Awakening | 9:06 | 14.5 to 15.9 | 0.77 after 8:54; 0.70 after 15:31 |

- Over a longer time it agrees: 156 kills for 307 million with the Mystic (1.97), 210 for 409
  million with the Ninja (1.95). (`computed`)
- The rest of the Ninja's video, read only now and then, gives less: 155 kills for 241 million
  (1.56). Why was not looked into.
- Trickster, Lookout and Chief Shaman were not told apart in these two.

### From the analyzer: Aetherion Castle

| monster | HP | from |
|---|---|---|
| Darktouched Spirit Knight, Spirit Shaman, Young Spirit, average | **about 2.0 million** (2.0 to 2.06) | 88 kills in waves with nothing else going on |
| Possessed Muraka (elite) | **about 12 million, less sure** (10.7 to 13) | one fight |

Source: the owner's recording (S272), the same player and day as at Nymphamaré Castle
(`measured`). The damage is the analyzer's own total, the kills are the game's counter
"Defeat 2,000 monsters". Readings:
[`aetherion-castle-owner-2026-12-27.txt`](meter-readings/aetherion-castle-owner-2026-12-27.txt).

| part of the recording | kills | damage, million | each, million |
|---|---|---|---|
| four waves from 2:17 | 35 | 71.87 | 2.053 |
| six waves, 5:15 to 7:19 | 53 | 109.03 | 2.057 |

- A wave is 9 monsters, three of each kind, for about 18.5 million; some have 8, for about 16.3.
- 2.06 counts the last hits whole. At Nymphamaré that is about 0.06 million a monster for the
  same player, so 2.0 is used here (`computed`).
- The three kinds were not told apart. One monster of each chosen in the analyzer's list, as at
  Nymphamaré Castle, would do it.
- **Left out: where monsters die by themselves.** The game says that unstable spirits begin to
  die; they count as kills and take no damage from the player. This is at 1:52 to 2:17, 4:00 to
  4:16 and 4:50 to 5:01.
- **Left out: the mechanic with the crowd**, 7:32 to 8:00. The hits of the Black Spirit's
  Energy are 0.7 to 1.6 million each on monsters that may be nearly dead: 110 to 120 million of
  damage that says nothing about HP.
- **Possessed Muraka:** the last 10.7 million went to it alone, so it has about that at least
  (its last hit, counted whole, was not read). Before that, for 17 s, Knights were hit too; its
  part of that is an estimate from the lines of the log, 0.5 to 2 million. Its health bar could
  not be read.
- The Mutated Muraka and the boss, the Darktouched Root Spirit, were not met.

### From footage: Magaia Temple

An earlier and rougher estimate, kept as a check: 2.48 million is inside its range.

Leistar, Succession Ninja, [video of 2026-08-28](https://www.youtube.com/watch?v=LjldTAspD4I)
(S25), from 1:27. The HP bar at the top was read every 0.1 s (`measured`,
2026-12-25). It shows whichever monster was hit last, so the times are for the
pack, not for one monster.

| pack | bar starts to drop | last bar gone | time |
|---|---|---|---|
| 1 | 1:28.3 | 1:37.2 | 8.9 s |
| 2 | 1:44.7 | 1:51.2 | 6.5 s |

The HP is what the player's combo does in that time (`computed`,
[`dps_method.py`](../../../scripts/research/dps_method.py), sequence `RR M SS FB EM
BS FC BH BM GC SF M ST CT DC MD SM`, `--zone magaia`): damage % / 100 x net AP x
1.45 (75% of the hits from behind). In millions:

| case | AP 2240: 6.5 s | 8.9 s | AP 2340: 6.5 s | 8.9 s |
|---|---|---|---|---|
| no buffs | 1.2 | 1.6 | 2.0 | 2.8 |
| the skills' own buffs | 1.5 | 2.0 | 2.3 | 3.2 |
| with Rage and the class buff | 2.3 | 2.8 | 3.0 | 3.7 |

So **about 1 to 5 million**, with add-ons worth up to +41% on top. Too wide for the
app; enough to see whether an HP is of the right size. What is not known:

- the AP in this clip. The video says the limits can be cleared "with as low as
  2240 AP"; 2340 is the zone's recommended AP. The net AP is small there (145 or
  245), so 100 AP change the result by 69%.
- whether this is the combo played on these packs: it is the one the video teaches,
  and was not checked skill by skill.
- which add-ons and buffs were up.
- Heart Aiming and Alert Stance are left out of the sequence.

### How old BDO Codex's values are

The list has no date. It was dated from the values themselves (`computed`, one-off,
2026-12-25): **about April 2022, before the patch of 2022-04-27.**

Damage reduction in the app = (DP - evasion in Codex) x 1.02, in the zones whose
DP never changed: Protty Cave 230 gives 235, Polly's Forest 180 gives 184, Hystria
365 gives 373. That makes a patch that changed DP visible:

| zone | Codex | x 1.02 | patch of 2022-04-27 | gives | app |
|---|---|---|---|---|---|
| Swamp Fogans, Swamp Nagas | 370 | 377 | +22% | 460 | 462 |
| Orc Camp | 550 | 561 | +10% | 617 | 612 |
| Altar Imps | 350 | 357 | +11% | 396 | 398 |
| Castle Ruins | 360 | 367 | +16% | 426 | 426 |

So Codex has the values from before that patch. Two more signs agree:

- Ferrina (Navarn Steppe) does not show the cut of 40% of 2023-01-11: against 2019
  it fell like the other animals there (0.23; Ferrica and Phnyl 0.22).
- The zones opened from July 2023 on have 0, or a filler such as 4,538 HP with a
  damage reduction of 10 (City of the Dead, Darkseekers' Retreat).

Jade Starlight Forest, opened 2022-04-06, already has values, so the list is not
much older than that patch either. That one date holds for the whole list is an
assumption.

### Can they be used

**Not in the app** (owner, 2026-12-25: what cannot be trusted is kept for research
only).

- **DP can be checked, HP cannot.** With the official changes, the damage reduction
  comes within 4% of the app's in 38 zones. It does not in five: Jade Starlight
  Forest, Orzekea, Primal Giant Post, Saunil Camp and Traitor's Graveyard. So there
  were changes that the notes found do not explain, and one of HP alone would not
  show.
- **The zones played most have none:** all of Edania, Dehkia's Lantern, Ulukita,
  Honglim Base, Dokkebi Forest, Star's End. Of the zones with an AP Cap of 1,030 or
  more, only Olun's Valley, Ash Forest and Crypt of Resting Thoughts pass the
  check.

As an example, Olun's Golem: 18,574,970 x 1.15 x 1.27 x 0.96 = 26.0 million today
(`computed`, `unverified`).

### Official changes of HP

From the notes of
[2025-07-24](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8883&countryType=en-US),
NA/EU, read 2026-12-25. Empty: the notes give no change. A monster with a change
of its own is taken to have that one in place of the zone's (`unverified`).

| zone | DP | HP | monsters with a change of their own |
|---|---|---|---|
| Roud Sulfur Mine [Dehkia's Lantern] | +4% | +100% | |
| Pila Ku Jail [Dehkia's Lantern] | +6% | +50% | |
| Hystria Ruins [Dehkia's Lantern] | +4% | +100% | |
| Aakman Temple [Dehkia's Lantern] | +4% | +50% | |
| Cadry Ruins [Dehkia's Lantern] | +22% | | Black Mage +150%; Fighter, Armored Fighter +200%; the weakened ones +300%; Commander +215% |
| Crescent Shrine [Dehkia's Lantern] | +33% | +125% | Chief Gatekeeper +80% |
| Tunkuta [Dehkia's Lantern] | +6% | +45% | |
| Thornwood Forest [Dehkia's Lantern] | +12% | +29% | Dark Knight +80% |
| Ash Forest [Dehkia's Lantern] | +32% | +60% | |
| Cyclops Land [Dehkia's Lantern] | +6% | | Cyclops +6%; Baby Gargoyle +50% |
| Olun's Valley [Dehkia's Lantern] | +28% | -27% | |
| Ash Forest [Dehkia's Lantern II] | +32% | +30% | Gairas (Void Absorbed) +169% |
| Olun's Valley [Dehkia's Lantern II] | +7% | +1,150% | Olun's Golem -23%; Golem's Left Arm +108% (DP +346%); Golem's Heart +400% |
| Primal Giant Post [Elvia] | +7% | +200% | |
| Hexe Sanctuary [Elvia] | +16% | | |
| Quint Hill [Elvia] | +30% | +170% | |
| Orzekea | +38% | +20% | Alketa +40% |
| Winter Tree Fossil (Hard) | +2% | | |
| Honglim Base | -1% | +200% | |
| Jade Starlight Forest | +15% | +50% | |
| Gyfin Rhasia Temple (Underground) | +40% | | |
| Ash Forest | +107% | | |
| Crypt of Resting Thoughts | +107% | +41% | |
| Yzrahid Highlands | +23% | | |
| City of the Dead | +41% | | |
| Tungrad Ruins | +42% | | Ascetic, Executioner -30% |
| Darkseekers' Retreat | +37% | -15% | |
| Dokkebi Forest | +32% | | |
| Fortunate Golden Pig Cave | +29% | +30% | Golden Pig King +48% |
| Golden Pig Cave | +35% | | Golden Pig King +9% |
| Olun's Valley | +83% | -27% | Olun's Golem -4%; Golem's Left Arm +9% (DP +179%) |

### The other official changes of HP and DP

Found with Garmoth's pages, 2026-12-25, then each read in the official note too;
none differed. Percentages only: 2021-03-24 (Orc Camp), 2021-09-01 (Shadow
of Gahaz) and 2021-09-29 (Altar Imps, Swamp Nagas, Castle Ruins) changed HP or DP
without saying by how much, so an HP from before those dates cannot be brought up
to date there. The bosses of the Throne of Edana are left out: they are not in a
hunting zone. Garmoth's pages missed the changes of the Swamp Fogans and Nagas of
2022-04-27, so others may be missing.

(*) The notes say "increased by 111%", 116% and 122%. The app's numbers show it
was **to** 111%, 116% and 122% ("How old", above). The HP of the same patch, "by
150%" and "130%", may be meant the same way: +50% and +30%.

| date | zone | change |
|---|---|---|
| [2021-03-24](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=609&countryType=en-US) | Biraghi Den, Altar Imps, Orc Camp | normal monsters HP -20%; Red Orc Wizard -30% |
| [2021-03-24](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=609&countryType=en-US) | Bloody Monastery | Muskan HP -30% |
| [2021-10-20](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=1950&countryType=en-US) | Swamp Fogans | Traval HP -50% |
| [2022-04-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=3052&countryType=en-US) | Altar Imps | DP +11% (*) |
| [2022-04-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=3052&countryType=en-US) | Castle Ruins | DP +16% (*) |
| [2022-04-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=3052&countryType=en-US) | Swamp Fogans | normal monsters and [Violent] Swamp Fogan Warrior HP +150% (*); DP +22% (*), Traval and Titium too |
| [2022-04-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=3052&countryType=en-US) | Swamp Nagas | DP +22%; normal monsters HP +130% (*); Commander HP +150% (*) |
| [2022-04-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=3052&countryType=en-US) | Orc Camp | DP +10% |
| [2022-10-26](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=4167&countryType=en-US) | Padix Island | HP -20% |
| [2022-12-14](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=4466&countryType=en-US) | Protty Cave | Sid Protty HP -93%, DP +160%; Ootheca HP -50%, DP +140% |
| [2023-01-11](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=4655&countryType=en-US) | Navarn Steppe | Ferrina HP -40% |
| [2023-05-17](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=5283&countryType=en-US) | Vessel of Inquisition | HP +50% |
| [2023-12-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6278&countryType=en-US) | Crypt of Resting Thoughts | HP +24%; evasion -16.4% |
| [2023-12-13](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6315&countryType=en-US) | Olun's Valley | Olun's Golem HP +15%; Golem's Left Arm -33%, with Dehkia's Lantern too |
| [2024-01-03](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6415&countryType=en-US) | Crypt of Resting Thoughts, Olun's Valley, Ash Forest | HP +27% |
| [2024-01-03](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6415&countryType=en-US) | Gyfin Rhasia Temple (Underground) | HP +6% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Abandoned Monastery (Restricted Territory) | HP +17% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Gyfin Rhasia Temple (Upper) | HP +14% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Tunkuta | HP +13% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Star's End | HP +12% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Padix Island | HP +11% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Sycraia Ruins (Abyssal) | HP +10% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Hystria Ruins, Thornwood Forest | HP +9% |
| [2024-03-06](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6701&countryType=en-US) | Aakman, Kratuga Ancient Ruins | HP +8% |
| [2024-05-14](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=6994&countryType=en-US) | Tungrad Ruins | Visionary HP -50%; the Ascetics that come with Putarek -50% |
| [2025-07-24](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8883&countryType=en-US) | 31 zones | the table above |
| [2025-07-31](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8921&countryType=en-US) | Hexe Sanctuary [Elvia] | HP +100%, a mistake of 2025-07-24 corrected |
| [2025-08-07](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8950&countryType=en-US) | Honglim Base | Lynx Bandits HP -20%; Fox and Raccoon -25%; Boar -30% |
| [2025-08-07](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8950&countryType=en-US) | Tungrad Ruins | Ascetic HP -10% |
| [2025-08-07](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8950&countryType=en-US) | Cadry Ruins [Dehkia's Lantern] | Commander HP -20%; Fighter, Armored Fighter -10% |
| [2025-08-07](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=8950&countryType=en-US) | Olun's Valley [Dehkia's Lantern II] | small golems HP -30%; Golem's Heart -20% |
| [2025-09-04](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=9036&countryType=en-US) | Orbita Castle | Graves of Light and Faith HP +100% |
| [2025-09-11](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=9063&countryType=en-US) | Orbita Castle | Gravekeeper Golem HP -20% |
| [2026-06-18](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10186&countryType=en-US) | Nymphamaré Castle | Coral Naga Trickster, Keeper HP -10% |
| [2026-08-27](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10514&countryType=en-US) | Aresion Temple, Scales of Judgment, Event Horizon | HP +100% |
| [2026-12-17](https://www.naeu.playblackdesert.com/en-US/News/Detail?groupContentNo=10989&countryType=en-US) | Honglim Base | DP +19% |

## Zones

**Rank** is the game's own. It is not proof of what stands in a pack:

- Statues and towers are in the list too, mostly as Normal.
- Some monsters that come alone, or only at a stage, are not Boss: in Olun's
  Valley, Olun's Golem is Normal like the small golems.
- So which monster is the target of a pack is for a player to say.

**Zone in the app** is the name in `parameters.json`; empty when the app does not
have the zone.

Three AP Caps differ between that file and the game's list: Protty Cave (280,
game 200), Traitor's Graveyard (255, game 480) and Waragon Nest (250, game 280).
Which is right was not checked. The app's Hexe Sanctuary and Rhutum Outstation
are the Elvia ones, by their caps.

Twelve zones of the app are not in the game's list: the ten bosses with
"C8/C9/C10" in their name, Vessel of Inquisition Pillars and Tooth Fairy Forest.

<!-- table:begin -->
| zone in the game | level | zone in the app | rank | monsters |
|---|---|---|---|---|
| Event Horizon | 75 | Event Horizon | Normal | Despair-Consumed Knight; Despair-Consumed Valkyrie; Despair-Consumed Blader; Despair-Consumed Mercenary; Despair-Consumed Archer; Despair-Consumed Sorceress; Despair-Consumed Successor; Despair-Consumed Mermaid; Despair-Consumed Pirate |
| Event Horizon | 75 | Event Horizon | Elite | Despairbringer |
| Event Horizon | 75 | Event Horizon | Boss | Ibedor |
| Aresion Temple | 74 | Aresion Temple | Normal | Curved Blade; Tempered Spear; Steadfast Arrow; Herald of Flame |
| Scales of Judgment | 74 | Scales of Judgment | Normal | Aetos; Sinner of Accusation; Sinner of Incitement; Sinner of Blind Faith; Sinner of Rejection; Sinner of Invasion |
| Scales of Judgment | 74 | Scales of Judgment | Elite | Priest of the End |
| Scales of Judgment | 74 | Scales of Judgment | Boss | Elion's Resentment |
| Magaia Temple | 73 | Magaia Temple | Normal | Sinner of Accusation; Sinner of Incitement; Aetos; Sinner of Blind Faith; Sinner of Rejection; Sinner of Invasion |
| Magaia Temple | 73 | Magaia Temple | Elite | Priest of the End; Knight of Famine; Knight of Conquest; Knight of War |
| Hermesia Inner Castle | 72 | Hermesia Castle | Normal | Markthanan's Daughter; Enslaved Overseer; Enslaved Miner; Enslaved Porter; Markthanan's Servant |
| Aphrodon Temple | 71 | Aphrodon Temple | Normal | Goldfield Scarecrow; Goldfield Harvester; Goldfield Tiller; Goldfield Keeper; Goldfield Sower |
| Gavinya Coastal Cliff | 71 | Gavinya Coastal Cliff | Normal | Sulfur Boulder Golem; Sulfur Rock Golem |
| Gavinya Coastal Cliff | 71 | Gavinya Coastal Cliff | Elite | Sulfur Volcano Golem |
| Gavinya Coastal Cliff | 71 | Gavinya Coastal Cliff | Hero | Sulfur Hornstone; Sulfur Stalagmite |
| Star's End | 70 | Star's End | Normal | Apostle of Corruption; Harbinger of Defilement; Apostle of Immorality; Harbinger of Corruption; Harbinger of Immorality |
| Star's End | 70 | Star's End | Elite | Unstable Star Debris; Apostle of Malevolence |
| Star's End | 70 | Star's End | Boss | Incarnation of Corruption |
| Sycraia Ruins Lower Zone | 70 | Sycraia Abyssal Ruins (Lower) | Normal | Pirash; Lykin; Kureba; Elmermol |
| Sycraia Ruins Lower Zone | 70 | Sycraia Abyssal Ruins (Lower) | Elite | Tower of Restoration; Eyes of the Deep Sea; Force Field Defender |
| Zephyros Castle | 70 | Zephyros Castle | Elite | Beelzebub |
| Zephyros Castle | 70 | Zephyros Castle | Hero | Thebe; Zephyros Shadow Knight; Zephyros Shadow Priest; Metis |
| Dark Energy Floodlands (Great Red Spot) | 69 | (Great Red Sea) Dark Energy Floodlands | Normal | Black Spirit-consumed Knight; Black Spirit-consumed Valkyrie; Black Spirit-consumed Sorceress; Black Spirit-consumed Successor; Black Spirit-consumed Archer |
| Dark Energy Floodlands (Great Red Spot) | 69 | (Great Red Sea) Dark Energy Floodlands | Boss | Titan; Manticore; Beelzebub; Enslar; Cartian; Caphras |
| Dark Energy Floodlands (Orbita) | 69 | (Orbita) Dark Energy Floodlands | Normal | Black Spirit-consumed Knight; Black Spirit-consumed Valkyrie; Black Spirit-consumed Sorceress; Black Spirit-consumed Successor; Black Spirit-consumed Archer |
| Dark Energy Floodlands (Orbita) | 69 | (Orbita) Dark Energy Floodlands | Boss | Titan; Manticore; Beelzebub; Enslar; Cartian; Caphras |
| Dark Energy Floodlands (Zephyros) | 69 | (Zephyros) Dark Energy Floodlands | Normal | Black Spirit-consumed Knight; Black Spirit-consumed Valkyrie; Black Spirit-consumed Sorceress; Black Spirit-consumed Successor; Black Spirit-consumed Archer |
| Dark Energy Floodlands (Zephyros) | 69 | (Zephyros) Dark Energy Floodlands | Boss | Titan; Manticore; Beelzebub; Enslar; Cartian; Caphras |
| Tenebraum Castle | 69 | Tenebraum Castle | Normal | Remnant of the Architect; Remnant of the Seer; Remnant of the Watcher |
| Tenebraum Castle | 69 | Tenebraum Castle | Elite | Manticore |
| Jade Starlight Forest | 68 | Jade Starlight Forest | Normal | Okjinsini Winter Keeper; Okjinsini Lamp Keeper; Okjinsini Brazier Keeper |
| Jade Starlight Forest | 68 | Jade Starlight Forest | Elite | Okjinsini Winter Keeper; Okjinsini Lamp Keeper; Okjinsini Brazier Keeper |
| Orbita Castle | 68 | Orbita Castle | Normal | Gravekeeper Golem; Gravewarden of Dawn; Gravewarden of Dusk |
| Orbita Castle | 68 | Orbita Castle | Elite | Titan |
| Gyfin Rhasia Temple (Upper) [Dehkia's Lantern] | 67 | [Dehkia] Gyfin Rhasia Temple (Upper) | Normal | Gyfin Rhasia Guard; Gyfin Rhasia Flamen; Gyfin Rhasia Decimator |
| Gyfin Rhasia Temple (Upper) [Dehkia's Lantern] | 67 | [Dehkia] Gyfin Rhasia Temple (Upper) | Elite | Gyfin Rhasia Guard; Gyfin Rhasia Flamen; Gyfin Rhasia Decimator |
| Gyfin Rhasia Temple (Upper) [Dehkia's Lantern] | 67 | [Dehkia] Gyfin Rhasia Temple (Upper) | Hero | Gyfin Rhasia Crusher |
| Nymphamaré Castle | 67 | Nymphamare Castle | Normal | Coral Dreamfish; Coral Naga Trickster; Coral Naga Lookout; Coral Naga Chief Shaman |
| Nymphamaré Castle | 67 | Nymphamare Castle | Elite | Coral Naga Frontliner |
| Orzekea | 67 | [Elvia] Orzekea | Normal | Centarion; Spiran; Leos |
| Orzekea | 67 | [Elvia] Orzekea | Elite | Alketa |
| Orzekea | 67 | [Elvia] Orzekea | Hero | Centarion; Spiran; Leos |
| Aetherion Castle | 66 | Aetherion Castle | Normal | Darktouched Spirit Knight; Darktouched Spirit Shaman; Darktouched Young Spirit |
| Aetherion Castle | 66 | Aetherion Castle | Elite | Mutated Muraka; Possessed Muraka |
| Aetherion Castle | 66 | Aetherion Castle | Boss | Darktouched Root Spirit |
| Gyfin Rhasia Temple (Underground) | 66 | Gyfin Rhasia Underground | Normal | Gyfin Rhasia Decimator; Gyfin Rhasia Flamen; Gyfin Rhasia Guard; Gyfin Rhasia Crusher |
| Gyfin Rhasia Temple (Underground) | 66 | Gyfin Rhasia Underground | Elite | Gyfin Rhasia Flamen; Gyfin Rhasia Guard; Gyfin Rhasia Crusher; Gyfin Rhasia Decimator; Butcher of Gyfin Rhasia |
| Mirumok Ruins [Dehkia's Lantern] | 66 | [Dehkia] Mirumok Ruins | Normal | Mirumok; Degraded Old Tree Treant; Degraded Ruins Tree Treant; Voraro |
| Mirumok Ruins [Dehkia's Lantern] | 66 | [Dehkia] Mirumok Ruins | Elite | Old Mirumok |
| Ash Forest [Dehkia's Lantern II] | 65 | [Dehkia II] Ash Forest | Normal | Volkras; Barnas; Gairas |
| Darkseekers' Retreat | 65 | Darkseeker's Retreat | Normal | Mournful Darkseeker; Punitive Darkseeker; Vengeful Darkseeker; Darkseeker |
| Darkseekers' Retreat | 65 | Darkseeker's Retreat | Elite | Eternal Darkseeker; Mournful Darkseeker; Punitive Darkseeker; Vengeful Darkseeker |
| Fortunate Golden Pig Cave | 65 | Fortunate Golden Pig Cave | Normal | Elite Golden Pig; Raider Golden Pig |
| Fortunate Golden Pig Cave | 65 | Fortunate Golden Pig Cave | Boss | Golden Pig King |
| Golden Pig Cave | 65 | Unlucky Golden Pig Cave | Normal | Elite Golden Pig; Raider Golden Pig |
| Golden Pig Cave | 65 | Unlucky Golden Pig Cave | Boss | Golden Pig King |
| Olun's Valley [Dehkia's Lantern II] | 65 | [Dehkia II] Olun's Valley | Normal | Boulder Golem; Rock Golem; Olun's Golem; Indomitable Golem; Golem's Heart |
| Cadry Ruins [Dehkia's Lantern] | 64 | [Dehkia] Cadry Ruins | Normal | Cadry Fighter; Cadry Black Mage; Cadry Armored Fighter |
| Cadry Ruins [Dehkia's Lantern] | 64 | [Dehkia] Cadry Ruins | Elite | Cadry Commander |
| Dokkebi Forest | 64 | Dokkebi Forest | Normal | Prankkebi; Strongkkebi; Philosophkebi; Combatkebi |
| Tungrad Ruins | 64 | Tungrad Ruins | Normal | Tungrad Visionary; Tungrad Ascetic; Tungrad Executioner |
| Tungrad Ruins | 64 | Tungrad Ruins | Boss | Tungrad Putarek |
| Ash Forest [Dehkia's Lantern] | 63 | [Dehkia] Ash Forest | Normal | Volkras; Barnas; Gairas |
| City of the Dead | 63 | City of the Dead | Normal | Tehmelun Military Dog; Tehmelun Messenger; Tehmelun Seeker; Tehmelun Elite Soldier |
| City of the Dead | 63 | City of the Dead | Hero | Tehmelun Creed Knight |
| Crescent Shrine [Dehkia's Lantern] | 63 | [Dehkia] Crescent Shrine | Normal | Crescent Follower; Crescent Watcher; Crescent Guardian; Argos Obsidian Energy |
| Crescent Shrine [Dehkia's Lantern] | 63 | [Dehkia] Crescent Shrine | Boss | Crescent Chief Gatekeeper |
| Cyclops Land [Dehkia's Lantern] | 63 | [Dehkia] Cyclops Land | Normal | Baby Gargoyle |
| Cyclops Land [Dehkia's Lantern] | 63 | [Dehkia] Cyclops Land | Hero | Cyclops |
| Olun's Valley [Dehkia's Lantern] | 63 | [Dehkia] Olun's Valley | Normal | Boulder Golem; Rock Golem; Olun's Golem; Indomitable Golem |
| Quint Hill [Elvia] | 63 | Quint Hill | Normal | Troll; Troll Warrior; Troll Thrower; Troll Shaman; Troll Porter; Troll Catapult; Troll Elite Warrior |
| Quint Hill [Elvia] | 63 | Quint Hill | Elite | Ancient Troll; Ancient Troll Warrior; Ancient Troll Thrower; Ancient Troll Shaman; Ancient Troll Elite Warrior |
| Thornwood Forest [Dehkia's Lantern] | 63 | [Dehkia] Thornwood Forest | Normal | Ahib Dark Chaser; Ahib Condemner; Ahib Dark Champion; Ahib Beast Trainer; Ahib Dark Mage; Bloodthirsty Khalk; Khalk of Darkness |
| Thornwood Forest [Dehkia's Lantern] | 63 | [Dehkia] Thornwood Forest | Elite | Ahib Salun Bear Spearmaiden; Ahib Salun Wolf Spearmaiden |
| Thornwood Forest [Dehkia's Lantern] | 63 | [Dehkia] Thornwood Forest | Boss | Dark Knight |
| Tunkuta [Dehkia's Lantern] | 63 | [Dehkia] Tunkuta | Normal | Turo Scout; Turo Pike Warrior; Turo Berserker |
| Tunkuta [Dehkia's Lantern] | 63 | [Dehkia] Tunkuta | Elite | Ulutuka |
| Yzrahid Highlands | 63 | Yzrahid Highlands | Normal | Lehar; Kilar; Navis |
| Yzrahid Highlands | 63 | Yzrahid Highlands | Boss | Seculion; Seculion's Leg |
| Aakman Temple [Dehkia's Lantern] | 62 | [Dehkia] Aakman Temple | Normal | Aakman Elite Guardian; Aakman Elite Watcher; Aakman Flamen; Aakman Watcher; Aakman Guardian |
| Aakman Temple [Dehkia's Lantern] | 62 | [Dehkia] Aakman Temple | Elite | Aakman Flamen |
| Ash Forest | 62 | Ash Forest | Normal | Volkras; Barnas; Gairas |
| Ash Forest | 62 | Ash Forest | Elite | Ghost of Ash Forest |
| Crypt of Resting Thoughts | 62 | Crypt of Resting Thoughts | Normal | Ahib Beast Trainer; Ahib Dark Chaser; Ahib Condemner; Ahib Dark Champion; Ahib Dark Mage |
| Crypt of Resting Thoughts | 62 | Crypt of Resting Thoughts | Elite | Ahib Salun Bear Spearmaiden; Ahib Salun Wolf Spearmaiden; Dark Knight |
| Crypt of Resting Thoughts | 62 | Crypt of Resting Thoughts | Boss | Raz'nal |
| Erethea's Limbo | 62 |  | Normal | Erekhantus |
| Erethea's Limbo | 62 |  | Elite | Erebjork; Erebjork's Emissary |
| Hexe Sanctuary [Elvia] | 62 | Hexe Sanctuary | Normal | Skeleton; Skeleton Archer; Skeleton Warrior; Skeleton Wolf; Skeleton Lizard |
| Hexe Sanctuary [Elvia] | 62 | Hexe Sanctuary | Elite | Green Orc Skeleton Warrior; Skeleton Witmirth |
| Hexe Sanctuary [Elvia] | 62 | Hexe Sanctuary | Boss | Hexe Marie |
| Honglim Base | 62 | Honglim Base | Normal | Lynx Bandit; Fox Bandit; Raccoon Bandit; Boar Bandit; Fox Bandit Boss |
| Hystria Ruins [Dehkia's Lantern] | 62 | [Dehkia] Hystria Ruins | Normal | Kalqueesh; Vodkhan; Tanco; Tutuka; Tukar Balten; Elten |
| Hystria Ruins [Dehkia's Lantern] | 62 | [Dehkia] Hystria Ruins | Elite | Elten |
| Olun's Valley | 62 | Olun's Valley | Normal | Boulder Golem; Rock Golem; Olun's Golem; Indomitable Golem; Olun's Heart; Olun's Statue; Olun's Power Tower |
| Pila Ku Jail [Dehkia's Lantern] | 62 | [Dehkia] Pila Ku Jail | Normal | Dark Eyes Warder; Caphras's Follower; Iron Fist Warder; Executioner; Frenzied Executioner; Sordid Deportee |
| Pila Ku Jail [Dehkia's Lantern] | 62 | [Dehkia] Pila Ku Jail | Elite | Frenzied Executioner |
| Roud Sulfur Mine [Dehkia's Lantern] | 62 | [Dehkia] Roud Sulfur Mine | Normal | Lava Devourer; Lava Fafalun; Lava Tukar; Lava Searcher; Lava Faolun; Lava Taolun |
| Roud Sulfur Mine [Dehkia's Lantern] | 62 | [Dehkia] Roud Sulfur Mine | Elite | Lava Devourer; Lava Tukar |
| Sycraia Ruins Upper Zone | 62 | Sycraia Abyssal Ruins (Upper) | Normal | Damaged Pirash; Damaged Lykin; Damaged Kureba; Sycrak |
| Sycraia Ruins Upper Zone | 62 | Sycraia Abyssal Ruins (Upper) | Hero | Sycrid |
| Primal Giant Post [Elvia] | 61 | Primal Giant Post | Normal | Giant; Giant Brawler; Giant Combatant; Giant Fighter |
| Primal Giant Post [Elvia] | 61 | Primal Giant Post | Elite | Gehaku |
| Abandoned Monastery (Restricted Territory) | 60 | Abandoned Monastery | Normal | Calpheon Shadow Knight; Calpheon Shadow Wizard; Calpheon Shadow Guard; Calpheon Elite Shadow Knight; Calpheon Elite Shadow Priestess |
| Abandoned Monastery (Restricted Territory) | 60 | Abandoned Monastery | Elite | Specter of Belmorn |
| Bloody Monastery [Elvia] | 60 | Bloody Monastery | Normal | Cultist; Cultist Warrior |
| Bloody Monastery [Elvia] | 60 | Bloody Monastery | Elite | Cultist Warrior |
| Bloody Monastery [Elvia] | 60 | Bloody Monastery | Hero | Cultist Shaman; Cultist Giant Warrior |
| Bloody Monastery [Elvia] | 60 | Bloody Monastery | Boss | Muskan of Madness |
| Murrowak's Labyrinth | 60 | Murrowak's Labyrinth | Normal | Ironclad Murraska; Murraska |
| Murrowak's Labyrinth | 60 | Murrowak's Labyrinth | Elite | Ironclad Murraska; Murraska; Murrowak Burrow; Murrasto |
| Murrowak's Labyrinth | 60 | Murrowak's Labyrinth | Boss | Vercedes |
| Orc Camp [Elvia] | 60 | Orc Camp | Normal | Red Orc; Red Orc Warrior; Long Red Orc; Firewood Orc; Small Red Orc; Small Red Orc Warrior |
| Orc Camp [Elvia] | 60 | Orc Camp | Elite | Red Orc Wizard |
| Orc Camp [Elvia] | 60 | Orc Camp | Hero | Red Orc Elite Soldier; Red Orc Fighter; Red Orc Berserker |
| Orc Camp [Elvia] | 60 | Orc Camp | Boss | Org |
| Rhutum Outstation [Elvia] | 60 | Rhutum Outstation | Normal | Rhutum Soldier; Rhutum Fighter; Rhutum Elite Brawler; Rhutum Wizard; Rhutum Archer; Rhutum Supply Chest |
| Rhutum Outstation [Elvia] | 60 | Rhutum Outstation | Elite | Rhutum Elite Warrior; Rhutum Elite Archer; Rhutum Elite Brawler; Rhutum Tower; Rhutum Flag |
| Winter Tree Fossil | 60 | Winter Tree Fossil | Normal | Winter Root Treant; Titika; Winter Nest Treant; Komau |
| Winter Tree Fossil | 60 | Winter Tree Fossil | Elite | Breukia; Komau; Panvalla; Takium |
| Bumblin' Buccaneers | 59 |  | Normal | Bumblin' Gladiator; Bumblin' Sniper; Bumblin' Watchman; Bumblin' Madcap; Bumblin' Assassin; Bumblin' Warrior; Bumblin' Raider; Bumblin' Female Warrior; Bumblin' Elite Warrior; Bumblin' Cannoneer; Bumblin' Watchtower; Bumblin' Captain; Bumblin' Buccaneer's Flag; Bumblin' Combatant; Bumblin' Megimegi; Bumblin' Buccaneers Barracks; Bumblin' Outlaw |
| Gyfin Rhasia Temple (Upper) | 59 | Gyfin Rhasia Temple | Normal | Gyfin Rhasia Guard; Gyfin Rhasia Decimator; Gyfin Rhasia Flamen; Gyfin Rhasia Crusher; Gyfin Rhasia Statue of Earth; Gyfin Rhasia Tower of Carnage; Gyfin Rhasia Tower of Transfusion |
| Padix Island | 59 | Padix Island | Normal | Megimegi; One-Eyed Outlaw; Captain Khuru; Iron Combatant; Drunk Treasure Hunter; Elite Sentinel; Crazy Jack |
| Saunil Camp [Elvia] | 59 | Saunil Camp | Normal | Saunil Fighter; Saunil Armored Warrior; Saunil Elder; Saunil Brawler; Saunil Guard; Saunil Warrior; Saunil Archer; Saunil Elite Soldier; Saunil Vanguard |
| Saunil Camp [Elvia] | 59 | Saunil Camp | Elite | Saunil Commander; Saunil Siege Tower |
| Saunil Camp [Elvia] | 59 | Saunil Camp | Boss | Saunil Siege Captain |
| Swamp Fogans [Elvia] | 59 | Swamp Fogan Habitat | Normal | Swamp Fogan; Swamp Fogan Guard; Swamp Fogan Lookout; Big Swamp Fogan; Small Swamp Fogan |
| Swamp Fogans [Elvia] | 59 | Swamp Fogan Habitat | Elite | Swamp Fogan Warrior; Traval |
| Swamp Fogans [Elvia] | 59 | Swamp Fogan Habitat | Hero | Swamp Fogan Fortuneteller |
| Swamp Fogans [Elvia] | 59 | Swamp Fogan Habitat | Boss | Titium |
| Swamp Nagas [Elvia] | 59 | Swamp Naga Habitat | Normal | Swamp Naga; Swamp Naga Apprentice Spearman; Swamp Naga Apprentice Axeman; Swamp Naga Axeman |
| Swamp Nagas [Elvia] | 59 | Swamp Naga Habitat | Elite | Swamp Naga Commander |
| Tunkuta | 59 | Tunkuta | Normal | Turo Scout; Turo Pike Warrior; Turo Berserker; Turo Resting Spot; Turo Charm; Turo Totem |
| Vessel of Inquisition | 59 | Vessel of Inquisition | Normal | Apostle of Corruption; Harbinger of Defilement; Apostle of Immorality; Harbinger of Corruption; Harbinger of Immorality |
| Aakman | 58 | Aakman Temple | Normal | Aakman Elite Guardian; Aakman Elite Watcher; Aakman Flamen; Aakman Airbender; Aakman Punisher; Aakman Watcher; Aakman Guardian; Aakman Illusion Statue; Aakman Illusion Trap |
| Altar Imps [Elvia] | 58 | Altar Imp Habitat | Normal | Altar Imp; Altar Imp Warrior; Altar Imp Scout; Small Altar Imp |
| Altar Imps [Elvia] | 58 | Altar Imp Habitat | Elite | Altar Imp Trainer; Altar Imp Fighter |
| Altar Imps [Elvia] | 58 | Altar Imp Habitat | Boss | Dastard Bheg |
| Biraghi Den [Elvia] | 58 | Biraghi Den | Normal | Bandit Warrior; Bandit Archer; Demibeast Bandit Warrior; Trained Wolf |
| Biraghi Den [Elvia] | 58 | Biraghi Den | Hero | Raid Captain of the Bandits; Defense Captain of the Bandits; Giant Bandit |
| Biraghi Den [Elvia] | 58 | Biraghi Den | Boss | Biraghi |
| Castle Ruins [Elvia] | 58 | Castle Ruins | Normal | Infantry; Vanguard; Patrol; Wizard; Elite Infantry; Elite Guard |
| Castle Ruins [Elvia] | 58 | Castle Ruins | Boss | Al Rhundi |
| Hystria Ruins | 58 | Hystria Ruins | Normal | Kalqueesh; Vodkhan; Tanco; Tutuka; Tukar Balten; Elten; Tukar Burmol; Tukar Demol; Hystria Guard Tower; Hystria Watch Tower |
| Kratuga Ancient Ruins | 58 | Kratuga Ancient Ruins | Normal | Bamole; Belloten; Elqueesh; Puruko; Kimel |
| Kratuga Ancient Ruins | 58 | Kratuga Ancient Ruins | Elite | Bamole; Belloten; Kimel; Elqueesh; Laytenn |
| Sherekhan Necropolis (Night) | 58 | Sherekhan (Night) | Elite | Garud; Lateh; Belcadas; Nybrica; Federik |
| Shultz Guard | 58 |  | Normal | Shultz Guard Gladiator; Shultz Guard Sniper; Shultz Guard Armored Soldier; Sausan Golden Wagon; Sausan Supply Chest |
| Thornwood Forest | 58 | Thornwood Forest | Normal | Ahib Beast Trainer; Ahib Dark Chaser; Ahib Condemner; Ahib Dark Champion; Ahib Dark Mage; Eye of Agony; Eye of Despair; Eye of Wrath |
| Thornwood Forest | 58 | Thornwood Forest | Elite | Ahib Salun Bear Spearmaiden; Ahib Salun Wolf Spearmaiden |
| Traitor's Graveyard | 58 | Traitor's Graveyard | Normal | Skeleton; Skeleton Archer; Skeleton Warrior; Skeleton Wolf; Skeleton Lizard |
| Traitor's Graveyard | 58 | Traitor's Graveyard | Elite | Green Orc Skeleton Warrior |
| Basilisk Den | 57 | Basilisk Den | Normal | Basilisk Ambusher; Basilisk Watcher; Basilisk Petrifier; Petrified Soldier; Petrified Adventurer |
| Basilisk Den | 57 | Basilisk Den | Elite | Basilisk Statue; Basilisk Petrifier |
| Blood Wolf Settlement | 57 | Blood Wolf Settlement | Normal | Kagtum Executioner; Kagtum Chaser; Kagtum Warden; Kagtum Laborer; Blood Wolf; Kagtum Lookout; Kagtum Raider; Enchanting Garmoth Statue; Traitor's Jail; Enraged Garmoth Statue |
| Blood Wolf Settlement | 57 | Blood Wolf Settlement | Elite | Frenzied Kagtum |
| Cadry Ruins | 57 | Cadry Ruins | Normal | Cadry Fighter; Cadry Black Mage; Cadry Armored Fighter; Cadry Large Cannon; Cadry Ruins Prison; Cadry Small Cannon; Cadry Summoning Stone |
| Cadry Ruins | 57 | Cadry Ruins | Elite | Cadry Commander |
| Cadry Ruins | 57 | Cadry Ruins | Boss | Cadry Chief Gatekeeper |
| Centaurus Herd | 57 | Centaurus Herd | Normal | Centaurus; Centaurus Hunter; Centaurus Axeman; Centaurus Seeker; Guard Tower of Earth; Centaurus Treasure Chest |
| Crescent Shrine | 57 | Crescent Shrine | Normal | Crescent Watcher; Crescent Follower; Crescent Guardian; Argos Sand Tower; Argos Obsidian Altar; Argos Obsidian Energy; Argos Artifact Repository |
| Crescent Shrine | 57 | Crescent Shrine | Boss | Crescent Chief Gatekeeper |
| Forest Ronaros Area | 57 |  | Normal | Forest Ronaros Scout; Forest Ronaros Guardian; Forest Ronaros Catcher; Forest Ronaros Marksman; White Tree Thorn Vine; Ron's Mirror |
| Gahaz Bandits' Lair | 57 | Gahaz Bandit's Lair | Normal | Sandstorm Plunderer; Sandstorm Assassin; Sandstorm Elite; Sandstorm Rifleman; Sandstorm Watchtower; Sandstorm Bear Trap; Desert Trap; Sandstorm Large Watchtower; Sandstorm Barracks; Bandit's Treasure Chest |
| Gahaz Bandits' Lair | 57 | Gahaz Bandit's Lair | Elite | Shadow of Gahaz |
| Manshaum Forest | 57 | Manshaum Forest | Normal | Manshaum Shaman; Manshaum Warrior; Manshaum Great Warrior; Manshaum Hunter; Manshaum Fighter; Manshaum Charm; Manshaum Totem; Manshaum Hut |
| Mirumok Ruins | 57 | Mirumok Ruins | Normal | Mirumok; Old Mirumok; Degraded Old Tree Treant; Degraded Ruins Tree Treant; Voraro; Treant Ghost Tree; Treant Old Tree |
| Mirumok Ruins | 57 | Mirumok Ruins | Elite | Mirumok Lookout; Mirumok Watcher |
| Navarn Steppe | 57 |  | Normal | Immature Griffon; Immature Black Leopard; Immature King Griffon; Belladonna Elephant; Gazelle; Feather Wolf; Ferrica; Ferrina; Baby Belladonna Elephant |
| Navarn Steppe | 57 |  | Elite | Griffon; Black Leopard; Phnyl; King Griffon |
| Pila Ku Jail | 57 | Pila Ku Jail | Normal | Sordid Deportee; Frenzied Executioner; Executioner; Iron Fist Warder; Caphras's Follower; Dark Eyes Warder; Caphras's Torture Device; Jail Alarm Device; Pile of Jail Junk |
| Polly's Forest | 57 | Polly's Forest | Normal | Red Skirt Poison Mushroom; Cloudy Rain Mushroom; Shadow Poison Mushroom; Musk Pocket Mushroom; Snowflake Poison Mushroom; Thief Imp Philum; Twinkle-in-the-Dark Mushroom; Cotton Bubble Mushroom; Trumpet Bell Poison Mushroom |
| Protty Cave | 57 | Protty Cave | Normal | Protty; Zera Protty; Kaz Protty; Sid Protty; Black Crystal Seaweed; Ocean Crystal Seaweed; Protty Ootheca |
| Roud Sulfur Mine | 57 | Roud Sulfur Mine | Normal | Lava Devourer; Lava Fafalun; Lava Tukar; Lava Searcher; Lava Faolun; Lava Taolun; Lava Phlogiston Condenser; Lava Hydraulic Nozzle; Lava Sulfur Bundle |
| Sherekhan Necropolis (Day) | 57 | Sherekhan (Day) | Normal | Garud; Lateh; Belcadas; Nybrica; Federik |
| Tshira Ruins | 57 | Tshira Ruins | Normal | Tree Hermit; Leaf Keeper; Murky Swamp Caller; Leaf Spider; Grove Keeper; Vine Keeper; Swamp Imp Bronk; Tree Ghost Spider; Venomous Swamp Nest; Bronk Food Storage; Bronk Huts |
| Tshira Ruins | 57 | Tshira Ruins | Elite | Kvariak |
| Waragon Nest | 57 | Waragon Nest | Normal | Stone Waragon; Stone Mutant Waragon; Stone Waragon Egg; Stone Prickle Lizard |
| Waragon Nest | 57 | Waragon Nest | Elite | Colossal Stone Waragon |
| Fadus Habitat | 56 | Fadus Habitat | Normal | Fadus Dual Wielder; Fadus Challenger; Fadus Archer; Fadus Shaman; Fadus Warrior; Fadus Double Barrack; Fadus Supply Barrack; Fadus Blue Barrier; Fadus Weapon Ornament; Fadus Blue Box; Fadus Blue Pride |
| Fadus Habitat | 56 | Fadus Habitat | Elite | Fadus Warrior Chief |
| North Kaia Mountain | 56 |  | Hero | Mutant Tree Spirit |
| Bashim Base | 55 | Bashim Base | Normal | Ohonsey Archer; Ohonsey Elementalist; Khala Elite Combatant; Terruda Infantryman; Terruda Thrower; Terruda Reinforced Infantryman; Terruda Bandsman; Khala Commanding Officer; Khala Reinforced Thrower; Ohonsey; Bashim Energy Totem; Bashim Guard Totem; Bashim Extermination Totem; Bashim Target Totem |
| Bashim Base | 55 | Bashim Base | Elite | Terruda Reinforced Infantryman |
| Desert Naga Temple | 55 | Desert Naga Temple | Normal | Desert Naga Combatant; Desert Naga Combat Monk; Desert Naga Commanding Officer; Desert Naga Gigantic Guardian Tower; Desert Naga Statue |
| Desert Naga Temple | 55 | Desert Naga Temple | Boss | Desert Naga Chief Gatekeeper |
| Hasrah Cliff | 55 |  | Normal | Kamol; Balten; Kukuri; Buruko; Kamel; Ruins Stoneback Crab |
| Hasrah Cliff | 55 |  | Elite | Balten |
| Pirate Island | 55 |  | Normal | Deck Combatant; Deck Elite Combatant; Red Foot Assassin; Cox Elite Gladiator; Megimegi; One-Eyed Outlaw; Captain Khuru; Iron Combatant; Drunk Treasure Hunter; Elite Sentinel; Crazy Jack |
| Pirate Island | 55 |  | Hero | Cox Warrior; Cox Raider; Cox Female Warrior; Cox Elite Warrior |
| Titium Valley | 55 | Titium Valley | Normal | Desert Fogan Sentry; Desert Fogan Seer; Desert Fogan Hoppity; Desert Fogan Fighter; Desert Fogan Egg; Desert Fogan Statue; Desert Fogan Food Depot |
| Titium Valley | 55 | Titium Valley | Boss | Desert Fogan Chief Gatekeeper |
| Cyclops Land | 54 |  | Normal | Mutant Gargoyle; Cyclops Food Drying Stand; Treasure Chamber of One-Eyed Giant |
| Cyclops Land | 54 |  | Hero | Cyclops; Baby Gargoyle |
| Sausan Garrison | 54 |  | Normal | Sausan Watch; Tough Sausan Soldier; Sausan Scout; Sausan Sniper; Sausan Assassin; Sausan Soldier; Sausan Guardian; Sausan Cannoneer; Sausan Watchtower; Sausan Supply Camp; Sausan Tent; Sausan Golden Wagon; Sausan Supply Chest |
| Soldier's Cemetery | 54 |  | Normal | Frenzied Skeleton Watchdog; Grudged Skeleton; Grudged Sword |
| Soldier's Cemetery | 54 |  | Elite | Frenzied Skeleton Decurion; Frenzied Skeleton Centurion |
| Soldier's Cemetery | 54 |  | Hero | Frenzied Skeleton; Frenzied Skeleton Rifleman; Frenzied Skeleton Axeman; Frenzied Black Sorcerer |
| Canyon of Corruption | 53 |  | Normal | Elric Layperson; Elric Follower; Elric Cultist; Elric Priest; Ritual Tool of Corruption; Rotten Swamp; Rotten Sand Tower |
| Canyon of Corruption | 53 |  | Hero | Elric High Priest; Decayed Swamp Monster |
| Elric Shrine | 53 |  | Normal | Elric Layperson; Elric Follower; Elric Cultist; Elric Priest |
| Elric Shrine | 53 |  | Hero | Elric High Priest |
| Helms Post | 53 |  | Normal | Helm Miner; Helm Two-Axe Warrior; Helm Hammer; Helm Hunter; Helm Big Mace; Helm Small Mace; Helm Angry Hammer; Helm Devourer; Helm Destroyer; Helm Crusher; Helm Raid Captain |
| Helms Post | 53 |  | Elite | Helm Golem |
| Helms Post | 53 |  | Hero | Helm Big Axe; Helm Iron Shield |
| Manes Hideout | 52 |  | Normal | Mane Tunnel; Mane Grave; Blinding Stone Grave |
| Manes Hideout | 52 |  | Elite | Giant Mane |
| Manes Hideout | 52 |  | Hero | Small Mane; Big Mane; Agile Mane; Giant Mane |
| Wandering Rogue Den | 52 |  | Normal | Blind Pugnose; Wandering Rogue Obsidian Altar; Wandering Rogue Prison; Elementalist's Stone Tower |
| Wandering Rogue Den | 52 |  | Elite | Wandering Rogue Giant Soldier |
| Wandering Rogue Den | 52 |  | Hero | Wandering Rogue Elementalist; Wandering Rogue Fighter; Wandering Rogue |
| Abandoned Iron Mine | 51 |  | Normal | Rhutum Guard; Khuruto Chaser; Thunder Drummer; Lightning Trumpeter |
| Abandoned Iron Mine | 51 |  | Elite | Imp Work Supervisor; Troll Work Supervisor |
| Abandoned Iron Mine | 51 |  | Hero | Rhutum Sheriff; Red Orc Guard; Red Orc Sentinel; Saunil Guard; Saunil Sheriff; Khuruto Executor; Khuruto Sheriff; Khuruto Guard; Rhutum Chief Shaman |
| Hexe Sanctuary | 51 |  | Normal | Skeleton; Skeleton Archer; Skeleton Warrior; Skeleton Wolf; Skeleton Lizard |
| Hexe Sanctuary | 51 |  | Hero | Green Orc Skeleton Warrior; Skeleton Witmirth |
| Catfishman Camp | 50 |  | Normal | Catfishman; Catfishman Fisher; Catfishman Light-Armored Warrior; Fat Catfishman; Catfishman Witmirth; Catfishman Rotten Fish; Catfishman Meat |
| Catfishman Camp | 50 |  | Elite | Fat Catfishman |
| Catfishman Camp | 50 |  | Hero | Catfishman Elite Fisher |
| Mansha Forest | 50 |  | Normal | Mansha Lightning Trap; Mansha Trap |
| Mansha Forest | 50 |  | Elite | Mansha Warrior |
| Mansha Forest | 50 |  | Hero | Mansha Warrior; Mansha Javelin Thrower; Ogre |
| Rhutum Outstation | 50 |  | Normal | Rhutum Soldier; Rhutum Archer |
| Rhutum Outstation | 50 |  | Elite | Rhutum Elite Brawler |
| Rhutum Outstation | 50 |  | Hero | Rhutum Fighter; Rhutum Elite Brawler; Rhutum Wizard; Rhutum Elite Warrior; Rhutum Elite Archer |
<!-- table:end -->
