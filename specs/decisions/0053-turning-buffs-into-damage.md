# 0053: Turning buffs into damage

Status: accepted
Date: 2026-12-23
Decided by: project owner
Points 3 and 4 changed by [0058](0058-parameters-typed-before-consumables.md), 2026-12-24: AP is typed before consumables, other defaults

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
3. **Inputs, all optional.** Main fields: total AP against monsters, and the
   zone. Optional: critical rate. Under "advanced": critical damage, own back,
   down and air damage, share of back hits. The AP is the total with the
   player's usual food and elixirs, without the skill buffs the app adds
   itself, or those would count twice.
4. **Missing data.** Each missing value is filled on its own; what the user
   entered is always kept.

   | Entered | Total AP used | Zone used | AP +20 gives |
   |---|---|---|---|
   | AP and zone | as entered | as entered | +0.4% to +16% or more |
   | Zone only | the zone's official recommended total; if there is none, its cap - 30 | as entered | +8.2% to +9.5% in Edania |
   | AP only | the recommended total of the zone below | the one whose recommended total is closest | the same |
   | Nothing | 2220 | Hermesia (reduction 1975, cap 2250) | +8.2% |

   - Displayed AP may be entered instead of total AP. It is converted with the
     official pairs (350 to 1565, 380 to 1770, 405 to 2220, 420 to 2570, and
     those between), in a straight line between two pairs. Outside 350 to 420
     there is no conversion: ask for the total. The result is an estimate.
   - Other defaults: critical rate 63%, critical damage 279.5%, own back, down
     and air damage +10%, 75% of the hits from behind. These are assumptions,
     not medians.
   - Down and air hits: 0%, since they almost never happen in PvE. In a zone
     where they do (mainly Star's End) show the gain "on such a hit".
   - Each result says which it is: "your stats" (total AP and zone entered),
     "partly estimated" (anything less, or a converted AP) or "typical player"
     (nothing entered), and shows the values assumed.
5. **Least damage:** when AP is under the monster's reduction, show "too weak
   for this zone" instead of a gain.
6. **Attack speed** never gets a damage bonus: the times already hold it.
7. **Accuracy** is shown as having no known value.

## Alternatives considered

- One fixed bonus for each buff: simple, but AP +20 goes from +0.4% to +16%
  in one zone.
- Asking for displayed AP: players know it best, but gear and crystals change
  the total by hundreds. Kept only as a rough stand-in (point 4).
- With only the AP, using that exact AP in the closest zone: AP +20 would jump
  from about +0.4% to +10% over a few AP, where the closest zone changes.
- Asking for every stat: critical damage and own back damage change the
  answer by about one point.
- The formula of bdocombohub.su, which leaves out the monster's reduction:
  the measurements contradict it.

## Consequences

- `specs/dps-method.md` needs its effect bonuses replaced, and zone values
  need a data file that is re-checked when the game changes caps.
- A result depends on the player and the zone, so both must be shown with it.
- The size of AP and monster DP gains rests on tests older than the July 2025
  overhaul. The owner accepts that and plans no recording. How they stack,
  and that AP buffs do not move the displayed AP, is confirmed by the owner.
- The 75% of back hits is the owner's choice, not a measurement. It differs by
  class and zone, so the user can change it under "advanced".
- The game gets a large update on 2026-12-31. The defaults and the zone values
  are checked again after it; the research file lists what to check.
