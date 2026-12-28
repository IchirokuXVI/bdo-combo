# Plan 30: build the class mechanics

Written: 2026-12-27. This plan is disposable. Durable results go to `specs/`.
Status: proposed. All six parts are built; 3b needed no code: the files already give the later starts. Mocks 175 to 182 of part 6 were approved by the owner on 2026-12-28.

It is step 4 of [plan 28](28-class-mechanics-solutions.md): what the research found becomes figures, combos and
suggestions that are right. Read `AGENTS.md` first, then decision
[0065](../specs/decisions/0065-class-mechanics-in-a-combo.md), [class-mechanics.md](../specs/class-mechanics.md) (the
rule of each class, and the needs N1 to N21), [class-mechanics-app.md](../docs/research/class-mechanics-app.md) (what the
app cannot count) and [class-data-figures.md](../docs/research/class-data-figures.md) (wrong figures).

## Goal

The generator and the builder count the mechanic of all 51 specs that have a section in `class-mechanics.md`, and no
class without a mechanic changes.

## The order, and why

Cheap and certain first: 20 of the 51 specs need no memory of a state, only right data and right ways into and out of a skill.

| part | what | needs | specs finished, in all | pull requests |
|---|---|---|---|---|
| 1 | wrong figures | none | 0 | 1 |
| 2 | fixed additions and states that are always on | N11 | 12 | 1 |
| 3 | a skill held, pressed again or entered later | N18, N20, N21 | 15 | 2 |
| 4 | what can start a combo, shared keys, steps that only move | N14, N15, N16 | 20 | 1 |
| 5 | the engine: marks, uses on cooldown, versions, forms, counters | N1 to N10, N12, N17, N19 | 51 | 6 |
| 6 | the screens | N10, N13 | 51 | 1 or 2 |

"Finished" is `computed` from the "Needs" line of each section, and holds once the owner has accepted that section.

- Parts 1 and 2 touch different files and can run at the same time. Part 3 comes after 1, part 5 after 4.
- **Plan 29 goes first.** The branch `feat/loop-search` changes `comboSearch.ts`, `growingCombo.ts` and `comboBuilder.ts`,
  as parts 3 to 5 do. Merge it before part 3 starts.
- The mocks of part 6 can be drawn at any time. A pick made before the fight (N10) uses a fixed default until its screen is built.

## What the owner decides first

| no. | decision | needed by | proposal |
|---|---|---|---|
| 1 | Accept the drafts of `class-mechanics.md`. Only Kunoichi Succession is accepted | each part, for its own specs | not all 50 at once: the agent shows those of the next pull request in a few lines each, before building it |
| 2 | May a figure that only a class sheet has (S71) count in the app? Most shares on cooldown, and the extra arrows of 4193, have no other source | parts 1, 2 and 5 | yes, shown as `estimated`, with the sheet as its source. A skill with only an "at most" figure stays not offered on cooldown |
| 3 | A new hand-written file for the values of a class: `docs/research/damage/class-mechanics.json`, beside `class-passives.json` | part 2 | yes. `overrides.json` is not the place: it needs a patch note or the owner's test, and cannot add a hit or a time (decision 0056) |
| 4 | The shape of the engine | part 5 | a decision record written as its first step, from "The engine" below |

## Part 1: wrong figures

The cause is our reading, so the fix is in the scripts, not in `overrides.json`. Files: `game_files_class.py`,
`game_files_hits.py`, `game_skills_build.py`, then the `game-skills.json` files they write.

| skill | fix |
|---|---|
| Nova Awakening 5910, 5911 | attacks under the number of 5904 lose their "max N hits": 37 125% and 37 035% |
| Guardian Succession 5204 | its two damage lines are swapped, and the last attack is missing: 33 168% |
| Hashashin 5598, 5667 | five twisters that meet do the large one's damage: 22 080% |
| Wizard Awakening 2245 | 3 hits on the ground are missing: 22 942% |
| Witch Awakening 3131 | the pieces with its attacks are missing: 12 260% |
| Sorceress Succession 1500 | played for 4604, with the damage of 4568: 3 x 5018% |
| Ranger Succession 4193 | 12 arrows under the hidden number 4119: 92 521% (decision 2) |
| Shai 4204 | the skill is missing: its start is a key pressed during 3866. 9 x 6595% |

- **Look at the cause first, not at the one skill.** After each fix, compare all 58 files before and after: every other
  skill that changes is either the same mistake or a new one.
- **Not ready to fix:** Wukong 9608 and Witch Succession 4950. Which attacks do the missing hits is still open. Leave
  them out unless it is found on the way, and keep them on the list.
- Woosa Succession 7612 and Corsair Awakening 6695 belong to part 3: their missing attack asks for a key.

**Done when** `combo_compare.mjs list` gives the figures above, every other change is explained in the pull request, and
the rows leave `class-data-figures.md`.

## Part 2: fixed additions and states that are always on

`class-mechanics.json` holds, for each class and spec, values with a source and no rule of their own:

| kind | example |
|---|---|
| damage added to a skill | Nova Succession: 1548% for each order to the Guards; Corsair Awakening: 3924% to each Patraca skill; Tamer: Heuklang's hits x 933%; Woosa Awakening: the flowers |
| the line of a skill that counts, where the state is always on | Sorceress: the lines with a shard; Mystic Awakening 2802 and 2790 |

1. Write the shape in [research-data-files.md](../specs/research-data-files.md), and its check in `research_data.py`:
   the skill exists, the source is there, the tooltip line exists.
2. Read it in `gameMethod.ts`. An added hit lands with the skill's own hits: a use left early gets only the part that landed.
3. Fill it for the 12 specs of this part, and for the additions of later ones.
4. Say in `dps-method.md` what an addition is and when it lands.

A state that is always on but changes a skill's **time** (Maehwa Succession, Wukong) waits for part 5: it needs the other version.

**Done when** the worked example of each of these sections comes out of the app's code.

## Part 3: a skill held, pressed again or entered later

| pull request | what | rule |
|---|---|---|
| 3a | N18: both ways of a skill, tapped and held, with their own times and ways out. N21: a second use in a row at full damage | N18 is decided and not built: [decision 0057](../specs/decisions/0057-scoring-a-class-from-the-game-files.md), point 2. N21 needs a line in it |
| 3b | N20: a skill entered at a later attack, without its first hits | new: [decision 0067](../specs/decisions/0067-leaving-a-skill-after-some-of-its-hits.md) leaves out the last hits only. The times are still to be read from the files |

- The list to work through is the table of 22 second attacks in `class-data-figures.md`
  (`class_second_attacks.py`). It says where to look, not that players use them.
- Offer the held way as one more number of hits, as decision 0067 does for leaving early, so the Timeline, the
  Selected skill bar and saved combos need no new form. The `held` choice of `game_skills_build.py` goes away.
- The search must not get worse: keep the search without the new entries beside it, as 0067 point 5 does.

**Done when** Berserker's 5438 gives 25 160% in two uses, Drakania's 7013 29 328% held and 14 664% tapped, and no class's best
combo is worse than before.

## Part 4: what can start a combo

Built 2026-12-28, before parts 2 and 3, on `feat/combo-starts`. The rules the owner chose differ from points 1 and 2 below: a skill
that needs a step, a run, a jump, a dodge or a guard gets a wait of 20 frames, the builder warns and does not refuse, and a skill that fits a
Quick Slot is never blocked by its keys ([decision 0079](../specs/decisions/0079-what-can-start-a-combo.md), `proposed`).

1. N14: read from the files which skills nothing starts from standing. Such a skill is not first and does not follow a wait.
   Compare the result with the skills that the drafts name, and with the first skill of every player combo on the class pages.
2. N16: the order in which the game checks the ways out, so a skill that shares its keys with an earlier one is not offered.
   A skill locked by the user (excluded in the Generator) does not block.
3. N15: movement skills as steps, with their time, for the classes that need them first (Kunoichi 920, Woosa Succession, Sage Awakening).

These take combos away. **Done when** every player combo on the class pages is still allowed, or the pull request says which one is not and why.

## Part 5: the engine

### The engine

A proposal, taken from the trial with Kunoichi Succession (worktree `bdo-combo-trial-kunoichi`, not for `main`), which
gives the figures of her worked example. The record of decision 4 settles it.

| part | proposal |
|---|---|
| Data | `class-mechanics.json` gets, for each spec, a list of states: what gives it (skill, at the use or on a hit), its seconds, the most it holds, what uses it up |
| A skill | gets versions: "with this state, these lines, this time, and it ends these states". A form (N8) is a state that never runs out and that a skill asks for |
| On cooldown (N4) | a version too: a share of the damage, the buffs it loses, and the state it asks for, if any. It does not start the cooldown again |
| Where it lives | `rulesOf` in `dpsMethod.ts`: `apply` gives and ends states, `follow` says whether a skill can be used, `damageOf` picks the version. The builder, the suggestions and the generator already use the same rules |
| The search | the states that are up join the `key` in `comboSearch.ts` (N12), and a combo that is building one up gets a small worth, so it is not dropped before it pays |
| The start and a loop | what is up at the first step is data. A loop carries states into its next pass, as it does buffs |
| Never | the name of a class in the engine (decision 0065, point 2) |

### Pull requests

| no. | specs | what is new | why here |
|---|---|---|---|
| 5a | Kunoichi Succession | the record, marks, on cooldown, the exception for Low APM (N1, N2, N4, N12, N17) | accepted, tested by the owner, and tried |
| 5b | Ninja, Musa and Agent Succession, Agent Awakening | extra hits by themselves, the class buff as a state, versions, repeating a skill (N5, N6, N7, N9) | the owner's order |
| 5c | Drakania, Nova Awakening, Seraph, Deadeye | forms, a cooldown that another skill ends (N8, N19) | today their combos mix forms, which nobody can play |
| 5d | Berserker S, Woosa S, Dosa A, Dark Knight S, Witch S, Woosa A, Sage A, Wizard S, Shai, Maegu A | values, almost no code | by popularity |
| 5e | Corsair A, Guardian S, Ranger A, Hashashin A and S, Wukong, Striker A and S, Maehwa S | values, almost no code | by popularity |
| 5f | Dosa, Drakania and Mystic Succession | counters (N3) | only these three need them |

If 5b or 5c does not fit the shape of 5a, change the record then, before 5d fills the values of 19 specs.

**Each is done when:**
- the worked example of every section in it comes out of the app's code. A worked example is a rule of a spec, so it may be a test (`AGENTS.md`, "Tests");
- the player combos of the class page are scored again with `combo_compare.mjs`, and every gap to the player's sheet is explained;
- the best combo of every spec that is not in it is the same as before;
- the time of a search is measured before and after, and is in the pull request.

## Part 6: the screens

Draw them in Claude Design and get them approved before building ([ui-workflow.md](../specs/ui-workflow.md)).

| what | where |
|---|---|
| Why a skill does less, or cannot be used: "needs all three jutsu", "used on cooldown", "only in Hexeblood" (N13) | the builder's Timeline and its Checks |
| Which state is up at each step | the Timeline |
| The pick made before the fight: Agent's rounds, Witch's and Wizard's Primes, Wukong's and Seraph's versions (N10) | the exclusive skills of the Generator (owner, 2026-12-28; [decision 0066](../specs/decisions/0066-skills-that-cannot-be-learned-together.md)), not Parameters |

## Questions that hold something back

None of them stops a part. Build with the value in the last column and change it when the answer comes. The tests are in
[class-mechanics.md](../docs/research/class-mechanics.md), "Questions only the game can answer".

| question | holds back | until then |
|---|---|---|
| 42: the cloud's hit | the size of Woosa Succession's Storm Clouds, up to a sixth of a combo | leave the cloud out, and say so in Checks |
| 49: Last Words | 10 920% of Agent Succession | 4 hits, as the tooltip and the files |
| 46: a second call of the cannoneers | Corsair Awakening | one call at a time |
| 48: Roaring Tiger after Crouching Wolf | Mystic Succession's counter | strong, the best guess of the question |

## At the end

- `class-mechanics.md` says what is built, in place of "Nothing here is built yet"; `dps-method.md`, `research-data-files.md` and `glossary.md` follow each part.
- `class-mechanics-app.md` and `class-data-figures.md` lose the rows that are solved.
- Ask the owner whether the worktree `bdo-combo-trial-kunoichi` can go.
- Compare with the game: ask the owner to play the best new combo of one class they have, and set the meter beside our figure.
