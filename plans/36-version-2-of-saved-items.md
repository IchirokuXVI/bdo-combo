# Plan 36: version 2 of saved items, and the first transformer

Written: 2027-01-01. This plan is disposable. Durable results go to `specs/`.
Status: accepted with [decision 0098](../specs/decisions/0098-version-2-of-saved-items.md) (owner, 2027-01-01). Parts A, B and C are built (2027-01-01); the owner's own items are left.

Read `AGENTS.md` first, then decision 0098, [saved-data.md](../specs/saved-data.md), and decisions [0032](../specs/decisions/0032-saved-items-in-the-browser-and-a-folder.md)
(points 7, 8 and 10) and [0093](../specs/decisions/0093-sharing-with-links-and-images.md).

## Goal

The owner can share the app: what people save from then on can always be read, and says enough for later versions to transform it. The app knows skills by number only.

## The three pull requests

| | Title | Needs |
|---|---|---|
| A | `refactor(ninja): write its combos and layouts with skill numbers` | |
| B | `feat!: version 2 of saved items, with the first transformer` | A merged: both change `skillCodes.ts` and `researchData.ts` |
| C | `feat: save which way a skill is played` | B merged |

**All three go out in one release.** No release between B and C: combos saved then would have steps whose way is not known, and that cannot be added later.
Plan [35](35-several-slots-and-any-slot.md), part C, also changes the shape of a layout. Merged before B, its shape goes into version 2. Merged after the release, it is version 3.

## Part A: the codes leave the app's files

1. **The research file.** Copy `combos.json` of `ninja-succession` to `footage-combos.json` beside it: the codes, the strings and the combos as the footage and the scripts have them. The app never reads it.
2. **`combos.json`** gets `"skills": {}` and every `seq` and `exit` in numbers, as Guardian and Drakania have them. `BH1` becomes `4719`, as the app reads it today. `times` stays in the research file only.
3. **`layouts.json`**: the two Ninja layouts and their links get numbers, in `skill` and in the keys of `inputs`.
4. **What the codes also carried.** The inputs of 6 skills (`input`) and the numbers of the input guide texts (`note_no`) move to a new small file, `ninja-succession/skill-texts.json`: skill number → `{input?, note_no?}`. They are removed
   from `footage-combos.json`, so each value is in one place. `withOwnInputs` and `knownNotes` read the new file.
5. **The app's code.** `researchData.ts` reads the three files as they are, with no conversion. `skillCodes.ts` keeps its conversion of codes only for `savedRecords.ts`, until part B. `builderKept.ts` and `generatorKept.ts` keep only the change of an old number
   into the one of now: a code there falls back to the default.
6. **The scripts.** `research_data.py` gives the Ninja scripts the coded file, and turns the numbers of the Ninja layouts back into codes (each code but `BH1` has a number of its own). `addon_skills.py` reads `note_no` from the new file.
   A new check in `research_data.py`: each `seq` of `footage-combos.json`, turned into numbers, is the one of `combos.json`.
7. **Tests and stories.** `footageSamples.ts` and the tests of the footage method read `footage-combos.json`. Stories that only need some combo use numbers.
8. **Specs:** `research-data-files.md` (both files, `skills`, `layouts.json`), `applying-a-layout.md` (`note_no`), `app-screens.md` ("What the slot saves"), `docs/research/README.md`.

Check, with one-off scripts that are not committed: the figures of every ready-made combo and the picture of every ready-made layout are the same before and after. `addon-skills.json`, made again, does not change. The pages built by
`build_combo_builder.py` and `build_layout_manager.py` do not change. No test is added: the check of step 6 and the type check protect this.

## Part B: version 2

### The shape

1. **`savedRecords.ts`**: the types and the checks of points 4 and 8 of 0098. `RECORD_VERSION = 2`. Split the file if it helps: reading, making and changing, comparing.
2. **`client`**: one constant, the client of the 58 `game-skills.json` (all 3569 on 2027-01-01). `research_data.py` checks that it is theirs, so the next patch cannot leave it behind. Written when a combo or layout is made, and by `changeBuilt` and `changeSlots`.
   `changeItem` (name, characters) keeps it.
3. **`createdAt`**: written by `create`. `bringIn` keeps the one of the file, and `saveShared` writes now.
4. **`built`** takes the place of every `source.startsWith('user,')`. `timingsByDefault` gets the combo, not the text: on with `built`, else by `source` as today.
5. **A list of the fields of `entry`**, used by `saveCombo` and by `content` of the shared link, so no other field gets in.
6. **Stats.** A type `SavedStats` of its own. `readRecord` checks its types only and changes nothing. What is gone drops in one function, where the stats are used.
   - Each zone of `parameters.json` gets an `id`: its name in lower case, apostrophes dropped, every other character that is no letter or digit a `-`, none at the ends or twice. All 103 come out different
     (`computed` 2027-01-01). Once written, an id is never made again from the name. `research_data.py` checks that each zone has one, and each once.
   - The skill of an add-on row gets the number of now when it is used, as a step does.
   - The browser's `bdo-combo:parameters-2` gets `version: 2`. With none it is version 1, and its zone goes through the same function as that of a saved combo.
7. **`class` and `spec` of a link**: from its combo or layout, in `saveCombo`, `saveLayout`, `assign` and the shared link. Used for the keys of `inputs` whose number depends on the class.

### The transformer

8. **`src/data/transformers/to2.ts`**, one function for each kind, from `data` to `data`. `readRecord` does the rest: it raises `version`, runs the steps one after another, hands a removed record on with no data, and catches what a step throws (the record is then `damaged`).
   The file imports nothing that can change: its table of codes is written in it.

   | Version 1 | Version 2 |
   |---|---|
   | a code in `seq`, `skill` or a key of `inputs` | its number, from the table of 33 codes. `BH1` is 4719 |
   | `source` starting with `user,` | `built: true`, and no `source` |
   | `strings`, `note`, `times`, `exit`, `adopted` of `entry` | left out |
   | `stats.monster.zone`, a name | its id, by the rule of step 6 |
   | `stats.addOns`, by folder | the rows of the one folder it has |
   | `createdAt`, `client`, `class` and `spec` of a link | not there |

9. **Old numbers of a skill** (`skill-versions.json`) stay a step of their own after the transformers, on every read.

### Nothing is lost

10. **`savedStore.write`** looks at what is stored under each id first. A newer version there: nothing is written, and the result is `newer`. Today an old tab writes over it when it names a character or imports a file.
    `NotSavedMessage` gets the reason `newer`: "A newer version of the app saved this. Reload the page, then try again."
11. **The original** (0098, point 10). Before the first write over an older record, every older record of that side goes into the file of its place, and later ones are added to it. If it cannot be written, neither is the change.
    The name `before version 2.json` does not match `SNAPSHOT_NAME`, so clearing old snapshots leaves it alone. Keep it that way.
12. **`keepDay`** writes the records as the files have them. `readItems` keeps the parsed text beside each record for this.

### Links

13. **`shareLink.ts`** has `LINK_VERSION = 2`: `2.<data>`, with `version` of the items and `client` in the data, and the zone by its id. `1.` is read for ever: its list of stats by a function that never changes, then the items as version 1.
    A newer version of either is "newer".

### Around it

14. **The sample files**, `src/data/transformers/samples/`: `version-1.json`, in the shape of an export, and `version-1-links.txt`. Made up, with invented account and character numbers and names: never the owner's own. They have a combo and a layout with codes, one
    saved from the builder, one with stats, a saved copy with `strings` and `note`, a link with `inputs`, a character, a removed record, and a link with stats.
15. **`.agents/skills/class-combo-layout/SKILL.md`** writes version 2, with a `client`. `skillCodes.ts` has no codes left: give it a name that says what it does.
16. **Specs and rules:** `saved-data.md` (the shape and every example, "Reading", "The data in a link", "Files with many records", "Old formats" rewritten for version 2), `dps-method.md` (when timings are on), `research-data-files.md` (`id` of a zone),
    `app-screens.md` (the new message), `AGENTS.md` ("Research rules", and "Undoing a release": a release that raised the version is repaired, never reverted).

| Test | The mistake it catches |
|---|---|
| `version-1.json` read, and compared with what was written by hand for version 2 | a field is lost or transformed wrongly; also every later transformer that breaks this path |
| the links of `version-1-links.txt` | a link sent to a chat stops opening after the form of links changed |
| a record whose transformer throws, between two good ones | one bad item empties the whole Library |
| a store that holds a newer character and a newer combo: naming the character and importing the combo are refused, and the stored text is the same | an old tab writes over what a newer one saved |
| an item of version 1 is changed: the original is in the browser's copy; a second one is added to it | the original is gone, or the second replaces the first |
| the same in the folder, then 11 `day` snapshots | the copy is cleared away with the old snapshots |
| a combo whose zone is gone is renamed, and read again | the zone is lost for good |
| the checks: the same slot twice; a step that is no number | a later version has to live with items like these |

Three tests change because the decided behaviour does: "turns the skill codes the app once saved ..." moves to the sample file, "keeps the number of hits of a skill left early ..." loses its line with a code, and "a combo made with stats whose zone is gone ..." now keeps the zone. `NotSavedMessage` gets a story of the new reason, with no play function.

## Part C: which way a skill is played

1. **`seq.ts`** reads and writes `:3h` and `:3t`, and `SeqStep` gets `way?: 'held' | 'plain'`. Part B already accepts both letters.
2. **Which is which:** `held` on a start of `game-skills.json` says that its own way is the one with the key held, and `also` is then the plain one; without it, the other way round. Before building on this, check it on five skills by hand, among them
   7013 Sundering Roar (tapped 2 hits, with F pressed again 4).
3. **`gameMethod.ts`**: with a way, `routeInto` takes that one. With none, it does as today. When the data no longer has that way or that number of hits, the step lands all its hits, as today.
4. **Who writes it:** the generator, the suggestions, and the Timeline when a skill is dragged. Each knows the way when it offers the number. Only for a start with both ways.
   Copying a step, undo, and the combo kept in the browser keep it.
5. **Specs:** `dps-method.md` ("Both ways of a skill"), `saved-data.md` (`seq`).

| Test | The mistake it catches |
|---|---|
| 7013 with a number that both ways can land, once with each letter: the two times of the data | the letter is read and then not used |
| a generated combo with such a step, saved and read: the same figure at another attack speed | the quicker way is chosen again on reading |

## The owner's own items

Before the release, and only with the owner:

1. Export from the version that is live, and keep the file. Copy `bdo-combo-data` to another folder.
2. Import that file into the built app (`npm run build`, `npm run preview`) in a browser with no data. Every item is there, none is counted as not readable. The file has one combo and one layout with codes ("BH1 M FB", "SS").
3. Compare names, steps, slots, keys and figures of every item with the live version, by a one-off script. The differences are those of the table in step 8 of part B, and no others.
4. Delete the test data. Nothing of the owner's files is committed.

## How to tell it is done

- `npm test`, `npm run lint`, `npm run build`, `npm run build:previews` and `research_data.py` pass, for each part.
- Each new test was seen to fail first, for the reason in its table.
- `grep` finds no Ninja code in `src/` outside `transformers/`, `footageSamples.ts` and the tests that use it.
- In the browser: a combo saved by the live version opens, is changed and saved; its original is in the browser's copy, and Import reads that copy.
- The owner's items went through the steps above.
- After the release, "Old formats" in `saved-data.md` says since when the rules hold.
- `npm run storybook:stop` at the end.

## For the owner

- The app is shared only after this release.
- Nothing is needed from you during the build, but the part with your own items needs you there.
