# 0082: What a skill counts when nothing is caught

Status: proposed
Date: 2026-12-28
Decided by: the facts of points 1 to 3 are the owner's, from the game, in chat
on 2026-12-28; the agent wrote the record, which waits for the owner to accept it

## Context

A grab does its damage once an enemy is caught. The game's files have the two
ways out of it, "caught" and "nobody caught", but do not say whether a monster
can be caught. The owner: no, never. A few skills go from enemy to enemy, and
the files do not say whether they come back to the same one. The owner: Wolf's
Hunger and Wolf's Frenzy hit one enemy 5 times. Until now these skills counted
0%, and a grab ended sooner than it does in the game.

## Decision

1. A grab of ours catches nobody. It plays the way the files give for that: its
   time is the one of a miss, and it counts the attacks of that way, if there
   are any. Neck Impaler counts 2 × 597, To the Gallows nothing.
2. The damage on a caught enemy never counts: a grab never catches a monster.
3. A skill that goes from enemy to enemy does all its attacks on the one there
   is. Wolf's Hunger counts 5 × 1572% = 7860%, Wolf's Frenzy 5 × 1653% = 8265%.

## Alternatives considered

- Count the damage on a caught enemy: 17 skills would gain up to 12 366% that
  no monster takes.
- Leave them all at 0: six grabs attack also when nobody is caught.

## Consequences

The rule is in `misses` and `follows` of `scripts/research/game_files_lib.py`,
for every class at once. 17 grabs stay at 0%: that is their right figure.
