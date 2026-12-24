# 0061: What the build of Parameters chose

Status: proposed
Date: 2026-12-24
Decided by: the agent, while building (defaults of the plan); waiting for the owner

## Context

Decisions [0058](0058-parameters-typed-before-consumables.md),
[0059](0059-how-skill-add-ons-count.md) and
[0060](0060-class-passives-in-a-combo.md) and mocks 98 to 103 and 112 leave some
cases open. The build had to take one reading of each. They are built as below;
none was decided by the owner.

## Decision

1. **Add-on rows belong to a class and spec.** The six rows are kept for each
   class and spec, because skills belong to one. Every other parameter is one
   set for every class.
2. **The class of the Parameters tab** is the class of the combo in the builder.
   It names the class buff and gives the passives and the skills with add-ons. A
   class with no Black Spirit's Rage has no tick for it.
3. **Lists and waits in the builder** use the attack speed of the figures shown:
   the user's, or the highest that works when the user's is too fast. So "Allow
   waits" writes no wait that would make a too-fast combo fit the user's speed.
4. **`%/s` counts the add-ons as buffs of the combo,** always-on ones too. The
   user's own AP and special attack damage are not in `%/s`.
5. **What a tick adds** is the damage a second with it over without it. For a
   tick that is off in a "One at a time" group: with it in place of the ticked
   one, over the group with nothing ticked, as mock 98 counts (Exquisite Cron
   Meal +7.4% beside the ticked Simple Cron Meal). With an empty builder nothing
   is shown, not "+0.0%".
6. **AP not above the monster's DP:** "Too weak for this monster." under the
   monster field; the damage is left out of the figures and `%/s` stays, with no
   gain from AP and monster DP.
7. **Shares of hits over 100% together:** back counts first, then down, then air.
8. **A field that cannot be read** uses the typical value and is not changed. A
   comma is read as the decimal point or as a thousands separator: `249,5` is
   249.5 and `2,110` is 2110.
9. **First pass of a loop:** the same steps scored as a combo that does not loop,
   so its last skill ends as a combo's does.
10. **Renewing an add-on:** a later use sets its end by its own skill's seconds,
    also when an earlier use of a higher tier would have lasted longer.
11. **The lowest attack speed** counts the add-ons of the combo's skills and the
    passives they set off, as well as their buffs.
12. **Class passives in the tab:** a block under the stat rows, "Class passives",
    with a table of each passive's name, what it gives and when. The class's
    always-on attack speed and critical rate are in "Added" and "Used" of those
    two rows.
13. **The Library's cards show no figures,** as
    [app-screens.md](../app-screens.md) says since 2026-12-19, so they have no
    attack speed needed either.
14. **One attack speed for the fit and the figures:** "Used", rounded to a whole
    percent. The limits are looked for from 0% to 100%; with more than 100% a
    combo is too fast only if it breaks at the user's speed.
15. **Too fast with Black Spirit's Rage:** only the speed is lowered. The Rage's
    AP and critical rate stay in the figures (C1: 117,258 `%/s` at 50%, where
    mock 112 draws the 110,910 of no Rage).
16. **Saving** looks at the combo alone: "Buff damage bonus" and the buffs set as
    already up are not saved with it and do not count.

## Alternatives considered

- Point 3, waits at the user's speed: the combo would then fit, but its figures
  would no longer be those of the highest speed that works (0058, point 15).
- Point 5, "with it added to what is ticked now": it gives about −8% for
  Exquisite Cron Meal, and no figure of mock 98 comes out.
- Point 9, ending the first pass as the loop does (its last skill in full before
  the wait): 102,910 `%/s` in 8.967 s for the loop of mock 112, which shows
  104,043.
- Point 10, keeping the later of the two ends: not what "renews its time" says
  (0059, point 5), and the game was not tested.

## Consequences

- With the add-on rows of mock 98 its combo needs "49% to 100%", where the mock
  says "Any" (point 11).
- [dps-method.md](../dps-method.md), "Parameters", and
  [app-screens.md](../app-screens.md), "Parameters", describe what is built.
