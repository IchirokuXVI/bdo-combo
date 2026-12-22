# Plan 12: The class of each character

Written: 2026-12-20. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[app-screens.md](../specs/app-screens.md),
[saved-data.md](../specs/saved-data.md),
[format.md](../docs/research/ui-file/format.md) and decisions
[0033](../specs/decisions/0033-game-folder-from-the-browser.md) and
[0034](../specs/decisions/0034-saved-once-for-several-characters.md).

## Goal

The app works out the class and spec of each character from the skills placed
in its file, as far as the file allows, and records it. The game's files hold
neither.

When this plan and a spec disagree, the spec wins. Stop and report.

## Before starting

| Needed | For |
|---|---|
| Nothing: the research can run beside plan 11 | step 1 |
| Both parts of plan 11 are merged into `main` | steps 2 to 4 |
| The owner approved the mocks of Characters (step 3) and accepted a decision record with the rules below | steps 2 to 4 |

Two branches and two pull requests into `main`:

| Steps | Branch | Title |
|---|---|---|
| 1 | `research/skill-classes` | `feat(research): add the classes of each skill` |
| 2 to 4 | `feat/character-classes` | `feat!: find the class of each character` |

The `!` is there because a character record gets a field. Before editing any
app file, invoke the skills `component-docs` and `write-stories`. No new
package. The app only reads the game's files.

## Decided by the owner, 2026-12-20

| Topic | Decision |
|---|---|
| Spec | Any Prime or Succession skill: Succession. Any Awakening skill: Awakening |
| Fixed specs | Archer, Scholar, Deadeye, Wukong and Seraph: Ascension. Shai: Talent |
| Shared skill | The character is shown as "X/Y", such as "Ninja/Kunoichi", and is in the matching group of layouts of both classes |
| Skills of every class | Left out, such as evasion and the Black Spirit's Rage transfer |
| Two classes | Only detection gives "X/Y". The user can set one class only |

## Skills in the character files

Read on the owner's 28 characters, 2026-12-20.

| Fact | Value |
|---|---|
| Class, spec, learned skills | in no file |
| Skill numbers of the character | `SkillCoolTimeSlot`, `QuickSlotSkillData`, `SkillCommandLock`, `BlackSpiritSkillBlock` |
| Characters with at least one | 25 of 28 |
| `SkillCoolTimeMemo` | must not be used: the same 21 Drakania memos are in 12 files, the Kunoichi's included |
| Shared between Ninja and Kunoichi | 700, 3107 and 3117, among others |
| The owner's Succession Ninja | 14 Prime skills in its slots, and none recognised as Awakening |
| Skill data in the project | Ninja only |

## 1. The skill table

This is the biggest unknown, so do it first and stop if it fails.

1. Try two classes: Ninja and Kunoichi, from the class lists of BDO Codex
   (`query.php?a=skills&type=<class>`, as `skill-list.md` did). Check them
   against the owner's two files: the Ninja must come out as Ninja, Succession,
   and 700, 3107 and 3117 as both classes.
2. If that works, get all 32 classes of
   [classes.md](../docs/research/classes.md). Read slowly, once, and keep the
   result.
3. For each skill number, every rank included: its classes, and whether it is
   Prime or Succession, Awakening, or neither. "Absolute" is neither.
4. Leave out the skills of every class. A skill of several classes stays.

| Result | Where |
|---|---|
| How it was read, date, patch, gaps | `docs/research/skill-classes.md` |
| The table | `docs/research/skill-classes.json`; its shape in `research-data-files.md` |
| The script | `scripts/research/`, standard library only |

How Codex marks an Awakening skill is not known yet. Do not guess it from the
number. If there is no mark, the app finds only the class and Succession; tell
the owner. A class that cannot be read is named in the file, and its characters
have no known class.

The app loads the table only when it reads characters, not with every page.

## 2. Finding the class and the spec

A pure function: skill numbers in, classes and spec out.

| Case | Class | Spec |
|---|---|---|
| Numbers not in the table | ignored | ignored |
| The classes that all its skills have in common are one | that one | below |
| They are two or more | "Ninja/Kunoichi" | none |
| There are none, or no skill is known | not known | none |
| Ascension and Talent classes | that one | always the fixed one |
| One class, a Prime or Succession skill, no Awakening skill | that one | Succession |
| One class, an Awakening skill, no Prime or Succession skill | that one | Awakening |
| Both kinds, or neither | that one | not known: only the class is shown |

Worked example: 700 is Ninja and Kunoichi, 4707 (Prime: Blade Spin) is Ninja.
In common: Ninja. Spec: Succession. With 700 alone: "Ninja/Kunoichi".

## 3. Recording and showing it

Draw it first (`ui-workflow.md`), as states of mock 43: a class and spec found
by the app; "Ninja/Kunoichi", where the user still has to choose; nothing found.

- What the app finds is worked out again each time it reads the folder, and the
  last result is kept in IndexedDB (`remembered`). It is not a record: it can
  always be found again, so neither export nor the folder has it.
- A character record gets an optional `spec`. The class and spec the user set
  win over what is found, always.
- Characters fills in a single class and its spec, marked as found by the app,
  and the user can change them. For "Ninja/Kunoichi" it shows both and the user
  still chooses one. Only a name is then needed to save a character whose class
  was found.
- Select character uses the user's class, else what was found.
- The save dialog keeps its rule: only characters with a name and one class.
- Update `saved-data.md`, `app-screens.md` and the open question of `format.md`
  on classes.

## 4. Check

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- On a copy of the owner's folder, list all 28 characters with what was found.
  The owner confirms the list. The Ninja is Ninja, Succession; the Kunoichi is
  Kunoichi.
- Set another class by hand, reload: it stays.
- Tests: the worked example above, and one that memos never count. Both can
  fail for a real reason: taking every class instead of the common ones, and
  reading every `SkillNo` of the file.

## Known risks

| Risk | What the plan does |
|---|---|
| Codex blocks automatic reading, or lacks a class | step 1 tries two classes first |
| A placed skill is left over from another spec | `unverified`; both kinds at once show no spec |
| Awakening learned but no such skill placed | the spec is not known, never a guess |

## Done when

- [ ] The class is found for the characters whose skills tell it.
- [ ] A character that can be two classes is in the matching group of both.
- [ ] What the user sets is never replaced.
- [ ] Every changed component has its stories, and the specs say what was built.
