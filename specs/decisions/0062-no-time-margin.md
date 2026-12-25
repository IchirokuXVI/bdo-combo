# 0062: No time margin on skill times, for now

Status: accepted
Date: 2026-12-24
Decided by: project owner

## Context

[Decision 0003](0003-combo-build-rules.md), point 3, counted every skill at
its best time × 1.04, to allow for imprecise play, and showed results at 3%
and 5% too. While the combo timeline was drawn, the owner asked where a
margin for mistakes and for moving the character could be set, and then
chose to take the margin out of the project until its form is clear.

## Decision

1. A skill's time is its best time at the use's attack speed, with nothing
   added: `time_s = frames / 60`. This replaces point 3 of decision 0003.
   The other points of 0003 stay.
2. There is no margin in the method, the app, the research scripts or the
   data, and no option to set one. No result is shown "at 3%" or "at 5%".
3. Cooldowns and buff lengths are checked on these shorter times.
4. A margin may come back later in another form. It then needs a new
   decision record.

## Alternatives considered

- Keep 1.04 as a fixed constant: the owner wants it gone until it is
  designed properly.
- Make it a value the user sets, in Parameters: it changes which combos
  work, since cooldowns do not stretch with it, so it needs its own rules
  first. Not now.
- A pause the user places between two skills, for moving the character: not
  now.

## Consequences

- Every time is 1 / 1.04 of what it was, so every combo is shorter and its
  DPS higher: C1 goes from 9.715 s and 104121 `%/s` to 9.341 s and 108286
  `%/s` (`computed`, `python scripts/research/dps_method.py C1`).
- A combo reaches each skill sooner while cooldowns stay the same. A combo
  that only just worked can now need a wait or break. C1 still works. With
  Black Spirit's Rage it now breaks at step 12, not at step 20
  ([dps-method.md](../dps-method.md), "Where a combo breaks").
- With the stats of Parameters
  ([decision 0058](0058-parameters-typed-before-consumables.md)) C1 works up
  to 43% attack speed, not 50%. The default stats have 50%, so C1 is "Too
  fast" for them, and its figures are those at 43%. The "50%" in decision
  0058, point 12, held with the margin.
  In the same way, points 9, 15 and "Consequences" of
  [decision 0061](0061-what-the-build-of-parameters-chose.md) quote figures
  with the margin (C1 with Black Spirit's Rage is now 116,722 `%/s` at 43%,
  and the combo of mock 98 needs 42% to 100%).
- The figures in the worked examples of
  [decision 0060](0060-class-passives-in-a-combo.md) hold the margin;
  `dps-method.md` has the ones without it.
- `counted_frames` is gone: the frames of a use are its time.
- The figures in the mocks of `docs/design/` were drawn with the margin.
  They are examples and were not redrawn.
- Updated in the same change: `dps-method.md`,
  `ninja-succession-timings.md`, `ninja-succession-strings.md`,
  `glossary.md`, `product.md`, `research-data-files.md`, `app-screens.md`,
  `src/data/dpsMethod.ts`, `src/data/comboBuilder.ts`, `src/data/comboFigures.ts`, their tests, and the
  scripts `dps_method.py`, `ninja_combo_search.py`, `ninja_loop_search.py`,
  `ninja_easy_search.py`, `ui_layout_timeline.py` and the research combo
  builder page.
