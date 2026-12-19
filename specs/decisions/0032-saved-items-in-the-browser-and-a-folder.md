# 0032: Saved items are kept in the browser and copied to a folder

Status: accepted
Date: 2026-12-19
Decided by: project owner

## Context

Everything a user saves stays on their computer
([decision 0010](0010-local-app-with-shipped-content.md)), and there is no
backend ([decision 0024](0024-this-repository-is-the-frontend.md)). The
owner wants two places: the browser, which works for everyone, and a folder
in the game's settings folder, which is a backup and looks like what a later
Google Drive copy would hold. Two places can disagree, so there must be a
rule for which one wins.

## Decision

1. **Browser.** Every saved item is kept in the browser's local storage.
   This is always on and needs no permission.
2. **Folder.** When the user gives access to `Documents\Black Desert`
   ([decision 0033](0033-game-folder-from-the-browser.md)), the app also
   keeps every item in `Documents\Black Desert\bdo-combo-data\`:

   | Path | Holds |
   |---|---|
   | `items\<id>.json` | one record per file |
   | `snapshots\<date and time> day.json` | every record in the folder, written before the first change of a day |
   | `snapshots\<date and time> replaced.json` | the versions that lost when the two sides were compared, or that an import replaced |

   The newest 10 snapshots of each kind are kept.
3. **Record.** Combos, layouts, links and characters are all records of one
   shape:

   ```json
   {
    "format": "bdo-combo-item",
    "version": 1,
    "id": "0b6f2c1e-6a53-4a53-9a43-6f0f3f1f7c11",
    "kind": "combo",
    "updatedAt": "2026-12-19T10:15:00.000Z",
    "data": {
     "name": "Cancel combo",
     "class": "Ninja",
     "spec": "Succession",
     "from": "ninja-succession/C1",
     "characters": ["character-1234567"],
     "entry": {"kind": "combo", "seq": "BH1 M FB", "source": "computed: ..."}
    }
   }
   ```

   | `kind` | `data` |
   |---|---|
   | `combo` | `name`; `class` and `spec`, which need no data in the app ([decision 0027](0027-combos-and-layouts-without-skill-data.md)); `from`, the ready-made combo it was copied from, if any; `characters`, the ids of character records, none or more ([decision 0034](0034-saved-once-for-several-characters.md)); `entry`, the fields of a combo in `combos.json` except `id` and `name` |
   | `layout` | the same; `entry` has `inputs`, `cd` and `qs` as in `layouts.json` |
   | `link` | `combo` and `layout`, each `{"saved": "<record id>"}` or `{"shipped": "<id in the data files>"}`; `inputs` and `steps` as in `layouts.json` |
   | `character` | `account` and `number`, as the game's folders name them; `name` and `class`, typed by the user. Its record id is `character-<number>`, so two browsers make the same record |

   Results (DPS, times) are never saved: they are computed, as
   [decision 0008](0008-one-file-for-combos-and-layouts.md), point 3 asks.
4. **Saving copies.** Saving a ready-made combo or layout copies it, so an
   app update never changes what the user saved. Saving a combo also copies
   its links. They keep pointing at the ready-made layout until the user
   saves that layout too.
5. **Removing** an item leaves its record with `deletedAt` and no `data`,
   and does the same to its links. Nothing else is removed
   ([decision 0009](0009-combos-and-layouts-many-to-many.md)).
6. **Comparing the two sides**, record by record:

   | Case | Result |
   |---|---|
   | only one side has the record | it is copied to the other |
   | both have it, same `updatedAt` and content | nothing |
   | both have it and they differ | the later `updatedAt` wins, a removal included; with the same time, the folder's wins |

   The version that lost goes into a `replaced` snapshot first. An empty
   side needs no rule of its own: it has no records, so it is filled.
   `updatedAt` always moves forward: a change made on a computer whose clock
   went back gets the old time plus 1 ms.
7. **A file the app cannot use** is never overwritten or removed if its
   `version` is newer than the app knows. A damaged file is copied as it is
   into a snapshot and replaced when the browser has the record; otherwise
   it is left alone and the user is told.
8. **Export and import.** The user can download every record as one file,
   with the same content as a `day` snapshot, in any browser. Importing a
   file, or restoring a snapshot, makes its version of each item the current
   one, with a new `updatedAt`. Items not in the file stay, and removals in
   the file are ignored. What it replaces goes into a `replaced` snapshot,
   or is offered as a download when there is no folder.
9. **Larger things** (the remembered folder, later the user's own
   screenshots) are in IndexedDB, not in local storage.
10. **Old formats are read for ever.** A user may come back after years
    with old files. From the first release to `production` that can save
    anything:

    - every change to the shape of a record comes, in the same change, with a
      converter from the version before it. Converters run one after another
      (1 to 2, 2 to 3), so any old version reaches the current one;
    - a converter is never removed;
    - it covers every place a record can come from: the browser, the folder,
      snapshots and exported files. Both sides are converted before they are
      compared;
    - converting is not a change by the user, so `updatedAt` stays the same.
      The old version goes into a `replaced` snapshot first, when there is a
      folder. A record that cannot be converted is kept as it is, and the
      user is told;
    - each version keeps a sample file in the repository, and a test that
      converts it to the current one;
    - renaming or removing a skill code, or a ready-made combo or layout that
      saved items can point to, counts as a change of shape.

    Before that release the shape may change with no converter.
11. Every name the app uses in the browser's storage starts with
    `bdo-combo`. All sites under `ichirokuxvi.github.io` share one storage.

## Alternatives considered

- Only the browser: clearing the site's data loses everything, and another
  browser shows nothing.
- Only the folder: does not work in Firefox or Safari, or for a user who
  does not want to give access.
- The newer side as a whole wins: a combo saved in one browser and another
  saved in a second browser would cost the user one of the two.
- One file for everything in the folder: two browsers open at once would
  overwrite each other's items, and an online copy would send the whole file
  for each change.
- Remembering only a reference to the ready-made item: an app update could
  change or remove what the user saved.

## Consequences

- The folder is on the same disk as the browser. It protects from cleared
  site data, not from a broken disk; export does.
- "Newest wins" trusts the computer's clock.
- The data files in `docs/research/` are no longer free to change: a skill
  code or the id of a ready-made item is in users' files (point 10). A code
  is never reused for another skill.
- A Google Drive copy can use the same records and the same comparison. It
  needs its own decision.
- Answers where links to saved items are kept (decision 0008, point 8). The
  research layout manager keeps its own `LayoutDesigns` folder; the app does
  not read it.
- The field list moves into a spec of its own,
  `specs/saved-data.md`, with the work that builds it.
