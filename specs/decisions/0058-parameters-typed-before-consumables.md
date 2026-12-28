# 0058: The stats in Parameters are typed before consumables

Status: accepted
Date: 2026-12-24
Decided by: project owner (review of mocks 98 to 103 and 112)
Points 2, 5 and 7 changed by [0084](0084-gear-as-ticks.md), 2026-12-28: a typed stat replaces class passives and ticked gear, other defaults

## Context

The combo builder gets a view, Parameters, where the user types stats and ticks
equipment and buffs, and the damage follows
([mocks 98 to 103](../../docs/design/README.md)).
[Decision 0053](0053-turning-buffs-into-damage.md), point 3, says the typed AP
already has the usual food and elixirs in it. With that AP, a ticked meal or
draught would count twice.

## Decision

1. **AP is always the total AP against monsters**, with gear and crystals,
   before consumables. The page warns about it. There is no choice to type the
   AP shown on the character. Typed AP under 700 gives "Check your AP."
2. **Every stat is typed without what is ticked.** Used = typed + ticks + level.
3. **Monster:** a zone, or a number. A number typed with no zone is the
   monster's DP and has no AP Cap: all AP over that DP counts.
4. **Levels:** attack speed and critical hit rate each have a level from 0 to 5,
   5 at the start.

   | Level | 0 | 1 | 2 | 3 | 4 | 5 | Checked |
   |---|---|---|---|---|---|---|---|
   | Attack speed | 0 | 5% | 9% | 12% | 15% | 20% | 1 to 4 `unverified` |
   | Critical hit rate | 0 | 5% | 9% | 12% | 15% | 18% | `unverified`, one source of 2022 |

   A consumable that gives levels changes no figure: the level chosen counts.
5. **Ticks:** a consumable gives all it has, AP too. Gear, crystals, alchemy
   stones and lightstones give only special damage, critical hit rate and
   attack speed, because the typed AP has their AP.
6. **A draught against one type of monster** adds its extra AP in zones of that
   type, and always with a custom DP.
7. **Defaults** (owner). Ticked at the start: Simple Cron Meal, Harmony
   Draught - Edania, Perfume of Envy, Villa buff, Church buff, Vell's Heart (the
   first version), 2 Corrupted Magic Crystals, 2 Crystals of Void - Ah'krad,
   Girin's Tear, 2 Fused Crystals of Decimation, and the add-on Attack speed +10%
   as always on. No lightstone set. An empty field uses a typical value, shown in
   grey, so that with these ticks:

   | Stat | Typical, typed | Ticks | Level | Class | Used |
   |---|---|---|---|---|---|
   | Total AP | 2117 | 103 | | | 2220 |
   | Critical hit rate | 45% | | 18% | | 63% |
   | Critical hit damage | 233.5% | 27% | | | 260.5% |
   | All special attack damage | 0 | 19% | | | 19% |
   | Attack speed, Succession Ninja | 0 | 17% | 20% | 13% | 50% |
   | Back attack damage | 0 | 8% | | | 8% |

   Critical hits do 260.5% + 19% = 279.5%, as in 0053. That 279.5% already has
   the draught's 18% in it is an assumption (agent). Back attacks get 8% + 19% =
   27%, where 0053 assumed 10%: the default ticks alone give more.

8. **Nothing lowers the monster's DP by hand.** The debuffs of the combo's
   skills and add-ons do.
9. **The line under the figures** gives only the zone, or the custom DP, and the
   AP used.
10. **The parameters are global:** one set for every combo, kept in the browser.
    Every figure in the app, on cards too, is worked out with them. There is no
    separate standard player.
11. **Unit.** The app shows skill percent a second (`%/s`). Damage is shown
    beside it only when the user has given both their AP and the monster.
12. **Attack speed needed.** Every combo states the attack speeds it works at,
    as "42% to 72%", "Up to 50%" or "Any" (0 to 100%). It is worked out, not
    saved.

    | End | Is |
    |---|---|
    | Highest | the highest attack speed at which every skill is ready when the combo gets to it |
    | Lowest | the lowest at which every buff of the combo's skills is up at each step where it is up at the highest. Slower than that nothing breaks: a buff runs out. When none does at 0%, there is no lowest |

    It is the attack speed of "Used": level, class passives and ticks, without
    what the skills of the combo give. Black Spirit's Rage and an always-on
    add-on are in it. `computed` with `scripts/research/dps_method.py`,
    2026-12-24: C1 works up to 50%; at 51% Shuriken Malice in step 20 comes
    0.02 s too early.
13. **Black Spirit's Rage and the class buff** are ticks at the top of Equipment
    and buffs, off at the start. They count for the whole combo.

14. **An add-on that gives attack speed on a skill** counts from that skill on,
    so it is not in the "Used" number. The range of point 12 is worked out with
    the user's add-ons, and can change when they do.
15. **Too fast** (mock 112). The figures are those at the highest attack speed
    that works, and the page says which skill comes too early.
16. **Saving.** A combo can be saved when it works at some attack speed, also when
    that is not the user's.
17. **Where damage is shown:** in the panel of the combo builder and on a combo's
    own page. Not on cards, in the order by DPS, in the damage chart or in the
    steps table: they show `%/s`.

What this changes in other records. 0053: the AP of point 3; in point 4 the
conversion from displayed AP goes, the words "your stats", "partly estimated"
and "typical player" are no longer shown, and the defaults are those of point 7.
[0055](0055-what-each-buff-does-to-a-combo.md) (`accepted`): its two toggles are
the ticks of point 13, and they are kept.

## Open points

- **Other classes** have no passives in our data, so their "Used" is too low
  until those are recorded. Casting speed may play the part of attack speed for
  classes that cast: not known
  ([dps-method.md](../dps-method.md), "Open questions").

## Alternatives considered

- AP with consumables in it, as 0053: the ticks could not add AP.
- A choice between total AP and displayed AP: drawn first, removed by the owner.
- A bar of the AP against the zone's AP Cap: drawn first, removed by the owner.
- `%/s` for a standard player, the same for every user: figures of two users
  could be compared, but the user would not see their own.

## Consequences

- `dps-method.md` ("Parameters") and `app-screens.md` ("Parameters") have the rules.
  The app and `dps_method.py` do not follow them yet.
- The values of items, zones and levels are in
  [`parameters.json`](../../docs/research/damage/parameters.json), to be checked
  again once the update of 2026-12-31 is live.
