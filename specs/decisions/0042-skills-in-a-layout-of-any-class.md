# 0042: Skills in a layout of a class with no research

Status: accepted
Date: 2026-12-22
Decided by: project owner, 2026-12-22 (written by an agent while the owner
was away; the owner then answered some rows, which say so, and accepted the
record)

## Context

[Decision 0027](0027-combos-and-layouts-without-skill-data.md), point 1, says
a layout can be created, saved and edited for any class. For a class with no
`combos.json`, such as Kunoichi, the window that chooses the skill of a slot
said "No skills for this class yet.", so such a layout stayed empty.
[Decision 0020](0020-building-a-layout-in-place.md), point 3, says a quick
slot takes only skills the game lets you place in one, and the app knows
that only for the skills of a `combos.json`. Nobody answered questions, so
each choice below was taken as a default.

## Decision

Each row was taken as a default while the work was done. The owner accepted
the record on 2026-12-22.

| No. | Topic | Default |
|---|---|---|
| 1 | Which skills the window lists | Those the combo builder lists for the class and spec: one row for each skill of [`skill-classes.json`](../../docs/research/skill-classes.json), in the version and rank of the spec ([app-screens.md](../app-screens.md), "Which skills a class and spec has"), by name |
| 2 | What the slot saves | The skill number, as text (decision 0027, point 3), as a step of a combo of such a class |
| 3 | A quick slot | Every skill of row 1 is listed, and the window says "The app does not know which of these the game allows in a quick slot." Decided by the owner, 2026-12-22: "That's fine, you will be able to pick any skill" |
| 4 | What a slot shows | The name from `skill-classes.json`; with none, the number. The number stands where an icon would be. No input and no cooldown |
| 5 | The same skill in two cooldown slots | Found by the number, as for a code |
| 6 | Step of a combo and slot of a layout | A step lights the slot that holds the same number |
| 7 | Applying such a layout | The number is written as it is ([applying-a-layout.md](../applying-a-layout.md), "The number of a skill") |
| 8 | When the table is read | `skill-classes.json` is large, so it is read only for the page of a saved item of such a class, and for the Library when a card names such a skill. Until then the window says "Reading the skills of this class", and a name shows as its number |

## Alternatives considered

| No. | Other option, and why it is not the default |
|---|---|
| 1 | Every rank of every skill: decision 0006 assumes the highest rank, and the list would be several times as long |
| 2 | The name: decision 0027, point 3, identifies a skill by its ID, and a name cannot be written into the game's files |
| 3 | List none for a quick slot, which is decision 0020, point 3, read by the letter: the quick slots of such a layout could never be filled, against decision 0027, points 1 and 4. With the default, the user can choose a skill the game refuses in a quick slot |
| 6 | Match by name, so another rank or version lights the slot too: a combo and a layout of one class and spec hold the same numbers, since both come from the list of row 1 |
| 8 | Read the table with every page: 650 kB for every visitor, most of whom play a class with research |

## Consequences

- Decision 0020 stays accepted. This record does not supersede it and does
  not change its text. Row 3 is an exception to its point 3, for the classes
  with no `combos.json` only; it changes nothing for Succession Ninja. The
  owner agreed to that exception on 2026-12-22.
- A quick slot of such a layout can hold a skill the game does not allow
  there. What the game does with such a line is not known
  ([applying-a-layout.md](../applying-a-layout.md), "Unverified").
- When a class gets its `combos.json`, its saved layouts and combos hold
  numbers while the class then has codes. The owner said on 2026-12-22 that
  this must be addressed when a class is researched, so layouts do not
  break: [saved-data.md](../saved-data.md), "Old formats". Not built yet.
- [app-screens.md](../app-screens.md),
  [saved-data.md](../saved-data.md) and
  [research-data-files.md](../research-data-files.md) carry the rules.
