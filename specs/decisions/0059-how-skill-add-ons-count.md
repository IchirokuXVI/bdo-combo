# 0059: How skill add-ons count

Status: accepted
Date: 2026-12-24
Decided by: project owner (review of mocks 98 to 103 and 112)
Points 2 and 4 changed by [0070](0070-what-a-buff-counts-for.md), 2026-12-26: an add-on needs a hit, and starts when the first one lands
Point 4 would be changed by [0099](0099-a-skill-gains-from-its-own-buffs.md) (`proposed`), 2027-01-01: the skill's own later hits gain too

## Context

[dps-method.md](../dps-method.md) leaves add-ons out "for now" (user,
2026-12-15). The Parameters view of the combo builder has a section for them
([mocks 98 to 103](../../docs/design/README.md)).

## Decision

1. **Which:** the user picks up to six skills and two different add-ons for
   each. Only add-ons that affect the combo's damage are listed.
2. **Any skill that takes add-ons** can be picked, also one the combo does not
   use. Its add-ons count from the moment the combo uses it.
3. **Every skill has the same add-ons.** The skill's tier sets how long they
   last:

   | Add-on | Tier 1 | Tier 2 | Tier 3 |
   |---|---|---|---|
   | Monster DP -20 | 7 s | 10 s | 12 s |
   | Attack speed +10% | 7 s | 12 s | 20 s |
   | Critical hit rate +30% | 7 s | 12 s | 20 s |
   | Critical hit damage +5% | 5 s | 7 s | 10 s |
   | Back, down or air attack damage +5% | 5 s | 7 s | 10 s |

   Source: [add-on planner](https://garmoth.com/skill-addon-planner/user) (S56),
   read 2026-12-24, NA/EU.
4. **Who gains:** the skills that start after the skill with the add-on, while
   it is up. That skill does not gain from its own.
5. **Adding up:** the same add-on from two skills only renews its time. An
   add-on's monster DP -20 and a skill's add up (0053, point 2).
6. **Loops.** A combo that does not loop is one pass, so the add-ons of its last
   skill give +0.0%. In a loop add-ons are carried into the next pass, as skill
   buffs are ([dps-method.md](../dps-method.md), "Window").
7. **Always on:** a tick keeps an add-on up for the whole combo, with no skill
   needed. It counts once, also when a skill gives the same one.
8. **Two figures for a loop** (mock 112): the repeating pass first, then the first
   pass. The first starts with nothing up, but has no wait to start again, so it
   can be the higher one.

Checked by the agent on made-up loops (2026-12-24, one-off):

| The loop | From which pass it repeats itself | A buff drops in a later pass |
|---|---|---|
| No wait for a cooldown | the second; with attack speed buffs sometimes the third | never |
| With a wait for a cooldown | mostly the second or third, sometimes later | it can: the skills before the wait get faster or the wait moves, so more time passes before the buff is renewed |
| With a wait, rare | never: the passes keep differing | in some passes |

## Open point

The app repeats a loop until nothing changes, 50 passes at most. For the rare loop
that never settles it takes the last pass; an average over the passes would be
truer. Not decided.

## Alternatives considered

- Only the skills of the combo: the user could not see what an add-on brings
  while changing the combo.
- Never carrying add-ons, in loops too: skill buffs are carried, so add-ons
  would be the exception.
- Counting add-ons as always up: too high for the short ones. Kept as a tick.

## Consequences

- `dps-method.md` ("Parameters") has the rules. The app and `dps_method.py` do not
  follow them yet.
- The tier of every skill of every class is in
  [`parameters.json`](../../docs/research/damage/parameters.json).
