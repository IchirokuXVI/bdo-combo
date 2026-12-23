# Plan 16: findings and morning report

Client 3554, EU install. Updated: 2026-12-23, after step A1.

## Report

- **Start, end and speed of every animation piece are found.** They are
  16-bit whole numbers in the parameter block of a piece. All 636 Ninja
  pieces of Frame Atlas (S28) agree on all four values, none differs.

## Next step

Decode the rows of an action: which events, transitions and shared functions
it uses. Then hits, cancels, conditions.

## Done

| Step | Result | Check |
|---|---|---|
| Setup | program, files and parsed cache in `.cache/gf/` of this worktree (git ignores it) | client 3554 in `pad00000.meta` |
| A1 | start `0x7C`, end `0x7E` (-1 = to the end), speed `0x9C` in percent, speed kind `0xB4` | `game_files_timing_check.py`: 636 of 636 |

## What failed

Nothing yet.

## Defaults chosen

| Question | Choice |
|---|---|
| Branch base | `plan/game-files-research` (PR 71 is not merged), with `main` merged in for `skill-animations.md` |
| Program used in containers | the copy of an earlier session, same commit as in `access.md` |
