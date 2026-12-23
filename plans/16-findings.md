# Plan 16: findings and morning report

Client 3554, EU install. Updated: 2026-12-23, afternoon, with your new Ninja recording. All steps
that can be done without you are done. Branch `research/game-files`, nothing pushed.

## Report

**Start, end and speed are found, and the files can be read. The times are
not proven good enough by footage, so I stopped after Ninja and Kunoichi.**

### What works

| What | How sure | Why |
|---|---|---|
| Start, end and speed of each animation piece | very | 636 of 636 Ninja pieces equal Frame Atlas |
| The rule from those to a time | very | gives the length the game itself stores for 4,568 of 4,577 Ninja pieces and 4,464 of 4,468 of Kunoichi |
| Which skills a class has, all ranks, for **all 32 classes** | very | 6,964 agree with our own list, none disagrees |
| Names, cooldowns, keys, tooltip lines | very | Ninja: 98 of 98 names and cooldowns; Kunoichi: all 194 |
| Which skill can follow which, from what frame, by which key | good | 4,898 of 4,908 frame windows equal Frame Atlas; the game itself was not tested |
| Number and moment of hits | good | explained for 142 of 161 skills with damage |
| Buffs and debuffs | good | Ninja: 32 of 35 numbers equal the tooltip, the other 3 explained |
| **Real time of a skill in play** | **not enough** | see below |

Agreeing with Frame Atlas only shows that I read the files right: it reads the
same files. Only footage shows that the game plays them so.

### Why the times are not good enough

The plan's limit is 90% of pairs within 2 frames or 5%.

| Footage | Within the limit |
|---|---|
| Your Ninja recordings, old and new, exactly as the files say | 29 of 49 (59%) |
| The same, with one slow-down of Blade Spin left out by hand | 43 of 49 (88%) |
| Two Ninja video combos, pair by pair, with or without that slow-down | 13 of 36 |
| One Kunoichi Succession video | 8 of 19 |

Numbers fitted on the old recordings only, then tested on the new one.

- **The rule for times works.** Red Rain and Moon Dive are predicted within
  1.4 frames at all three attack speeds.
- **Blade Spin:** a slow-down stored in the files does not happen in the game.
  I don't know why, and other skills may have the same.
- **Shuriken Flight into Malice** comes 8 file frames later than the files
  allow. I don't know why.
- **Other skills with such a slow-down:** in Succession only Fatal Blow used in
  place. No footage tests it yet. Five ideas for the reason were tried, none
  works (`check-ninja.md`, "Looking for the reason").
- **0 to 9 points of attack speed are unexplained**, depending on how the
  bonuses combine; the readings that fit best leave 4 or 9. You know of no other attack speed buff.

### Coverage per class

| | Skills with damage | Hits explained | Ways out found | Tested with footage |
|---|---|---|---|---|
| Ninja Succession | 35 | 32 | 34 | yes, limit not passed |
| Ninja Awakening | 47 | 41 | 46 | no |
| Kunoichi Succession | 32 | 27 | 31 | one video, limit not passed |
| Kunoichi Awakening | 47 | 42 | 46 | no |
| The other 30 classes | not started | | | |

### What is missing

- The exact attack speed of a character. What each level is worth is now known
  from your tooltip, but not how level, passives and buffs combine.
- 19 skills whose hits do not match the tooltip; most have a likely reason.
- About 22% of the ways out of Ninja have a condition I could not name.
- Kunoichi was not compared with Frame Atlas: we only have its Ninja data.
- Damage per hit against a monster, and what the server decides, are not in
  the files.

### What you need to decide

1. **One short recording:** Fatal Blow in place into three skills, and Shuriken
   Flight into Malice with Q pressed again. See "What would settle the rest" in
   `docs/research/game-files/check-ninja.md`.
2. **Kunoichi:** the list is at the end of the text in
   `docs/research/game-files/kunoichi.md`.
3. **Accept or change decisions 0048 and 0049** (data shape, and times and
   links from the files). Both are only `proposed`.
4. **Other classes now, or after the recording?** Your rule says after. The
   parts that need no times (skills, cooldowns, damage, keys, effects, hits)
   could start now: the script takes any class.

## Next step

None without you. After the short recording: measure it with
`video_pairs.py`, look for one rule for the slow-downs, and check the limit
again. If it is passed without exceptions made by hand, continue with the
other classes.

## Done

| Step | Where | Check |
|---|---|---|
| A: times | `timing.md` | `game_files_timing_check.py` |
| B: cancels, with a table of 18 by 18 Ninja skills | `cancels.md` | `game_files_cancels.py`, `game_files_fast_casts.py` (22 of 22 fast and slow casts of a guide) |
| C: damage, effects, costs, keys | `effects.md` | `game_files_tooltips.py`, `game_files_hits.py` |
| D: footage | `check-ninja.md`, `../ninja-succession/practice-game-files-2026-12-23.md` | `game_files_footage.py`, `video_pairs.py` |
| E: proposed specs | decisions 0048, 0049 | none, for you |
| F: Kunoichi | `kunoichi.md`, `kunoichi.json`, `ninja.json` | `game_files_class.py`, `game_files_skill_lists.py`, `game_files_footage_kunoichi.py` |

The documents are in `docs/research/game-files/`, the scripts in
`scripts/research/`.

## What failed

| What | Result |
|---|---|
| Kunoichi's skill list from the action file alone | wrong: 7 Ninja skills in each spec. Found by the comparison, fixed with the skill window files |
| Piece names used in more than one package | a wrong waiting pose was read (`BT_WAIT` of a rifle). Fixed; the Ninja footage results did not change |
| Explaining Blade Spin | leaving out its slow-down fits, but nothing in the files says so, so it is not used |
| Finding the percent of attack speed levels | not in the tables read; taken from the in-game tooltip |

## Defaults chosen

| Question | Choice |
|---|---|
| Branch base | `plan/game-files-research` (PR 71 was not merged), with `main` merged in for `skill-animations.md` |
| Program used in containers | the copy of an earlier session, same commit as in `access.md`; no network, game folder read only |
| Ninja fails the limit | finish Kunoichi, do not start other classes |
| Frame Atlas for Kunoichi | not downloaded; footage decides anyway |
| Elvia skills | Awakening only, as in the skill window; our lists also give them to Succession, `unverified` |
| Data files | own numbers and names, without the piece names of the game |
