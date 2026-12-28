# 0079: What can start a combo, and skills that share their keys

Status: proposed
Date: 2026-12-28
Decided by: the owner said the rules on 2026-12-27; the record waits for them

## Context

The app let any skill be the first one of a combo or come after a wait, also
one that only follows another skill, such as Go! of Shai. It also let a skill
follow another where the game gives a different skill with the same keys. The
game's files say both. Some combos that players wrote down break these rules,
and the owner wants every combo of the game to be possible in the tool.

## Decision

1. **A skill that begins out of a step, a run, a sprint, a jump, a dodge or a
   guard** is a skill like any other, with a wait of 20 frames (0.33 s) before it.
   The app adds that wait itself. There is none when the skill is the first
   one, or when the skill before leads into it. The time of the skill does not
   change. 20 is an estimate of the owner, not a measurement. The guard is
   our addition: Vindicta of Valkyrie comes out of a guard as others do out of
   a dodge. A skill that needs the guard to block a hit is of point 2.
2. **A skill that only follows another one** is allowed in the builder, with
   a warning, as the first skill and after a wait. The generator and the
   suggestions never put it there.
3. **A skill that needs what another one leaves** (blades, a cloud) can be
   used any time after that one, also after a wait, and never before it.
4. **Two skills with the same keys**: the one the game looks at first comes
   out, when it is ready or can be used on cooldown. The other one is blocked
   only when neither of the two fits a Quick Slot. In the builder it is a
   warning, only when the combo uses both. In the generator and the
   suggestions, a skill that the user excludes blocks nothing.
5. **A skill that fits a Quick Slot** has no limit from its keys: it can be
   first, follow a wait, and follow any skill that leads into it.
6. **The builder warns and does not refuse.** The steps are counted all the
   same.
7. **Movement skills with no damage** are steps where a class needs them:
   Ghost Step of Kunoichi Succession, never in Low APM; three steps of Woosa
   Succession; Bolt of Sage Awakening.

## Alternatives considered

- Refusing these skills in the builder. Eight combos of players would no
  longer be possible to build.
- Making the skill of point 1 take 20 frames more. Its own time would be
  wrong, and also where the skill before leads into it.
- Blocking a skill with the same keys also when one fits a Quick Slot. The
  player can lock one and use it from the slot.

## Consequences

- The rules are data for each skill, read from the game's files; what they do
  not say is in `steps.json`. The engine names no class.
- A generated combo may do less than before, where the old one could not be
  played.
- The duration of a wait depends on an estimate until someone measures it.
- The search takes longer, `computed` 2026-12-28 for Witch, Dosa and Kunoichi
  Succession: 11 to 17% for a combo of 10 s, 13 to 29% for a loop.
- The data also has the ways out of a skill that open only when its key is
  tapped, or only when it is held. With more to choose from, the search misses
  some good combos: the best loop of Witch Succession is 6.1% worse, though
  the old one is still allowed. Searching without the automatic waits as well
  did not help, so it is not done.
