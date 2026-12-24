# Plan 18: the game-file data in the combo builder

Written: 2026-12-24. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` first, then
[research-data-files.md](../specs/research-data-files.md),
[dps-method.md](../specs/dps-method.md),
[app-screens.md](../specs/app-screens.md) ("Combo builder"),
[saved-data.md](../specs/saved-data.md), decisions
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md),
[0031](../specs/decisions/0031-dps-in-typescript-and-one-skill-data-file.md),
[0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md),
[0047](../specs/decisions/0047-reading-the-game-files.md),
[0048](../specs/decisions/0048-one-skill-file-per-spec-from-the-game-files.md),
[0049](../specs/decisions/0049-times-and-links-from-the-game-files.md),
[0053](../specs/decisions/0053-turning-buffs-into-damage.md),
[0055](../specs/decisions/0055-what-each-buff-does-to-a-combo.md) (`proposed`;
the owner said on 2026-12-24 to use it for now) and
[0056](../specs/decisions/0056-our-own-values-over-the-game-files.md), and
[classes.md](../docs/research/game-files/classes.md),
[timing.md](../docs/research/game-files/timing.md),
[effects.md](../docs/research/game-files/effects.md),
[corrections.md](../docs/research/game-files/corrections.md).

[Plan 17](17-dps-buffs.md) is the brief for the buff method. Its Part A is
done. Its Part B is Part B here. Its Part C (the interface) stays there.

## Goal

The combo builder gives times, checks and DPS for every class the game's
files were read for, not only Succession Ninja. The game's values stay in the
research files; our own values come from `overrides.json` and the app can
tell which values were changed by hand.

## Where things are

| What | Where |
|---|---|
| Game-file data, 58 specs | `docs/research/game-files/<class>-<spec>.json`; `ninja.json` and `kunoichi.json` hold two specs each |
| How to read a data file | `classes.md`, "How to read a data file" |
| The time rule, in Python | `time_to` in `scripts/research/game_files_lib.py`; a reader of the JSON pieces is in `attack_speed_scaling.py` |
| Buff, zone and class buff data | `docs/research/damage/` |
| The new DPS method, in Python | `scripts/research/dps_method.py`; its figures are the worked examples of `dps-method.md` |
| The DPS method in the app | `src/data/dpsMethod.ts`, still with the older fixed bonuses |
| The builder's rules | `src/data/comboBuilder.ts`, `builderView.ts`, `researchData.ts`, `skillInfo.ts`, `skillVersions.ts` |

## Defaults taken (the owner was away, 2026-12-24)

| # | Default | Why |
|---|---|---|
| 1 | Succession Ninja keeps its footage times and its codes. It does not read `game-skills.json` | 0049, point 2: footage wins where it exists |
| 2 | The C1 time corrections the other session listed are not made | they wait for the owner's answer |
| 3 | Decision 0055 stays `proposed`; its rules are used | the owner's word of 2026-12-24 |
| 4 | Black Spirit's Rage and the class buff add to attack speed (0055, point 6) | the spec follows it until the owner decides |
| 5 | A class from the game's files runs at attack speed +20% (level 5) plus the attack speed buffs of its own skills that are up. No passives, crystals or Vell's Heart are assumed | not known per class; every result names the speed (0049, point 5) |
| 6 | Every time of such a class is `estimated`, Kunoichi's too | 0049, point 2; Kunoichi's check covers three first skills only |
| 7 | No new component and no new control. What must be said is a line in the Checks list. The toggles of plan 17, Part C, wait for mocks | `ui-workflow.md`: mocks first, approved by the owner |
| 8 | The player of a class file: every skill learned at its last rank, no core, no Abyssal Legacy skill, the first of two Primes that exclude each other | `classes.md`, "The player taken" |
| 9 | A skill whose number of hits is not explained (36 entries) counts the hits the files give, and the combo says "estimated" | nothing better is known |
| 10 | A pair whose every way is "unsure" is allowed, counted and named in Checks as "not sure" | 0048, point 4 |
| 11 | A buff of a skill counts only when its buff type is one the research names with a value (`gives`). Any other buff counts for nothing | no guessing |
| 12 | `game-skills.json` is written compact, with only what the app reads | 58 files; the research files keep the rest |

## Part A: the data (Python)

| Step | Work | Output |
|---|---|---|
| A1 | `overrides.json` with the three rows of `corrections.md` | `docs/research/game-files/overrides.json` |
| A2 | `scripts/research/game_skills_build.py`: reads each spec of the game-file data, applies the overrides, writes one `game-skills.json` per class and spec. `--check` fails when a written file is not what the script would write | `docs/research/<class-spec>/game-skills.json` |
| A3 | The exact fields of `game-skills.json`, final | `research-data-files.md`, "game-skills.json" |
| A4 | `research_data.py` checks `overrides.json` (the four cases of 0056, point 5) and the shape of every `game-skills.json` | the script |
| A5 | Where the research names a buff type with its value, a skill's buffs get `gives` in the words of `skills.json` (`attack_speed`, `melee_ap`, `all_ap`, `monster_dp`, `crit_rate`, …) and `seconds`. List the types that could not be named | `game-skills.json`, a table in `effects.md` |
| A6 | Worked examples for the time rule: three skills of three classes at +0%, +20% and +55%, each to a cut and to its end, printed by a script | a table in `research-data-files.md` or `timing.md`, naming the script |

What a skill of `game-skills.json` holds, at least: number, name, cooldown,
damage lines, crit bonus, `quick_slot_only`, the buffs with `gives`, its
starts with pieces (`start`, `end`, `speed`, `scales`, `changes`, `hits`),
the cuts into every other skill (piece, frame, the other skill's start, hits
landed, and what could not be judged), `not_with`, `form` and `passive_hits`
where the research has them, and `changed`. The file: client, checked,
region, patch, class, spec, `skills`, `ignored`.

Rules:

- Nothing in `docs/research/game-files/` changes.
- An ignored skill is in no `skills`, and no cut of another skill leads to it.
- 0047, point 3: only our own numbers and names, in our own shape.
- Standard library only.

## Part B: the buff method in the app (plan 17, Part B)

`src/data/dpsMethod.ts` follows `dps-method.md` as it is now: `ap_gain`,
`back_gain`, critical rate buffs, attack speed that shortens skills
(`fixed`), the steady state of a loop, the player's total AP and zone with
their defaults, `rage` and `classBuff` as options that are off. The three
fixed bonuses go from the code, the data (`bonus`, `bonus_source` in
`skills.json`) and the search scripts. The app and `dps_method.py` must give
the same figures for C1 and the loop example of the spec.

Tests follow plan 17, Part B. Every figure in a story or a test that changes
is worked out from the spec or with `dps_method.py`, never copied from the
app.

No new control: the options exist in the code and are off.

## Part C: the game-file data in the app (TypeScript)

After A and B.

| Step | Work |
|---|---|
| C1 | `src/data/gameSkills.ts`: the types of `game-skills.json`, and a loader that fetches the file of one class and spec only when a page needs it, as `skillInfo.ts` does |
| C2 | `src/data/gameTimes.ts`: the time rule of `timing.md` over the JSON pieces: the counted time from a start to a cut or to the end, at an attack speed. Tested with the worked examples of A6 |
| C3 | The method takes its times, hits and links through one interface with two sources: the footage data of `skills.json` (Succession Ninja), and `game-skills.json`. For the second: the time of a use is the time to the cut into the next skill (`after_hits`, else `early`), or to its end; only the hits landed by the cut count (0048, point 5); a pair with no way out breaks the combo; cooldowns and buffs as in the spec |
| C4 | The combo builder, the page of a saved combo and the Library use it for a class with a `game-skills.json`. Skills stay skill numbers; no class gets a `combos.json`, so saved items need no conversion |
| C5 | Checks lines, in the words of `app-screens.md` where it has them: "Times are estimates from the game's files, at attack speed +20%." and "N pairs are not sure." |
| C6 | `dps-method.md`, `app-screens.md` and `research-data-files.md` say all of the above; decision records for what is costly to reverse, as `proposed` |

## Not in this plan

- The toggles, total AP, zone and critical rate in the interface (plan 17, Part C).
- A screen that shows a skill's details and its changed values (0056, point 7).
- Moving Succession Ninja to the game's files, and the C1 corrections.
- New combos for any class.
- Core skills, Abyssal Legacy skills, a choice of Prime, Drakania's forms as a setting.

## Done when

- [ ] `python scripts/research/research_data.py` finds no problem, and fails on each of the four stale cases when one is made on purpose.
- [ ] `game_skills_build.py --check` passes; Hourglass of Death (7152) is in `ignored` of Hashashin Succession and in no `skills`.
- [ ] The app and `dps_method.py` agree on C1 (9.715 s, 104121 `%/s`) and the loop example.
- [ ] The TypeScript time rule gives the worked examples of A6.
- [ ] A combo of a class with no footage shows a duration and a DPS in the builder, with the two Checks lines where they apply.
- [ ] A saved combo of such a class, made before this, still opens.
- [ ] `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` pass.
- [ ] Each test added is listed with the mistake it catches.
