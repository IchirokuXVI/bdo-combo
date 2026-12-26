# 0066: Skills that cannot be learned together

Status: proposed
Date: 2026-12-26
Decided by: project owner, in chat on 2026-12-26 (the fact in Context); the agent
proposed every point of the decision

## Context

Some skills exclude each other: the player learns one or the other. The owner
said on 2026-12-26 that Wizard Succession has such pairs and that a combo must
use the same one from start to end. The game's files give 11 pairs for Wizard
Succession and 11 for Witch Succession, in `not_with` of `game-skills.json`
([research-data-files.md](../research-data-files.md)). The app does not read
it: the best combo of 10 s it makes for each of the two holds both
Prime: Fireball Explosion: Areal III and Spread III, and both Prime: Voltaic
Discharge: Focus and Diffuse, so neither can be played (`computed`,
`scripts/research/combo_compare.mjs generate`, client 3554).
[Decision 0065](0065-class-mechanics-in-a-combo.md), point 7, calls such a
choice a setting of the character. This record is only the rule that keeps a
combo playable until there is one.

## Decision

1. **The rule.** A combo holds at most one of two skills when `not_with` of one
   names the other. It counts for the whole combo, a loop too, whatever stands
   between them. It is read from the data; the code names no class.
2. **Generator and suggestions.** They never add a skill when one it cannot be
   learned beside is already in the combo, whether the user or the search put
   it there. This also counts for each skill of a suggested string or sequence.
   The search tries both skills of a pair and keeps the better combo.
3. **A combo made by hand.** Both skills can still be added. Checks then has a
   row "Problem: skills" for each such pair: "Prime: Fireball Explosion: Areal
   III and Prime: Fireball Explosion: Spread III cannot be learned together. Use
   only one of them." Nothing is removed and no skill turns grey; the figures
   stay and the combo can be saved.
4. **A combo with both, given to the generator or the suggestions.** Its steps
   do not change ([decision 0064](0064-suggestions-and-the-combo-generator.md),
   point 2), so the result still has both and Checks still says so. Neither of
   the two is added again.
5. **No setting for now.** The user does not say which of a pair the character
   has learned. To keep one out, the user excludes it.

## Alternatives considered

- **A setting for each pair now.** 11 choices to make before the first combo,
  and point 7 of decision 0065 needs a place for such settings of every class.
  It can be added later without changing this rule.
- **The second skill turns grey, and the combo cannot be saved.** Stricter, but
  its times and damage are right, and a user who compares the two skills would
  lose the figures.
- **The second skill not available in the lists.** The user could not swap one
  for the other without removing the first one before.

## Consequences

- The best combos of Wizard and Witch Succession get lower figures, and can be
  played.
- Saved combos keep both skills if they have them; the builder flags them when
  they are opened.
- `dps-method.md`, `research-data-files.md` and `app-screens.md` are updated
  when it is built.
