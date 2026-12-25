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
