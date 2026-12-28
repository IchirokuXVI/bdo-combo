# 0057: How a class from the game's files is scored

Status: proposed
Date: 2026-12-24
Decided by: the agent, while the owner was away; waiting for the owner's
acceptance

## Context

[Decision 0049](0049-times-and-links-from-the-game-files.md) lets times and
links come from the game's files, and
[decision 0048](0048-one-skill-file-per-spec-from-the-game-files.md) says a cut
skill counts only the hits landed. To give a combo of such a class a duration
and a DPS, the app needs more rules than those two give: which attack speed,
which start and which way out a use takes, what an attack does when the files
and the tooltip disagree, and which buffs count. The owner was away, so these
are the defaults taken; the app follows them until the owner decides.

## Decision

The rules, with their numbers and a worked example, are in
[`dps-method.md`](../dps-method.md), "A class from the game's files". In short:

1. **Attack speed** is +20% (level 5) plus the attack speed buffs of the
   combo's own skills that are up. Nothing else is assumed. The time rule takes
   the attack speed itself.
2. **A use** begins from the start the way out before it leads to, `a` for the
   first skill and after a wait, and leaves by the first way out after every
   attack has landed when there is one, else by the first way out. A key is held
   or pressed on only as far as needed to reach the point of the skill that the
   combo needs: it depends on the combo, not on the skill alone (the owner,
   2026-12-26). Both ways are in the data, each with its own times and ways out,
   and a step asks for one by its number of hits, as a step left early does
   ([decision 0067](0067-leaving-a-skill-after-some-of-its-hits.md), point 7).
   The generator and the suggestions choose, and search without this choice too,
   so no result is worse for it. A step with no number is played by a fixed
   choice: the key is held, up to the most hits of the tooltip, when the skill
   hits nothing without it or does at least as much damage for its time with it.
   A further attack that asks for one more key press is not the fixed choice, so
   a combo saved before keeps its figures.
   A skill of the list in `steps.json` (kind `again`) can be used **a second
   time in a row at its full damage** although it is on cooldown; the cooldown
   counts from that second use, and a third in a row waits for it.
3. **A pair with no way out breaks** the combo. A pair whose ways all need a
   condition nobody could judge is allowed and counted as "not sure".
4. **An attack does the percentage of its line.** The lines follow the
   tooltip's order, unless the counts of the hits fit another order and not
   that one. When every attack of a route has landed and they are as many as
   the tooltip's lines promise, they add up to the tooltip's damage, unless a
   line they lack is done by another key press, form or ammo of the skill.
5. **A skill whose attacks the pieces do not explain** (`hits_under`,
   `summons`) counts the tooltip's damage in full when all its attacks can have
   landed, and nothing otherwise. Nothing is prorated.
6. **Buffs:** only those with `gives`, for their own length, and only All AP,
   monster DP, critical rate and damage, back attack damage and attack speed.
   A typed AP buff (melee, ranged, magic) counts for every skill of the
   class: the owner's tests of 2026-12-24
   ([effects.md](../../docs/research/game-files/effects.md), "Which skills a
   typed AP buff raises").
7. **Every figure is `estimated`**, and Checks says so with the attack speed.
8. **The combo builder offers the skill the game uses** in place of one that
   `game-skills.json` ignores.

## Alternatives considered

- Never holding a key on. It was the rule until 2026-12-26: a charged arrow or
  a meteor then does nothing, and the community sheets count both in full.
- One fixed choice for each skill, by damage for time. Only a stand-in: the same
  skill may be cut short in one combo and held in another (the owner,
  2026-12-26).
- Holding every key on. Not chosen: a kick followed by two slower ones does more
  damage and less DPS, and players leave after the first.
- Trusting the line of each attack as the tooltip orders them. Not chosen: it
  gives Prime: Black Moonlight III 16054 where the tooltip and the community
  sheet give 27882.
- Counting the tooltip's damage for every skill, whatever is landed. Not
  chosen: decision 0048, point 5.
- Working out the order of the lines in `game_skills_build.py` and writing it
  into the file. Better in the long run; not done here to leave the 58 files
  as they are.
- A type for each skill, so that a typed AP buff raises only skills of its
  type. Not chosen: in the owner's tests a ranged AP buff raised a kick, a bow
  skill and a sword skill alike.

## Consequences

- Every class and spec has a duration, a DPS and checks in the combo builder,
  on the page of a saved combo and on the cards.
- A saved combo of such a class may now show a break where it showed only the
  number of its skills. It still opens.
- A combo can take the short way of a skill in one place and the long one in
  another (built on 2026-12-28, plan 30). `game-skills.json` holds both.
- `dps-method.md`, `app-screens.md` and `research-data-files.md` say all of it;
  `dps_method.py` does not score these classes.
