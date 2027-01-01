# Saved data

Status: draft
Last updated: 2027-01-01

The shape of everything the user saves, and the rules for reading, changing
and comparing it. From decisions
[0032](decisions/0032-saved-items-in-the-browser-and-a-folder.md),
[0034](decisions/0034-saved-once-for-several-characters.md),
[0038](decisions/0038-class-and-spec-of-a-character.md) and
[0098](decisions/0098-version-2-of-saved-items.md). The app follows it
in `src/data/savedRecords.ts` (records), `src/data/transformers/` (older versions),
`src/data/savedStats.ts` (the stats of a combo), `src/data/links.ts` (which
link comes first), `src/data/layoutEditing.ts` (changing a layout's slots and texts),
`src/data/builtCombo.ts` (saving the combo of the combo builder), `src/data/savedStore.ts` (the
browser's storage), `src/data/snapshots.ts` (files with many records),
`src/data/dataFolder.ts` (the only code that writes records to the disk) and
`src/data/folderCopy.ts` (keeping the two sides the same).

## Where it is kept

| Place | Name | Holds |
|---|---|---|
| local storage | `bdo-combo:item:<record id>` | one record, as JSON |
| local storage | `bdo-combo:before-version-2` | the records of version 1 as they were, see "The originals" |
| `Documents\Black Desert\bdo-combo-data\` | `items\<record id>.json` | one record |
| the same folder | `snapshots\<date and time> day.json`, `... replaced.json` | many records, see "Files with many records" |
| the same folder | `snapshots\before version 2.json` | the records of version 1 as they were, see "The originals" |
| the same folder | `game-backups\<date and time>\`, such as `2026-12-22 21-14-05` | the copy of each game file the app makes before it writes it, as `account <number> gamevariable.xml` and `character <number> gameVariable.xml`; not records. The newest 10 folders are kept, the one of the last write always among them. Written by `src/data/gameWrite.ts`. The folder is from [decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md), row 8: [applying-a-layout.md](applying-a-layout.md), "The copy before a write" |
| local storage | `bdo-combo:screenshot` | the picture behind every layout: `none`, `own <image id>`, `app <resolution>` for one of the app's screenshots (`app 2560x1440`), or no entry for Automatic; not a record |
| local storage | `bdo-combo:key-character` | the character whose keys the key picker shows: its number, or no entry for "No character"; not a record. Import my keybinds starts on it and does not change it |
| local storage | `bdo-combo:library-character` | the character whose skills the layouts from the game show in the Library ([decision 0054](decisions/0054-layouts-from-the-game-in-the-library.md)): its number, or no entry while none is chosen; not a record. A number the folder no longer has counts as none |
| local storage | `bdo-combo:class` | the class and spec Browse or the Library showed last, as `{"class": "Ninja", "spec": "Succession"}` ([decision 0069](decisions/0069-one-class-at-a-time.md)); not a record |
| local storage | `bdo-combo:keyboard` | the keyboard drawn to set the key of a quick slot: `qwerty`, `azerty`, `qwertz`, or no entry for Automatic; not a record |
| IndexedDB `bdo-combo`, store `remembered` | `screenshot <image id>` | the user's image, its smaller copy and its size; not a record, so neither export nor the folder has it |
| the same store | `folder`, `lastCopy` | the folder the user chose, and when the two sides were last the same; not records |
| the same store | `characters` | the characters of the game's folder when it was read last, in the game's order, each with the class and spec the app found; see "What the app finds". Not records, so neither export nor the folder has them |
| local storage | `bdo-combo:builder` | the combo being built: class and spec, the steps as a `seq` with its `~`, Loop, Allow waits, Buff damage bonus, the effects up with their seconds left as typed, and `from`: the id of the combo it was opened from (`ninja-succession/C1`, `saved/<record id>`), and after it is saved the id of its record. Not a record, so neither export nor the folder has it. An entry that cannot be read starts an empty combo; one with a step that is no number keeps its class with no steps and no `from`; one that names a number the files do not have keeps its class with no steps, unless it has a `from`: a combo opened from another keeps every step ([app-screens.md](app-screens.md), "Saving and opening"). Undo is not kept ([decision 0040](decisions/0040-undo-and-reset-in-the-combo-builder.md)) |
| local storage | `bdo-combo:parameters-2` | `version`, `2`, and the user's stats, from the Stats dialog, one set for every combo ([decision 0058](decisions/0058-parameters-typed-before-consumables.md), point 10): the stats as typed, the attack speed and critical hit rate levels, the monster (`{"zone": "hermesia-castle"}`, an `id` of `parameters.json`, `{"dp": 1900}`, or none), the ids of the ticks of "Equipment and buffs", the add-ons that are always on, and the six add-on rows of each class and spec folder, each with the planner's skill number and up to two add-ons. Not a record, so neither export nor the folder has it. Each part that cannot be read falls back alone to its default and the rest is kept: a zone the files no longer have leaves no monster, a tick or add-on that no longer exists is dropped, a level that is not 0 to 5 is 5. An entry that cannot be read at all starts with the defaults. The ids of the ticks are in `src/data/parameterTicks.ts` and are never renamed. An entry with no `version` is of version 1, with the zone by its name: it is read with the rule of "From version 1 to version 2". One of a newer version is not read and not written over: what is typed then lasts until the page is closed. With two tabs, the last change wins, and the other tab follows. Every page that shows a combo's figure reads it. The entry `bdo-combo:parameters`, from before [decision 0084](decisions/0084-gear-as-ticks.md), is not read and stays where it is: its stats were typed without passives and gear |
| local storage | `bdo-combo:timeline` | `open` while the timeline of the combo builder is left open, no entry when it is closed ([app-screens.md](app-screens.md), "Timeline"). Not a record |
| local storage | `bdo-combo:generator` | the settings of the suggestions and of the Generator tab of the combo builder ([decision 0064](decisions/0064-suggestions-and-the-combo-generator.md), point 3): `style` (`most-damage`, `flow` or `low-apm`), `suggestions` (`false` while the block is closed), and `excluded`, by class and spec folder: `byCooldown`, `seconds`, and `added` and `removed` with skill numbers, and ids of strings in `added`; `start` (`nothing` or `builder`); `end`, with `kind` (`time`, `damage` or `monster`), `seconds`, `pass` (the longest pass of a loop) and `damage` as typed, and the name of the `monster`, as listed ("Whole pack" for a pack; a name the zone does not have, such as one from before [decision 0077](decisions/0077-whole-pack-in-the-generator.md), counts as the first of its list); `loop`, `true` while the generator makes loops ([decision 0074](decisions/0074-generated-loops.md)); `noHits`, `true` while "Cancels before the first hit" is on; `picks`, by class and spec folder, the numbers of the skills to learn ([decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md), point 5). The combos it found are not kept. Not a record. Each part that cannot be read falls back alone to its default: Most damage, open, cooldowns of 60 s or more excluded, from nothing, 10 s, no loops, a pass of 40 s, no cancels before the first hit, no picks. With two tabs, the last change wins |
| session storage | `bdo-combo:search:browse`, `bdo-combo:search:library` | the last filters of the page, for the back link; not a record |
| session storage | `bdo-combo:spacing` | the Rows and Columns spacing the layout view had last in this tab, as `{"rows": 20, "columns": 20}`; Apply layout starts on it, unless the layout has its own, saved (`spacing`, above) or worked out from its places. Not a record |

## A record

| field | required | values |
|---|---|---|
| `format` | yes | `bdo-combo-item` |
| `version` | yes | `2` |
| `id` | yes | a random UUID; for a character `character-<number>`. Only letters, digits, `-` and `_`, because it is also a file name |
| `kind` | yes | `combo`, `layout`, `link`, `character` |
| `createdAt` | no | when it was first saved, same form as `updatedAt`. Importing, restoring, renaming and removing keep it. None: it was first saved in version 1 |
| `updatedAt` | yes | `YYYY-MM-DDTHH:MM:SS.mmmZ` |
| `data` | yes, except in a removed record | by kind, below |
| `deletedAt` | only in a removed record | same form as `updatedAt`; the record then has no `data` |

### `data` of a combo or a layout

| field | required | values |
|---|---|---|
| `name` | yes | 1 to 200 characters |
| `class`, `spec` | yes | not empty; they need no data in the app ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)) |
| `from` | no | the ready-made item it was copied from: `ninja-succession/C1`, `ninja-succession:c1`. Also on a combo saved from the combo builder that was opened from a ready-made one; see "The saved copy of a ready-made item" |
| `characters` | yes | ids of character records, none or more |
| `client` | no | the game client of the app's data, such as `3569` (`src/data/client.ts`), when the steps or the slots were last saved. Renaming keeps it. None: that was in version 1 |
| `built` | no; a combo only | `true`: the user's own steps, from the combo builder. Its timings are on, it has no `source`, and it is never the saved copy of a ready-made combo |
| `entry` | yes | of a combo or of a layout, below |
| `stats` | no; a combo only | the user's stats when the combo builder last saved the combo, below. Edit keeps it. A ready-made combo that is saved, and a combo saved before 2026-12-31, have none |

#### `entry` of a combo

Only these fields, whatever else a `combos.json` has:

| field | required | values |
|---|---|---|
| `kind` | yes | `combo` or `loop` |
| `seq` | yes | 1 to 500 steps with one space between them: `~` (a wait before it) or nothing, a skill number, then `:` and the hits it lands before the next skill. `2157:1` is left after 1 hit, `~2157:1` the same after a wait ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)); with no number it lands all the hits it can. On a skill with two ways the hits are followed by the way: `2157:3h` with its keys held or pressed on, `2157:3t` without ([dps-method.md](dps-method.md), "Both ways of a skill"). With no letter, as saved in version 1, the quicker way that lands the number is played. The number and the letter stay as saved, and count only while the next skill and the data allow them |
| `source` | no | as in `combos.json`, at most 500 characters. Never with `built` |
| `about` | no | as in `combos.json`, at most 2,000 characters |

#### `entry` of a layout

| field | required | values |
|---|---|---|
| `cd`, `qs` | yes | slots as in `layouts.json` ([research-data-files.md](research-data-files.md)): `slot` 0 to 19 in `cd` and 1 to 20 in `qs`, each number once; `skill` a skill number as text (`"3121"`), or `null`: no skill chosen yet; `dx` and `dy` from -10,000 to 10,000, maybe with decimals, or neither: "Slots with no place" |
| `inputs` | no | skill number as text → its text, at most 200 characters |
| `keys` | no | "The keys of quick slots" |
| `spacing` | no | on a layout saved from the game and on one whose spacing the app worked out: `{"rows": 25, "columns": 0}`, each a whole number from 0 to 100 in steps of 5, written also when both are 0. Left out means not known, and the app works it out from the places ([app-screens.md](app-screens.md), "The spacing a saved layout remembers") |

#### The stats of a combo

A shape of their own, not that of the browser's settings
([decision 0094](decisions/0094-one-set-of-stats-and-a-flat-navbar.md), point
10; `src/data/savedStats.ts`). A note: only the combo's page uses it.

| field | required | values |
|---|---|---|
| `typed` | yes | the ten stats as typed, each a text |
| `attackSpeedLevel`, `critRateLevel` | yes | whole numbers |
| `monster` | no | `{"zone": "<id in parameters.json>"}` or `{"dp": 1900}` |
| `ticks`, `alwaysOn` | yes | ids of ticks and of add-ons |
| `addOns` | yes | the add-on rows of the combo's own class and spec: `{"skill": 2124, "addOns": ["crit_rate"]}`, `skill` left out in a row with none |

Reading checks the types only and changes nothing. A zone, tick or add-on the
app no longer has is left out when a figure is worked out (`statsInUse`), and
stays in the item. So an id of a zone or a tick is never renamed or used again.

### `data` of a link

| field | required | values |
|---|---|---|
| `combo`, `layout` | yes | `{"saved": "<record id>"}` or `{"shipped": "<id in the data files>"}` |
| `class`, `spec` | no | those of its combo and layout: some old numbers of a skill depend on the class. None: saved in version 1 |
| `inputs` | no | as in the `entry` of a layout |
| `steps` | no | `cd0` to `cd19` and `qs1` to `qs20` → step numbers, from 1 |
| `card` | no | `true`: the combo's card shows this layout. On at most one link of a combo |

#### Which link comes first

The browser keeps records in no order, so the order is worked out
(`src/data/links.ts`, `src/data/savedItems.ts`):

| For | The link |
|---|---|
| the layout on a saved combo's card and page | the one with `card`; with none, or with two after a comparison, the lowest record id among them |
| the combo on a saved layout's page | the lowest record id |
| a ready-made combo or layout | the first in `layouts.json`. What the user linked to it never changes its card or its page's start |

### `data` of a character

| field | required | values |
|---|---|---|
| `account`, `number` | yes | text, as the game's folders name them. The record's `id` is `character-` and the `number` |
| `name` | no | typed by the user; 1 to 200 characters |
| `class` | no | chosen by the user; not empty |
| `spec` | no | chosen by the user; not empty |

The record holds only what the user set
([decision 0038](decisions/0038-class-and-spec-of-a-character.md)). What the
app finds is never written into it. A character gets a record when the user
sets its name, class or spec, or picks it for a combo or a layout: an item
names its characters by record. A record can so have none of the three.

### What the app finds

Worked out again each time the app reads the characters of the game's
folder: when the folder is connected or compared, and when Characters or the
key picker opens. `src/data/characterClass.ts` has the rule,
`src/data/knownCharacters.ts` which class and spec count.

| Step | Rule |
|---|---|
| Skill numbers of a character | every `SkillNo` in `SkillCoolTimeSlot`, `QuickSlotSkillData`, `SkillCommandLock` and `BlackSpiritSkillBlock` of its file, 0 left out. Never `SkillCoolTimeMemo` |
| Known skills | those in [`skill-classes.json`](../docs/research/skill-classes.json); the others say nothing |
| Class found | the classes every known skill has: one, two or more, or none |
| Spec found | only with one class: the one spec of a class that has one; else `Succession` or `Awakening` when the known skills have only that kind; else none |

Which class and spec count for a character:

| | Counts |
|---|---|
| Class | the user's; else the one found; with two or more found, none until the user chooses |
| Spec, class with one spec | that spec, whatever the record says |
| Spec, other classes | the user's when the class has it; else the one found, when the class that counts is the class found |

Worked example, with 700 (Ninja and Kunoichi) and 4707 (Prime: Blade Spin
III, Ninja):

| Placed | Record | Class | Spec |
|---|---|---|---|
| 700, 4707 | none | Ninja | Succession |
| 700 | none | not chosen: "Kunoichi or Ninja" | none |
| 700 | `class` Ninja | Ninja | none |
| 700, 4707 | `spec` Awakening | Ninja | Awakening |
| 700, 4707 | `class` Kunoichi | Kunoichi | none: the spec found is the Ninja's |

A character with one class can be picked for a combo or a layout, named or
not. Where it is shown with no name, its class and spec stand for it
("Kunoichi, Awakening"); with no class either, "Number 1234567".

### Examples

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "0b6f2c1e-6a53-4a53-9a43-6f0f3f1f7c11", "kind": "combo",
 "createdAt": "2026-12-19T10:15:00.000Z", "updatedAt": "2026-12-19T10:15:00.000Z",
 "data": {"name": "My combo", "class": "Ninja", "spec": "Succession",
  "from": "ninja-succession/C1", "characters": ["character-1234567"],
  "client": 3569,
  "entry": {"kind": "combo", "seq": "4719 4711 4721", "source": "computed: ..."}}}
```

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "5d0c8f1a-2f0b-4c57-8a55-0f6f0c1f2b22", "kind": "layout",
 "createdAt": "2026-12-19T10:16:00.000Z", "updatedAt": "2026-12-19T10:16:00.000Z",
 "data": {"name": "New layout", "class": "Ninja", "spec": "Succession",
  "characters": [], "client": 3569,
  "entry": {"cd": [{"slot": 15, "skill": "4719", "dx": -450, "dy": -200}],
   "qs": [{"slot": 7, "skill": "1670", "dx": 250, "dy": -225}],
   "keys": {"7": {"keyCode": 56, "alt": true}}}}}
```

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "9e7b1d34-7c0e-4b0e-9d1b-3a1f5b6c7d33", "kind": "link",
 "createdAt": "2026-12-19T10:15:00.000Z", "updatedAt": "2026-12-19T10:15:00.000Z",
 "data": {"combo": {"saved": "0b6f2c1e-6a53-4a53-9a43-6f0f3f1f7c11"},
  "layout": {"shipped": "ninja-succession:c1"},
  "class": "Ninja", "spec": "Succession",
  "inputs": {"4704": "LMB"}, "steps": {"cd15": [1]}}}
```

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "character-1234567", "kind": "character",
 "createdAt": "2026-12-19T10:00:00.000Z", "updatedAt": "2026-12-19T10:00:00.000Z",
 "data": {"account": "7654321", "number": "1234567",
  "name": "Sample Ninja A", "spec": "Awakening"}}
```

Here the user typed a name and chose the spec; the class is the one found.

A combo from the combo builder, with its stats:

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "1c9a7e52-3f0d-4f1e-8d2c-7b6a5e4d3c44", "kind": "combo",
 "createdAt": "2027-01-02T10:00:00.000Z", "updatedAt": "2027-01-02T10:00:00.000Z",
 "data": {"name": "My loop", "class": "Kunoichi", "spec": "Awakening",
  "characters": [], "client": 3569, "built": true,
  "entry": {"kind": "loop", "seq": "2142 ~2157:1 2128"},
  "stats": {"typed": {"ap": "2,310", "critRate": "", "critDamage": "51.5",
    "attackSpeed": "", "backDamage": "", "downDamage": "", "airDamage": "",
    "backShare": "", "downShare": "", "airShare": ""},
   "attackSpeedLevel": 5, "critRateLevel": 5,
   "monster": {"zone": "hermesia-castle"}, "ticks": ["villa-buff"],
   "alwaysOn": [], "addOns": [{"skill": 2124, "addOns": ["crit_rate"]}]}}}
```

A removed combo:

```json
{"format": "bdo-combo-item", "version": 2,
 "id": "0b6f2c1e-6a53-4a53-9a43-6f0f3f1f7c11", "kind": "combo",
 "createdAt": "2026-12-19T10:15:00.000Z",
 "updatedAt": "2026-12-19T12:00:00.000Z",
 "deletedAt": "2026-12-19T12:00:00.000Z"}
```

### The saved copy of a ready-made item

A ready-made item is saved once
([decision 0034](decisions/0034-saved-once-for-several-characters.md), point
2): when it has a saved copy, its button says "Saved" and opens the copy.

| Record | Is the saved copy of the item in its `from` |
|---|---|
| saved from Browse or the item's page | yes; of several, the one changed last |
| a combo saved from the combo builder: it has `built` | never. It is the user's own combo, and the ready-made one can still be saved, with its layouts |
| a saved copy changed in the combo builder with Save changes | no longer: it is then `built` |

## Slots with no place

A slot of a layout can have a skill and not be shown on the layout
([decision 0095](decisions/0095-several-slots-and-any-slot.md), rows 14 and
17). It is saved in `cd` or `qs` with no `dx` and no `dy`:

```json
"qs": [{"slot": 7, "skill": "1670", "dx": 250, "dy": -225}, {"slot": 14, "skill": "1701"}]
```

| Slot | Read |
|---|---|
| `dx` and `dy` | on the layout, with a skill or with `null` |
| neither, with a skill | not shown on the layout |
| neither, with `null` | damaged: a slot with no skill and no place is not saved |
| only one of the two | damaged |

A version of the app from before 2027-01-01 cannot read such a layout.

## The keys of quick slots

`keys` of a layout's `entry`: quick slot number, 1 to 20 → its key
([decision 0037](decisions/0037-quick-slot-keys.md)).

| Field | Required | Values |
|---|---|---|
| `keyCode` | yes | the game's code, a Windows key code ([format.md](../docs/research/ui-file/format.md)): F1 to F12 are 112 to 123, 0 to 9 are 48 to 57, A to Z are 65 to 90, Tab 9, left Shift 16, Space 32, `/` 191 |
| `alt` | no | `true`: together with ALT. Not with F4, Tab, Space or left Shift, which Windows uses itself |

- A quick slot with no key has no entry, and `keys` is left out when no slot
  has one.
- Two quick slots never have the same `keyCode` and `alt`. 8 and ALT + 8 are
  two keys.
- The key belongs to the number of the quick slot: it stays when the skill
  changes, moves to another slot or is removed. A quick slot that is not in
  `qs` can have one too
  ([decision 0095](decisions/0095-several-slots-and-any-slot.md), row 12).
- A record that breaks one of these counts as one that cannot be read.

## Reading

Every record, wherever it comes from, goes through one check.

| Text | Result |
|---|---|
| a valid record of this version | read |
| an older version | transformed first, in memory, see "Old formats". When that fails, this item alone is not read |
| a newer `version` | not read, kept as it is |
| anything that breaks a rule of "A record", or an `id` that is not the one in its name | not read, kept as it is |

After the check, a number of a skill that is an old one becomes the one the
game uses now, on every read: "Old numbers of a skill".

The Library says how many could not be read, in the browser and in the folder.

## The data in a link

What Share writes after `#/shared/`, as `<version>.<data>` (decision
[0093](decisions/0093-sharing-with-links-and-images.md);
`src/data/shareLink.ts`). `<version>` is `2`: how a link is packed, apart from
the version of the items in it. `<data>` is JSON,
compressed (`deflate-raw`), in base64url with no `=`:

| Field | Required | Meaning |
|---|---|---|
| `version` | yes | that of the items in it, `2` |
| `combo` | this or `layout` | `name`, `class`, `spec`, `client`, `built`, and `entry` with `kind`, `seq`, `source` and `about` |
| `layout` | this or `combo` | `name`, `class`, `spec`, `client`, and `entry` with `inputs`, `keys`, `spacing`, `cd` and `qs` |
| `link` | no | `inputs` and `steps` of the link between the two; its class and spec are those of the combo |
| `stats` | no | with a combo only: the user's stats, with the add-ons of its class and spec, as a list |

`stats` is a list with no field names, so that a long link still fits in a chat
message. Its order never changes; a new value goes at the end:

1. the ten typed texts: `ap`, `critRate`, `critDamage`, `attackSpeed`,
   `backDamage`, `downDamage`, `airDamage`, `backShare`, `downShare`, `airShare`;
2. `attackSpeedLevel`; 3. `critRateLevel`;
4. the `id` of the zone, or a number: the custom DP, or `null`;
5. `ticks`; 6. `alwaysOn`;
7. the add-on rows, each `[skill or null, ...add-ons]`.

- Never in a link: characters, `from`, record ids, and the stats a saved combo
  was made with.
- Reading puts each part in a record with a new id, and passes it through the
  check of "Reading". More than 100 kB of JSON is not read. A higher
  `<version>`, or a higher `version` in the data, is "newer"; anything else
  that cannot be read is "damaged".
- A link that starts with `1.` is read for ever. It has no `version`: its items
  are of version 1, and its zone is a name (`src/data/transformers/link1.ts`).
- There is no checksum. A link cut short is always noticed. One with a changed
  letter is noticed 95 times in 100 (1,732 of 1,829 changes to one link,
  `computed` 2026-12-31 with a one-off script); else it opens as other valid data.

## Changing

| Action | Writes |
|---|---|
| Save a shared combo or layout | everything in the link, with new ids, a new `createdAt` and the `client` of the link: the combo with the shared stats as its `stats`, the layout, and the link between them. No `from`. The name is that of the item the page is of; the other keeps its own |
| Save a ready-made combo | a copy of it, with only the fields of "`entry` of a combo", and of each of its links; of several, the first gets `card`. A link points at the saved copy of its layout when there is one, else at the ready-made layout |
| Save a ready-made layout | a copy of it. Links of saved combos to the ready-made layout point at the copy from then on. The layout's own links to ready-made combos are not copied |
| New layout | a layout with empty `cd` and `qs`, and no `from`. On the page of a combo, also a link from that combo |
| Use an item that is not assigned, on a saved item's page | a link between the two, with no `inputs` or `steps`. The first link of a saved combo gets `card`. When it has links and none has `card`, the one shown gets it, so the card does not change |
| Unassign | `deletedAt` in place of the link's `data` |
| Show on card | `card` on the chosen link, and the link that had it without it |
| Unlock a ready-made layout | the same as Save a ready-made layout. On the page of a combo, also a link from that combo to the copy when it has none, with the `inputs` and `steps` of the ready-made link if there is one |
| Save changes of a layout | the `client` of now, and its `cd`, `qs`, `inputs` (left out when no text is set) and `keys` (left out when no key is set), in the record as it is now, so a new name is kept. In its saved links, the `steps` of a slot that is gone or holds another skill go to the slot that holds its skill now, when there is exactly one that did not hold it before; else they are dropped |
| Save combo, in the combo builder | a combo with the builder's class and spec, the name and characters of the dialog, the `client` of now, `built`, the user's stats, and as `entry` only `kind` (`combo`, or `loop` with Loop on) and `seq` with its `~`. Opened from a ready-made combo, it keeps that one as `from`, but is not its saved copy ("The saved copy of a ready-made item"); the ready-made combo's links are not copied. Refused, by the function that saves and not only by the button, when the combo is empty, has more than 500 steps, has grey skills, or is a loop that cannot start again |
| Save changes, of a saved combo opened in the combo builder | nothing while the combo has no change. Else the same `client`, `built`, stats and `entry`, in the record as it is now, so its name, its characters and its `from` are kept. In its saved links, a step is dropped from a slot's `steps` when it no longer holds the skill it held; a slot left with no step is dropped, and `steps` is left out when none is left |
| Edit | `name`, `characters` |
| Save, Edit or New layout with a character that has no record | also a record of that character, with `account` and `number` only |
| Set the name, class or spec of a character | a character record with what the user set now, or a later version of the one with its number, also when that was removed. Choosing a class takes the spec chosen before away |
| Remove a character | `deletedAt` in place of its `data`, and its items without it |
| Remove | `deletedAt` in place of `data`, for the item and its links. Nothing else is removed |

- The records of one action are all written, or none is.
- When a newer version of the app saved one of them, none is written, whatever
  the action: "A newer version of the app saved this. Reload the page, then try
  again."
- Before a record of an older version is written over, it is kept: "The
  originals".
- `updatedAt` is the time of the change, or the old `updatedAt` plus 1 ms when
  that is later.
- A link with an end that does not exist is ignored, not removed.
- Results (DPS, times) are never saved.

## Comparing two sides

Record by record. Content is compared without the order of the fields.

| Case | Result |
|---|---|
| only one side has the record | copied to the other |
| same `updatedAt` and content | nothing |
| they differ | the later `updatedAt` wins, a removal too; with the same time, the folder's |

Each version that lost is kept in a `replaced` snapshot, written before
anything else changes.

| When | What is done |
|---|---|
| the app opens with access to the folder, the folder is connected, access is given again, or a copy failed before | every record is compared |
| the user changes something | the browser is written first, then the files of the changed records. Nothing is "replaced": the old version is the user's own. When a file is not the version that was changed, another browser wrote it, and every record is compared |

| A record that could not be read | Result |
|---|---|
| `version` is newer, on either side | never written over |
| damaged, and the other side has the record | its text goes into the `replaced` snapshot, then it is replaced |
| damaged, and the other side does not | left alone, and counted |

- Copies run one at a time, also over several tabs (the browser's lock
  `bdo-combo:folder`).
- Every file is read back after it is written.
- A failed copy never undoes what the browser saved.

## Files with many records

Snapshots and exported files have the same shape:

| field | required | values |
|---|---|---|
| `format` | yes | `bdo-combo-snapshot` |
| `version` | yes | `1`, of this file's shape; each record has its own |
| `createdAt` | yes | same form as `updatedAt` |
| `records` | yes | records, removed ones too, each of any version |
| `damaged` | no | the text of entries that could not be read, by id |

| File | Holds | Written |
|---|---|---|
| `snapshots\2026-12-19 14-32-05.123 day.json` | every record of the folder, as its file has it | before the first change of a day |
| `snapshots\2026-12-19 14-32-05.123 replaced.json` | versions that were replaced | before a comparison or an import replaces them |
| `snapshots\before version 2.json`, and `bdo-combo:before-version-2` in the browser | records of version 1 | "The originals", below |
| `bdo-combo-data 2026-12-19.json` | every record of the browser | by Export |
| `bdo-combo-data 2026-12-19 replaced.json` | versions that an import replaces | before an import with no folder, if the user wants it |

Names use the computer's own time. The newest 10 snapshots of each kind are
kept. Only files with exactly such a name are ever removed.

Importing a file and restoring a snapshot do the same:

| The file has | Result |
|---|---|
| a record the browser does not have, or has removed | added |
| a record with other `data` | replaces the one in the browser |
| a record with the same `data` | nothing |
| a removed record, or no record for an item | nothing: the item stays |

What is written gets a new `updatedAt`, later than the version it replaces. A
file with a newer `version`, its own or a record's, is refused whole. Damaged
records in it are left out and counted.

### The originals

Reading transforms an older record in memory, and its stored text stays as it
is until the item is changed
([decision 0098](decisions/0098-version-2-of-saved-items.md), points 9 and
10). Before the first write over an older record, every older record of that
side goes into its file above, as it is stored. A later write adds those that
are not in it yet. If the file cannot be written, neither is the change. Import
reads it, and the app never removes it. Each later version has a file of its
own.

## Old formats

The rules below hold from the release that has version 2 on
([decision 0098](decisions/0098-version-2-of-saved-items.md), point 2).
That release is not out yet (2027-01-01). Shared links count as files of
users: they stay in chats, so the rules are for them too.

Every format is read for ever (decision 0032, point 10). A change to the
shape, also one that only adds a field, comes with, in the same change:

1. a higher `version`, and a transformer from the version before it in
   `src/data/transformers/`. Transformers run one after another, and are never
   changed or removed. They import nothing that can change;
2. sample files of the old version in `src/data/transformers/samples/`, and a
   test that reads them.

The same holds for the browser's own stats (`bdo-combo:parameters-2`), which
have a version of their own, and for a change of what one of their fields means.

A removed record has no data to transform: only its version goes up. A release
that raised the version is repaired with a new release, never reverted.

The ids of ready-made combos and layouts are in users' files. Renaming or
removing one counts as a change of shape. The app names skills by their number
only, so a class that gets a `combos.json` changes nothing in saved items.

### From version 1 to version 2

`src/data/transformers/to2.ts`.

| Version 1 | Version 2 |
|---|---|
| a code of Succession Ninja (`BH`) in `seq`, in the `skill` of a slot or as a key of `inputs` | its number, from a table of 33 codes that never changes. `BM` is `4704`; `BH1`, a part of `BH`, is 4719. A code that is not in it makes the item damaged |
| `source` starting with `user,` | `built`, and no `source` |
| other fields of a combo's `entry` than the four | left out |
| the name of the zone in `stats` | its id: lower case, no apostrophes, every other character that is no letter or digit a `-`. The three Dark Energy Floodlands, which the app lists as one, are `dark-energy-floodlands` |
| `addOns` of `stats`, by class and spec folder | the rows of the one folder it has |
| `createdAt`, `client`, `class` and `spec` of a link | not there, never guessed |

What the browser only remembers is not transformed: a combo kept in the builder
with a code starts empty, and a code among the skills left out in the generator
does nothing.

### Old numbers of a skill

This is no transformer: a patch can renumber a skill at any time, so it is done
on every read, and the `updatedAt` stays
([decision 0089](decisions/0089-one-number-for-a-succession-skill.md)). Until
2026-12-29 the app listed some skills of Succession by a number the game does
not put into a slot. They are read as the number it has now, in the same places
and the same way, by `versions` and `twins` of `skill-versions.json`: 5368
becomes 2490, and 4963 becomes 4964 in an item of the Witch. A link of version 1
names no class, so a key of its `inputs` changes only by `versions`; so do the
skills left out in the generator. The skill of an add-on row changes where the
stats are used.
