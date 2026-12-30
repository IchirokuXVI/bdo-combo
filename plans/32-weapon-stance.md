# Plan 32: which weapon is in hand

Written: 2026-12-29. This plan is disposable. Durable results go to `specs/`.
Status: proposed. Nothing is built.

Read `AGENTS.md` first, then [decision 0079](../specs/decisions/0079-what-can-start-a-combo.md) and
[dps-method.md](../specs/dps-method.md), "What can start a combo" and "Skills that share their keys".

## Goal

At every step of a combo the app knows whether the main weapon or the awakening weapon is in hand, also after a wait.
A skill that cannot begin with that weapon is not offered, not generated, and has a warning in the builder.

Said by the owner (2026-12-29):

- the first skill can be any skill, of either weapon, and it settles the stance;
- a Quick Slot skill works with the other weapon only if that skill is allowed to. The rule is the same both ways: main weapon skills
  while in awakening, and awakening skills while on the main weapon;
- tested on Warrior with the greatsword out: Dusk Slash (4054) comes out of a Quick Slot and changes to the main weapon, so Absolute: Heavy Strike
  (2833) works after it. Heavy Strike alone does not come out;
- the ascension and talent classes count too, where they have an awakening stance;
- Drakania, tested in the game: from Dragonblood, a change to the main weapon and back leaves her in Dragonblood. Putting the weapon away and
  drawing it again always gives Hexeblood.

## What is wrong today

The app has no stance. A skill that follows another one directly by its keys is right, because the ways out in the game's files are
those of the animation that plays (Quick Slots are not, fault 6). As soon as no skill leads into the next one, the weapon is forgotten:

| No. | Fault | Where |
|---|---|---|
| 1 | The standing poses of both weapons are one list. A skill that begins from any of them "begins from standing" | `poses_of` and `begins` in `game_files_starts.py` |
| 2 | After a wait the skill plays its start `a`, whichever weapon that start is for | `STANDING` and `routeOf` in `gameMethod.ts` |
| 3 | A skill that begins out of a step or a run gets its wait of 20 frames after any skill, of either weapon | `leading` in `dpsMethod.ts` |
| 4 | The skills that take the keys from standing (`behind`) are worked out over both weapons together | `add_behind` in `game_files_starts.py` |
| 5 | A loop with a wait before its restart has the same faults 1 to 3 | `again` in `growingCombo.ts`, the restart in `dpsMethod.ts` |
| 6 | A skill that only a Quick Slot starts follows any skill, also one of a weapon it is not allowed with, with no wait at all | the ways out into a Quick Slot, `game_files_class.py` |

Tried in the app's own code: Agent Awakening, Absolute: Mozambique Drill (9875, main weapon), a wait, Wraith Hunt IV
(9154, awakening weapon only, no Quick Slot). Both count and there is no warning.

How much it is, in the 26 Awakening specs (`computed` 2026-12-29 from client 3561, with one-off scripts; step A6 makes it part of the build):

| Pairs of skills with a wait between them | Count | Share |
|---|---|---|
| allowed today | 51,306 | 100% |
| wrong | 14,780 | 29% |
| of these, the second skill has only its keys | 6,127 | 12% |
| of these, it fits a Quick Slot, but is not allowed with this weapon | 8,653 | 17% |

Archer has 268 wrong pairs of 1,976, Shai 28 of 440, Scholar none of 1,240. With no wait (fault 6), about 703 of the 6,695 links into a skill that only a
Quick Slot starts are of a weapon it is not allowed with. That one is rough: it takes the weapon the skill before began with.

In 8 s combos generated with waits allowed for six of these specs, no wait was used at all, so the fault shows in the builder
and the suggestions first.

## What the game's files say

| Fact | Detail |
|---|---|
| The poses are apart | `BT_WAIT...` for the main weapon, `BT_ARO_WAIT...` for the awakening weapon. All 26 Awakening specs have both. Every pose of one weapon leads to the same number of skills. Tamer has one more, `WAIT`: 16 starts of Heuklang's skills end in it, and no skill begins from it |
| The game has a variable for it | `IsArousalCheck`: the awakening poses set it to 1, and many skills set it to 0 or 1 |
| **Which stances a skill is allowed in** | a list in each record of `skilltype.dbss` that our build does not read: 0 no weapon out, 1 main weapon, 2 awakening. Empty means any. See below |
| Which skills begin with which weapon, by keys or a Quick Slot | of 1,278 skills: 343 main only, 273 awakening only, 407 both (95 of them only thanks to a Quick Slot), 81 out of a step or run, 174 only after another skill |
| Both by their keys, but another animation | 53 of 202. 19 of these differ by more than 0.1 s to their end (rough: speed changes left out) |
| A skill can change the weapon | a skill used with one weapon can end with the other |
| Quick Slots | both poses take all 20 and ask for no weapon: the limit is in the skill's list |
| The weapon shown | event 0x73 of an animation, `WeaponType`, sets 0, 1 or 2. It agrees with the pose at the end in 272 starts of the 29 specs that change the weapon. In 10 other starts it does not; there the pose, which sets it again, is taken |
| The swap key, C | is in the files, from 0.6 to 3.2 s at +20% attack speed where its time could be read. For many classes it could not |
| Archer, Scholar, Shai | have both kinds of pose, with skills of their own. All of Scholar's skills but Godslayer: Force Palm are allowed in any stance |
| Deadeye | has both poses, but the same 222 ways into skills lead out of each, and no skill is tied to one: nothing to track |
| Wukong, Seraph | the awakening pose is there but no skill begins from it: one stance |
| Drakania's form | `WhatForm` is set to 0 (Hexeblood) by `WAIT` and by drawing the trion from there. `STANCE_CHANGE_ARO`, from the slayer, does not touch it. As the owner tested |
| Striker and Mystic Succession | have the awakening pose too, though Succession has no awakening weapon: 3 and 4 of their skills have a start that ends in it |

**The list of allowed stances.** Checked on the 1,387 skills of the 29 specs, with two sources that do not depend on it:

| Check | Result |
|---|---|
| a skill whose keys work from a pose, but whose list forbids that stance | none |
| a Quick Slot skill whose tooltip says "Can be used with your ..." the other weapon, but whose list allows one only | none |
| Godslayer: Force Palm, "used in combat stance" | `1, 2`, in every class |

Examples: Scars of Dusk (2848, "Can be used with your greatsword") is empty, Solar Flare (1736) is `2`, Wailing Wind (1860, "via a Quick Slot with your longbow") is empty.
The tooltip alone would not do: 89 Quick Slot skills are allowed with both and neither their tooltip nor their keys say so. 28 of these are Force Palm, and many are enhanced skills.

**Which weapon a skill leaves** can be read for every start that ends in a pose (67 do not, such as charges that loop: step A5): the pose it ends in, and `IsArousalCheck` when it gets there, as `BT_WAIT` turns into the
awakening pose while that is still 1. Dusk Slash sets it to 0 and the weapon to 1 on its first frame, which is what the owner saw. A piece whose end is
`-1` plays to its full length: its events count (an earlier draft of this plan skipped them, and called 38 starts unclear for that reason alone).

| Case | Leaves |
|---|---|
| Dosa (4 skills) and Sage (5) never set the variable | main weapon: Dosa's pose sets it to 0 before it looks, Sage's never looks |
| Godslayer: Force Palm (3559) | the weapon it was used with: it goes to `STANCE_CHANGE_ARO` while the variable is 1 |

## The rules

Proposed. Step B1 writes them as decision 0090, for the owner to accept.

| No. | Rule |
|---|---|
| 1 | **First skill**: any skill. It is used with a weapon it can begin with. If it can with both, with its own: main weapon for a main weapon skill, awakening weapon for an awakening skill |
| 2 | **After a skill**: the weapon that the animation it played ends with. Some give back the one they were used with |
| 3 | **A wait changes nothing**: after it, the weapon is the one the skill before left. This holds for a written wait, for the automatic 20 frames, and for the wait before a loop starts again |
| 4 | **From standing** a skill plays the start of the weapon in hand, not always start `a` |
| 5 | **The wrong weapon after a wait**: in the builder a warning, "Wraith Hunt IV needs the awakening weapon", and it is counted all the same. The generator and the suggestions never do it |
| 6 | **The wrong weapon with no wait**: as today, "X cannot follow Y". A skill that begins out of a step gets its 20 frames only with the right weapon |
| 7 | **Quick Slot**: a skill that fits one can also begin with each weapon its list allows, main or awakening alike. This holds after a wait and with no wait |
| 8 | **The swap key** is not a step and is never added by itself |
| 9 | **Where**: every spec whose data has two weapons: the 26 Awakening specs, Archer, Scholar and Shai. Deadeye, Wukong and Seraph have one stance as far as skills go. The code names no class. In Succession there is only the main weapon |
| 10 | **A form is not a weapon**: Drakania keeps her form through a change of weapon. The app does this already; a combo never puts the weapon away |

Why a warning in rule 5 and not a break, as a wrong form is: decision 0079, point 6, does so for every other step the game may not let come
out, and combos that players write down leave steps out.

## Tests in the game (owner)

None is left. The Quick Slot rule was tested on 2026-12-29 (see the goal), and it came out as the list of allowed stances says.

## The two pull requests

| | Title | Figures |
|---|---|---|
| A | `feat(research): add the weapon in hand to the skill data` | none changes but for combos that use a link of step A4: these get "cannot follow" |
| B | `feat!: track the weapon in hand in a combo` | only of steps after a wait, in the specs of rule 9 |

### Part A: the data

| No. | Step | Where |
|---|---|---|
| A1 | Read the list of allowed stances of `skilltype.dbss` and keep it with `types`. It is `unknown_list` in the program's own notes (`docs/file-formats/dbss/skilltype_dbss.md`, Layout 5): a u64 count and that many u32, 5 bytes after `description`, right before `awakening_type`. The program skips it, so read the record here, as `skill()` does for `skill.dbss`, and stop with an error when a record does not end where it should | `game_files_tables.py` |
| A2 | Split the poses by weapon. Stop with an error when two poses of one weapon do not lead to the same skills. Tamer's `WAIT` is the one known: Heuklang's skills end in it, so they are taken as `back` (`unverified`). A Succession spec keeps the main ones only | `poses_of` in `game_files_starts.py` |
| A3 | Work out `begins`, the start and `behind` once for each weapon. The pieces of moving (`reached`) begin from the poses of that weapon only. A skill that fits a Quick Slot begins with each weapon its list allows, with the start of its record where the keys give none | `begins`, `add_behind` |
| A4 | Leave out a link into a skill that only a Quick Slot starts when its list forbids the weapon out at that frame: that of the last event 0x73, or the one the skill began with | `game_files_class.py` |
| A5 | For each start, and for its other way of playing (`also`) and the `form`, the weapon it ends with: follow `IsArousalCheck` over its pieces from the weapon it began with, then look at the pose. A charge that ends in a loop of its own takes the end of the route with its key let go. A piece with end `-1` counts to its full length. `begins` in `steps.json` keeps winning (Heart Aiming). Check: Dusk Slash leaves the main weapon, Force Palm gives back | `game_files_class.py`, `change_variables` in `game_files_lib.py` |
| A6 | Print for each spec: skills per weapon, the starts whose event 0x73 and pose do not agree, the wrong pairs, and every skill whose keys work with a weapon its list forbids (none today). Compare with the tables above | `game_files_class.py` |
| A7 | Write the fields below, check them, build all 58 files again. Write the list of `skilltype.dbss` down in `docs/research/game-files/`, and correct the line "Drawing the trion from the other weapon sets Hexeblood" of Drakania's `mechanics.md`: only drawing it with no weapon out does | `game_skills_build.py`, `research_data.py`, `research-data-files.md` |

The fields in `game-skills.json`, only in the specs of rule 9:

| Field | On | Values |
|---|---|---|
| `weapon` | a skill | `main` or `awakening`: its own, by the awakening type in `skilltype.dbss` |
| `from` | a skill | for `main` and `awakening`, each only if it can begin with it: `start` (its letter), `moving: true` if only out of a step, `slot: true` if only from a Quick Slot, `behind`. `{}`: only after another skill. It takes the place of `begins` and `behind` |
| `ends` | a route | `main`, `awakening`, or `back`: the one it was used with |

**Done when** the files of the 29 other specs are the same byte for byte, but for Striker and Mystic Succession; in the 29 specs of rule 9
only these fields and the links of step A4 differ, and the pull request lists those links by spec; `research_data.py` passes; and all unit tests and stories pass
unchanged. A test that fails because it uses a link of A4 is reported, not changed.

The cache of client 3561 is outside the repository. All 58 specs take about 3 minutes with 8 at a time.

### Part B: the rule

| No. | Step | Where |
|---|---|---|
| B1 | Write decision 0090 (`proposed`) with the rules above, its line in the index, and the sections of `dps-method.md` it changes | `specs/` |
| B2 | The source answers with the weapon: how a skill begins, with which start, what takes its keys, and what a use leaves. One that has no weapons answers as today | `gameMethod.ts`, `MethodSource` in `dpsMethod.ts` |
| B3 | A step knows its weapon. `follow` gives the next one the start of that weapon when nothing leads into it; `leading` gives the 20 frames only with the right weapon; `doubtOf` has a new warning, `weapon` | `rulesOf` in `dpsMethod.ts` |
| B4 | The same in the combo that grows, with the restart of a loop. The first skill of a later pass can begin with another weapon than that of the first pass | `growingCombo.ts`, the passes in `dpsMethod.ts` |
| B5 | Two combos with another weapon in hand are not the same to the search | the `key` in `comboSearch.ts` |
| B6 | The words of the warning, in Checks and in the lists of skills | `warningText` in `comboBuilder.ts`, `app-screens.md` |
| B7 | A story of Checks with the warning, by the Storybook steps of `AGENTS.md` | `CheckList.stories.tsx` |
| B8 | Take back the sentences of `class-mechanics.md` that say the two weapons need nothing more (Ninja Awakening and Scholar, "which the app knows") | `specs/class-mechanics.md` |

Saved combos keep their shape. An old one can get a new warning, and another duration where start `a` was the wrong one.

**Tests**, in `whatCanStart.test.ts`, with the real data. Each must be seen to fail first:

| Test | The mistake it catches |
|---|---|
| after a wait, a skill of the other weapon has the warning, and is counted | the weapon is lost at a wait, today's fault |
| Warrior, greatsword out, a wait: Dusk Slash has no warning and Heavy Strike has it; Dusk Slash, a wait, Heavy Strike has none (the owner's test) | Quick Slots let everything through, or nothing; or a skill does not change the weapon |
| an awakening skill as the first one, a wait, an awakening skill: no warning. The same with two main weapon skills | the first skill does not settle the weapon |
| after a wait, a skill with a start for each weapon plays that of the weapon in hand | start `a` always |
| a loop with a wait before its restart, whose last skill leaves the other weapon, has the warning | the restart forgets it |
| the generator, given one skill of each weapon and waits allowed, never puts them one after the other with a wait | the builder and the search differ |

**Done when**

- the 29 specs with one weapon give the same figures as before, for the same combos;
- none of the 14,780 pairs, nor those of Archer and Shai, is without a warning;
- the combos of players on the pages `docs/research/<class-spec>/mechanics.md` are scored with `combo_compare.mjs` before and after, and the pull
  request names each one with a new warning, and why. Many of these would mean that what a skill leaves was read wrong;
- the generator takes at most 10% longer for Agent, Drakania and Nova Awakening.

## Not in this plan

- The swap key as a step the user can add. It needs its time for each class.
- Showing the weapon in the strip or in the Timeline. It needs a mock first.
- Sundering Roar of Drakania (7013, 7040) from a Quick Slot in the other form: its tooltip says it changes the form, and the app calls it a break. Another rule, to ask the owner.
- Fighting with no weapon out (Tab), and losing the stance after standing for long.
