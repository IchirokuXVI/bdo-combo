# Plan 16: findings and morning report

Client 3554, EU install. Updated: 2026-12-23, afternoon, with your new Ninja recordings, Frame Atlas and your first Kunoichi recording compared. All steps
that can be done without you are done. Branch `research/game-files`, nothing pushed.

## Report

**Start, end and speed are found, and the files can be read. Your Ninja
recordings now pass the limit, and your last one confirmed the rule behind it.
Kunoichi's Wheel of Wrath now fits too. One pair of hers is still unexplained
(Tendon Cutter into Shadow Clone), so I have not started other classes.**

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
| Real time of a skill in play, Ninja Succession | good | 48 or 49 of 53 of your recorded times (91 to 92%) |
| **Real time, all others** | **not enough** | no recordings with a known attack speed |

Agreeing with Frame Atlas only shows that I read the files right: it reads the
same files. Only footage shows that the game plays them so.

### How good the times are

The plan's limit is 90% of pairs within 2 frames or 5%.

| Footage | Within the limit |
|---|---|
| Your Ninja recordings, old and new, exactly as the files say | 32 or 33 of 49 (65 to 67%) |
| The same plus Blade Spin hitting nothing, with the pause rule below | 48 or 49 of 53 (91 to 92%) |
| Two Ninja video combos, pair by pair, with the pause rule | 14 of 36 |
| One Kunoichi Succession video | 8 of 19 (10 with no extra frame per piece) |
| Your first Kunoichi recording | all 4 times fit, with a total of +15%, or +25% with the add-on; 5 points of it are unexplained |

Numbers fitted on the old recordings only, then tested on the new one.

- **The rule for times works.** Red Rain and Moon Dive are predicted within
  1.6 frames at all three attack speeds.
- **Frame Atlas has the same data as we do, and the same two problems.** In the
  problem skills all 15 pieces and 21 times are equal. It did give the clues
  for both.
- **Shuriken Flight into Malice: solved.** The files switch Malice off at the
  early exit; I had not read that field.
- **Blade Spin: solved.** Its slow-down comes during the short pause of its own
  hit and is lost. When it hits nothing there is no pause, and it takes longer:
  I predicted about 50 to 51 and 42 frames, your recording gives 51.4 and 42.4.
  So a combo's time can depend on whether the skill connects.
- **0 to 5 points of attack speed are unexplained**, depending on how the
  bonuses combine. You know of no other attack speed buff.

### Coverage per class

| | Skills with damage | Hits explained | Ways out found | Tested with footage |
|---|---|---|---|---|
| Ninja Succession | 35 | 32 | 34 | yes, passed with your recordings, not with the videos |
| Ninja Awakening | 47 | 41 | 46 | no |
| Kunoichi Succession | 32 | 27 | 31 | one video, limit not passed; 3 pairs of your recording fit |
| Kunoichi Awakening | 47 | 42 | 46 | no |
| The other 30 classes | not started | | | |

### What is missing

- The exact attack speed of a character. What each level is worth is now known
  from your tooltip, but not how level, passives and buffs combine.
- 19 skills whose hits do not match the tooltip; most have a likely reason.
- About 22% of the ways out of Ninja have a condition I could not name.
- Kunoichi was compared with Frame Atlas only for her two problem skills: same
  data. Your recording explains Wheel of Wrath; Tendon Cutter into Shadow Clone
  stays open.
- Damage per hit against a monster, and what the server decides, are not in
  the files.

### What you need to decide

1. **Record Kunoichi Succession**, the short list of four chains: "What to
   record" in `docs/research/game-files/kunoichi.md`.
2. Decisions 0048 and 0049: accepted by you on 2026-12-23.
3. **Other classes now, or after Kunoichi?** Your rule says after. The
   parts that need no times (skills, cooldowns, damage, keys, effects, hits)
   could start now: the script takes any class.

## Next step

None without you. After the rest of the Kunoichi recording: measure Tendon Cutter
into Shadow Clone (`video_pairs_kunoichi.py`, its two slots still to be added). Then the other classes, one by one.

## Done

| Step | Where | Check |
|---|---|---|
| A: times | `timing.md` | `game_files_timing_check.py` |
| B: cancels, with a table of 18 by 18 Ninja skills | `cancels.md` | `game_files_cancels.py`, `game_files_fast_casts.py` (22 of 22 fast and slow casts of a guide) |
| C: damage, effects, costs, keys | `effects.md` | `game_files_tooltips.py`, `game_files_hits.py` |
| D: footage | `check-ninja.md`, `../ninja-succession/practice-game-files-2026-12-23.md` | `game_files_footage.py`, `video_pairs.py` |
| E: specs | decisions 0048, 0049 | accepted by the owner, 2026-12-23 |
| F: Kunoichi | `kunoichi.md`, `kunoichi.json`, `ninja.json` | `game_files_class.py`, `game_files_skill_lists.py`, `game_files_footage_kunoichi.py` |

The documents are in `docs/research/game-files/`, the scripts in
`scripts/research/`.

## What failed

| What | Result |
|---|---|
| Kunoichi's skill list from the action file alone | wrong: 7 Ninja skills in each spec. Found by the comparison, fixed with the skill window files |
| Piece names used in more than one package | a wrong waiting pose was read (`BT_WAIT` of a rifle). Fixed; the Ninja footage results did not change |
| Explaining Blade Spin | five ideas failed (`check-ninja.md`). The pause rule fits and is used in the footage check; confirmed by a separate recording |
| Finding the percent of attack speed levels | not in the tables read; taken from the in-game tooltip |

## Defaults chosen

| Question | Choice |
|---|---|
| Branch base | `plan/game-files-research` (PR 71 was not merged), with `main` merged in for `skill-animations.md` |
| Program used in containers | the copy of an earlier session, same commit as in `access.md`; no network, game folder read only |
| Ninja fails the limit | finish Kunoichi, do not start other classes |
| Frame Atlas for Kunoichi | only the problem skills, read on its page; footage decides anyway |
| Elvia skills | Awakening only, as in the skill window; our lists also give them to Succession, `unverified` |
| Data files | own numbers and names, without the piece names of the game |
