# 0006: Assume maximum-rank skills on a level 60+ character

Status: accepted
Date: 2026-12-15
Decided by: project owner

## Context

Skill damage, cooldowns and the skill number stored in the game's slot files
all depend on which rank of a skill a character has learned (for example
Prime: Shuriken Malice IV, id 4711, not a lower rank). Writing slot contents
for layout E (2026-12-15) needed one skill number per skill, so the app must
know which rank to assume.

## Decision

1. The app assumes every skill is learned at its **maximum rank**, as on a
   character of level 60 or higher.
2. Skill data (damage, cooldown, input, skill number) is taken from the
   maximum rank. Where a skill has a separate Succession or Absolute version
   that replaces the base skill, that version is the maximum rank.
3. Lower-level characters and partly learned skill trees are out of scope.

## Alternatives considered

- Read the learned ranks from the player's files or ask the player: more work,
  and the files are not known to hold the learned skills.
- Support any level: multiplies skill data and combo rules for little use,
  since combo optimizing matters at end game.

## Consequences

- One skill row per skill in the data; no rank table needed.
- A player below level 60, or missing a rank, may see wrong numbers or a slot
  the game cannot fill. The app should say it assumes maximum ranks.
- Skill numbers written into slot files are the maximum-rank ids.
