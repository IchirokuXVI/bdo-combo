# 0091: Ultimate: Enforcement of the Dark Knight is Enforcement

Status: accepted
Date: 2026-12-30
Decided by: project owner, in chat on 2026-12-30; written by the agent

## Context

Point 3 of [decision 0089](0089-one-number-for-a-succession-skill.md) keeps an "Ultimate: ..." skill as a skill of its own, so the app
listed 2348 Ultimate: Enforcement with 5 s of cooldown and the damage of Enforcement. By the game's files each of the 2,186 ways that use 2348
uses a rank of Enforcement in the same moment, and 2348 says only "Applies Enforcement's damage". So a combo could count Enforcement twice within 5 s
([the evidence](../../docs/research/game-files/succession-numbers-review.md#2-dark-knight-2348-ultimate-enforcement)).

## Decision

1. 2348 is no skill of its own, in both specs. In Succession 4794 Prime: Enforcement III stands for it, in Awakening 3086 Absolute: Enforcement.
2. The rule in `game_files_class.py`: an "Ultimate: ..." skill is replaced by the versions of its name when its tooltip gives another skill's damage and every
   way that uses it uses one of those versions too. Of all 58 specs only 2348 fits.
3. Point 3 of decision 0089 holds for every other skill.

## Alternatives considered

- `ignored` in `overrides.json`: the Skills page then shows it as a skill to avoid, which it is not.
- A cooldown shared by the two: two rows for one skill, and the generator would search both.

## Consequences

- No way into Enforcement is lost, but the one from Enforcement into itself, which its cooldown forbids.
- Six more "Ultimate: ..." skills are always used with a version of their name, but do no damage and have no start: 95 and 378 (Sorceress), 201 (Musa),
  376 (Warrior), 780 (Valkyrie) and 5480 (Hashashin). They stay as they are.
