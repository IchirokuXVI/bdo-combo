# Plan 16: findings and morning report

Client 3554, EU install. Updated: 2026-12-23, midday. All steps that can be done
without you are done. Branch `research/game-files`, nothing pushed.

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
| Your Ninja recordings, attack speed as you stated it | 18 of 28 (64%) |
| The same, with one missing bonus of about +12 points fitted | 23 of 28 (82%) |
| Two Ninja video combos, pair by pair | 13 of 36 |
| One Kunoichi Succession video | 8 of 19 |

- Your Ninja is faster than stated, by about the same amount in every skill
  but one. 3 points are the Succession passive. The rest I could not find.
  It is not the level: your tooltip confirms +15% and +20% for 4 and 5.
- Part of it may be that bonuses multiply in place of adding up. That fits
  slightly better (22 of 28 with nothing fitted but the frames per piece), but
  the old recordings cannot prove it.
- **Blade Spin into Fox Claw** is about 10 frames faster in the game than in
  the files, in all your recordings and both videos.
- **Tendon Cutter into Shadow Clone** (Kunoichi) is about 10 frames faster in
  the game too.
- Many video pairs are longer than the files. That can be a late key press,
  but I can't prove it.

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

1. **Record Ninja** at attack speed level 5, crystals out: seven pairs, five
   tries each, once without buffs and once with Shadow Slash. The list is at
   "What to record" in `docs/research/game-files/check-ninja.md`. This is what
   unblocks the rest.
2. **Kunoichi:** the list is at the end of the text in
   `docs/research/game-files/kunoichi.md`.
3. **Accept or change decisions 0048 and 0049** (data shape, and times and
   links from the files). Both are only `proposed`.
4. **Other classes now, or after the recording?** Your rule says after. The
   parts that need no times (skills, cooldowns, damage, keys, effects, hits)
   could start now: the script takes any class.

## Next step

None without you. After the recording: run `game_files_footage.py` with the
new numbers. If the limit is passed, continue with the other classes.

## Done

| Step | Where | Check |
|---|---|---|
| A: times | `timing.md` | `game_files_timing_check.py` |
| B: cancels, with a table of 18 by 18 Ninja skills | `cancels.md` | `game_files_cancels.py`, `game_files_fast_casts.py` (22 of 22 fast and slow casts of a guide) |
| C: damage, effects, costs, keys | `effects.md` | `game_files_tooltips.py`, `game_files_hits.py` |
| D: footage | `check-ninja.md` | `game_files_footage.py` |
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
