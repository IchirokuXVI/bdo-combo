# Plan 26: leaving a skill after some of its hits

Written: 2026-12-26. This plan is disposable. Durable results go to `specs/`.
Status: accepted by the owner on 2026-12-26, with
[decision 0067](../specs/decisions/0067-leaving-a-skill-after-some-of-its-hits.md). Not started.

Read `AGENTS.md` first, then decision 0067,
[dps-method.md](../specs/dps-method.md) ("A class from the game's files") and
[research-data-files.md](../specs/research-data-files.md) ("A way out").

## Goal

The generator and the suggestions choose how many hits each use lands, and the
Timeline shows it.

## Before it

[Plan 27](27-what-a-buff-counts-for.md), step 1: without it a use with 0 hits
would still give its add-on.

## Steps

| No. | Step | Where |
|---|---|---|
| 1 | Write the ways out between `early` and `after_hits`: one for each group of hits, with frame, start and condition from `next_skill`. Rebuild the 56 data files and the 58 `game-skills.json`. Watch the size: about 23,400 more ways out on 135,700 | `game_files_class.py`, `game_skills_build.py` |
| 2 | A use takes a number of hits, all by default. Cooldown stays by skill number. 0 hits: at least 5 frames, one constant, since the number may change. Buffs from attacks need the attack; the others start with the use, as now | `gameMethod.ts`, `dpsMethod.ts` |
| 3 | The search tries the entries of each skill, 0 hits only when the use gives a counted buff without hitting. Never 0 hits in Low APM, nor with the switch of step 3a off. Without a least time for 0 hits the search does not end for Kunoichi Succession and Ninja Awakening; with it both do. Search with and without early entries, keep the better | `growingCombo.ts`, `comboSearch.ts` |
| 3a | A switch in the generator for cancels before the first hit, off at first, kept with its other settings. A new control: drawn and approved first | the Generator tab, which plan 24 builds |
| 4 | Suggestions use the same entries | `suggestionView.ts` |
| 5 | `2157:1` in `seq`: read, write, save, export, and the combo kept in the browser. A step goes back to all hits when the next skill does not allow its number | `dpsMethod.ts` (`parseSeq`), `comboBuilder.ts`, saved combos |
| 6 | A small marker in the Timeline at each hit that lands. A new look: drawn in Claude Design and approved first. The page of a skill already marks hits in "Frames and cancels" (`CancelTimeline`) | `comboTimeline.ts`, `ComboTimeline` |
| 7 | Specs: take out "not built yet" and write the rule | the specs that decision 0067 lists |

## Apart from this plan

- What a buff-only use adds to the whole combo. The builder shows 0 damage for
  it, and "Gain from buffs" only on the skills that receive the buff, without
  attack speed. The combo scored with and without that buff gives it, as
  Parameters does for its ticks. How it counts is in
  [decision 0070](../specs/decisions/0070-what-a-buff-counts-for.md), points 4 and 5; [plan 27](27-what-a-buff-counts-for.md).

- Skills that do no damage, such as Ghost Step, as steps of a combo: they need
  their own starts and ways in from the files.
- The jutsu marks: class mechanics, decision 0065.

## Done when

| Check | Pass |
|---|---|
| Half Moon Slash into Halo | can count 1 hit, 2781%, and the generator may choose it |
| Absolute: Shadow Slash into Absolute: Heart Aiming | can count 1 hit, 1648% |
| Generator | no spec gets a worse combo than before, at 10 s |
| Speed | the limits of plan 24 |
| Truth | the builder shows the figures of the generated combo after "Use this combo", also after saving and opening it |
| Old combos | the same figures as before |

Tests: a use with fewer hits (the 2781% above), one cooldown for all the
entries, a buff given with 0 hits against one that needs a hit, and `2157:1`
saved and read back.
