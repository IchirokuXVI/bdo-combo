# 0074: The generator makes loops

Status: accepted
Date: 2026-12-27
Decided by: project owner for the switch of point 1 and for points 2 and 5
(answers of 2026-12-27, in chat); the agent proposed the rest, and the owner
accepted the whole record on 2026-12-27

## Context

[Decision 0064](0064-suggestions-and-the-combo-generator.md), point 2, leaves
loops out of the generator. The app can already check and score a loop
([dps-method.md](../dps-method.md), "Window"), but a generated combo is made for
one pass: it uses every cooldown and never pays for it. Turned into a loop, it
waits for seconds before it can start again. A loop needs its own goal, its own
end and an answer for when there is none.

## Decision

This replaces "Not for loops" in point 2 of decision 0064. For loops it also
replaces the last sentence of its point 3, which shows the nearest combo when
none ends the way asked.
Suggestions stay off while the Loop switch of the Combo tab is on.

1. **How it is asked for** (owner). The generator gets a switch "Loop",
   shown first, before "Cancels before the first hit", and off at first. It is
   the generator's own: the Loop switch of the Combo tab does not matter to it
   any more, and it does not change the suggestions. While it is on (agent):
   - "End the combo" can only be "After a time", and that time is the longest
     pass allowed: 40 s at most, and 40 s at first. It is kept apart from the time
     of a combo.
   - "Use this combo" sets the Loop switch of the Combo tab to what the combo
     is. One Undo brings back the old steps and the old switch.
2. **An opener is in the loop too** (owner). Every skill of a generated loop is
   in every pass. With "Combo in the builder" the loop begins with its skills, in
   their order, and each pass plays them again. Only waits may be added to them,
   where "Allow waits" is on: before the first for the restart, and where a
   later pass needs one (agent).
3. **What is best.** The damage of the repeating pass divided by its duration,
   the wait back to the start included. Styles add to it as in decision 0064,
   point 4, and the link from the last skill to the first counts as any other.
   A style is compared with the best Most damage loop.
4. **Waits.** With "Allow waits" on, a loop may wait before any step, also only
   because a later pass is faster than the first. A loop without waits is still
   shown when it is the better one.
5. **No loop without waits: nothing is shown** (owner). With "Allow waits" off,
   or with Flow sequences, which never waits, the message says that no loop
   was found and what to change. No loop with waits is offered in its place.
6. **Different loops.** The same loop started from another skill is the same
   loop. Up to 3 are shown, and at least a third of the skills of each are in
   other places than in the others, however they are turned. Those that begin
   with the combo in the builder are compared by their added skills, as combos are.
7. **Truth.** The figures are those the builder shows with Loop on: the
   repeating pass first, then the first pass
   ([decision 0059](0059-how-skill-add-ons-count.md), point 8). A loop that
   cannot start again on every pass is never shown.

## Alternatives considered

- Making loops whenever the Loop switch of the Combo tab is on: that switch is
  on another tab.
- A fourth choice in "End the combo", "When it starts again": the owner chose a
  switch, as there is one already.
- An opener played once, before the loop: the app has no way to save one.
- 30 s at most, as for a combo: Kunoichi Succession then loses a third of its
  DPS (48,788 `%/s` against 72,337), since its skills with a 30 s cooldown do not
  fit in a pass of 30 s. Five other classes gain 0% to 2% from 40 s.
- The nearest loop with waits when there is none without: the owner chose to
  show nothing.

The figures are `computed` on 2026-12-27 by a prototype that is not in the
repository, described in plan 29: Most damage, default parameters, times from
the game's files. They are the best it found, not the best there is.

## Consequences

- With waits, the prototype found a loop of at most 30 s for all 58 classes and
  specs. Without waits it found none for 5: Agent, Kunoichi, Musa and Ninja
  Succession, and Valkyrie Awakening. There Flow sequences shows no loop at all.
- A skill with a cooldown longer than the longest pass is in no loop, also when
  the user does not exclude it.
- Saved settings get one more value; old ones are read as they are.
- When it is built: `app-screens.md`, `saved-data.md`, `product.md` and
  `glossary.md` are updated in the same change.
