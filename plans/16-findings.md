# Plan 16: findings and morning report

Client 3554, EU install. Updated: 2026-12-24. Ninja and Kunoichi are done as far
as they can be without more footage. All the other classes are done too, on the
branches `research/game-files-classes`, `-2` and `-3`.

## Report

**Other classes: 54 of 54 specs are done.** The number of hits agrees with the
tooltip, or is explained, for 2,143 of their 2,161 skills with damage. The table
"Coverage per class" has each spec, and every other difference with our saved
tooltips has a reason in the spec's own page. Their times are estimates: nobody
has filmed them for this.

- **Which version of a skill (your rule of 2026-12-24):** Succession has Prime, else
  Absolute, else the skill itself; Awakening the same without Prime. The data left
  every Absolute out of Succession before; all specs were built again.
- **Damage of Succession passives is now in the data.** The files show by themselves
  which skill does it. For 11 skills the attacks of the Succession version are found,
  such as Ninja's Crescent Slash (8808% x2 more) and Ankle Cutter (8732% x2 more).
  Others add attacks to several skills, such as Warrior's Spirit (3032%).
- **The last 2 Succession versions without an attack are solved: they were removed from
  the game.** You tested Hourglass of Death, and the patch notes of 2025-03-27 say so.
  The files show it: no skill points to a removed version any more. The same sign finds
  Haladie Assault, which the same notes removed, and Nova's Face the Darkness, which
  your test then confirmed; no patch note was found for it. The script now does this for every class.
- **What the app must ignore or overwrite** is in
  `docs/research/game-files/corrections.md`. Hourglass of Death is the first row.
- **Solved:** Dark Knight's Phantasmal Snare (its trap has an explosion for each version)
  and Lahn's Flow: Pendulum Kick (the script had taken the wrong skill).
- **Older skills no longer stand beside what replaces them.** An Absolute replaces the
  skill it asks for, also under another name (Ultimate: Blind Slash), and a Prime what its
  text names. That is why there are fewer skills with damage than before (2,271).
- **Nothing is skipped without a word.** Each data file lists every skill left out, with
  the reason, and every attack no skill accounts for. No skill is without a reason.
- **Keys and tooltip lines are in the data:** all 3,526 skills have their keys, and
  targets, protections, crowd control, PvP damage, buffs and debuffs in words.
- **The game can stay open.** All files needed for all classes are copied out.
- **What I learned on the way** also fixed Ninja and Kunoichi: all 165
  of their skills with damage now have their hits explained, before 142. No cut of theirs
  was lost.
- **Force Palm, the unexplained skill every class has, is solved:** its hits are
  stored under another skill number.
- **The time rule had a small mistake, now corrected:** after a short speed
  change, a lasting one comes back. That explains the last 5 odd Ninja pieces.
  No time of Ninja, Kunoichi or Agent moved by more than 0.01 second.
- **Wukong's stronger skill versions** are stored apart from the skill they
  belong to. The data has both.
- **How many attacks reach one enemy: mostly solved with your tests.** The files mark some
  attacks as extra. Without them 18 of the 36 entries left, and Kunoichi's Hidden Dagger
  Jutsu, match their tooltip. I predicted Sage's Thunder, 2 of 7 attacks, before you tried
  it: 2. Multiple Magic Arrows is 2 as well.
- **One skill breaks that rule:** Ranger's Absolute: Descending Current does 5 hits in the
  game, not the tooltip's 3. It is in `corrections.md`. So a match with the tooltip is not
  yet a proof; the others are marked "on one enemy".
- **Not solved: 18 entries (14 different skills) in 14 of the 54 specs.** Mostly the tooltip has a damage line
  with fewer attacks in the files, or none (Berserker's Rock Smash, Sorceress's Flow: Cry
  of Darkness). Each is named, with what was found, in its spec's page.
- **How they were checked:** the same script compared each spec with our tooltips,
  hits and stored times. I looked by hand at what it could not explain, not at
  every skill. Nobody has compared these times with the game.
- **A small time finding:** the game counts in steps of 1/100 second. That may
  be the "half a frame per piece" your recordings showed. Not proven.

### What works

| What | How sure | Why |
|---|---|---|
| Start, end and speed of each animation piece | very | 636 of 636 Ninja pieces equal Frame Atlas |
| The rule from those to a time | very | gives the length the game itself stores for 4,573 of 4,577 Ninja pieces and 4,464 of 4,468 of Kunoichi |
| Which skills a class has, all ranks, for **all 32 classes** | very | 6,964 agree with our own list, none disagrees |
| Names, cooldowns, keys, tooltip lines | very | Ninja: 98 of 98 names and cooldowns; Kunoichi: all 194 |
| Which skill can follow which, from what frame, by which key | good | 4,898 of 4,908 frame windows equal Frame Atlas; the game itself was not tested |
| Number and moment of hits | good | explained for 165 of 165 skills with damage of Ninja and Kunoichi |
| Buffs and debuffs | good | Ninja: 32 of 35 numbers equal the tooltip, the other 3 explained |
| Real time of a skill in play, Ninja Succession | good | 48 or 49 of 53 of your recorded times (91 to 92%) |
| Real time of a skill in play, Kunoichi Succession | good | 16 of 16 recorded times, but only three first skills |
| **Real time, both Awakenings** | **not enough** | no recordings |

Agreeing with Frame Atlas only shows that I read the files right: it reads the
same files. Only footage shows that the game plays them so.

### How good the times are

The plan's limit is 90% of pairs within 2 frames or 5%.

| Footage | Within the limit |
|---|---|
| Your Ninja recordings, old and new, exactly as the files say | 32 or 33 of 49 (65 to 67%) |
| The same plus Blade Spin hitting nothing, with the pause rule below | 48 or 49 of 53 (91 to 92%) |
| Two Ninja video combos, with the pause rule and Vell's Heart (+5%) | 14 of 36 |
| The same, if both players wear a Shining Vell's Heart (+10%) | 22 of 36 |
| One Kunoichi Succession video | 8 of 19 (10 with no extra frame per piece) |
| Your three Kunoichi recordings, with the attack speed you wore and nothing fitted | 16 of 16 |
| All your Ninja recordings, the same way | 48 of 53 (91%) |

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
- **No attack speed is missing any more.** Vell's Heart (+5%) was it, and
  attack speed bonuses add up.
- **The attack speed you asked me to find:** I guessed level 4 (+15%), and it was.
- **Without Vell's Heart** all four times came out as written down beforehand.

### Coverage per class

| | Skills with damage | Hits explained | Ways out found | Tested with footage |
|---|---|---|---|---|
| Ninja Succession | 37 | 37 | 37 | yes, passed with your recordings, not with the videos |
| Ninja Awakening | 47 | 47 | 47 | no |
| Kunoichi Succession | 34 | 34 | 34 | yes, passed with your recordings, not with the video |
| Kunoichi Awakening | 47 | 47 | 47 | no |
| Agent Awakening | 38 | 38 | 38 | no |
| Agent Succession | 26 | 26 | 26 | no |
| Witch Awakening | 37 | 37 | 37 | no |
| Guardian Awakening | 48 | 48 | 48 | no |
| Maegu Succession | 29 | 29 | 29 | no |
| Drakania Awakening | 51 | 51 | 51 | no |
| Seraph Ascension | 48 | 48 | 48 | no |
| Dosa Awakening | 41 | 40 | 41 | no |
| Woosa Succession | 30 | 30 | 30 | no |
| Berserker Succession | 36 | 35 | 36 | no |
| Guardian Succession | 34 | 33 | 34 | no |
| Lahn Succession | 36 | 36 | 36 | no |
| Witch Succession | 40 | 39 | 40 | no |
| Dark Knight Succession | 36 | 36 | 35 | no |
| Woosa Awakening | 42 | 42 | 42 | no |
| Musa Awakening | 51 | 51 | 51 | no |
| Lahn Awakening | 49 | 49 | 49 | no |
| Nova Awakening | 49 | 49 | 49 | no |
| Sage Awakening | 39 | 39 | 39 | no |
| Wizard Succession | 40 | 40 | 40 | no |
| Mystic Awakening | 51 | 50 | 51 | no |
| Ranger Awakening | 45 | 45 | 45 | no |
| Sorceress Awakening | 48 | 47 | 48 | no |
| Dark Knight Awakening | 50 | 50 | 49 | no |
| Sorceress Succession | 38 | 38 | 38 | no |
| Warrior Awakening | 47 | 45 | 47 | no |
| Shai Talent | 20 | 20 | 20 | no |
| Nova Succession | 35 | 35 | 35 | no |
| Deadeye Ascension | 32 | 28 | 32 | no |
| Wizard Awakening | 39 | 38 | 39 | no |
| Striker Awakening | 50 | 50 | 50 | no |
| Drakania Succession | 30 | 30 | 30 | no |
| Maegu Awakening | 42 | 42 | 42 | no |
| Berserker Awakening | 46 | 45 | 45 | no |
| Wukong Ascension | 43 | 43 | 43 | no |
| Dosa Succession | 29 | 29 | 29 | no |
| Scholar Ascension | 37 | 37 | 37 | no |
| Maehwa Succession | 39 | 39 | 39 | no |
| Hashashin Awakening | 42 | 42 | 42 | no |
| Valkyrie Awakening | 48 | 48 | 48 | no |
| Archer Ascension | 45 | 45 | 44 | no |
| Warrior Succession | 37 | 36 | 37 | no |
| Striker Succession | 36 | 36 | 36 | no |
| Mystic Succession | 40 | 39 | 40 | no |
| Maehwa Awakening | 51 | 51 | 51 | no |
| Corsair Awakening | 48 | 48 | 48 | no |
| Sage Succession | 26 | 26 | 26 | no |
| Valkyrie Succession | 37 | 37 | 37 | no |
| Tamer Awakening | 54 | 53 | 54 | no |
| Tamer Succession | 42 | 41 | 42 | no |
| Ranger Succession | 33 | 33 | 33 | no |
| Corsair Succession | 34 | 34 | 34 | no |
| Musa Succession | 38 | 38 | 38 | no |
| Hashashin Succession | 29 | 29 | 29 | no |

### What is missing

- Blade Spin is right to about 3 frames only: all five Ninja times that still
  miss are Blade Spin.
- Four pairs are slower than the files in both Ninja videos (`check-ninja.md`).
  Three of them need a recording from you.
- When in an animation a protection starts and ends. The tooltip lines are in the data,
  the moments are not.
- Rage skills ("Black Spirit: ..."): listed in `attacks_without_skill`, not in the data.
- 18 entries of the other classes whose number of hits is `unverified`: the rows
  marked "unexplained" in each spec's page.
- One condition I could not name is on 0 to 28% of the ways into skills, by class. It
  is found on rolls, dashes and evades. Cuts that hang on it are marked, and each
  spec's page counts them: from none for Scholar and Shai to 2,898 of 5,460 pairs
  for Seraph, all unknown conditions together.
- Damage during cooldown: the files hold a weaker version of the attack, but not
  how much weaker.
- Kunoichi was compared with Frame Atlas only for her two problem skills: same
  data. Your recordings explain both.
- Damage per hit against a monster, and what the server decides, are not in
  the files.

### What you need to decide

1. Nothing about Ninja and Kunoichi Succession. Both Awakenings have no footage.
2. Decisions 0048 and 0049: accepted by you on 2026-12-23.
3. The other classes: approved on 2026-12-23, and done. Three pull requests, to be
   merged in order. Which class to film first, if any, is yours to choose.

## Next step

The app's own values, which overwrite the game's, are for another session. It must apply
every row of `docs/research/game-files/corrections.md`.

Nothing else is left that can go on without the owner. What would help most:

1. Footage of one other class, to test its estimated times.
2. After the update of 2026-12-31: read the files again (`tables.pickle` and the
   action files, with the game closed), build every spec, and compare. All data
   here is client 3554.

The order the specs were done in:

| Pull request | Specs, in order |
|---|---|
| first | Agent Awakening |
| second | Agent Succession, Witch Awakening, Guardian Awakening, Maegu Succession, Drakania Awakening, Seraph (Ascension) |
| third | the rest by popularity, below |

Popularity: <https://garmoth.com/grind-tracker/class-popularity>, read 2026-12-23,
last 4 weeks. Of the 57 rows, without Ninja, Kunoichi and the specs above; Agent
Awakening is not listed there. A = Awakening, S = Succession; a class without
either letter has one spec only.

Dosa A, Woosa S, Berserker S, Guardian S, Lahn S, Witch S, Dark Knight S,
Woosa A, Musa A, Lahn A, Nova A, Sage A, Wizard S, Mystic A, Ranger A,
Sorceress A, Dark Knight A, Sorceress S, Warrior A, Shai, Nova S, Deadeye,
Wizard A, Striker A, Drakania S, Maegu A, Berserker A, Wukong, Dosa S, Scholar,
Maehwa S, Hashashin A, Valkyrie A, Archer, Warrior S, Striker S, Mystic S,
Maehwa A, Corsair A, Sage S, Valkyrie S, Tamer A, Tamer S, Ranger S, Corsair S,
Musa S, Hashashin S.

## Done

| Step | Where | Check |
|---|---|---|
| A: times | `timing.md` | `game_files_timing_check.py` |
| B: cancels, with a table of 18 by 18 Ninja skills | `cancels.md` | `game_files_cancels.py`, `game_files_fast_casts.py` (22 of 22 fast and slow casts of a guide) |
| C: damage, effects, costs, keys | `effects.md` | `game_files_tooltips.py`, `game_files_hits.py` |
| D: footage | `check-ninja.md`, `../ninja-succession/practice-game-files-2026-12-23.md` | `game_files_footage.py`, `video_pairs.py` |
| E: specs | decisions 0048, 0049 | accepted by the owner, 2026-12-23 |
| F: Kunoichi | `kunoichi.md`, `kunoichi.json`, `ninja.json` | `game_files_class.py`, `game_files_skill_lists.py`, `game_files_footage_kunoichi.py` |

| Other classes: files, passives, summons | `classes.md`, `effects.md` | `game_files_which_class.py` |
| Each other spec | one page and one data file, listed in `classes.md` | `game_files_class.py`, `game_files_report.py` |

The documents are in `docs/research/game-files/`, the scripts in
`scripts/research/`.

## What failed

| What | Result |
|---|---|
| Finding a Succession version by its name | wrong: it took removed versions, and Striker's for Mystic, and missed 3 with damage (Ninja's Kunai Throw, Dark Knight's Shadow Bullet, Nova's Rime Ice), all with the same damage as the skill itself. Now by the pointer between the two skills |
| Matching versions by name only | wrong: 55 Absolutes have another name than the skill they replace, so both were in the data, and Lahn's Pendulum Kick was the wrong one. Now read from what a skill asks for and from the Primes' texts |
| Reading every "Skills you cannot learn after learning this skill" as a replacement | wrong: cores and Seraph's Sacramentum and Purgatum are a choice. Found by the list of left-out skills; now `not_with` |
| Succession without Absolute skills | wrong: about 280 skills were at their base version, and damage of passives was missing. Found by the owner, fixed |
| Kunoichi's skill list from the action file alone | wrong: 7 Ninja skills in each spec. Found by the comparison, fixed with the skill window files |
| Piece names used in more than one package | a wrong waiting pose was read (`BT_WAIT` of a rifle). Fixed; the Ninja footage results did not change |
| Explaining Blade Spin | five ideas failed (`check-ninja.md`). The pause rule fits and is used in the footage check; confirmed by a separate recording |
| Two summon files, both Shai's by their names | cannot be read: an older layout. The other 154 can |
| Taking the on-foot pieces by the name `_weaponmain_` | wrong for 27 classes; the largest package of the file is the right one |
| Following a leap | the route stopped in the falling piece. It now goes on to the landing, on level ground |
| Finding the percent of attack speed levels | not in the tables read; taken from the in-game tooltip |

## Defaults chosen

| Question | Choice |
|---|---|
| Branch base | `plan/game-files-research` (PR 71 was not merged), with `main` merged in for `skill-animations.md` |
| Program used in containers | the copy of an earlier session, same commit as in `access.md`; no network, game folder read only |
| Ninja fails the limit | finish Kunoichi, do not start other classes |
| Frame Atlas for Kunoichi | only the problem skills, read on its page; footage decides anyway |
| Awakening skills in Succession | those that cost no skill points, such as Elvia skills: `classes.md` |
| Data files | own numbers and names, without the piece names of the game |
| Branch base of the other classes | `main`: PR 77 was merged on the way |
| Who plays | every skill of the spec learned at its last rank, no core, no buff on, nothing on cooldown, on foot |
| A condition that cannot be judged | another way is preferred; if there is none, the cut is kept and marked |
| A skill that can be left unlearned to free a key | its followers are kept and marked |
| Game open or closed | everything was copied out first; the game folder is not read again |
