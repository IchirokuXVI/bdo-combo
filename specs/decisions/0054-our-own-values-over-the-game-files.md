# 0054: Our own values are kept in one file, over the game's values

Status: accepted
Date: 2026-12-24
Decided by: project owner

## Context

The data read from the game's files
([0047](0047-reading-the-game-files.md)) is written by scripts and is
rewritten whenever the game is patched. The game itself sometimes differs
from its files: three Succession skills are still in the files but removed
from the game
([`corrections.md`](../../docs/research/game-files/corrections.md), client
3554, checked 2026-12-24). The owner wants every value of the files kept,
our own value used in its place where they differ, and both shown, so a
user can see that a value was changed by hand and what the game's files
say.

## Decision

1. **The game's value is never edited.** The files in
   `docs/research/game-files/` hold only what the scripts read.
2. **Our own values are in one file**, `docs/research/game-files/overrides.json`,
   written by hand. It has the head of every data file (`checked`, `region`,
   `patch`) and a list `overrides`. An entry:

   | field | required | values |
   |---|---|---|
   | `spec` | yes | the data file it is about, without `.json` (`hashashin-succession`) |
   | `skill` | yes | the skill number |
   | `kind` | yes | `set`: our value replaces the game's. `fill`: the files give none (`null`), we give one. `ignore`: the skill is not in the game; the app leaves it out |
   | `field` | `set`, `fill` | a field of the skill, whole: `cooldown`, `damage`, `crit`, `name`, a cost, `buffs`. Never one place inside a list |
   | `value` | `set`, `fill` | our value, in the shape the field has in the data file |
   | `was` | `set`, `ignore` | the game's value when the entry was written: the field's for `set`; `damage` and `cooldown` of the skill for `ignore` |
   | `use` | no, `ignore` only | the number of the skill the game uses in its place |
   | `why` | yes | one sentence a user can read |
   | `source` | yes | a link with the date it was read, or `user, <date>` for the owner's test in the game |
   | `client` | yes | the client version it was checked against |

3. **An entry needs a source.** Patch notes or the owner's own test in the
   game. The evidence is written in `corrections.md`, which stays the place
   for it; the entry is the part a program reads.
4. **A script joins the two** when it writes the `game-skills.json` of a
   class and spec ([0048](0048-one-skill-file-per-spec-from-the-game-files.md)).
   A skill there has our values, and a list `changed` with one entry for
   each field we changed: `field`, `game` (the files' value, `null` for a
   `fill`), `kind`, `why`, `source`. An ignored skill is not in `skills`; it
   is in `ignored`, by number, with `name`, `use`, `why`, `source`. The app
   and the research scripts read that file and join nothing themselves.
5. **An entry that the game has passed is an error.** `research_data.py`
   fails, and says which entry, when:

   | case | meaning |
   |---|---|
   | `was` is not the files' value | a patch changed it: look again, then correct or remove the entry |
   | a `fill` whose field is no longer `null` | the files now give a value |
   | the skill or the field is not in the data file | the entry is about nothing |
   | `value` equals the files' value | the entry is not needed |

6. **Times and ways out are not changed this way.** The pieces of a skill,
   their frames and their ways out stay as the files give them
   ([0049](0049-times-and-links-from-the-game-files.md), point 3). Changing
   that needs a new record.
7. **The app shows a changed value as changed**: our value, a mark that it
   was set by hand, the game's value and the reason. Where and how is
   designed with the screen that shows a skill's details, which does not
   exist yet. An ignored skill is offered nowhere.

Example, from `corrections.md` (client 3554):

```json
{ "spec": "hashashin-succession", "skill": 7152, "kind": "ignore",
  "was": { "damage": [[100.0, 2]], "cooldown": 13.0 }, "use": 5493,
  "why": "The Succession version was removed; the game uses the Absolute.",
  "source": "user, 2026-12-24", "client": 3554 }
```

In `game-skills.json` of Hashashin Succession:

```json
"ignored": { "7152": { "name": "Succession: Hourglass of Death", "use": 5493,
  "why": "The Succession version was removed; the game uses the Absolute.",
  "source": "user, 2026-12-24" } }
```

## Alternatives considered

- Both values in the data file, as `{game, ours, why}`: one place to look,
  but the scripts would have to keep hand edits each time they rewrite a
  file, and every reader would have to unwrap every value.
- Two whole copies, the game's and ours, compared when shown: twice the
  size, no place for the reason, and after a patch nothing tells our change
  from the game's.
- Joining in the app when it loads: no written file to keep in step, but
  the rule would exist in TypeScript and in Python
  ([0031](0031-dps-in-typescript-and-one-skill-data-file.md) keeps skill
  data in one place for both).

## Consequences

- `research-data-files.md` gets `overrides.json` and the `changed` and
  `ignored` parts of `game-skills.json` when this is accepted.
- The three rows of `corrections.md` become the first entries. A new
  difference the owner finds gets a row there and an entry here.
- After a patch, the scripts rewrite the data files and the check lists
  every entry to look at again. Nothing is lost and nothing is silently
  kept.
- `removed` in a data file stays what the script found by itself. Only an
  entry here makes the app leave a skill out.
- Kunoichi: a `fill` from another source than the game would go against
  0047, point 7. Until that changes, Kunoichi gets `set` and `ignore` only,
  from the owner's tests or patch notes.
- A value changed inside a list (one damage line of several) is written as
  the whole list, so `changed` shows the whole list of the game beside it.
