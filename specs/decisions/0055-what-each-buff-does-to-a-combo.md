# 0055: What each buff does to a combo, and the two toggles

Status: accepted
Date: 2026-12-23
Decided by: project owner (answers of 2026-12-23; accepted 2026-12-24)
Point 6 changed by [0072](0072-class-buff-attack-speed-does-not-add.md), 2026-12-27: the class buff's attack speed does not add to a skill's

## Context

Three placeholder bonuses (+7%, +5%, +4%, added together) stood for attack
speed, monster DP and AP. [Decision 0053](0053-turning-buffs-into-damage.md)
says what AP, monster DP, critical and back attack buffs are worth. Left open:
what attack speed does, and how a user counts buffs that no skill of the combo
applies: Black Spirit's Rage (BSR) and the long buff each class has.

## Decision

1. **Attack speed makes skills shorter.** It gives no damage bonus. Cooldowns
   do not get shorter with it.
2. **Two toggles for the whole combo:** BSR, and the class buff, which differs
   by class and spec. They have no length, no start and no cooldown. A buff
   that a skill of the combo applies keeps its 10 s.
3. **The BSR toggle is the 100% buff:** All AP +30, attack and casting speed
   +25%, critical rate +30%.
4. **Shai has no BSR toggle.** A class and spec with no known class buff has no
   class buff toggle.
5. **Always on.** The user can say that any buff of the builder is up for the
   whole combo, in a loop too, and even when no skill of the combo applies it.
   This replaces "Already up when the combo starts" as the first meaning of the
   tick box. The seconds left stay as an extra, not available in a loop.
6. **Adding up.** The same buff from two normal skills does not add up: the
   higher counts. BSR and the class buff add to everything, also to each other.
   This is the owner's experience, not tested, and the game's files disagree for
   attack speed: see "What the game's files say".
7. **Both toggles start off and are not saved with the combo.** For now: this
   may change.
8. **A combo may break or wait longer with a toggle on,** since a faster combo
   reaches a skill before it is ready. C1's figures may change. Both are fine.

What this changes in accepted records: point 2 of 0053 (of two buffs of the
same kind from skills only the higher counts) does not hold for BSR and the
class buff; point 8 of [0039](0039-how-the-combo-builder-checks-a-combo.md)
gets point 5 above for "Already up when the combo starts".

## What the game's files say

In the game's files every buff has a stacking group, and of two buffs of one
group only the higher level stays
([class-buffs.md](../../docs/research/damage/class-buffs.md), "Do they add up?").

| Buff | BSR, class buff and skills | Point 6 |
|---|---|---|
| AP | three different groups | agrees: they add up |
| Critical rate | BSR and class buff in different groups | agrees |
| Attack speed | **one group for all three** | disagrees: BSR's +25% would replace Shadow Slash's +15% |

It matters: with BSR, Ninja is at +80% if they add up and at +65% if not, and C1
breaks at step 20 only in the first case. How the program reads these fields was
not tested in the game. The owner accepted point 6 knowing this (2026-12-24); a
recording could still show otherwise ([class-buffs.md](../../docs/research/damage/class-buffs.md), "To settle it").

## Alternatives considered

- A damage bonus for attack speed: the times already hold it, so it would count
  twice.
- BSR and the class buff with a length and a start: closer to the game (60 s, and
  30 s of every 180 s), but a combo of 10 s fits inside either.
- A choice between BSR 100% and 200%: one more control for a buff few combos use.
- Saving the toggles with the combo: its card would show a DPS that cannot be
  compared with other cards.

## Consequences

- `dps-method.md`, `ninja-succession-timings.md` and `research-data-files.md`
  are rewritten to this. The app and the search scripts follow later.
- Toggle values are data (`damage/buffs.json`), so a patch changes a file.
- The class buff's text says that it lasts 30 s of every 180 s, since the toggle
  counts it as always on.
- Nothing was recorded above +65% attack speed: every time above it is an
  estimate.
