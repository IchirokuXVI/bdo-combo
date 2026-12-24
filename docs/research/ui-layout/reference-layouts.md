# Reference layouts: the user's own UIs

Checked: 2026-12-15. Region: EU (Balenos 3 on screen). Patch: live on that
date. Source: screenshots and descriptions by the user, shown as examples of
layouts that follow a combo. Findings only; how the app places slots is not
decided here.

## Drakania (cooldown slots in rows, with input memos)

Screenshot in play, 3440 x 1440, interface scale 100%. The user's
description, 2026-12-15:

| Group | Where | What |
|---|---|---|
| Combo | Three rows right of the character | Loop: row 1, row 2, row 3, row 2, repeat |
| Fillers | End of row 2, after a gap (2 skills) | Always played right after the row 2 skills, not at any other time; used when attack speed buffs are up (user, 2026-12-15) |
| Legacy | The slot raised at the right end, above the end of row 2 (user confirmed) | Drakania's weapon swap skill: low cooldown, used at the end of almost every combo. "Very tricky to place", so it sits at the end. A **quickslot with no key**: the user presses it with Space. A quickslot because all 20 cooldown slots are taken (4 movement + 4 + 7 + 5 in the rows) |
| Movement | 2 x 2 left of the rows (4 skills) | |
| Buffs, long cooldowns | Top row, quickslots 1 to 5 | Quickslot 1 is a swap skill the user rarely uses |

Memos read from the screenshot (`?` is the Shift arrow, see below):

| Row | Memos, left to right |
|---|---|
| Movement, top | `W+F`, `(?)+LMB` |
| Movement, bottom | `W+E`, `W+RMB` |
| 1 | `S+E`, `S+LBM`, `S+F`, `F (S+RMB)` |
| 2 | `S+F`, `F`, `?+F`, `RMB`, `(LMB)+RMB`; fillers `(S)+RMB`, `(S)+LBM` |
| 3 | `?+E`, `?+Q`, `RMB`, then two labels that overlap: `(?)+LMB` and `LMB+RMB` |

These 20 match the character file's `SkillCoolTimeMemo` block
([`../ui-file/format.md`](../ui-file/format.md)), which holds 21: the
extra one is a second plain `F`, for a skill whose slot was not identified
(memos show under cooldown slots; the Legacy quickslot shows none). `LBM` is the user's
spelling in the memo.

What the user points out (2026-12-15):

- **Easy on the fingers.** Neighbouring skills share keys, so the hand
  stays on the same buttons: row 1 holds S (`S+E`, `S+LBM`, `S+F`), row 2
  stays on F (`S+F`, `F`, `?+F`), row 3 opens on Shift (`?+E`, `?+Q`).
  Good for a combo but not required; not a placement rule for now (user,
  2026-12-15).
- **The shared row is drawn once.** Row 2 is played twice per loop, like
  the chain in layout E of loop L2 (removed 2026-12-16; in git history).
- **Optional keys in brackets.** Drakania has many flows: `(key)` is a key
  that may be left out, since pressing the other button alone also works.
- **`?` is the Shift arrow.** The user types an arrow; BDO cannot store or
  show it and writes `??` in the file. Our viewer keeps showing ⇧.

Spacing, measured from the screenshot (`measured`; 2000 px wide image of a
3440 px screen, factor 1.72): slot centres are about 63 px apart both
across and down (36.7 image px). With 50 px slots that is a gap of about
13 px in both directions, close to the +25% method. Slots of one row do
not touch.

In the app since 2026-12-23 as the ready-made layout `drakania-awakening:rows`
([`layouts.json`](layouts.json)), read from the game's file, where it is
Preset 2. There the slots are about 50 px apart, so the 13 px gaps measured
above came from a spacing, not from the preset. The input texts are the
memos, with Shift for the arrow and `LMB` for `LBM`. Two quickslots that show
and are empty (13 and 14) are left out.

## Ranger (vertical loop)

Screenshot in play plus the user's loop description (a list of skills with
inputs). The cooldown slots form columns right of the character, read top
to bottom, with a few cells offset beside the columns. The description
splits the loop into two blocks separated by a repositioning skill, and
lists optional finishers last. Shown as a second example of a vertical
layout that follows a loop; not measured.

## Open questions

- Whether the input-guide spacing should be vertical only (the user's
  statement) or both ways (what the Drakania screenshot measures).
