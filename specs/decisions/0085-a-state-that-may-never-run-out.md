# 0085: Wukong always has Fighting Buddha, and a combo may not use up its energy

Status: proposed
Date: 2026-12-28
Decided by: the owner for points 1 to 4 (2026-12-28); agent for the rest, while building it

## Context

Wukong's skills have three versions: rank III, a last version with another name
("Crush III", "Crush to Bits!"), and that one empowered by Fighting Buddha, a
form that lasts while there is Do energy. The app listed rank III under "Other
sources", and counted the empowered damage only for a skill used from standing:
out of another skill it counted the plain one.

## Decision

1. The last version is what other classes call "Absolute". Rank III is not in
   the app. A combo saved with one keeps that step, which has no time and no damage.
2. Fighting Buddha is **always on**. Only the empowered version of a skill
   counts, in the builder and in the generator, with its own damage, critical hit bonus
   and the All AP +22 that the form gives.
3. A combo starts with all of the Do energy. A combo **is not valid** once the
   energy reaches 0%: it breaks at the skill that takes the last of it. A loop
   must give back in each pass what it takes.
4. The **generator and the suggestions** never add a skill that leaves less than
   20%. The skills already in the builder only have to stay above 0%.
5. In `class-mechanics.json` this is a state with `never_empty`, a list `costs`
   (what each use takes) and a `gives` for each hit that lands. No code knows
   the class.
6. Only what the tooltips give is counted: 2.5% for each empowered skill, 10% for each
   hit of the gourd (9618). Other hits fill it too, by an amount no source
   gives, so the real energy is never lower than ours.

## Alternatives considered

- 20% as the limit for every combo: a combo of a player that works in the game
  would be refused.
- The plain version when the energy is used up: the owner never plays so, and
  every skill would need both versions.
- Not counting the energy, as it is easy to keep up: a generated combo would
  never use the gourd, and a loop would run dry.

## Consequences

A loop of Wukong needs the gourd. The search for his combos
takes about half as long again. A new class with such a state needs data only.
