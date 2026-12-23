# 0053: Turning buffs into damage

Status: proposed
Date: 2026-12-23
Decided by: not decided

## Context

The combo builder should say how much a buff adds to DPS. The bonus values it
has now have no evidence behind them. The research
([`damage-formula.md`](../../docs/research/damage/damage-formula.md)) found one
formula that the community and the official notes agree on, and it fits 533 of
556 published measurements within 1%. Those are from before the July 2025
overhaul. What AP is worth depends most on how the player's AP compares with
the zone's AP cap.

## Decision

1. **Formula.** A buff's gain is the damage with it divided by the damage
   without it:

   ```
   net AP   = min(AP, cap) + 0.05 x max(0, AP - cap) - (reduction - debuffs)
   critical = 1 + min(1, rate + skill's own) x (critical damage - 1)
   special  = 1 + share of such hits x (multiplier + own bonus - 1)
   damage   = net AP x skill percent x critical x special
   ```

   Multipliers: back and down 1.5, air 2.0. All special attack damage goes
   into both critical and special.
2. **Combining.** AP buffs and monster DP debuffs add up inside net AP.
   The three groups multiply. Of two buffs of the same kind from skills, only
   the higher counts; a skill's and an add-on's both count. The gain is
   worked out from all buffs active at that moment, never by adding single
   gains.
3. **Inputs, all optional:** total AP against monsters, and the zone. If only
   the AP is given, the zone is the one whose recommended AP is closest.
   Critical rate is offered as a third, less prominent field.
4. **Defaults** when nothing is entered: total AP 2220, Hermesia (reduction
   1975, cap 2250), critical rate 63%, critical damage 279.5%, own back, down
   and air damage +10%, half the hits from behind.
5. **Least damage:** when AP is under the monster's reduction, show "too weak
   for this zone" instead of a gain.
6. **Attack speed** never gets a damage bonus: the times already hold it.
7. **Accuracy** is shown as having no known value.

## Alternatives considered

- One fixed bonus for each buff: simple, but AP +20 goes from +0.4% to +16%
  in one zone.
- Asking for displayed AP: players know it best, but gear and crystals change
  the total by hundreds. It could be turned into a rough total with the
  official recommended values.
- Asking for every stat: critical damage and own back damage change the
  answer by about one point.
- The formula of bdocombohub.su, which leaves out the monster's reduction:
  the measurements contradict it.

## Consequences

- `specs/dps-method.md` needs its effect bonuses replaced, and zone values
  need a data file that is re-checked when the game changes caps.
- A result depends on the player and the zone, so both must be shown with it.
- AP and monster DP values rest on tests older than the overhaul. Tests 1, 2
  and 4 of the research file should be recorded before this is accepted.
- The share of back, down and air hits is a guess until test 10 is done.
