# 0071: Succession Ninja is scored from the game's files, like every class

Status: proposed
Date: 2026-12-26
Decided by: project owner asked for it; the details below are the agent's

## Context

The app knew Succession Ninja in a way of its own: skill codes, footage times
(`skills.json`) and its own hits, cooldowns and buffs. The other 57 specs use
skill numbers and `game-skills.json`. On 2026-12-26 the owner asked: "Change
the ninja class to work like every other class, using the class files and
overwriting values where necessary", where "class files" are the game files.

## Decision

1. The app takes times, hits, links, cooldowns, critical bonus and buffs of
   Succession Ninja from `game-skills.json`, and names, icons, inputs and
   tooltips from `skill-tooltips.json`, as for every class. This changes, for
   Succession Ninja, "footage wins where it exists" of point 2 of
   [0049](0049-times-and-links-from-the-game-files.md) and the skill data file
   of [0031](0031-dps-in-typescript-and-one-skill-data-file.md).
2. The app knows its skills by their number. The codes stay in `combos.json`
   and in its layouts, for people and scripts, and are turned into numbers as
   they are read. Saved combos and layouts with codes are converted when they
   are read ([saved-data.md](../saved-data.md), "Old formats").
3. Where our reading falls short, our value is written over it. For numbers
   that is `overrides.json` ([0056](0056-our-own-values-over-the-game-files.md));
   none was needed. For the key input of six skills, whose tooltip line is a
   sentence or leaves a part out, it is `input` in `combos.json`.
4. Times are not overridden: point 6 of 0056 stands.
5. What a flow and a cancel are, for the styles of the search, is what they are for
   every class. This changes the two parts "for Succession Ninja" of point 4 of
   [0064](0064-suggestions-and-the-combo-generator.md).
6. `skills.json` and the footage stay as research. The scripts and the tests
   of the method use them; the app does not.

## Alternatives considered

- Keep footage times over the files' times: every figure would mix two
  sources, and Ninja would stay a special case.
- Remove the codes from the research files: the strings, the specs and the
  search scripts are written with them.

## Consequences

- One way to score every class. Movement skills with a time in the files, and
  Ankle Cutter and Crescent Slash with a cooldown, now count.
- Every Ninja figure is `estimated`, and C1 is lower: 95,917 `%/s` in place of
  110,404 ([dps-method.md](../dps-method.md), "Succession Ninja"). A skill now lands
  all its hits before the next one until
  [0067](0067-leaving-a-skill-after-some-of-its-hits.md) is built, and Blade
  Spin is 5 to 8 frames slower than in footage.
- What 0067 says of Succession Ninja, that its times come from footage, no longer
  holds: it is like the others there too.
- The combos were searched with footage times. They have not been searched
  again with the files' times.
