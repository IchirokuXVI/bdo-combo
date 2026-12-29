# What the Parameters view counts: zones, items, add-ons, levels

Checked: 2026-12-24. Region: NA/EU. Patch: live as of 2026-12-24. **Check again
once the update of 2026-12-31 is live** (see the end).

Findings, not decisions: how they count is in decisions
[0058](../../../specs/decisions/0058-parameters-typed-before-consumables.md) and
[0059](../../../specs/decisions/0059-how-skill-add-ons-count.md).
Data: [`parameters.json`](parameters.json); its fields are in
[research-data-files.md](../../../specs/research-data-files.md),
"parameters.json". S numbers: [`sources.md`](../sources.md).

The values were taken from the data behind Garmoth's pages by a script run in the
browser, not typed by hand. They are a community site's copy of the game's data,
not official.

## Zones (S62)

103 zones with their type of monster. The page gives three bands of AP, such as
"1 - 1975", "1976 - 2250 (5%)", and above:

| In `parameters.json` | Read as | Certain? |
|---|---|---|
| `reduction` | the end of the first band | **inferred**: the page has no name for it. It equals `reduction` of all 11 zones of [`zones.json`](zones.json), which come from S46 |
| `cap`, `over_cap` | the end of the second band; the share in brackets | as the page says. The same 11 zones agree |
| `monster_type` | the picture beside the name: Edania, human, demihuman, Kamasylvia, or none | read from the picture's file name |

- Garmoth writes "Hermesia Castle"; `zones.json` has "Hermesia Inner Castle".
- Three areas of the Dark Energy Floodlands have the same numbers. The mocks show
  them as one.
- Left out: the two old zones of Sycraia, marked "(OLD)" on the page.
- There is no recommended AP on the page, so only the 11 zones of `zones.json`
  have one.

## Items (S63)

`gives` has what the page's data says, defence and life stats left out. Mind:

- **Levels are not percentages.** Meals, draughts and perfumes give *levels* of
  attack speed, casting speed and critical hit rate (`levels`). Vell's Heart and
  crystals give a percentage.
- `monster_ap` is Extra AP Against Monsters, `species_ap` works against one type,
  `displayed_ap` is AP that the character window shows.
- **Two Corrupted Magic Crystals give +22% critical hit damage, not +20%:** 10%
  each, and 2% for the pair. The item's text says so too (S64).
- Harmony Draughts also deal 15 fixed damage with each back attack and each
  critical hit (`fixed_damage`). What that is worth is not known.
- A Blessed or Exalted Vell's Heart gives the same AP and speed as the plain one
  of its version.
- Garmoth calls item 15298 "Fused Extermination Crystal". The name here is that of
  S51 and S64.
- `max` is how many can be worn at once. Of one group only one meal, draught,
  perfume, villa buff, piece of furniture or alchemy stone counts. A perfume and a
  draught count together.

Checked on S64 as well: Simple Cron Meal, Harmony Draught, Perfume of Envy, Frenzy
Draught, Adventure's Boon, Corrupted Magic Crystal, Fused Crystal of Decimation.
Their combat values agree. The others rest on Garmoth alone.

**Lightstone sets.** `gives` is the bonus of the set. `with_amplified` adds the
stones it is made of, each in its amplified version, and leaves AP out: that is
the figure of the mocks.

## Add-ons (S56)

Every skill has the same add-ons; only their length depends on its tier. The data
holds the seven that change damage. `addon_tiers` has the tier of 911 skills of
every class, by the skill numbers of the game. A number not in it takes no
add-ons on Garmoth's planner.

## A character explained

Added 2026-12-28, from S273: the owner's Agent, level 62. The gear and the reforge stones
are the `gear` of `parameters.json`.
With a Simple Cron Meal, no crystals; then with crystals and a draught as well.

| Stat | Window, first | Made of | Window, second | More, from |
|---|---|---|---|---|
| Critical hit rate | 19% | level 2 (meal) 9%, Agent's passive 10% | 28% | level 5: 18% |
| Critical hit extra damage | 30.5% | sub-weapon 10%, Unyielding Might 1%, main weapon 2%, awakening weapon 3%, two rings 6%, meal 5%, Vicious Shadows 3.5% | 71.5% | +41%: two Corrupted Magic Crystals 22%, draught 18%, Girin's Tear 1% |
| Back attack extra damage | 22.5% | sub-weapon 10%, Unyielding Might 1%, meal 5%, Vicious Shadows 6.5% | 43% | +20.5%: draught 18%, Girin's Tear 1%, one Decimation 1.5% |
| Down, air attack extra damage | 11% | sub-weapon 10%, Unyielding Might 1% | 30% | +19%: draught 18%, Girin's Tear 1% |
| Attack speed level | 5 | meal 2, main weapon 3 | 5 | |
| Main weapon AP | 1607 | not broken down | 1772 | +165: crystals 142, draught 13; 10 not known |

So these values hold in the game: levels 2 and 5 of critical hit rate, the pair
bonus of Corrupted Magic Crystals, the amplified Vicious Shadows, and the
window's critical, back, down and air damage all have the special attack damage in them.

| Gear, read on its tooltip (S273) | Gives, without AP, accuracy and defence |
|---|---|
| SEP: Fiery Sovereign Revolvers (main) | critical hit extra damage +2%, attack speed +3 (levels) |
| HEX: Fiery Sovereign Hexround (sub) | all special attack extra damage +10% |
| HEX: Fiery Sovereign Wraith Scythe (awakening) | critical hit extra damage +3%, from "Fiery" (owner) |
| TET: Sunstarved Ekleta Ring | critical hit extra damage +3% each |
| Unyielding Might (4856), passive, level 62, 10 points | all special attack extra damage +1% |

**Reforge stones** (S274): five different effects at most on each of the main,
awakening and sub-weapon, so three of a kind at most.

| Effect | One | Three | HAN, one |
|---|---|---|---|
| Critical hit rate | +5% | +15% | +6% |
| Critical hit damage | +1% | +3% | +1.5% |
| Back attack damage | +2% | +6% | +2.5% |
| Down, air attack damage | +2% | +6% | +2.5% |
| All AP | +3 | +9 | +5 |

What most players have, by the owner (2026-12-28, not counted): three Sovereign
weapons, "Fiery", rings with the cup (Sunstarved), three stones of critical hit
damage and three of back attack damage. Half or fewer have three of critical hit rate.

**Other levels and classes** (S275, a written guide with no stated source, read
2026-12-29):

| Piece | What it says |
|---|---|
| Main weapon | critical hit extra damage +2% and speed +3 at every level from 0 to X. Its table calls the speed casting speed, so it is that of another kind of class than Agent |
| Sub-weapon, awakening weapon | tables with no special attack or critical damage column, at any level: they neither confirm nor deny the +10% and the +3% |

Not known: whether the sub-weapon gives +10% on another class or at a lower level.
BDO Codex and Garmoth gave no item page that says it.

## Levels (S65)

| Level | 0 | 1 | 2 | 3 | 4 | 5 | Certain? |
|---|---|---|---|---|---|---|---|
| Attack speed | 0 | 5% | 9% | 12% | 15% | 20% | agrees with [`timing.md`](../game-files/timing.md), "Attack speed levels" |
| Critical hit rate | 0 | 5% | 9% | 12% | 15% | 18% | `unverified`: one page of 2022 |

No percentages were found for the levels of casting speed.

## After the update of 2026-12-31

The owner has read the announced changes: they touch a few classes (told
2026-12-24). Once it is live, read these pages again and compare:

- S62 for the zones, S63 for the items;
- S56 for the add-ons: new skills, and a tier that changed.

## Not read

- The attack speed passives of the classes other than Ninja. The owner wants them
  later (2026-12-24).
- An official source for the values of items.
