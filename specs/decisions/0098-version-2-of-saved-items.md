# 0098: Version 2 of saved items, and transformers from then on

Status: accepted
Date: 2027-01-01
Decided by: project owner (chat, 2027-01-01). Points 1, 2 and 3 are the owner's; the rest was proposed by the agent and accepted with them

## Context

The owner starts sharing the app, so people will save items that later versions must still read. A review of the format on 2027-01-01 found
facts that are not saved and that no transformer could add later, and gaps in the code that is to run transformers. Nobody but the owner has
saved items yet, so this is the last moment to change the shape freely. A transformer is what decision
[0032](0032-saved-items-in-the-browser-and-a-folder.md) calls a converter: it turns an item of one version into the next.

## Decision

### Versions

1. **Today's shape is version 1. The shape below is version 2**, and it comes with the first transformer, 1 to 2. The owner's own items are its first
   real test.
2. **From the release with version 2 on, the rules of 0032, point 10, hold** for everyone. This is the owner's word that
   [0036](0036-converters-start-when-the-owner-says.md) waits for. Every change of shape raises the version, also one that only adds a field.
3. **The codes of Succession Ninja (`BH`, `FC`) leave the app.** Its ready-made combos and layouts are written with skill numbers, as those of every other class
   are. Saved items with codes get numbers once, in the transformer, from a table of its own that never changes. Nothing else in the app knows a code. This changes
   point 2 of [0071](0071-ninja-from-the-game-files.md).
   - The codes stay in one research file that the app never reads, because the footage times, the strings and the Python searches are written with them.
   - Turning an old **number** of a skill into the one the game uses now ([0089](0089-one-number-for-a-succession-skill.md)) stays, on every read: a patch can renumber a skill at any time.

### What changes in an item

4. | Field | Of | Version 2 | Why |
   |---|---|---|---|
   | `createdAt` | every record | when it was first saved. Importing, restoring and renaming keep it | `updatedAt` is written anew by all three |
   | `client` | combo, layout | the game client of the app's data when the steps or slots were last saved, such as `3569`. Renaming keeps it, and a shared link has it | after a patch nobody could tell what an item was made for |
   | `built` | combo | `true`: the user's own steps, from the combo builder. Its timings are on, and it is never the saved copy of a ready-made combo | today both are read from a text, `source`, that starts with `user,` |
   | `entry` | combo | only `kind`, `seq`, `source` and `about`. `source` is optional, and left out with `built` | saving a ready-made combo also copies `note`, `strings`, `times` and whatever the research files get later |
   | `seq` | combo | `2157:3h` is left after 3 hits with its key held or pressed on, `2157:3t` without. Written for a skill that has both ways | `2157:3` says only the number, and the app works the way out from skill data that can change |
   | `stats` | combo | a shape of its own, no longer that of the browser's settings. The zone is saved by an id (`hermesia-castle`), the add-ons as one list | a change to the settings would be a change to every saved combo |
   | `class`, `spec` | link | those of its combo and layout | some numbers of a skill depend on the class, so the texts of a link cannot be converted without it |

5. **What version 1 did not know is left out, never guessed:** `createdAt`, `client`, the `class` and `spec` of a link, and the `h` or `t` of a step. A step with no letter is worked out as today.
6. **Saved stats are kept as they were saved.** A zone or tick the app no longer has is skipped when a figure is worked out, and stays in the item. Ids of zones and ticks are never renamed or used again.
7. **The stats the user typed follow the same rule** as records: the browser's entry gets a version, and a change of its shape or meaning comes with a transformer. Before, such a
   change left them behind under an old name. The other things the browser remembers (the combo being built, the generator's settings) still fall back to their defaults.

### What is checked

8. Stricter now, because a stricter check later would turn items that people have into damaged ones. All of the owner's 38 records pass
   (`computed` 2027-01-01 with a one-off script).

   | Part | Rule |
   |---|---|
   | `name` | 1 to 200 characters |
   | `source`, `about`, a text of `inputs` | at most 500, 2,000 and 200 characters |
   | `seq` | 1 to 500 steps, each `~` or nothing, a skill number, then `:` and the hits with an optional `h` or `t` |
   | a skill in a slot, a key of `inputs` | a skill number as text; in a slot also `null` |
   | slots | each number once in `cd` and once in `qs`; `dx` and `dy` from -10,000 to 10,000 |
   | `steps` of a link | `cd0` to `cd19` and `qs1` to `qs20`, with step numbers from 1 |
   | a character | its id is `character-` and its `number` |

   Class and spec stay free text ([0027](0027-combos-and-layouts-without-skill-data.md)).

### How transformers run

9. **The stored text is not touched until the item is changed.** Reading transforms it in memory, so a mistake in a transformer is repaired by the next release for every item not saved again since.
10. **The original is kept before it is written over**, in the browser as `bdo-combo:before-version-2` and in the folder as `snapshots\before version 2.json`. Each is a file with many records, so
    Import reads it, and the app never removes it. Each later version has its own. The daily snapshot holds records as they are stored, not transformed.
11. **An item that fails is one damaged item.** It is counted and left as it is. The other items are read.
12. **An older version of the app never writes over a newer item**, whatever the action. It says that the page must be reloaded, and nothing is saved.
13. **A removed record has no data to transform:** only its version goes up.
14. **A release that raised the version is not undone with a revert**, because what people saved since would be unreadable. It is repaired with a new release. Any other
    release can still be undone as `AGENTS.md` says.

### Shared links

15. **A link has a version of its own**, and holds the version of the items in it. So packing a link in another way does not raise the version of every saved item. Links sent before stay
    readable: `1.` is the form of today.

## Alternatives considered

- **Keep version 1 and change its shape now.** No transformer to write, but the first one would then run on other people's items without ever having been tried on real ones.
- **Delete the codes everywhere.** The footage times, the strings and the Python scripts that search and lay out Ninja combos use them, and `BH1`, the first hit of a skill, has no number of its own. Possible if the
  owner gives up that research.
- **Turn codes into numbers outside the app, once, by hand.** Fewer lines, but files the owner exported before would stop being readable.
- **Write every item in the new version as soon as the app opens.** Simpler to explain, but one mistake in a transformer would reach every item at once.
- **`seq` as a list of objects in place of a text.** Clearer, but longer in a link, and it can be changed later with nothing lost.
- **Save the start of the combo builder too** (buffs already up). Decision [0039](0039-how-the-combo-builder-checks-a-combo.md), point 8, says no, and nothing new speaks against it.

## Consequences

- Each change of shape costs a transformer, a sample file and a test, for ever. Plan 35, part C (a slot with no place), is likely the first: version 3, unless it is built before version 2 is released.
- Anything that writes items by hand, such as the `class-combo-layout` skill, writes version 2.
- No ready-made combo changes its figures with point 3: they are read as the same numbers as today.
- To change with the build: [saved-data.md](../saved-data.md), [research-data-files.md](../research-data-files.md), [applying-a-layout.md](../applying-a-layout.md) (`note_no`),
  [dps-method.md](../dps-method.md) ("Both ways of a skill", "What is shown when data is missing"), and in [AGENTS.md](../../AGENTS.md) "Research rules" and "Undoing a release".
- **The name and the address can still change.** The app is called BDO Combo, and may later be renamed or moved to a domain of its own. That breaks the links people shared, and a
  new domain leaves behind what they saved in the browser. The owner accepts both (2027-01-01): no version can repair either, and nothing is built for it now.
- The app is not shared before the release with version 2 (owner, 2027-01-01).
