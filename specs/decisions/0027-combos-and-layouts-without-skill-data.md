# 0027: Combos and layouts can be saved without skill data

Status: accepted
Date: 2026-12-18
Decided by: project owner

## Context

The app ships skill data (names, icons, timings, DPS) one class at a time,
starting with Succession Ninja. A user may want to keep a combo or a layout
for a class the app has no data for yet, or for a class released after the
app stops being maintained. Refusing to save it would make the app useless
for that class.

## Decision

1. A combo or a layout can be created, saved and edited for any class,
   whatever skill data the app has for it.
2. What is missing is left out, and the rest still works:

   | Missing | Combo | Layout |
   |---|---|---|
   | timings | saved; no cooldown or link check, no times; its length is not shown, only how many skills it has | saved |
   | DPS or damage | saved; no DPS shown | saved |
   | names | the skill's ID is shown instead | the skill's ID is shown instead |
   | icons | the skill's ID is shown instead | the skill's ID is shown on the slot instead |

3. A skill is identified by its ID as the game files store it, so a skill
   the app knows nothing about can still be stored and shown.
4. Such a combo or layout will not look right, but it keeps everything the
   user put in it and can be edited and applied like any other.

### Later iterations, not built now

5. The combo builder gets a custom timing input: the user sets their own
   time for each skill.
6. The combo builder gets an option to ignore timings: the combo counts as
   valid even if it does not respect cooldowns.
7. A combo's details show when it uses custom timings or ignores timings.

## Alternatives considered

- Allow saving only for classes with full data: a new class could not be
  used until the app is updated, and never if it is no longer maintained.

## Consequences

- Every screen that shows a skill needs a fallback for a skill with no
  name or icon (its ID), and the combo views need a state with no times or
  DPS.
- The data shapes must not require timings, DPS, names or icons for a skill
  to be stored.
- A combo without timings cannot be checked against
  [decision 0003](0003-combo-build-rules.md) until points 5 and 6 exist;
  for now it is saved unchecked.
