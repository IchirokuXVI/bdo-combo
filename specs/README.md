# Specs index

Rules for writing and maintaining specs are in [`../AGENTS.md`](../AGENTS.md).

## Living specs

| File | Topic | Status |
|---|---|---|
| [product.md](product.md) | What the app is, scope, combo and string model | draft |
| [app-screens.md](app-screens.md) | The app's screens and dialogs, what is decided and the details from the approved mocks | accepted |
| [design-standard.md](design-standard.md) | Colours, text, sizes, parts and rules every screen follows | accepted |
| [ui-workflow.md](ui-workflow.md) | How a screen is designed, built in Storybook and changed | accepted |
| [glossary.md](glossary.md) | BDO and project terms | draft |
| [dps-method.md](dps-method.md) | The formula and assumptions used for every DPS number | accepted |
| [class-mechanics.md](class-mechanics.md) | How what each class builds up, uses or switches counts in a combo, class by class, the exceptions that hold in one style only (Ghost Step in Low APM), and what the shared system must do. Not built | draft |
| [ninja-succession-timings.md](ninja-succession-timings.md) | Succession Ninja skill times and link rules used to build combos | accepted |
| [ninja-succession-strings.md](ninja-succession-strings.md) | Succession Ninja strings, openers (with the every-buff openers OP4 to OP6) and the community combo C1 | draft |
| [research-data-files.md](research-data-files.md) | Shape of combos.json, footage-combos.json, skill-texts.json, skills.json, layouts.json, skill-classes.json, overrides.json, game-skills.json, skill-tooltips.json (`proposed`, decision 0044) and saved layout designs (version 2) | accepted |
| [applying-a-layout.md](applying-a-layout.md) | How a layout is put into the game's settings files and how a character's quick slot keys are read: what is written where, the checks, what is unverified | draft |
| [saved-data.md](saved-data.md) | Shape of saved combos, layouts, links and characters, how the class and spec of a character are found, and the rules to read, change and compare them | draft |

Research findings are not specs. They live in
[`../docs/research/`](../docs/research/README.md).

## Decision records

| No. | Title | Status |
|---|---|---|
| [0001](decisions/0001-plans-and-specs.md) | Plans are disposable, specs are the source of truth | accepted |
| [0002](decisions/0002-ui-layout-editing.md) | Edit the BDO UI layout through the settings file, game closed | accepted |
| [0003](decisions/0003-combo-build-rules.md) | Rules for timing skills and building a combo | accepted |
| [0004](decisions/0004-english-and-pc-inputs.md) | English only and PC inputs only, for now | accepted |
| [0005](decisions/0005-saved-ui-designs.md) | Saved UI designs, and which game layout one replaces | accepted |
| [0006](decisions/0006-max-level-skills.md) | Assume maximum-rank skills on a level 60+ character | accepted |
| [0007](decisions/0007-slot-contents-and-keybinds.md) | Unused slots are hidden; quickslot keybinds are never changed | superseded by 0014 |
| [0008](decisions/0008-one-file-for-combos-and-layouts.md) | One data file each for combos and layouts | accepted |
| [0009](decisions/0009-combos-and-layouts-many-to-many.md) | Combos and UI layouts are independent and linked many-to-many | accepted |
| [0010](decisions/0010-local-app-with-shipped-content.md) | The app is local for now and ships with combos and layouts | accepted |
| [0011](decisions/0011-browse-page-and-cards.md) | The landing page lists combos and layouts | accepted |
| [0012](decisions/0012-library-save-and-apply.md) | Saved combos and layouts, and applying a layout from them | accepted |
| [0013](decisions/0013-combo-and-layout-share-a-page.md) | A combo and its layout share one page; the builder has its own | accepted |
| [0014](decisions/0014-user-can-change-quickslot-keybinds.md) | Unused slots are hidden; only the user changes quickslot keybinds | accepted |
| [0015](decisions/0015-moving-icons-needs-a-saved-layout.md) | Moving icons needs a saved, unlocked layout | accepted |
| [0016](decisions/0016-combo-builder-editing.md) | How a combo is edited in the combo builder | accepted |
| [0017](decisions/0017-screenshots-per-resolution.md) | Screenshots per resolution, 16:9 and 21:9 only | accepted |
| [0018](decisions/0018-grid-and-spacing.md) | An icon is 4 x 4 grid cells, and the grid stretches with the spacing | accepted |
| [0019](decisions/0019-one-design-standard.md) | Every screen follows one design standard | accepted |
| [0020](decisions/0020-building-a-layout-in-place.md) | A layout is built on the combo and layout page | accepted |
| [0021](decisions/0021-designs-as-web-pages-in-the-repo.md) | The approved design is the target, kept as web pages in the repository | accepted |
| [0022](decisions/0022-storybook-is-mandatory.md) | The app's interface is built with Storybook | accepted |
| [0023](decisions/0023-react-for-the-interface.md) | The interface is built with React, TypeScript and Vite | accepted |
| [0024](decisions/0024-this-repository-is-the-frontend.md) | This repository is the frontend, with no backend for now | accepted |
| [0025](decisions/0025-screenshots-without-game-ui.md) | Screenshots in the project show no game UI | superseded by 0043 |
| [0026](decisions/0026-main-and-production-branches.md) | Work merges into main, and production is the live site | accepted |
| [0027](decisions/0027-combos-and-layouts-without-skill-data.md) | Combos and layouts can be saved without skill data | accepted |
| [0028](decisions/0028-fonts-and-styling.md) | Fonts are served with the app; components use SCSS modules | accepted |
| [0029](decisions/0029-react-router-with-hash-addresses.md) | React Router, with hash addresses | accepted |
| [0030](decisions/0030-layout-page-shows-every-slot.md) | The layout view shows every slot, and can be zoomed and moved | accepted |
| [0031](decisions/0031-dps-in-typescript-and-one-skill-data-file.md) | The app computes DPS in TypeScript, from one skill data file | accepted |
| [0032](decisions/0032-saved-items-in-the-browser-and-a-folder.md) | Saved items are kept in the browser and copied to a folder | accepted |
| [0033](decisions/0033-game-folder-from-the-browser.md) | The app reaches the game's settings folder from the browser | accepted |
| [0034](decisions/0034-saved-once-for-several-characters.md) | An item is saved once and can be for several characters | accepted |
| [0035](decisions/0035-arrow-keys-move-a-slot.md) | The arrow keys also move a selected slot | accepted |
| [0036](decisions/0036-converters-start-when-the-owner-says.md) | Old formats are kept from the day the owner says so | accepted |
| [0037](decisions/0037-quick-slot-keys.md) | A quick slot shows only its key, set on a drawn keyboard | accepted |
| [0038](decisions/0038-class-and-spec-of-a-character.md) | The app finds the class and spec of a character, and a name is optional | accepted |
| [0039](decisions/0039-how-the-combo-builder-checks-a-combo.md) | How the combo builder checks, keeps and scores a combo | accepted |
| [0040](decisions/0040-undo-and-reset-in-the-combo-builder.md) | Undo and Reset combo in the combo builder, in place of "Start from" | accepted |
| [0041](decisions/0041-applying-a-layout-and-importing-keys.md) | How a layout is applied to the game, and how keys are imported | accepted |
| [0042](decisions/0042-skills-in-a-layout-of-any-class.md) | Skills in a layout of a class with no research | accepted |
| [0043](decisions/0043-what-a-screenshot-may-show.md) | What a screenshot in the project may show, with no guild name | superseded by 0045 |
| [0044](decisions/0044-tooltip-data-for-every-class.md) | Tooltip data and icons for every class, by skill number | proposed |
| [0045](decisions/0045-what-a-screenshot-may-show.md) | What a screenshot in the project may show | accepted |
| [0046](decisions/0046-whole-screen-view-and-texts-at-every-zoom.md) | The whole screen view, and texts and keys at every zoom | accepted |
| [0047](decisions/0047-reading-the-game-files.md) | Skill data is read from the game's own files | accepted |
| [0048](decisions/0048-one-skill-file-per-spec-from-the-game-files.md) | Skill data from the game's files is stored as pieces, not as fixed times | accepted |
| [0049](decisions/0049-times-and-links-from-the-game-files.md) | Times and links may come from the game's files | accepted |
| [0050](decisions/0050-apply-writes-the-input-guide.md) | Applying a layout writes its input guide texts | accepted |
| [0051](decisions/0051-full-screen-fills-the-window-and-short-inputs.md) | The full screen fills the window, and inputs on a layout are short | accepted |
| [0052](decisions/0052-apply-writes-short-inputs.md) | Applying a layout writes inputs short, as the picture draws them | accepted |
| [0053](decisions/0053-turning-buffs-into-damage.md) | A buff becomes a damage gain through the community PvE formula; the user may enter total AP and zone | accepted |
| [0054](decisions/0054-layouts-from-the-game-in-the-library.md) | The Library shows the layouts saved in the game | accepted |
| [0055](decisions/0055-what-each-buff-does-to-a-combo.md) | What each buff does to a combo, and the toggles for Black Spirit's Rage and the class buff | accepted |
| [0056](decisions/0056-our-own-values-over-the-game-files.md) | Our own values are kept in one file, over the game's values | accepted |
| [0057](decisions/0057-scoring-a-class-from-the-game-files.md) | How a class from the game's files is scored: attack speed, starts and ways out, hits, buffs | proposed |
| [0058](decisions/0058-parameters-typed-before-consumables.md) | The stats in Parameters are typed before consumables; one global set, defaults, a custom monster DP, and the attack speed a combo needs | accepted |
| [0059](decisions/0059-how-skill-add-ons-count.md) | How skill add-ons count: any skill, tiers, loops, always on | accepted |
| [0060](decisions/0060-class-passives-in-a-combo.md) | Class passives count in a combo and are shown in Parameters: which, casting speed as attack speed, those that skills set off, stacking | accepted |
| [0061](decisions/0061-what-the-build-of-parameters-chose.md) | What the build of Parameters chose where decisions and mocks are silent: add-on rows by class, waits, what a tick adds, the first pass, the lowest speed | proposed |
| [0062](decisions/0062-no-time-margin.md) | No time margin on skill times, for now | accepted |
| [0063](decisions/0063-builder-side-column-stays.md) | The combo builder keeps its parts in place: Buffs, Checks, "Allow waits" and Timeline always show | accepted |
| [0064](decisions/0064-suggestions-and-the-combo-generator.md) | Suggestions and the combo generator: the styles, where a combo ends, excluded skills, which links | accepted |
| [0065](decisions/0065-class-mechanics-in-a-combo.md) | Class mechanics (states, forms, ammo) count in a combo: one engine with a small part for each class, researched before it is built | accepted |
| [0066](decisions/0066-skills-that-cannot-be-learned-together.md) | Skills that cannot be learned together: a combo uses only one of them, and the user can pick which in the generator | accepted |
| [0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md) | Leaving a skill after some of its hits: one entry for each number of hits, 0 included, on one cooldown | accepted |
| [0068](decisions/0068-suggestions-to-start-a-combo.md) | Suggestions to start a combo: an empty combo gets them too, and none are shown while the combo has a problem to fix | proposed |
| [0069](decisions/0069-one-class-at-a-time.md) | Every page has the Class field in its header, and Browse and Saved show one class at a time | accepted |
| [0070](decisions/0070-what-a-buff-counts-for.md) | What a buff counts for: an add-on needs a hit, down, air and special attack buffs of skills count, and what a use adds with its buff | accepted |
| [0071](decisions/0071-ninja-from-the-game-files.md) | Succession Ninja is scored from the game's files, like every class; skills by number | proposed |
| [0072](decisions/0072-class-buff-attack-speed-does-not-add.md) | The class buff's attack speed does not add to a skill's: the biggest counts. Black Spirit's Rage and add-ons add | accepted |
| [0073](decisions/0073-dragging-a-skill-in-the-timeline.md) | The hits of a skill are changed by dragging it in the Timeline of the combo builder | proposed |
| [0074](decisions/0074-generated-loops.md) | The generator makes loops: a switch, what is best, an opener that is in every pass, and nothing shown when none works without waits | accepted |
| [0075](decisions/0075-changing-the-selected-skill.md) | The bar of the selected skill has its hits and Clone in place of Earlier and Later; how a skill is moved on a phone and with the keyboard | accepted |
| [0076](decisions/0076-figures-only-a-class-sheet-has.md) | Damage that only a class sheet gives counts in the app; only the Skills page says where it is from | accepted |
| [0077](decisions/0077-whole-pack-in-the-generator.md) | "When a monster dies" counts the whole pack: the HP of its toughest monster plus about 10%; bosses apart | accepted |
| [0078](decisions/0078-values-from-other-sources.md) | One page, "Other sources", lists every value of the app that is not from the game's files, beside what was read, with its source | accepted |
| [0079](decisions/0079-what-can-start-a-combo.md) | What can start a combo or follow a wait, an automatic wait of 20 frames, and skills that share their keys: the builder warns, the generator keeps to the rules | proposed |
| [0080](decisions/0080-a-file-for-what-a-class-adds.md) | What a class's mechanic adds to a skill is in a file of its own | proposed |
| [0081](decisions/0081-what-a-class-builds-up.md) | What a class builds up is a state, with versions of the skills that use it, also on cooldown | proposed |
| [0082](decisions/0082-what-counts-when-nothing-is-caught.md) | A grab never catches a monster, and a skill that goes from enemy to enemy does all its attacks on one | proposed |
| [0083](decisions/0083-elvia-skills-are-left-out.md) | Elvia skills are left out, for all classes | proposed |
| [0084](decisions/0084-gear-as-ticks.md) | Gear and reforge stones are ticks, the crit add-on is always on, Unyielding Might is a passive, and no stat has a hidden default | accepted |
| [0085](decisions/0085-a-state-that-may-never-run-out.md) | Wukong always has Fighting Buddha, and a combo may not use up its Do energy | proposed |
| [0086](decisions/0086-magic-damage-reduction.md) | A debuff of magic damage reduction counts as one of monster DP (Sorceress, Witch, Wizard) | accepted |
| [0087](decisions/0087-ap-and-monster-dp-of-passives.md) | AP and monster DP that a passive gives for a time count too (changes 0060, point 1) | accepted |
| [0088](decisions/0088-succession-has-no-awakening-skills.md) | Succession has no skill of the awakening window, free ones and passives included | accepted |
| [0089](decisions/0089-one-number-for-a-succession-skill.md) | A skill with a Succession version is listed and saved by its base number, the one the game puts in a slot | accepted |
| [0090](decisions/0090-the-weapon-in-hand.md) | The app follows which weapon is in hand; a skill that needs the other one has a warning | accepted |
| [0091](decisions/0091-enforcement-is-one-skill.md) | Ultimate: Enforcement of the Dark Knight is no skill beside Enforcement (changes 0089, point 3) | accepted |
| [0092](decisions/0092-replaced-skills-are-not-listed.md) | A skill that another one replaces in a spec is not listed there | accepted |
| [0093](decisions/0093-sharing-with-links-and-images.md) | Share copies a link that holds the combo and layout, and an image of the layout; previews in a chat for ready-made items only; the user's stats go along only with "Share with my stats" | accepted |
| [0094](decisions/0094-one-set-of-stats-and-a-flat-navbar.md) | One set of stats for every combo, in a dialog from the navbar; a combo keeps the stats it was made with, as a note its page can show; no menus in the navbar | accepted |
| [0095](decisions/0095-several-slots-and-any-slot.md) | Several slots of a layout are selected and moved together; a skill can be moved to any slot number, and set in a slot that is not on the layout | accepted |
| [0096](decisions/0096-the-library-shows-all-classes.md) | The Library starts on all classes, and the app's name in the navbar opens it (changes 0069, points 2 and 4) | accepted |
| [0097](decisions/0097-skill-inputs-are-a-choice.md) | Showing the skill inputs in the game is a choice of its own when a layout is applied, and the dialog says "Update" in place of "Overwrite" | accepted |
| [0098](decisions/0098-version-2-of-saved-items.md) | Version 2 of saved items, with what version 1 cannot tell later, and how transformers run from then on; no Ninja codes in the app (changes 0071, point 2) | accepted |
| [0099](decisions/0099-a-skill-gains-from-its-own-buffs.md) | A skill gains from its own buffs: every hit from one the use gives, the later hits from one a hit gives (changes 0059, 0060 and 0070) | accepted |

Template: [decisions/TEMPLATE.md](decisions/TEMPLATE.md)
