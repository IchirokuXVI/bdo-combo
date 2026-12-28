# 0082: What a skill counts when nothing is caught

Status: proposed
Date: 2026-12-28
Decided by: agent, while looking for skills that count 0%; the owner has not
confirmed it

## Context

A grab does its damage once an enemy is caught. The game's files have the two
ways out of it, "caught" and "nobody caught", but do not say whether a monster
can be caught. A few skills go from enemy to enemy, and the files do not say
whether they come back to the same one. Until now these skills counted 0%,
and a grab ended sooner than it does in the game.

## Decision

1. A grab of ours catches nobody. It plays the way the files give for that: its
   time is the one of a miss, and it counts the attacks of that way, if there
   are any. Neck Impaler counts 2 × 597, To the Gallows nothing.
2. The damage on a caught enemy never counts, until a test in the game shows
   that a monster is caught.
3. A skill that goes from enemy to enemy reaches one. Wolf's Hunger counts one
   attack of 1572%, not five.

## Alternatives considered

- Count the damage on a caught enemy: 17 skills would gain up to 12 366%, on a
  guess about monsters.
- Leave them all at 0: six grabs attack also when nobody is caught.

## Consequences

One test in the game
([to-test.md](../../docs/research/game-files/to-test.md)) can change points 1 and
2 for all grabs at once. The rule is in `misses` and `follows` of
`scripts/research/game_files_lib.py`.
