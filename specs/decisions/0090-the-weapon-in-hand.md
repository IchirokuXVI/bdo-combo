# 0090: The weapon in hand is followed through a combo

Status: proposed
Date: 2026-12-30
Decided by: the owner said the goal and tested the Quick Slot rule on 2026-12-29; the record waits for them

## Context

A class with an awakening weapon has two sets of skills, and most work with
one of the two weapons only. The app did not know which one is in hand. Where a
skill leads into the next one by its keys nothing was wrong, as the way out
in the game's files is that of the animation that plays. After a wait the
weapon was forgotten: 15,957 of 52,699 pairs of skills with a wait between
them could be built and generated though the game does not allow them
([`skilltype.md`](../../docs/research/game-files/skilltype.md)).

## Decision

1. **First skill**: any skill. It is used with a weapon it can begin with. If it
   can with both, with its own.
2. **After a skill**: the weapon that the animation it played ends with. Some
   skills give back the one they were used with.
3. **A wait changes nothing**: a written wait, the automatic 20 frames and the
   wait before a loop starts again leave the weapon as it is.
4. **From standing** a skill plays the start of the weapon in hand.
5. **The wrong weapon after a wait** is a warning in the builder, "Wraith Hunt
   IV needs the awakening weapon", and the skill is counted all the same. The
   generator and the suggestions never do it.
6. **The wrong weapon with no wait**: as before, "X cannot follow Y". A skill
   that begins out of a step gets its 20 frames only with the right weapon.
7. **A skill that fits a Quick Slot** can begin with each weapon the game
   allows it with, main or awakening, after a wait and with none.
8. **The swap between the weapons** is a skill of its own in the game, on the
   key C in every class. The app does not have it yet, so no combo has it as a
   step, and the app never adds it by itself. Two skills of Mystic Awakening
   that come straight out of it, Flow: Recoil Slam and Absolute: Death Clout,
   begin with the awakening weapon, with the automatic 20 frames.
9. **Where**: every spec whose data has two weapons: the 26 Awakening specs,
   Archer, Scholar and Shai. The code names no class.
10. **A form is not a weapon**: Drakania keeps her form through a change of
    weapon. A combo never puts the weapon away.

## Alternatives considered

- A break in place of the warning of point 5. Combos that players write down
  leave steps out, and decision 0079 warns for every other step of this kind.
- Adding the swap by itself where it is needed. Its time is not known for every
  class, and the user would not see that a key must be pressed.
- Opening with the weapon that makes the first skill faster, where it can begin
  with both. The owner chose its own weapon (2026-12-30).

## Consequences

- An old saved combo can get a new warning, and another duration where the
  first skill, or one after a wait, has another animation with the weapon in
  hand. 72 of 1,171 skills begin with another start than `a` with their own
  weapon, such as Drastic Measure III of Ninja: 5.1 s of file frames from
  standing and not 2.8 s.
- A generated combo of these specs can be another one than before.
- A skill left early counts as leaving the weapon its whole animation ends
  with. Whether one is left before it changes the weapon was not looked at.
- To let users add the swap as a step, its time is needed for each class.
