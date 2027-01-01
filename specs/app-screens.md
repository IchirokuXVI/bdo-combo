# App screens

Status: accepted
Last updated: 2027-01-01

What each screen holds. The rules come from decisions
[0010](decisions/0010-local-app-with-shipped-content.md) to
[0020](decisions/0020-building-a-layout-in-place.md) and
[0032](decisions/0032-saved-items-in-the-browser-and-a-folder.md) to
[0034](decisions/0034-saved-once-for-several-characters.md) and
[0038](decisions/0038-class-and-spec-of-a-character.md) and
[0039](decisions/0039-how-the-combo-builder-checks-a-combo.md), the look from
[design-standard.md](design-standard.md). The owner approved mocks 1 to 37 as
the target for development on 2026-12-17, and 38 to 52 on 2026-12-19. Later mocks say when
in their section. They are in
[`docs/design/`](../docs/design/README.md), which also lists the specs each
screen needs. Where a mock and a decision disagree, the decision wins.

## Screens

| Screen | Holds | Decision |
|---|---|---|
| Browse (landing page) | Cards of the combos and layouts of one class; Class field in the header, loops-only filter, order by DPS or duration; save button; full screen of a layout | 0011, 0012, 0054, 0069 |
| Combo and layout page | Layout or placeholder, showing every slot and able to zoom and move, its controls and menu; Combo tab and Layout tab; quickslot keys; building a layout; opening the combo in the builder | 0013, 0014, 0015, 0020, 0030, 0037 |
| Layout on the full screen | The layout and the play controls; the only way to see it on a phone. Also opened from a layout's card, with no play controls | 0013, 0017, 0054 |
| Library (saved items) | What the user saved, for all classes or one; Class field in the header, filter by character; apply layout; create a new layout or combo; the state of the copy in the game's folder; Backups; the layouts saved in the game | 0012, 0032, 0033, 0034, 0054, 0069, 0096 |
| Combo builder | Build a combo or edit an existing one, for any class; Combo and Generator tabs; suggestions of what to add next; whole combos made from a few settings | 0013, 0016, 0039, 0040, 0053, 0058, 0059, 0060, 0064, 0066 |
| Skills | Every skill of a class: damage, effects, frames, cancels, pieces and buffs, with the values we changed marked; and a page with every value that is not from the game's files. See "Skills" | 0047, 0048, 0049, 0056, 0078 |

| Dialog | Asks |
|---|---|
| Save, Edit | Name (optional), characters of the item's class (none or more, [decision 0034](decisions/0034-saved-once-for-several-characters.md)) |
| Apply layout | Which of the game's layouts to update, with which spacing and on which screen; whether to update the cooldown slots of a character; whether to update its quickslots and their keys; that the game is closed. See "Applying a layout" |
| Change combo, Change layout | The browse page, filtered to what is assigned; assign, unassign, pick which layout shows on the card |
| Skill of a slot | Which skill the slot shows; a quickslot lists only skills that can go in one. For a class with no research: "Skills in a layout of a class with no research" |
| Key of a quick slot | Which key triggers it, or none; see "Quick slot keys" |
| New layout, from the Library | Class, name (optional), characters of that class (none or more) |
| Connect folder | Says what the user gets, what the app writes and where (a game file only when a layout is applied, after a copy), and what it reads; then opens the browser's folder window |
| Stats, from the navbar | What the user has in the game, for every combo: monster, stats, skill add-ons, equipment and buffs. See "Stats" |
| Characters, from the navbar | The class and spec of each character in the game's folder, found by the app or chosen by the user, and an optional name |
| Backups | Export everything, import a file, restore an earlier version |
| Restore, Import | Whether to go on, with how many items are added, replaced and not changed |
| Unlock an unsaved layout | The same as Save, then unlocks it |
| Import my keybinds | Which character to take the quickslot keys from, or without the game's folder, which settings file. See "Import my keybinds" |
| Change screenshot | Automatic, another resolution, or the user's own image |

## Navbar

Mocks 195 to 198, approved by the owner on 2026-12-31
([decision 0094](decisions/0094-one-set-of-stats-and-a-flat-navbar.md)). Its
look is in [design-standard.md](design-standard.md), "Page header".

| In the bar, in order | Opens | On a phone |
|---|---|---|
| Browse | `#/` | the same |
| Library | `#/library` | the same, with no number |
| Combo builder | `#/builder`, on its Combo tab | "Builder" |
| Skills | `#/skills` | behind More |
| Characters | a button at the right end: the dialog Characters, over the page | behind More |
| Stats | a button at the right end: the dialog Stats, over the page | behind More |

| Detail | Rule |
|---|---|
| The app's name | opens the Library, on all classes and with no filter ([decision 0096](decisions/0096-the-library-shows-all-classes.md)). Owner, 2027-01-01 |
| Number of saved items | on the link: "Library (4)", and "Library" when there are none |
| Characters and Stats | are never marked: the page under them stays the current one. Another page, such as with the browser's Back, closes them |
| More | a button on a phone. A press opens it; Escape, a press outside or a choice closes it. Escape, and closing a dialog opened from it, put the focus on More |
| Way back from a saved item | "Back to Library" |
| Current page, combo pages | a ready-made combo or layout: Browse. A saved one: Library |
| Current page, both tabs of the combo builder | Combo builder. `#/builder/generator` is its Generator tab |
| Current page, "Other sources" | Skills. The page opens from the button on Skills, not from the navbar |
| `#/builder/parameters` | the address of a tab the builder had until 2026-12-31: it opens `#/builder`, with its combo |

## Spacing and the grid

How the grid keeps working when rows and columns are spaced out
([decision 0018](decisions/0018-grid-and-spacing.md)); drawn in mock 10.

Spacing `s` is a share of the slot size (50 px): 0% means slots touch, 100%
leaves a gap of one slot. Rows and columns each have their own `s`. "Icon" in
the formulas below is the slot. The picture of a skill is drawn smaller, 40 px
in the middle of its slot, as the game draws it
(`docs/research/ui-file/format.md`, "Input guide"); so at 0% the pictures are
10 px apart. The layout view, the full screen and the cards' miniatures draw
it so. Unlocked, the edge of each slot is drawn too. Owner, 2026-12-22.

| Quantity | Formula |
|---|---|
| Distance between grid lines | `12.5 × (1 + s)` px |
| Where an icon is drawn, from the screen centre | `dx × (1 + s) + 25 × s` (the same for `dy` with the rows' `s`) |
| What is saved when an icon is dropped | `dx`, `dy` with the spacing taken out, rounded to 12.5 px when snap is on |

The grid stretches with the spacing and each icon stays centred in its four
by four cells, so an icon on the grid at 0% is on the grid at any spacing.

Example, `s` = 20%: lines are 15 px apart; an icon at `dx` = -450 is drawn at
-540 + 5 = -535, in the four cells from -540 to -480, with 5 px free on each
side. Every fourth line is drawn stronger.

## The layout miniature on a card

Decided by the owner on 2026-12-18. Each card zooms to its own layout, so a
few icons far from the rest do not shrink the others. Computed by
`src/data/miniatureView.ts` and checked by its test. Sizes are px at UI scale 1.00; an icon is 50.

1. Start from the smallest 16:9 box that holds every icon whole.
2. Leave out the fewest icons that give a box with at most half the area.
   Repeat from the new box while that is possible. At most 15% of the
   icons are left out in all (rounded down).
3. Add half an icon (25) on each side, then make the box at least 960 x 540
   (the middle half of a 1920 x 1080 screen), keeping its centre. It is
   centred on the icons it holds, not on the screen.
4. Only icons whole inside the view are drawn. The card says nothing about
   the ones left out. The combo and layout page shows every slot
   ([decision 0030](decisions/0030-layout-page-shows-every-slot.md)).

| Layout | Icons | Step 1 box | Left out | View: corner from the screen centre, size |
|---|---|---|---|---|
| C1 (`layouts.json`) | 31, x -500 to 375, y -225 to 125 | 875 x 492 | 0 | -542.5, -320; 960 x 540 (875 + 50 is under 960) |
| Freestyle (`layouts.json`) | 33, x -550 to 375, y -325 to 200 | 933.3 x 525 (height decides) | 0 | -579.2, -339.1; 983.3 x 553.1 |
| 40 icons in a 10 x 4 block at x -250 to 250, y -100 to 100, one more at x -900 and one at x 850 | 42 | 1800 wide | 2: the first step leaves out one (1150 wide, 0.41 of the area), the second the other (500 wide, 0.19) | -480, -270; 960 x 540 |

## Telling slots apart while editing

The owner asked for this on 2026-12-17: the picture and the list of slots are
too far apart to know which slot is which. Drawn in mocks 30, 31, 33 and 37.

| Part | Does |
|---|---|
| Slot names | C1 to C20 for cooldown slots, Q1 to Q20 for quickslots, the same in the picture, the list and every message |
| Numbers on the picture | every slot shows its name while the layout is unlocked, except a quick slot that shows its key; locked, no slot does |
| A slot that is not on the layout | can have a skill too: see "Slots that are not on the layout" |
| Box beside a slot | opens when a slot is dropped, or when a slot is clicked without dragging it, while exactly one slot is selected. Shows its name, its skill, the text of its skill or the key of a quick slot, with "Choose skill" and "Remove". Its name is a button that changes the slot ("Changing the slot of a skill") |
| Same slot marked twice | each selected slot is amber in the picture and in the list |
| Map in the skill window | a small map of the layout with the slot marked, for when the window was opened from the list |

The box opens on the side where it covers the fewest slots, whole inside the
picture.

Also from building it (agent, 2026-12-19):

| Case | What happens |
|---|---|
| A press on a slot's icon or within 8 px of it, measured on the screen at any zoom | takes the slot, not the view. The pointer says so before the press: the move pointer there, the hand only where a drag moves the view. Where two slots' margins overlap, the nearest slot is taken. Owner, 2026-12-19 |
| A press that moves less than 4 px | selects, it does not move the slot |
| Escape | puts back the slots being dragged, or drops the rectangle being drawn and keeps the selection of before it, else takes the selection away |
| Arrow keys | act while the focus is on the layout or on nothing; on another control they do that control's work |
| A skill in two or more cooldown slots | a tag on each of its icons says how many ("2x"), its rows in the list say "Also in slot C17", and a message above the list names the skill and the slots |
| A slot is moved while unlocked | the view stays still; Show every slot fits it again |

Several slots are selected and moved together since
[decision 0095](decisions/0095-several-slots-and-any-slot.md), rows 1 to 7
(screens 211 to 214). Two buttons in the bar, "Move the view" and "Select
slots", choose what a drag over an empty part does. It starts on "Move the
view", and Lock goes back to it and clears the selection. Cmd does the same as
Ctrl and Shift.

| Action | Alone | Holding Ctrl or Shift |
|---|---|---|
| Press a slot | selects only that slot | adds it, or takes it out if it is selected |
| Drag over an empty part, "Move the view" on | moves the view | draws a rectangle and adds its slots |
| Drag over an empty part, "Select slots" on | draws a rectangle and selects only its slots | draws a rectangle and adds its slots |
| Drag a selected slot | moves every selected slot | the same |
| Drag a slot that is not selected | moves only that slot, and selects it | adds it, then moves every selected slot |
| Arrow keys | move every selected slot one grid step | the same |
| Press an empty part, or Escape | clears the selection | Escape clears it, a press does nothing |
| Mouse wheel, or drag with its button | zooms, or moves the view, with either button on | the same |
| Enter or Space on a slot with the focus | selects only that slot | adds it or takes it out. Not Ctrl and Enter: the browser does not press a button with those |

| Detail | Rule |
|---|---|
| What a rectangle takes | every slot whose 50 px square it overlaps, where it is drawn, with the spacing. They are marked while it is drawn, and selected when it is lifted |
| The wheel while a rectangle is drawn | zooms; the rectangle stays on the same part of the layout |
| A second finger | zooms, and drops the rectangle or puts the held slots back |
| Where the slots go | the dragged one on the grid, with Snap to grid on. The others move by the same difference of saved places, so they keep their distances, also off the grid |
| While several are dragged | a dashed outline shows where each was |

Worked example: columns at 20%, C1 saved at `dx` -450 and C2 at -395, 5 px off
a grid line. C1, drawn at -535, is dragged to -502 and saved at -425, two lines
further. C2 is saved at -370, not at the nearest line, -375.

## Skills in a layout of a class with no research

From [decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md),
point 1, and
[decision 0042](decisions/0042-skills-in-a-layout-of-any-class.md), which
the owner accepted on 2026-12-22. Since
[decision 0071](decisions/0071-ninja-from-the-game-files.md) (`proposed`) these are the
rules for every class and spec, Succession Ninja too. The window is the one of
mocks 30 and 33.

| Detail | Rule |
|---|---|
| Which skills the window lists | those the combo builder lists for the class and spec ("Which skills a class and spec has"): one row for each skill of `skill-classes.json`, in the builder's order |
| A row | the skill's name, with its icon, and the slots it is already in: "In slot C16", "In slot Q14, not shown", "In slots C1 and Q14 (not shown)". A skill with no tooltip data ([research-data-files.md](research-data-files.md), "skill-tooltips.json") has its number where the icon would be. The search matches the name |
| What the slot saves | the skill number, as text ([saved-data.md](saved-data.md)). A saved layout with the codes the app once had for Succession Ninja is converted as it is read |
| A cooldown slot | every skill of the class, also one with no cooldown. The game's own window does not list those, but written into the game's files some of them do show (the owner's tests; which ones is `unverified`), so none is left out (owner, 2026-12-28) |
| A quick slot | only the skills whose tooltip says they can go in a quick slot, with "Only skills that work from a quick slot are listed." (`proposed` [decision 0044](decisions/0044-tooltip-data-for-every-class.md), point 10). A skill with no tooltip data is listed too, and the line then says "Choose the skill this slot shows. The app does not know which of these the game allows in a quick slot." So it is until the tooltips are read, and for a class with none |
| A class with no skill in the table | "No skills for this class yet.", and no line about quick slots |
| Until the table is read | "Reading the skills of this class", with no search field and no line about quick slots |
| The table could not be read | in place of the list: "The skills of this class could not be read." with "Check your connection, then try again. If it keeps failing, reload the page." and the button "Try again", which reads it again; while it does, "Reading the skills of this class". The slots keep showing their numbers. A read that failed is not kept, so opening the page again also tries again |
| What a slot shows | the name from `skill-classes.json`, wherever a skill's name shows: the list of slots, the box beside a slot, every message, the windows of a slot and what screen readers hear of the picture. With no name in the table, the number. The picture, the cards and the full screen draw the skill's icon, and the number where a skill has none. The input and the cooldown are the tooltip's (`skill-tooltips.json`: `input`, `cooldown`), none for a skill with no tooltip data |
| What screen readers hear of a slot with no icon | the number that is drawn, after the slot's name: "C1, 2124, Sah Spree of Sonan IV". On a button the name so holds what is drawn on it. Not said again when the number is all there is: "C1, 2124". The same in the list of slots, where such a skill has its number as its name and an empty box beside it, so the number is there once |
| The same skill in two cooldown slots | found by the number: "Sah Spree of Sonan IV is in cooldown slots C1 and C2." The Library's card names it too |
| Step of a combo and slot of a layout | a step lights the first slot that holds the same number |
| Applying such a layout | the number is written as it is ([applying-a-layout.md](applying-a-layout.md), "The number of a skill") |
| When the table is read | for the combo builder, for the page of a combo or a layout, and for the Library when it has a layout with the same skill in two cooldown slots. Never with every page |

Worked example, from `skill-classes.json` read on 2026-12-20. In a layout of
"Ninja, Awakening", searching "black moonlight" finds one row, "Absolute:
Black Moonlight", and choosing it saves `"3121"` in the slot. In a layout of
"Ninja, Succession" the same search finds "Prime: Black Moonlight III" and
saves `"4704"`.

## Screenshots to take

| Screenshot | Shape | Share of Steam PCs (%) | In the app | Why |
|---|---|---|---|---|
| 1920 x 1080 | 16:9 | 51.56 | yes | |
| 2560 x 1440 | 16:9 | 22.92 | yes, to take again | a guild member's name is blurred in it (owner, 2026-12-22) |
| 3840 x 2160 | 16:9 | 5.13 | still to take | until then it gets 2560 x 1440, made bigger |
| 3440 x 1440 | 21:9 | 3.25 | yes | |
| 1366 x 768 | 16:9 | 2.17 | still to take | small laptops; until then it gets 1600 x 900, made smaller |
| 2560 x 1080 | 21:9 | 0.67 | still to take | the other common 21:9; until then it gets 3440 x 1440, made smaller |
| 1600 x 900 | 16:9 | 0.66 | yes, to take again | not in the list of 2026-12-17; the owner took it with the others. A guild member's name is blurred in it (owner, 2026-12-22) |

The list was accepted by the owner on 2026-12-17, who takes them. The owner
took four on 2026-12-18 (EU, Heidel), and they are in the app since
2026-12-22. What they may show is in
[decision 0045](decisions/0045-what-a-screenshot-may-show.md): the game UI
that cannot be hidden, NPC names, the owner's own names, those of the
owner's family characters and the owner's guild name over the owner's own
character; no chat and no other player's name. The six of the first list cover 85.70% of Steam PCs
(`computed` from
[screen-resolutions.md](../docs/research/screen-resolutions.md)); the four
in the app have the resolution of 78.39% (`computed`, the sum of their
shares above). 1280 x 720 (0.21%) is left out. 16:10 screens, such as
2560 x 1600 (5.66%) and 1920 x 1200 (3.09%), get black bars
([decision 0017](decisions/0017-screenshots-per-resolution.md)).

| File | Is |
|---|---|
| `docs/research/ui-layout/screenshots/<width>x<height>.webp` | the screenshot, WebP of quality 60, made from the owner's PNG with ImageMagick. The PNGs are not in the repository |
| `…/<width>x<height>-small.webp` | the copy for the cards, half as wide, quality 80 |

`src/data/appScreenshots.ts` finds them by their names: a new pair of files
is a new screenshot of the app, with no other change. In 2560 x 1440 and
1600 x 900 the name of a guild member beside an NPC is blurred (decision
0045); the owner takes those two again.

## Details that come from the approved mocks

No decision record covers these on its own. They are part of the target and
can still change.

| Detail | Where |
|---|---|
| DPS order and the loops filter show only when browsing combos | Browse |
| The combo page shows the skill being pressed and the next one | under the layout |
| Change combo and Change layout open in a dialog, not a page | combo page |
| Each step also shows how much the DPS changed from the step before | Combo tab |
| Updating cooldown slots starts off | Apply layout |
| A saved item can be renamed, given to other characters or removed | Library |
| The builder checks cooldowns and the 10 s buffs while you build | Combo builder |
| Buff damage bonus on or off, and buffs already up at the start, taken from the research combo builder (`scripts/research/ninja-combo-builder.html`) | Combo builder |
| Grey skills do not count for DPS, and a combo with grey skills cannot be saved | Combo builder |
| The values in [design-standard.md](design-standard.md) | everywhere |
| The import shows each key before and after; a slot with no key on the character ends up with no key | Import my keybinds |
| The import lists every character, whatever its class | Import my keybinds |
| The button is called "Create new", its options "New layout" and "New combo" | Library |
| A new layout from the Library also asks for the class, because no combo says it | Library |
| Its class field offers every class with its specs, as "Ninja, Succession"; the specs of [decision 0005](decisions/0005-saved-ui-designs.md). Owner, 2026-12-19 | New layout |
| New layout creates the empty layout and opens its page unlocked; on a phone, locked, because it has no picture to edit. New combo opens the combo builder with an empty combo ("Combo builder", "Saving and opening"). Owner, 2026-12-19 | Library |
| Edit opens the Save dialog filled in, titled "Edit combo" or "Edit layout", with the button "Save changes". Owner, 2026-12-19 | Library, page of a saved item |
| Remove asks first: "Remove <name>?", with what stays ("Its layouts stay in the Library"), Cancel and Remove. Owner, 2026-12-19 | Library |
| A saved item opens from its picture or its name, at `#/saved/<record id>`: the combo and layout page with the saved content. An unknown id goes to the Library. Owner, 2026-12-19 | Library, combo page |
| The page of a saved item has Edit in place of Save, and "Back to Library", with the filters it had, in place of "Back to Browse". Owner, 2026-12-19 | page of a saved item |
| The Library shows the item changed last first. Its cards show no DPS or duration, as mock 4. Owner, 2026-12-19 | Library |
| A layout with no combo cannot be played; its Combo tab offers to choose a combo | combo page |
| "New layout" also sits where a combo needs a layout. It asks the same as Save, then opens an empty layout unlocked | a combo without a layout, Change layout |
| A new slot takes the lowest free number | Layout tab |
| A slot is removed from the box beside it, or from the dialog that chooses its skill | Layout, Skill of a slot |
| A slot with no skill counts as not used, so it is hidden in game. A card leaves it out of its picture and its count, as it does a slot that is not on the layout | Layout tab, cards |
| A slot with a skill and a place is shown in game when the layout is applied, even if the game had it hidden. One with no place on the layout stays hidden ("Slots that are not on the layout") | Layout tab, Apply layout |
| A layout with duplicates can still be saved; the Library says why it cannot be applied | Layout tab, Library |
| The quickslot choice also writes the keys; without it no key is written | Apply layout |
| A card's miniature and every layout view draw the icons on the screenshot of "The screenshot" below. They draw them on a flat background (Raised) when the user removed the screenshot, and until the choice is read when the app starts. Owner, 2026-12-18, for the flat background; the app has screenshots since 2026-12-22 | Browse, combo page, full screen |
| The screenshot is one choice for the whole app, not one per layout: changing or removing it does so behind every layout, also on the cards. Owner, 2026-12-19 | layout options, Change screenshot |
| Layout changes are not saved as they are made. Lock keeps unsaved changes, and "Save changes" stays. Leaving the page with unsaved changes asks "Discard your changes?", with Cancel and Discard. Owner, 2026-12-19 | layout editing |
| Unlocking a ready-made layout on a ready-made combo's page saves a copy linked to that combo and opens the copy's own page, unlocked. On a saved combo's page, the page stays and its link moves to the copy. Owner, 2026-12-19 | Unlock an unsaved layout |
| Unlocking a ready-made layout always saves a new copy, also when the Library already has one. Agent, 2026-12-19, from the build | Unlock an unsaved layout |
| While the layout is unlocked, or has unsaved changes, the page's main button is "Save changes" in place of Edit; after saving it says "Saved" until the next change. Agent, 2026-12-19, from the build | layout editing |
| A layout page opens locked after a reload or Back. Agent, 2026-12-19, from the build | layout editing |
| Discard is asked for links, the navbar and the browser's Back. On a reload or when the tab is closed the browser asks in its own words. An address typed by hand is not asked about. Agent, 2026-12-19, from the build | layout editing |
| When the browser refuses to save the changes, a "Not saved" message shows above the layout and the changes stay. Agent, 2026-12-19, from the build | layout editing |
| The arrow keys move every selected slot, one grid line for each press ([decision 0035](decisions/0035-arrow-keys-move-a-slot.md), [decision 0095](decisions/0095-several-slots-and-any-slot.md)) | layout editing |
| The layout options have a switch that shows a text on each skill of the picture: what to press for it, or the user's own note. Owner, 2026-12-19 | layout options, layout view |
| While the layout is unlocked, the user can choose which input a skill shows, or write any note in its place; it does not have to be a keybind. The text is set for the skill, not the slot: a skill in two cooldown slots shows the same text in both. Owner, 2026-12-19 | layout editing |
| The text of a skill in a cooldown slot, on the picture and in the list of slots, is the first of these that exists: what the layout sets (its `inputs`), how the skill is pressed in the combo shown (the link's `inputs`), its usual input (the tooltip's, or ours over it: `input` in [research-data-files.md](research-data-files.md), "combos.json"), as if no skill came before it. What the layout sets shows with every combo. An input is drawn short, "S+LMB" and "SFT+E", and saved long; the user's own note is drawn as written ([decision 0051](decisions/0051-full-screen-fills-the-window-and-short-inputs.md), points 2 and 3). Applying the layout with "Show skill inputs in-game" on writes them into the game as drawn (decisions [0052](decisions/0052-apply-writes-short-inputs.md) and [0097](decisions/0097-skill-inputs-are-a-choice.md)) | layout view, Layout tab |
| The switch is "Show skill inputs", under View grid, and on the full screen's bar left of "Show the whole screen". Off at the start, works while locked, not saved. Turning it on sets Rows to 25% when it is lower; turning it off puts Rows back, unless the user changed Rows in between. "Use text" in "Text for <skill>" turns it on the same way ([decision 0046](decisions/0046-whole-screen-view-and-texts-at-every-zoom.md), point 6). Owner, 2026-12-20, mock 53, and 2026-12-22 | layout options, full screen |
| The texts look as close to the game's as they can: one line centred under the icon, in the game's size and place (`docs/research/ui-file/format.md`, "Input guide"), growing and shrinking with the picture. A text is never cut or wrapped; it may cover other texts, and it is under the icons and names of the slots it reaches, as in the game: there the icons of a row cover the texts of the row above. With rows at 25% a text is clear of the next icon; at 20% they touch. Owner, 2026-12-20 and 2026-12-22 | layout view |
| A slot's name is at the bottom centre of its slot, with the texts on or off: the text starts under it, so its own text never covers it. It grows and shrinks with the picture, 12 px on the 50 px slot at UI scale 1.00, and so does the "2x" of a skill in several slots ([decision 0051](decisions/0051-full-screen-fills-the-window-and-short-inputs.md), point 4). Owner asked for the top or the bottom, 2026-12-20; bottom centre: agent | layout view |
| A text is drawn at every zoom, with no smallest size: it shrinks with the picture ([decision 0046](decisions/0046-whole-screen-view-and-texts-at-every-zoom.md), point 5). Screen readers hear it while the switch is on. While a skill is on cooldown its seconds show in place of its text. Owner, 2026-12-20, mock 53, and 2026-12-22 | layout view |
| In the box beside a cooldown slot, the text of its skill is a button with a pencil; pressing either opens "Text for <skill>": Default, every other input the app's files give the skill, or My own note, at most 50 characters (agent; the game's own limit is not known). An empty note is the default. Owner, 2026-12-20 | layout editing |
| The box has the same size for every slot: a text too long for the button is cut there with dots. Owner, 2026-12-20 | layout editing |
| A skill with no text has "No text" on that button; for a slot with no skill the button is not available. Using a text turns the switch on, so the user sees it. Agent, 2026-12-20, from the build | layout editing |
| A quick slot shows its key and never a text ([decision 0037](decisions/0037-quick-slot-keys.md)). A text set for a skill that is now only in quick slots is kept, and shows again in a cooldown slot. The text of a skill is dropped when its last slot is removed or gets another skill. The cards never show texts | layout view, layout editing, cards |
| Every card has the same size, the combos and the layouts each: nothing on it wraps, and a name or class line that is too long is cut with dots. The size follows the width of the window. A layout's numbers say "Cooldown" and "Quick"; screen readers hear "Cooldown slots" and "Quick slots". Owner, 2026-12-25, mocks 137 to 139 | Browse |
| A combo or layout card with no DPS or duration shows the number of skills instead ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)) | Browse |
| A card's class line: "Combo", "Combo with 1 layout", "Combo with N layouts", the same with "Loop"; "Layout for 1 combo", "Layout for N combos", and "Layout" for a layout with no combo | Browse |
| "Order by" is one field (the design standard's Field) offering DPS and Duration. Each option starts with an arrow icon for the order now: down for highest or longest first, up for the other way; screen readers hear it in words ("DPS, highest first"). Choosing the option already chosen turns the order round; choosing the other keeps the direction. It starts on DPS, highest first. Owner, 2026-12-18 | Browse |
| A combo with no DPS or no duration is ordered as if that figure were 0: last with the highest first, first when the order is turned round. Owner, 2026-12-18 | Browse |
| A combo with times and no damage shows its duration and no DPS. A community combo (B1 to B4) has its timings off for now, so it counts as a combo with no times. A combo with damage and no times shows the number of skills on its card; its own page shows its total damage and the share of each skill ([dps-method.md](dps-method.md), "What is shown when data is missing"). Owner, 2026-12-18 | Browse, combo page |
| The Class field is in the page header, under the title line, with what the page holds in quiet text at its right; on a phone both are in the panel of the header, the text under the field. It lists every class of the game with its specs ([classes.md](../docs/research/classes.md)), not only those with content. Owner, 2026-12-26 | Browse, Library |
| The page shows the combos and layouts of that class and spec only. It is in the address (`class=Ninja&spec=Succession`). With none there, the Library shows "All classes", the first choice of its field ([decision 0096](decisions/0096-the-library-shows-all-classes.md)); Browse shows the class either of them showed last in this browser, else "Ninja, Succession". An address with no spec opens the first spec of the class. Agent, 2026-12-26 | Browse, Library |
| A class with nothing on Browse: "No combos for Warrior, Succession yet" (or "loops", "layouts"), then "So far there are only combos for Succession Ninja, Succession Guardian, Succession Drakania and Awakening Agent.". "Clear filters" shows only while Loops only is on, and keeps the class. Mock 12. Agent, 2026-12-26 | Browse |
| A class with nothing saved, while others have something: "Nothing saved for Warrior, Succession yet", "You have saved items for Succession Ninja.", and Go to Browse (mock 159). With nothing saved at all: mock 14. Agent, 2026-12-26 | Library |
| The Character field lists the characters of the class shown, or of every class with "All classes". A class the character is not of sets it back to "All characters"; one it is of, and "All classes", keep it. "Clear filters" keeps the class. Agent, 2026-12-26 | Library |
| Every Class field has the search field of the design standard's Field ("Search classes") and the class's icon before each name ([classes.md](../docs/research/classes.md), "Class icons"). Only the Library has "All classes" ([decision 0069](decisions/0069-one-class-at-a-time.md), [decision 0096](decisions/0096-the-library-shows-all-classes.md)). Owner, 2026-12-22, mocks 76 and 77 | Browse, Library, Skills, Characters, New layout, combo builder |
| The Browse filters are kept in the address, so Back and a reload keep them ([decision 0029](decisions/0029-react-router-with-hash-addresses.md)) | Browse |
| The page's addresses: `#/combo/ninja-succession/C1` for a combo, `#/layout/ninja-succession:c1` for a layout; `?tab=layout` keeps the tab, so Back and a reload keep it. An unknown combo or layout goes to Browse. Owner, 2026-12-18 | combo page |
| A combo's page starts with the layout on its card, a layout's page with the combo of its first link ([saved-data.md](saved-data.md), "Which link comes first"; in `layouts.json`, the order of the file). Picking another is Change layout or Change combo. Owner, 2026-12-18 | combo page |
| A layout's page has the layout's name as its title and the card's class line ("Layout for 1 combo"); a combo's page has the combo's name. Owner, 2026-12-18 | combo page |
| The paragraph under the figures is the combo's `about` ([research-data-files.md](research-data-files.md)); with none, no paragraph. Owner, 2026-12-18 | Combo tab |
| A combo with no times cannot be played: the play controls are "not available" and the bar says "No timings for this combo yet". Now and Next show the first two skills. Owner, 2026-12-18 | combo page |
| The Rows and Columns steppers go from 0% to 100%, in steps of 5%. Owner, 2026-12-18 | combo page |
| Play speeds 0.25x, 0.5x and 1x; it starts on 1x. Owner, 2026-12-18 | combo page, full screen |
| View grid changes only what is shown. Snap to grid starts on and is "not available" while the layout is locked; Remove the screenshot is "not available" while there is none. Owner, 2026-12-18 | layout options |
| Zoom and move have two buttons and no other control ([decision 0030](decisions/0030-layout-page-shows-every-slot.md), [decision 0046](decisions/0046-whole-screen-view-and-texts-at-every-zoom.md)). Dragging the background moves the view; the scroll wheel over the layout zooms; on a phone, the usual two-finger gesture zooms. While the layout is unlocked, a press very near a slot drags the slot instead of the view: 8 px, to prevent misclicks when moving slots. Two buttons, in the bar under the layout and on the full screen: "Show the whole screen" shows the whole screenshot, centred (with no screenshot, the user's screen), and "Show every slot" the smallest view with every slot. The page opens showing every slot. The full screen opens on the whole screen on a computer, and showing every slot on a phone, also held sideways; a layout from the game opens showing every slot ("Layouts from the game"); it has its own view, set each time it opens, so zooming there does not change the page's view. Owner, 2026-12-18 and 2026-12-22 | layout view, full screen |
| Full screen is a view over the whole window inside the app, closed with Close or Escape, not the browser's full screen mode. The layout takes all the room above the bar, whatever its shape, with no scroll ([decision 0051](decisions/0051-full-screen-fills-the-window-and-short-inputs.md), point 1). Owner, 2026-12-18 and 2026-12-23 | full screen |
| "Open in combo builder" shows where the page has a combo, on a combo's page and on a layout's: a layout with no combo has no such button, as mock 36 | combo page |
| A combo with a time for some of its skills says so under its figures: "2 skills have no timings. They add no time and no damage." ([dps-method.md](dps-method.md), "What is shown when data is missing") | Combo tab |
| A combo or a layout shows each skill by its name in `skill-classes.json`, which is loaded only when it is needed ("Skills in a layout of a class with no research", "When the table is read"). Until it is loaded, and for a number it does not have, the number shows ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)). The rest is in "Skills in a layout of a class with no research" | page of a saved item |
| A loop saved from the combo builder is scored as any loop of our own ([dps-method.md](dps-method.md), "Window"), so its page, and its card in Change combo, show its DPS and duration. B3 and B4 keep their timings off | combo page, Change combo |
| The number on a used icon is its cooldown's seconds left, rounded up. It counts from the start of the use, so the skill being pressed shows it too, with its ring (owner, 2026-12-31). Every slot that holds the skill shows it, also those the combo has not used; the ring is only on the slot that is pressed (owner, 2026-12-31). A use on cooldown leaves it as it is, and a cooldown that another skill starts or cuts follows [dps-method.md](dps-method.md): that of Stub Arrow shows from the last arrow. Mock 2 at 2.40 s: Beheading the Dead started at 0.00 s with a 10 s cooldown, 7.60 s left, shows 8; Shuriken Malice started at 0.24 s with 4 s, 1.84 s left, shows 2 | layout view |
| The change after each step's "Combo DPS so far" is `so_far(n) / so_far(n − 1) − 1`, one decimal, with its sign; step 1 has none. C1, step 2: 111,413 / 147,230 − 1 = −24.3% ([dps-method.md](dps-method.md), "Worked examples") | Combo tab |
| The Press column, and "press" beside Now, take the link's `inputs` first, then its usual input, as above; `quick slot` is shown as "Quick slot". A note set in the layout never shows there | Combo tab, under the layout |
| The slot a step lights comes from the link's `steps`. With none, or when that slot is not on the layout, it is the first slot of the layout that holds the skill or the skill it is a part of (`BH1` is in the slot of `BH`). A step with no slot lights nothing | layout view |
| A skill with no tooltip data shows its name only, with no input or cooldown ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)) | Layout tab |
| A combo's page has the class line with no count of layouts ("Ninja, Succession. Combo"), as mock 2 | combo page |
| The current step (amber icon, amber bar, marked row) is shown once playing has started: while playing, or after the position moved past 0 s. Now and Next always show. Agent, 2026-12-18, from the build | combo page, full screen |
| The bar under a combo with no layout has only the play controls; a layout with no combo, only the layout's. Agent, 2026-12-18, from the build. The buttons at the right end of the bar do not move when the layout is unlocked or locked. Owner, 2026-12-23 | combo page |
| Speed is the design standard's Field; Rows and Columns are steppers with their label on top, as a field, not beside it as in mock 2. Agent, 2026-12-18, from the build | combo page |
| The view buttons are icon buttons, "Show the whole screen" (arrows out) then "Show every slot" (arrows in), left of Unlock, and left of Close on the full screen. "+N outside" sits in the layout view's top right corner. A view is at most 7680 px and at least 240 px of the screen wide. Agent, 2026-12-18, from the build | layout view, full screen |
| The damage chart shows only when every step has a time and damage. With damage and no DPS, the steps table shows each step's share instead of the DPS so far, and the total is labelled "Total damage, without buffs" ([dps-method.md](dps-method.md)). Agent, 2026-12-18, from the build | Combo tab |
| Back to Browse opens Browse with the filters it had last in this browser tab; a combo's address does not carry them. Agent, 2026-12-18, from the build | combo page |
| A class has the specs Succession and Awakening, except Archer, Scholar, Deadeye, Wukong and Seraph (Ascension) and Shai (Talent, which decision 0005 does not name), from [classes.md](../docs/research/classes.md). The Class field of New layout starts on the class and spec the Library shows, or with all classes on the one shown last. Agent, 2026-12-19, from the build | New layout |
| With no character of the item's class to pick, the Save, Edit and New layout dialogs leave the question about characters out. With no character that has a record, the Library's Character field offers "All characters" only ("Characters" below). Agent, 2026-12-19, from the build | Save, Library |
| The Library's address is `#/library?class=Ninja&spec=Succession&show=combos&character=<id>`, with only the filters that differ from All. Agent, 2026-12-19, from the build | Library |
| "Apply layout" opens the Apply layout dialog for the item's layout; for a combo, the layout on its card. A combo with no layout says "No layout to apply" at the same width, "not available". The rest is in "Applying a layout" below | Library |
| Remove says "Its layouts stay in the Library" ("Its combos" for a layout) when the item is linked to a saved one, else "Nothing else is removed". Agent, 2026-12-19, from the build | Library |
| A change the browser refuses keeps its dialog open with "Not saved" and why: no room left, storage turned off, the item removed in another tab, or a newer version of the app saved it: "A newer version of the app saved this. Reload the page, then try again." ([decision 0098](decisions/0098-version-2-of-saved-items.md), point 12). Agent, 2026-12-19, from the build | Save, Edit, New layout, Remove |
| Saved entries that cannot be read are kept, and the Library says how many: "1 saved item could not be read." Agent, 2026-12-19, from the build | Library |
| On a phone the Library's cards are arranged as on Browse (mock 15). Agent, 2026-12-19, from the build | Library |

## Combo builder

Decided by the owner, 2026-12-21
([decision 0039](decisions/0039-how-the-combo-builder-checks-a-combo.md)),
with [decision 0016](decisions/0016-combo-builder-editing.md) and
[decision 0040](decisions/0040-undo-and-reset-in-the-combo-builder.md).
Mocks 5, 20 to 22 and 60 to 68; where they differ, 60 to 68 win. Where a combo breaks, and what a step with no data counts:
[dps-method.md](dps-method.md), "Where a combo breaks" and "What is shown
when data is missing".

### The class

| Rule | Detail |
|---|---|
| Class field | every class with its specs, as "Ninja, Succession", the same as in New layout. It starts on "Ninja, Succession". A combo opened from its page sets it |
| Changing the class | empties the combo, after "Replace the combo you are building?" when it has changes that are not saved |
| A class with a `game-skills.json` (every class and spec) | the whole page: figures, Checks, Buffs and "Allow waits", from the game's files ([dps-method.md](dps-method.md), "A class from the game's files"; decisions 0049 and 0057, `proposed`). The file of that class and spec is fetched when the builder shows it |
| A class whose `game-skills.json` is not fetched yet or could not be | the same page, with less on it: the number of skills only. Buffs, Checks, "Allow waits" and the row "Timeline" stay, so changing the class does not make them come and go; Buffs has nothing to tick, and Checks only counts the skills ("3 skills have no timings. They add no time and no damage."), or says "Nothing to check yet" for an empty combo ([decision 0063](decisions/0063-builder-side-column-stays.md)). Loop still works: it only says what kind of combo it is. Nothing says that a fetch failed; the next page that needs the file fetches again |
| A combo with skills and a time for none of them | the number of skills only, with Buffs, Checks, "Allow waits" and the row "Timeline" as in any combo (decision 0063) |

### Changing a combo

The combo being built is a list of steps, each a skill and whether a wait
comes before it. A string is added as its skills; it is not kept as a string.

| Change | Result |
|---|---|
| Add a string or a skill | at the end |
| Drag a skill, or press the left or right arrow key on the selected one | the skill moves to where it is dropped, or one place. A wait before it does not move with it. On a touch screen only the selected skill is dragged; a swipe over another one scrolls ([decision 0075](decisions/0075-changing-the-selected-skill.md)) |
| Clone | a copy of the selected skill right after it, with the same number of hits when the skill after it allows that, without the wait before it. The copy is then the selected one |
| Remove a skill | the wait before it goes too |
| Remove a wait | only that wait |
| Turn "Allow waits" off | every wait goes |
| Reset combo | every step and every wait goes; class, Loop, Allow waits, the buffs and the combo it was opened from stay: the user is still changing that combo. No question: Undo takes it back. "Not available" while the combo is empty |
| Choose Hits in the bar of the selected skill, or drag the skill in the Timeline | it lands fewer or more of its hits before the next one (see "Timeline"); what comes after it starts sooner or later |
| Undo | takes back the last change of this table, or turning Loop or Allow waits on or off, one per press. "Not available" when nothing is left to take back. No Redo. Kept while the page is open, not after a reload; a class change empties it |

After each change except "Remove a wait", with "Allow waits" on: a wait is
written before every step that a wait fixes, from the first step to the
last, and a wait of 0 s that no longer fixes anything is taken away. A loop
can need waits only because a later pass is faster than the first, its buffs
being up already: those are written one after the other, and only when the
loop then starts again on every pass
([decision 0074](decisions/0074-generated-loops.md), point 4). After
"Remove a wait" nothing is added, so the combo turns grey there until the
next change.

The messages under the combo are those of mocks 21 and 63. Only the first
break is named. After a wait is written: "A wait was added before step 4.
The skill you picked was still on cooldown for 1.4 seconds." A loop's wait
back to the start is written on its first skill that has a time (step 1,
unless the combo starts with skills with no timings): "A wait was added
before the loop starts again.", with the same second sentence; that skill,
selected, then says "Takes 0.17 s. Waits 6.8 s for the restart" (mock 61; the
seconds are those of the default parameters).
The first skill says it though the strip draws the wait at the end: the
owner agreed on 2026-12-22.

What the bar says of the selected skill. Every time comes from the DPS
method:

| The skill | Text |
|---|---|
| counted | "Takes 0.62 s", and when the next skill cuts it short, "Takes 0.62 s, cut short by Ghost Claw (0.96 s in full)". "In full" is its time as the last skill of a combo (dps-method.md, "Which time a use takes") |
| the last one of a loop that starts again | cut short by the loop's first skill, in the same words. Shuriken Malice at the end of a loop that Evasive Shuriken Malice starts: "Takes 0.05 s, cut short by Evasive Shuriken Malice (0.30 s in full)" (3 frames in place of 18, `computed`). Not when a wait back to the start comes first: it then plays in full. Not when the loop cannot start again: it is then scored as one pass |
| before a wait | never "cut short": it plays in full before the wait |
| grey | the same, with the time it would take where it stands: "Takes 0.19 s" (mock 21). "Not counted." when it has no such time, as a skill that cannot be the last one |
| no time | "No timings. It adds no time and no damage." |
| any | the text of the rows above when the class has its times from the game's files; until they are fetched, "No timings for this class yet. It adds no time and no damage." Then, when the skill has tooltip data, what its tooltip says, each part as printed, ended with a full stop when it has no end of its own: "Cooldown 20 s.", its damage lines, its protections, its effects, its PvP lines (`proposed` [decision 0044](decisions/0044-tooltip-data-for-every-class.md), point 9). Flash Bondage of Ninja Awakening (S04, read 2026-12-21): "… Cooldown 20 s. Attack damage 1794% x2. Invincible while concealed after Grapple …" |
| holds a loop's wait back to the start | ". Waits 6.8 s for the restart" after its text |

The bar also has, at its left ([decision 0075](decisions/0075-changing-the-selected-skill.md)):

| Part | Detail |
|---|---|
| Hits | a field with the number the skill lands, "2 of 4". Its list has the numbers the Timeline offers for the skill, those of its key held or pressed once more included, fewest first, each with the time the skill then takes, "0.44 s". With only one number, as for the last skill or one before a wait, the field is "not available". A dash when the skill has no hits or its file does not say when they land |
| Clone, Remove | "not available" with nothing selected |

While a skill is dragged, the bar shows that skill, selected or not, and
Remove reads "Drop here to remove" (mock 20).

The first row of Checks, "timing", is there only when the combo breaks
([decision 0063](decisions/0063-builder-side-column-stays.md)):

| The combo | Text |
|---|---|
| does not break, or has no skill with a time | no row |
| breaks on a cooldown | "Shadow Slash is used again before it is ready." (mock 21) |
| breaks on another check | the words of the break (dps-method.md, "Where a combo breaks") with a full stop: "Fox Claw cannot follow Shuriken Malice." |

A row "Problem: skills" is there for each choice of which the combo has two or more
skills, with a time or not
([decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md)):
"Dominion Slash and Prophecy Blade cannot be learned together. Use only one of
them." No skill turns grey, and the combo can be saved.

"3 of 10 Skills counted" takes the steps counted from the DPS method: a
skill with no time is not one of them.

| Part | Detail |
|---|---|
| Header | Undo, Reset combo, Save combo; the Class field under the title, its label beside it. On a phone one panel: Class, then Undo and Reset combo side by side, then Save combo (mock 68) |
| Save combo "not available" | while the combo is empty, has grey skills, or is a loop that cannot start again. No reason on the screen; screen readers hear it as the button's description: "Add a skill first.", "Some skills are not counted.", "The loop cannot start again." |
| Search | "Search strings and skills"; "Search skills" for a class with no strings. A list with no match says "None has that name." |
| Changing the class | "Replace the combo you are building?", "Changing the class to Kunoichi, Awakening empties it. Undo cannot bring it back.", Cancel and Change class |
| "No skills yet" | the box of an empty combo is as high as one row of icons, so adding the first skill moves nothing (decision 0063). The panel of the figures keeps the room of the line under them, and on a phone of the first row of icons |
| The combo's icons | in columns of one icon's width, spread with the space between them; a short last row lines up with the rows above; a wait is an item of its own |
| A loop's wait back to the start | drawn after the last skill, before "Repeat": in the interface it goes at the end (owner, 2026-12-22). Where the code and the saved `seq` keep it is free, the owner said the same day; they keep it as `~` on the first skill, as `combos.json` does, or on the first skill with a time when the combo starts with skills that have none. Decision 0040, point 8, says "on the first skill"; the two differ only for such a combo |
| Side column | Buffs, then Checks under it |

### The lists

| List | Holds |
|---|---|
| Strings | every entry of the class's `combos.json` with `kind` `string`, in the file's order. No list for a class without the file |
| Single skills | every skill of the class and spec (below). One with no time says "No timings" in place of its time, and can always be added |

A row has its icons, its name, one line under it, and its time. The line is
the reason it cannot be added ("Shadow Slash: ready in 2.5 s", "Fox Claw
cannot follow Shuriken Malice", "Only works as the first skill"); with waits
on, a skill on cooldown says "Adds a wait of 0.9 s" and can be added. Else
"4 skills" for a string, or the input for a skill, with "Faster after
Shuriken Malice" when it is. A string is refused for the first of its skills
that breaks. Rows that cannot be added stay in their place. Search matches
the name of a string and the names of its skills.

| Row | Time shown | Example |
|---|---|---|
| A single skill | its "anything else" time; with none, the shortest time it has before any follower | Shuriken Flight 42 frames, 0.70 s. Heart Aiming 11, 0.18 s |
| A single skill of a class from the game's files | from standing (start `a`), the shortest time to a way out into another skill; with no way out, to its end. At attack speed +20% and the class's always-on passives. Never "Faster after" | Absolute: Hourglass of Death (Hashashin Succession, +27%) 2.18 s |
| A single skill that cuts the last skill of the combo short | its time, less what the last skill loses; the usual time is shown struck through | Evasive Malice after Malice: 30 − (18 − 3) = 15 frames, 0.25 s, usual 0.50 s |
| A string | the times of its skills joined, the last one at its "anything else" time | Reposition chain: 20 + 57 + 38 + 15 = 130 frames, 2.17 s |

Every time is frames / 60 (`computed`, dps-method.md): the time at
+55% attack speed, the speed of our times; +20% and the class's always-on
passives for a class from the game's files. A row does not follow the attack
speed the combo has where the skill would go; the selected step's "Takes"
does.

### Suggestions

What to add next, on the Combo tab, between the combo and the lists. What is
suggested, the styles and the excluded skills are in
[decision 0064](decisions/0064-suggestions-and-the-combo-generator.md). Mocks
144 to 146 and 152, approved by the owner on 2026-12-26. Built; the mocks stay
until the owner accepts the build.

| Part | Detail |
|---|---|
| Rows | up to 5. First the best over the next 4 s, or the rest of the sequence the user began; then the best right now, the one that renews the buff that ends first, and the next best. One that is two of these is there once, with both labels: "Best over the next 4 s, and best right now" |
| A row | its icons and name; in bold why it is there; then facts of the score: "Renews the DP debuff and Melee AP +20", "Adds a wait of 1.4 s". With none of these, its input, or "4 skills" for a string. Then the icons of what follows |
| An empty combo | the same rows, for what to start with: "Start with" in place of "Add next", "Best over the first 4 s" in place of "Best over the next 4 s" ([decision 0068](decisions/0068-suggestions-to-start-a-combo.md)) |
| "Sequence" and "DPS" | how much longer the whole sequence makes the combo; the DPS of the combo at the end of the 4 s when the sequence is followed. On a phone only the DPS |
| A press on a row | adds that skill or string only. The rest of its sequence is then first, "Next in the sequence you started", while its skills are added in order, from any list. Another change, or Undo, ends it |
| Details of a row | each skill with its input and time, what the sequence adds, the DPS the combo then has (the figures the panel shows once it is added), "Add Fatal Blow", "Add all 4" (one change: one Undo takes it back) and "Do not suggest again" |
| Opening the details | the pointer resting on the row but not on the button at its end, or a press of that button. Open already, they stay while the pointer crosses the button. Escape, a press outside, or the pointer or the focus leaving closes them; opened with the button, the pointer leaving does not. With no room at the right of the row, as on a phone, only the button opens them, under the row |
| On a phone | the button at the end of a row is 56 px wide, its icon still 16, and the DPS is in one place in every row, at the right and at mid height |
| Skills that cannot be learned together | a skill, string or sequence with one that the combo excludes is not listed at all, neither here nor under the excluded skills ([decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md)). The same for one that a pick of the Generator tab leaves out |
| Excluded skills | "1 excluded skill would be here" opens a list with the cooldown and DPS of each, "Add" and "Suggest again". No line when there is none. "Do not suggest again" on a string excludes that string, not its skills (agent, 2026-12-26) |
| Height | the same with rows, while it works, and with a message in their place, so the lists under it stay in place ([decision 0063](decisions/0063-builder-side-column-stays.md), point 4). A box with a message is as high as the rows, where mock 146 has a lower one (agent, 2026-12-26) |
| While it works | "Best right now" is there at once, in the second place; the first says "Looking 4 s ahead" |
| Closed | "Up to 5 skills or strings to add next". It stays closed for every class |
| Class from the game's files | "The times of this class are estimates from the game's files, so the order may be wrong." |

| No rows because | Text |
|---|---|
| the combo is empty, and every skill with a time is excluded | "No skill to start with", "Every skill with a time is excluded." |
| Loop is on | "Not available with Loop on", "A loop ends where it starts, and suggestions do not plan for that. Turn Loop off to see them." |
| a skill is grey | "Fix the grey skills first", "Suggestions need the time at which the combo ends." |
| two of its skills cannot be learned together | "Fix the skills of the combo first", then what Checks says: "Ghost Slash and Ghost Claw cannot be learned together. Use only one of them." ([decision 0068](decisions/0068-suggestions-to-start-a-combo.md)) |
| nothing can follow | "No skill can follow Ghost Claw now", "Everything is on cooldown or excluded. Turn on Allow waits to see what comes next."; the last sentence only while it is off |
| the class has no times | "No suggestions for this class yet", "Its skills have no times, so the app cannot tell what comes next." While its files are on their way: "Loading the skills of Kunoichi, Awakening" |
| the search failed | "The suggestions could not be worked out", "Change the combo, or reload the page, to try again." |

### Generator

The third tab of the combo builder: up to 3 whole combos or loops from a few
settings. How they are searched, the styles and the ends are in
[decision 0064](decisions/0064-suggestions-and-the-combo-generator.md), loops in
[0074](decisions/0074-generated-loops.md); the skills to learn in
[0066](decisions/0066-skills-that-cannot-be-learned-together.md). Mocks 147 to
151, 153 to 158 and 163 to 165, approved by the owner on 2026-12-26, and 169 to
174 for loops, approved on 2026-12-27, and 179 to 182 for learned skills that change others, approved on 2026-12-28. Built; the mocks stay
until the owner accepts the build. The stats are those of the Stats dialog, buffs and "Allow waits" those of
the Combo tab: they are not asked again.

| Part | Detail |
|---|---|
| Settings | one bar: Style (the same value as on the Combo tab; some classes have [an exception in one style](class-mechanics.md#exceptions-that-hold-in-one-style-only)), Start from, End the combo with its value beside it, and "Choose skills" with "2 excluded, 1 of 3 picked" under it |
| Start from | "Nothing", or "Combo in the builder", whose steps stay as they are. It can be a loop too, whatever its own Loop switch says: a combo that ends begins without its wait back to the start. The second cannot be chosen while the combo is empty ("It is empty") or has grey skills ("It has grey skills") |
| End the combo | "After a time" (30 s at most), "At a total damage" or "When a monster dies". The last two need the AP ("Set your AP in Stats"). The monsters are those of the zone chosen in Stats with a measured HP ([`monster-hp.json`](research-data-files.md)). Those that always come together are one choice, "Whole pack", the first of the list; bosses and others are apart, after it ([decision 0077](decisions/0077-whole-pack-in-the-generator.md); mock 149 is from before it). The combo ends once its damage reaches that HP, the toughest monster's or the average of a pack, plus 10%, and the help says so: "Nymphamare Castle. HP of the toughest plus 10%: about 2.64 million. From videos." With no measured HP, or in a zone whose blessing the app does not count, the choice says why it is not there |
| A choice that cannot be used now | the first choice is used in its place, and the user's own is kept for when it can be (agent, 2026-12-26) |
| Loop | a switch under the settings, off at first: loops are made. "The last skill leads back into the first." It is the generator's own, not the Loop switch of the Combo tab. While it is on, "End the combo" is "After a time", the other two say "A loop has no end", and the value is the longest pass, 40 s at most and 40 s at first: "The longest pass, waits included: at most 40 s." It is kept apart from the time of a combo, and the user's own end comes back when Loop is turned off |
| A result that is a loop | is called a loop ("3 loops", "Loop 1"). Its figures are those the builder shows with Loop on: DPS of the repeating pass, then of the first pass, duration of the repeating pass, damage of one pass, skills a second, attack speed. The line under its icons also says how it waits: "Starts again without a wait.", "Waits 0.48 s before it starts again." or "Waits 0.60 s in all, 0.48 s of it before it starts again." |
| Skills left early | a combo may leave a skill after some of its hits ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)); the step keeps that number in the builder until the skill after it does not allow it. Suggestions do the same |
| Cancels before the first hit | a switch beside Loop, under it on a phone, off at first: combos may use a skill only for its buff and leave it with 0 hits ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md), point 4). "Uses a skill only for its buff and leaves it at once. Hard to time in the game." It counts for the suggestions too. In Low APM it is off and cannot be used, "Low APM never uses them.", and the user's choice is kept for the other styles. Where a skill can only be left before its first hit, a combo may hold it so with the switch off too |
| Messages | one place, always of the same height: what to expect, progress with Cancel, what was found, or what is wrong. The focus goes there when Generate combo or Cancel is pressed. On a phone it is under the button, with "See the combos" once there are some; the page never scrolls by itself |
| Every result says | "The times are estimates, so a combo may not work in game as shown.", in one message with the DPS of the best one: every class has times from the game's files (agent, 2026-12-26: mock 151 has it apart) |
| Results | three places of one size, there before the first search. Each has its figures, icons in order (one line, three on a phone, two for a loop; the rest is "+34"), the skills to learn, "Details" and "Use this combo". For Flow sequences and Low APM also about how much DPS it gives up against Most damage |
| While it searches | the combos of the search before stay, dimmed, and cannot be pressed. The search goes on while another tab is open; leaving the builder or changing the class stops it |
| Use this combo | puts its skills and waits in the builder, and turns the Loop switch of the Combo tab on for a loop and off for a combo; one Undo brings back the old skills and the old switch, so it asks nothing. The button is then "In the builder" while the builder has exactly those steps and that switch |
| Figures of the results | those the builder would show now. When the parameters or buffs changed since the search, the message says that other combos may be better now (agent, 2026-12-26) |
| Details | a window with the figures, the skills to learn, and every skill in order with its time and, when it is left early, its hits ("Shadow Slash, first hit"). A wait has a row of its own; the wait back to the start of a loop is the last, "Wait, then start again" |
| Choose skills | a window that keeps its height. "Learn one of each": both skills of each choice side by side; a press picks one, a press on the picked one takes the pick back, "Clear picks" takes back all. "Excluded": the cooldown option, a search field, and each skill with a time, with a tick. A pick locks the other skill there. A skill that is ticked keeps its place until the window is opened again. On a phone the two are tabs of the window |
| A learned skill that changes others | a skill that no combo uses, such as Agent's rounds, says what it changes: "Changes 4 skills: monster DP −25 for 10 s". One that is a form is in the first group, "Form", "The combo starts in it". A pick counts in the Combo tab too, and the window says so. With no pick the better one for each combo counts, here, in the builder, on cards and on pages; the window "Details" lists it with the skills to learn. A form with no pick is the one the skills of the combo need |
| Save combo | an outlined button on this tab, of the same width: the main one is "Generate combo" |
| Height | that of the page, the settings and the results is the same before, during and after a search ([decision 0063](decisions/0063-builder-side-column-stays.md)) |

| No combos because | Text |
|---|---|
| the class has no times | "No combos for this class yet.", "Its skills have no times, so the app cannot tell what comes next." While its files are on their way: "Loading the skills of Kunoichi, Awakening." |
| nothing is typed as the end | "Type a time.", "A generated combo lasts 30 s at most."; with Loop on "A pass of a loop lasts 40 s at most." |
| none ends the way asked | the nearest one is shown, with what stopped it and what to change; never for a loop |
| no loop, with Allow waits off | "No loop without waits found.", "Turn on Allow waits on the Combo tab, or exclude fewer skills." From the combo in the builder the end of this and of the next two is "or start from nothing." |
| no loop, with Flow sequences | "No loop without waits found.", "Flow sequences never waits. Choose another style, or exclude fewer skills." |
| no loop, with waits allowed | "No loop within 20 s found.", "Set a longer time, or exclude fewer skills." At 40 s only "Exclude fewer skills." or "Start from nothing." |
| the combo in the builder is longer than the longest pass | "Your combo already lasts 12.4 s.", "Set a longer time, or start from nothing." |
| the search failed | "The search stopped before it finished.", "Generate the combo again. Your settings are still here." |

### Which skills a class and spec has

| The class has | Skills | A step is saved as |
|---|---|---|
| every class and spec | from `skill-classes.json`, one row for each skill, below. By name, with the icon and the input of its tooltip when the class has a `skill-tooltips.json` ([research-data-files.md](research-data-files.md)); with no icon otherwise. A skill that `ignored` of the class's `game-skills.json` names is not listed: the skill the game uses in its place (`use`) is, once (Hashashin Succession: Absolute: Hourglass of Death, 5493, for the removed 7152). A skill with `part_of` in that file is not listed: the game plays it by itself with another one (Musa's Carver: Typhoon). A listed skill with no entry or no start in that file says "No timings" | its skill number, as text ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md), point 3) |

A skill is one name without its rank number and without `Prime:`,
`Succession:` or `Absolute:` in front. Its row is the first version that
exists, at its highest rank
([decision 0006](decisions/0006-max-level-skills.md)):

| The combo's spec | Main weapon skills | Awakening skills |
|---|---|---|
| Succession | Prime (`Prime:` or `Succession:`), else Absolute, else base | not listed |
| Awakening | Absolute, else base. Never Prime | the highest rank |
| Ascension, Talent | as Awakening | none exist |

Which skill a version belongs to is in the table (`top`, `base`, `replaced`), from the game's files
([decision 0089](decisions/0089-one-number-for-a-succession-skill.md)):

| A skill | Its row |
|---|---|
| with a "Succession: ..." version that starts nothing itself | the number and the name of the base, for every spec: 2490 Flow: Savage Fang, never 5368. In Succession its tooltip is that of 5368 |
| whose name only ends like that of an Absolute or a Prime | a row of its own: Ultimate: Whirlwind Cut (1520) beside Prime: Whirlwind Cut (4185) |
| with a passive of its name | both have a row: Wrath of Vedir (2758) and Succession: Wrath of Vedir (4780) |
| that another skill replaces in that spec (`replaced`), under any name | none: the other one stands for it. The Witch's Absolute: Blizzard (3139) has a row in Awakening, and in Succession only Prime: Blizzard: Domain (4949) ([decision 0092](decisions/0092-replaced-skills-are-not-listed.md)) |
| that the Witch and the Wizard have under a number each | the class's own: Prime: Voltaic Pulse is 4964 for the Witch, 4963 for the Wizard |

Skills whose name starts with `Black Spirit:` are left out. A Prime with no
base is a skill of its own, for Succession only. A version whose base is an Awakening skill
(Warrior's Prime: Solar Flare) is listed for Succession, and its base for
Awakening. Worked example, Ninja, from `skill-classes.json` read on
2026-12-20: Black Moonlight is 4704 (Prime: Black Moonlight III) for
Succession and 3121 (Absolute: Black Moonlight) for Awakening; Ninja Step is
1684 for both.

### Loops and buffs

| Rule | Detail |
|---|---|
| Loop on | the last skill must be allowed before the first, and every cooldown met on every pass. With waits allowed, a wait back to the start is written on the first step that has a time, and one before each step that a later pass reaches too soon |
| A loop that breaks at its restart | no skill turns grey. Checks says "Problem: loop" with the reason (a loop that can start again has no row, decision 0063); the figures are those of one pass; it cannot be saved while Loop is on |
| "Already up when the combo starts" | "not available" while Loop is on |
| "Buff damage bonus", "Already up" | kept with the combo being built, not saved with the combo. Cards and pages show the bonus on and nothing up |
| "Buff damage bonus" off | no buff gives damage; attack speed still makes skills shorter ([dps-method.md](dps-method.md), "Buffs") |
| A row of "Already up" | one row for each buff the skills of the combo apply, named by what it gives ("All AP +20"; two that give the same for another length say it, "All AP +20 (30 s)"). An empty combo has no row |

Checks has one row for each effect that skills of the combo with a time
apply, met or not. An empty combo has no row to show, and says "Nothing to check yet", "Add a
skill to see its timing and buffs." A row gives the longest time
between two skills that apply it, counting the time from the start with the
seconds left, and for a loop the time round the restart.

| State | When | Words |
|---|---|---|
| OK | at most the effect's `seconds` | "Longest time without renewing it: 4.4 s. It lasts 10 s." |
| Problem | longer | the same line; the row says "Problem" |
| Problem | never applied, and not up at the start | "Never applied." |

A buff that drops does not turn skills grey and does not stop Save. Checks
also counts the skills with no timings.

Checks has these rows too, before the effects:

| Row | When | Words |
|---|---|---|
| "Problem: timing", for a form | a skill that the form does not have | "Sundering Roar IV needs Dragonblood. Legacy leads into it." |
| "Lower damage" | a skill does less than it could: one row for each skill and reason, with its steps. Not for a skill of the other form or with the other ammo, which is another way to play | "Step 4, Prime: Wheel of Wrath does 13,472%, not 29,020%: Spirit is not up." "Step 3, Prime: Roaring Tiger does its normal damage: 2 of 3 Martial Spirit Shards." "Step 6, Shock Relay does 60% of its damage: it is used on cooldown." |
| "Learned skills" | a learned skill that changes others counts, or is the form the combo starts in | picked: "Counts Piercing Round, your pick in Skills of the generator.", "The combo starts in Sacramentum, your pick in Skills of the generator." Not picked: "Counts Piercing Round, the better one for this combo. Explosive Round does 1.6% less.", or "Piercing Round and Explosive Round do the same for this combo." |

For a class from the game's files Checks has three more rows, after the
effects, with no "OK" or "Problem":

| Row | When | Words |
|---|---|---|
| "Estimated times" | once a skill of the combo has a time | "Times are estimates from the game's files, at attack speed +44%." The speed is that of the figures shown: "Used" of Stats, here 27% from the level and the default ticks, Hashashin's 7% and the add-on that is always on ([dps-method.md](dps-method.md)) |
| "Not counted" | a skill of the combo does something we know of but cannot count: `left_out` of [`class-mechanics.json`](research-data-files.md#class-mechanicsjson) | "Storm clouds. It is not known how many hits of a storm cloud land on one enemy, so none is counted." |
| "Pairs not sure" | a counted skill leaves into the next one by a way with `unsure` | "1 pair is not sure." or "3 pairs are not sure." |

The page of a combo and the cards do not say either.

A step that the game may not let come out there ([dps-method.md](dps-method.md),
"What can start a combo" and "Skills that share their keys") has a row
"Problem: step 4" with one of these texts, then "It is counted all the same."
The step does not turn grey and Save works. In the lists of skills a row that
would be such a step says the same text on its line and can be added:

| When | Words |
|---|---|
| the first skill | "Go! cannot be the first skill" |
| after a wait | "Go! cannot start after a wait" |
| before the skill it needs | "Flow: Cry of Darkness needs Blade of Darkness before it" |
| the same keys, after a skill | "Prime: Cloudveil cannot follow Absolute: Fogbloom, because Prime: Flow: Rising Slash III has the same keys and comes out first" |
| the same keys, from standing | "X cannot start here, because Z has the same keys and comes out first" |
| the other weapon | "Wraith Hunt IV needs the awakening weapon" |

A skill that waits by itself (0.3 s) has that wait in the strip and in the
Timeline like any wait, with no button to remove it: it goes with the skill.
"Allow waits" does not change it.

### Timeline

What happens at every moment of the combo being built. The owner chose its
place on 2026-12-24: collapsed under the combo, not a tab, a switch or a
dialog. On 2026-12-25 the owner decided that a combo's own page does not show
it: the damage chart there is enough. Mocks 133 to 136, 166 to 168 for the hits, and 160 to 162 for
"What its buffs add"; 175 to 178 for what a class builds up, approved by the owner on 2026-12-28. Built; the mocks stay
until the owner accepts the build. Every time and figure is the DPS method's
([dps-method.md](dps-method.md)), at the attack speed of the figures shown.

| Part | Detail |
|---|---|
| Place | a row "Timeline" in the panel of the combo, under its icons and messages, on the Combo tab. Closed on a first visit; the browser remembers whether it was left open ([saved-data.md](saved-data.md)). Always there, so nothing under it moves ([decision 0063](decisions/0063-builder-side-column-stays.md)). Opened with no skill that has a time, it says "Add a skill that has a time, and the timeline shows here." |
| Selected skill | the same one as in the combo above: pressing a skill in either selects it in both. With none selected, the first one is shown |
| Details | a box with the skill, its input, "Prev. step" and "Next step", and: Starts at, Takes (cut short by what, and its time in full), Attack speed, Gain from buffs (each buff that is up, with the seconds it has left, and those of its own that its hits gain from, "its own"), Damage, Skill DPS, Cooldown (when it is ready and used again), Combo DPS so far. A grey skill says why it is not counted and the time it would take |
| What its buffs add | the last row of the box: "The combo with each buff, less the combo without it" ([decision 0070](decisions/0070-what-a-buff-counts-for.md), points 4 and 5). One place for each buff that lasts a time and that this use gives, with its seconds: "+51,173 damage", "5.1% of the combo". A buff that changes how long the combo takes shows the change of the combo's `%/s` instead, "+3,776 %/s", with its damage beside it: "Same damage, in less time". Then who gives the buff again before it ends, "Moon Dive gives it again after 6.1 s", or "Lasts into the next pass" in a loop |
| What its buffs add, no figure | "Adds nothing" with the reason: "Already up until the combo ends", "Already up until Moon Dive gives it again", "Already up for the skills after it", "No skill starts while it is up" or "No skill gains from it". "Not known" when the combo without the buff breaks or repeats in another way, or the combo has no damage figures. "This skill gives no buff." and "This skill is not counted, so its buffs add nothing." The row is always there, with room for the skill of the combo that gives the most buffs, so what is under it stays in place |
| Skills | one bar for each skill, as wide as its time, with a cut corner when the next skill cuts it short. A wait is hatched; a loop's wait back to the start is at the end. Grey skills are dashed, one after the other where they would stand. A skill with no timings is not drawn; a line over the box counts them |
| Hits | a small mark under the bar at each moment a hit lands, in the accent colour for the selected skill; none for a hit lost to a cancel. Damage in the box adds "6 of 8 hits". No marks and no number for a skill whose file does not say when its hits land (`hits_under`, `summons`), nor for one that is not counted. Hits that a Succession passive adds are not among them. Mocks 166 to 168, approved by the owner on 2026-12-26 |
| Changing the hits of a skill | its bar is dragged to the left or right (owner, 2026-12-26; [decision 0073](decisions/0073-dragging-a-skill-in-the-timeline.md)). It stops only where the next skill can cut it short after another number of hits, 0 included, and at the end it has with all of them: never shorter or longer than the game allows, and not where the next skill is still on cooldown. While it is dragged the timeline shows the combo with that length, on the same scale, with a mark at each place it can end and "4 of 8 hits, 0.53 s" at the end it has. The rest of the page follows when it is let go: one change, which one Undo takes back; Escape gives the length back. Two lines at the right end of a bar mark a skill that can be dragged. With the focus on it, the left and right arrow keys do the same, one length at a time. On a touch screen only the selected skill is dragged; a swipe over another one scrolls. Not for the last skill, one before a wait, a grey one, or one whose file does not say when its hits land: they have one length |
| Attack speed | with the buffs that are up |
| Buffs | the effects of Checks, with the same longest gap; "Drops: longest gap 12.1 s" when it lasts less than that, "Never applied". Then the skill add-ons and passives that skills of the combo set off, with how long they last. One that a hit gives is drawn from that hit, not from the start of the skill, to its length after the last hit that gives it, and the line over the lanes then says so ([decision 0070](decisions/0070-what-a-buff-counts-for.md), [0099](decisions/0099-a-skill-gains-from-its-own-buffs.md)). A buff of down or air attack damage has no lane while the share of such hits is 0%, as it has no row in Checks and "Already up". What is always on has no lane; when it changes damage, the box says "Buffs that are always on" |
| Built up | only for a class and spec that builds something up or has forms ([decision 0081](decisions/0081-what-a-class-builds-up.md)), between Buffs and Cooldowns: one lane for each state, under a line that says how long it lasts. A line with the icon of the skill that gives it, a bar while it is up, a ring where a skill uses it up; "Up for 5.7 s, used twice". Something there can be more of has a bar as high as the count, with its number: "12 of 18 at the end" when a fight starts with it, "Used up 2 times" when not. The form has a bar at all times with its name and the skill that led into it, "Dragonblood, by Legacy"; "Changes 2 times". The row is called "Form", for Deadeye "Ammo". The class buff has no lane: Stats has it |
| What is built up | a row of the box, over "What its buffs add", for the same classes. "When the skill starts": the form and since when; "This use", what the skill does with what is up and what it would do otherwise ("Normal attack", "Tooltip 13,472%. A release, with all three up, does 29,020%"), or what it gives; then each state, "Up", "29.2 s left", or "Not up" with the skills that give it. There is room for every place of it, so nothing moves from step to step |
| Used on cooldown | a hollow line in Cooldowns, for a use while the skill is on cooldown. It does not start the cooldown again and is not in "Closest"; with no other second use that says "No skill is used twice off cooldown." The list "How to read it" names this line and the ring only when the combo has one |
| Cooldowns | one lane for each skill, a part of a skill in the lane of its skill; a dotted line while it is ready and not used. Its bar starts and ends as in [dps-method.md](dps-method.md): that of Stub Arrow starts at the last arrow, and one that another skill takes seconds off ends sooner, also by the skills of the next pass of a loop. "Ready at" in the box and "Closest" count the same (owner, 2026-12-31). "Only skills used more than once" leaves the others out. "Closest: Shuriken Malice is ready 0.02 s before step 20." is the use with the least time to spare; in a loop the next pass counts too |
| Damage | the damage of each skill, and the combo's `%/s` up to the end of each one |
| Loop | the pass that repeats, with the buffs and cooldowns left from the pass before. The line at the end says "Repeats at 14.49 s" |
| Combo that breaks | the line says "Counted to 1.61 s", and the lanes stop counting there |
| Times | in seconds or in frames, 60 a second |
| Zoom | 100% to 600% in steps of 100; 100% fits the combo. The names of the lanes stay while the rest scrolls sideways. A selected skill out of view is brought into it |
| Phone | the same, starting at 300% (mock 136) |

### Stats

One set for every combo, in a dialog that the navbar opens over any page
([decision 0094](decisions/0094-one-set-of-stats-and-a-flat-navbar.md); mocks 191,
194, 195 and 200 to 202, approved by the owner on 2026-12-31). The code and the
decisions before it call them the parameters. What the dialog asks is in mocks
98 to 103, and 112 for the states of the figures, approved by the owner on
2026-12-24. Built; the mocks stay until the owner accepts the build. What the
build chose where they are silent is
[decision 0061](decisions/0061-what-the-build-of-parameters-chose.md)
(`proposed`). What the figures count is in decisions
[0058](decisions/0058-parameters-typed-before-consumables.md) and
[0059](decisions/0059-how-skill-add-ons-count.md).

Gear and reforge stones as ticks, and typed stats as the game's window shows them, are
screens 183 to 185 and [decision 0084](decisions/0084-gear-as-ticks.md), built on
2026-12-29. They win over 98, 101 and 103.

| Part | Detail |
|---|---|
| Place | a dialog as high as the window, the whole screen on a phone, titled "Stats": "Every combo uses these stats. Changes are saved as you make them." It opens from the navbar and from the line under a combo's figures. The page behind follows each change |
| Class | that of the page: its Class field, or that of the combo or layout. On "Other sources", and in the Library with all classes, the class shown last. It gives the class buff, the passives and the skills with add-ons |
| Over a combo's page, a layout's page that plays one, or the builder | "DPS (%/s)", "Duration" and, not on a phone, "Attack speed needed" stay in view over what is asked, with "Community combo, with these stats"; a combo with no name yet is "Your combo". Each tick and add-on says what it adds |
| Over a page with no combo, or a combo with no DPS | no figures, and nothing at the end of a row. The skills with add-ons are one list, and none says "Not in this combo" |
| Whose stats | the line under a combo's figures: "With typical stats: Hermesia Castle, 2,220 AP" with the button "Set yours", or "With your stats: ..." with "Change". They are typical while the stats that count for the combo's class are those of a first visit; add-ons of another class do not count for it |
| A combo made with other stats | only the page of a saved combo, or of a shared link ("Opening a shared link"), says so, and only when the stats kept with it count differently from the user's (mocks 192 to 194 and 199). A message under the figures, after the one about attack speed: "This combo was made with other stats", "Hermesia Castle, 2,413 AP and 40% attack speed.", with the button "See it with those stats". It says the same when only other stats, such as crystals or buffs, differ (owner, 2026-12-31) |
| Seen with those stats | figures, chart, steps and player are for them, and the player starts again. The line is "With this combo's stats: ...", with no button; the message has an amber outline, "You are seeing this combo's stats" and "Back to my stats", or "See typical stats" while the user has set none. The box and its button keep their size and place. Leaving or reloading the page, or opening Stats, goes back to the user's |
| Attack speed, seen with those stats | the warning stays about the user's own: "Too fast for this combo with your stats.", without the sentence on the figures. When the combo's own speed is too fast as well, its message ends with "The figures are for 46%." |
| Figures | "DPS (%/s)"; "Damage per second" and "Damage of one pass" only when AP and monster are given; "Duration"; "Attack speed needed". Under them whose stats they are, the zone and the AP used: "With your stats: Hermesia Castle, 2,213 AP"; with a custom DP, "Monster with 1,900 DP, 2,213 AP" |
| Attack speed does not fit | nothing says so while the stats are typical: the user never set that speed (0094, point 12). Once they are the user's, a message in a row of its own, as wide as the page or the panel: "Too fast for this combo.", with the user's attack speed, the skill and step that is not ready, and the attack speed the figures are for; "Too slow for this combo.", with the buff that runs out and the step. On a card, a warning icon beside the attack speed opens the details: "Too fast for this combo. You have 50%. It works up to 43%. The figures are for 43%." or "Too slow for this combo. You have 35%. It needs 42%. A buff runs out, so it does less damage." (mocks 137 to 139) |
| Attack speed on a card | written short, so that nothing wraps: "≤43%", "42–72%" or "Any", with the label "Atk speed". Screen readers hear "Attack speed needed". Owner, 2026-12-25 |
| Loop | the repeating pass first, then "DPS (%/s), first pass" |
| Other places | cards, the order by DPS, the damage chart and the steps table show `%/s`, never damage. A combo's own page shows damage as the builder does |
| Saving | a combo can be saved when it works at some attack speed, also when that is not the user's |
| Monster | one field, "Select a grind zone or input a custom DP". Words search the zone's name and the type of monster; a number searches monster DP. From 100 up the first choice is "Use 1,900 as a custom DP"; from 1,000 up the six nearest zones follow, below that the zones whose DP starts with the number. A row has the zone, its type of monster, "Monster DP" and "AP Cap". Only zones with an AP Cap over 1,000 |
| Monster, no match | "None has that name. Type a number to use it as the monster's DP." |
| Monster, line under the field | how much AP gets through, AP over the AP Cap, "Too weak for this monster.", or "Check your AP.", as mock 102 |
| Your stats | the warning about total AP; attack speed level and critical hit rate level, 0 to 5; then one row for each stat with "Yours", "Added" and "Used". The fields are those of the game's stats window: total AP, critical hit rate, critical hit extra damage, attack speed; then back, down and air attack extra damage, and the share of hits of each, in groups of their own. All special attack damage has no field. An empty field shows in grey what the class passives and the ticked gear give; a typed one replaces both |
| Class passives | under the stat rows, in no mock: the heading "Class passives", "They cannot be turned off. A stat you type already has them.", and a table of the passives of the class and spec that change a skill's percent ([decision 0060](decisions/0060-class-passives-in-a-combo.md), point 5): name, what it gives, and "Always" or how long and after what. One that is not counted is listed with the reason. An always-on one whose stats are all typed says "In the number you typed". Every class has at least Unyielding Might |
| Skill add-ons | six rows: the skill's icon, the skill with its tier, two add-ons with their seconds, and what they add to the damage per second. All skill fields have one width. The list has two groups, "In this combo" and "Not in this combo"; a skill picked in another row is "not available". A skill outside the combo says "Not in this combo" in place of the figure. Under the rows, "Always on" has one tick for each add-on |
| Equipment and buffs | ticks in groups, each with what it gives and what it adds to the damage per second. Where a group says "One at a time" or "One pair at a time", a tick takes the other away. "Weapons and rings" and "Reforge stones" are groups of their own. A tick of gear, stones, crystals or lightstones says "In yours" in place of its figure once every stat it gives is typed; with one of them empty it still shows what that one adds. On a first visit 17 are on |
| Black Spirit's Rage and class buff | the first group of ticks, off at the start: "Counted all the time. The class buff is up 30 s of every 180 s". The class buff has the name of its skill |
| "Untick all" | clears Equipment and buffs only, not "Always on" |
| Words | Back attack, Down attack, Air attack, Monster DP, AP Cap |
| Phone | one column in the order Monster, Your stats, Skill add-ons, Equipment and buffs (mock 185) |

### Saving and opening

What is written: [saved-data.md](saved-data.md), "Changing".

| Rule | Detail |
|---|---|
| The combo being built | kept in this browser ([saved-data.md](saved-data.md)). Leaving the page never asks "Discard your changes?" |
| Save combo | opens the Save dialog: "Name (optional)" and the characters of the class. For a new combo its line under the title is "It goes to your Library. You can change it again later.". A new combo left with no name is called "New combo"; one opened from a ready-made combo keeps that combo's name unless another is typed. It is saved to the Library as a new combo; the ready-made one never changes |
| Save changes | the button of a saved combo opened in the builder, and of a combo once it is saved. It asks nothing: the saved combo keeps its name and characters. Edit, on the combo's page or in the Library, changes those |
| Nothing to save | a saved combo with no change, as right after saving: the button says "Saved" and is "not available", until the next change to the steps, the waits or Loop. Nothing is written, so the saved combo keeps what the builder does not hold, such as its paragraph and its source |
| Not saved | the browser refused: the dialog stays open with "Not saved" and why; after "Save changes" the message is above the combo. When the function that saves refuses the combo itself: "Not saved", "This combo cannot be saved as it is now: it is empty, has more than 500 skills, has skills that are not counted, or is a loop that cannot start again." |
| The line under the title | "Changing "Test combo"." for a saved combo, "Started from "Highest DPS, single pass"." for a ready-made one, nothing for a new combo |
| Changes that are not saved | the steps, with their waits, or Loop differ from the combo it was opened from. Opened from none, or from a combo that is no longer there: it has a step |
| "Replace the combo you are building?" | asked before the combo is replaced, only when it has changes that are not saved: changing the class, "Open in combo builder", "New combo". Cancel keeps it. An empty combo never asks, also after Reset combo of an opened one |
| "Open in combo builder", on a combo's page | opens the builder with that combo, ready-made or saved: its class, steps, waits and Loop. It is the only way to start from another combo. Saving one opened from a ready-made combo leaves the ready-made one as it was: it still offers Save ([saved-data.md](saved-data.md), "The saved copy of a ready-made item"). "Allow waits" is on when the combo has a wait; "Buff damage bonus" stays as it was; no effect is up at the start. One our times cannot follow, such as B2, opens with its grey part. The question says "The combo in the combo builder has changes that are not saved. Opening "Community combo" replaces it.", with Cancel and Replace |
| "New combo", in the Library | opens the builder with an empty combo. Its class and spec are those the Library shows, or with all classes those shown last. The question says "A new combo replaces it." in place of the second sentence, with Cancel and New combo |
| A step the files do not know | a combo with such a step opens all the same. The step shows what is saved, its code or its number, counts as a skill with no timings, and can be moved or removed |
| Phone | one column: the combo, then the lists, then Buffs and Checks. A skill is selected with a tap, then dragged. The bar of the selected skill has its text, then Hits, then Clone and Remove side by side |

## Changing the slot of a skill

From [decision 0095](decisions/0095-several-slots-and-any-slot.md), rows 8 to
12; screens 215 to 217. The rules are in `src/data/layoutEditing.ts`
(`changeSlotNumber`, `stopsChange`).

| Detail | Rule |
|---|---|
| Where | the slot's name in the box beside it, and "Move to another slot" in the skill window, which the new window takes the place of |
| Window | "Move Q4 to another slot", then "Quick slot with Ninja Step III. Its icon stays where it is on the layout.", or "Quick slot with no skill yet. Its place on the layout stays.". A slot that is not on the layout: "Quick slot with Ninjutsu: Oni Shadow. It is still not shown on the layout after the move." |
| Shows | the 20 quick slots with their keys, and the 20 cooldown slots, on the layout or not. This slot says "Now" |
| Chosen at the start | none: "No slot chosen", and "Move skill" is "not available" |
| What changes | the number only. The icon keeps its place, a key its number, a text its skill |
| The other slot is on the layout, or has a skill | the two change numbers, also when one of them has no skill. A slot that was not on the layout is still not on it, under its new number |
| Cannot be chosen | a slot with which a skill would go from a cooldown slot to a quick slot that its tooltip says it does not work from, this slot's skill or the other's. One that is in a quick slot already can go to another. A skill with no tooltip data, and a slot with no skill, can go anywhere. Screen readers hear which skill it is |
| A free slot | "Q6 is free", "Ninja Step III moves to Q6, which has the key F1. Q4 is left with no skill and leaves the layout." With no skill: "This slot becomes Q6, which has the key F1. Q4 leaves the layout." From a slot that is not on the layout: "Q14 is left with no skill." |
| A slot with a skill | "Q6 has Prime: Malicious Cut", "The two skills change places: Ninja Step III gets Q6 and the key F1, Prime: Malicious Cut gets Q8 and the key F3." A slot with no key: only its name. One that is not on the layout adds "Ninjutsu: Oni Shadow is still not shown on the layout." |
| A slot of the layout with no skill | "Q6 has no skill yet", "The two slots change places." |
| The button | "Move skill", or "Move slot" for a slot with no skill. It changes the layout as any edit: Save changes saves it |
| After it | the slot is still selected, under its new name, when it is on the layout |
| A combo on the layout | its steps go with the skill ([saved-data.md](saved-data.md), "Save changes of a layout") |

Agent, 2027-01-01, from the build: the texts for a slot with no skill, and
those for a slot that is not on the layout.

## Slots that are not on the layout

Any of the 40 slots can have a skill, also one that the layout does not show
([decision 0095](decisions/0095-several-slots-and-any-slot.md), rows 14 to 20; screens 218 to 220). What is saved is in
[saved-data.md](saved-data.md), "Slots with no place".

| Detail | Rule |
|---|---|
| Giving it a skill | unlocked, every row of the two lists is a button that opens the skill window. Choosing a skill does not put the slot on the layout |
| The window, for a slot with a skill | "Choose the skill of this slot.", the warning "This slot has a skill but is not shown on the layout.", and the buttons "Show on the layout", "Move to another slot" and "Remove skill". The map marks nothing |
| The window, for a slot with none | no warning, and only the button "Show on the layout" |
| "Show on the layout" | puts the slot at the place on the grid nearest to the middle of the view where it overlaps no other slot, inside the view when there is one. The window closes and the slot is selected |
| Its row | the warning icon and "Not shown on the layout", in place of the input and the cooldown. With the same skill in another cooldown slot: "Not shown on the layout. Also in slot C17" |
| The line over a list | "19 of 20 used, 1 of them not shown.", then, unlocked, "Press a slot to choose its skill." |
| Under the layout's name | "18 cooldown slots, 13 quick slots" counts only slots with a skill that are on the layout. Under it, with the warning icon: "2 more slots have a skill but are not shown on the layout", or "1 more slot has a skill but is not shown on the layout". Also locked and on a phone. On the page of a saved layout the line keeps its room when it is empty, so nothing moves |
| Selecting | such a slot is never selected |
| The buttons "Cooldown slot" and "Quick slot" | count the slots on the layout. "Not available" when none of the 20 numbers is free |
| Pictures and cards | draw and count only slots that are on the layout |
| Two cooldown slots with one skill | count as any other two: the layout cannot be applied |
| Applying | the slot stays hidden. Its skill is written like the others when the choice of its kind is on |

Agent, 2027-01-01, from the build: the room kept for the line, a slot with no
free number, and the row with two warnings.

## Quick slot keys

Approved by the owner on 2026-12-20 with mocks 54 to 57. The rules are in
[decision 0037](decisions/0037-quick-slot-keys.md); what is saved, in
[saved-data.md](saved-data.md), "The keys of quick slots".

| Detail | Where |
|---|---|
| The key is at the top of the quick slot's icon, also on cooldown and on the full screen: "8", "ALT + 8", "Shift" for left Shift. It is above the texts of the slots over it | layout view |
| A key is drawn at every zoom: 14 px on an icon of 44 px or more on the screen, and smaller with the icon under that ([decision 0046](decisions/0046-whole-screen-view-and-texts-at-every-zoom.md), point 5). Unlocked, a quick slot with a key shows the key and not its name. Screen readers hear the key: "Q8, Ninja Step, ALT + 8" | layout view |
| With no key: the slot's name while the layout is unlocked, nothing while it is locked | layout view |
| The list of quick slots has a column with the keys, also of slots that are not on the layout. Unlocked, the key of every quick slot is a button, "Set key" with none ([decision 0095](decisions/0095-several-slots-and-any-slot.md), row 12) | Layout tab |
| A key belongs to the number of its quick slot. It stays when the slot leaves the layout, and the slot has it again when it comes back | layout editing |
| Unlocked, the list of quick slots has the button "Import my keybinds" right of its title, or under it where there is no room. See "Import my keybinds" | Layout tab |
| The cards never show keys | cards |
| The window "Key for Q11" opens from the list, and from the box beside the slot, also when the slot has no skill | layout editing |

The window draws the keyboard of the game's "Set Hotkey" window:

| Detail | Rule |
|---|---|
| Keys that can be set | F1 to F12, 0 to 9, A to Z, Tab, left Shift, Space and `/`. The others are drawn and cannot be pressed |
| With "Use ALT combination" on | not F4, Tab, Space or left Shift. The option starts on when the slot has a key with ALT, else off |
| Under "Use ALT combination" | "Not officially supported by the game", then an info icon. It opens with the pointer, the focus or a tap, and says that the game does not let you set such a key, that its quick slot does not show ALT, and that the game removes ALT + 8 when 8 is set for another quick slot there. Escape closes it and not the window. Owner, 2026-12-20 |
| In use | red, with the slot that has it. With ALT on, only the keys used with ALT are red, and the other way round |
| Letters | those of the user's keyboard: what the browser tells (Chrome, Edge), else QWERTY. "Keyboard" offers Automatic, QWERTY, AZERTY and QWERTZ, kept in this browser. The game's code follows the letter, not the place: on AZERTY the key beside Tab is A, 65 |
| Number row | 1 to 0 on every keyboard |
| `/` | only on a keyboard where the key left of right Shift types it. Its code on others is `unverified` |
| Choosing | a press on a drawn key, or Tab, the arrow keys and Space. Pressing the real key chooses nothing, so Tab, Space and Escape keep their job |
| Under the keyboard | one box always says what is chosen and what it changes, such as "8 is the key of Q7, Target Chase. If you use it here, Q7 is left with no key." |
| Not set | takes the key away; available when the slot has one |
| Use key | available once something else is chosen. It changes the layout; Save changes saves it, as every change to a layout |

Select character, in the same window (mocks 55 to 57; decision 0037, point 5):

| Detail | Rule |
|---|---|
| Starts on | "No character": red means only the keys of the layout's other quick slots. The last character selected is kept in this browser, and used again while the folder has it |
| Lists | every character of the game's folder, read when the window opens, with its face picture, its name or "Number 1234567" with none, and its class and spec when known |
| Groups | the layout's class, under its name; "No known class"; "Other classes". Inside each, the game's order; in the first, the layout's spec, then no known spec, then the other spec. An empty group is not shown. The titles cannot be chosen and the arrow keys skip them |
| Class and spec | those that count for the character ([saved-data.md](saved-data.md), "What the app finds"): the user's, else those found from its skills. A character whose skills fit two classes, and for which the user chose neither, is "Kunoichi or Ninja" and in the group of both |
| Keys in use by the character | every keyboard key its file gives to something else than a quick slot, read when it is selected. Its own quick slot keys are left out: the layout's replace them. Controller lines are ignored |
| On the keyboard | red, with a dot in place of a slot's name. The pointer, the focus and screen readers get the character and what the key does there: "I, Sample Ninja A: opens the inventory, in use" |
| What a key does | in words for the actions the app knows, "another action" for the rest; never the name in the file. Several on one key: "moves forward and another action", "jumps and 2 more actions" |
| With ALT | a key the character uses with ALT is red only with "Use ALT combination" on, and the other way round |
| Pressed | it can be chosen. The box says "I is in use on Sample Ninja A: opens the inventory. If you use it here, it will do something else on that character." A key of another quick slot says that first |
| Folder not connected | only "No character", with the button of the folder beside it: Connect folder, Allow access or Try again. Connect folder explains first, as in the Library, and comes back to the window. None in a browser that cannot open folders |
| Characters not read | only "No character", and "Your characters could not be read." |
| Keys not read | the file is gone, has no `ShortcutKey` block, or one of another version than 15: "The keys of Sample Ninja A could not be read.", and only the layout's keys are red. Never shown as "no keys in use" |
| Nothing is written | the app only reads the game's files here |

Agent, 2026-12-20, from the build: the texts of the last four rows, the dot,
"another action" and how several actions are said.

## Import my keybinds

From decisions
[0014](decisions/0014-user-can-change-quickslot-keybinds.md), point 3,
[0037](decisions/0037-quick-slot-keys.md) and
[0041](decisions/0041-applying-a-layout-and-importing-keys.md),
rows 15 to 17 and 28 to 34. Mock 28 is approved. Mocks
73 to 75 draw what it lacks; the owner approved them on 2026-12-22. The rules
are in `src/data/importKeys.ts`.

| Detail | Rule |
|---|---|
| Where | the Layout tab, right of the title "Quick slots": the button "Import my keybinds". Only while the layout is unlocked, as the keys can only change then (0041, row 16) |
| Title and line | "Import my keybinds", then "Uses the quick slot keys you set in the game." |
| With the folder connected | the field "Character" lists every character of the game's folder, whatever its class, in the groups and the order of Select character ("Quick slot keys") |
| Chosen at the start | the character the key picker showed last, while the folder has it; else the first of the list. The choice made here is not kept |
| In every other state of the folder | "The game's folder is not connected. Choose the settings file of a character, and the app reads its quick slot keys from it.", then the button "Choose the character's gameVariable.xml" with the chosen file's name and size, and where the file is. The file is read in the browser (0041, row 15) |
| Connecting from here | under the file button, "Or pick a character by its name:" with Connect folder, Allow access or Try again, as in the key picker. None in a browser that cannot open folders. Connect folder explains first, in place of this dialog; after Cancel the dialog is back with the chosen file and its table still there ("One dialog at a time") |
| On a phone | not reached: a phone has no Unlock, so the button never shows. The one-column dialog of mock 75 shows only when a wide window with the layout unlocked is made narrower than 768 px |
| The table | "Keys of the quick slots": one row for each quick slot on the layout, with or without a skill, and for any other that has a key now or after, by its number: the slot's name, its skill's icon, its key now, an arrow, its key after. Two columns, one in a window as narrow as a phone. "No key" for none |
| A slot | takes the key the character has on that quick slot. With none on the character it ends with no key, also when the layout had one |
| A quick slot that is not on the layout | the same: the import covers all 20 (0095, row 13) |
| A key a quick slot cannot have | left out: the slot ends with no key. Such a key is one the picker cannot set ("Quick slot keys"): a key that is not on the drawn keyboard, or F4, Tab, Space or left Shift with ALT |
| The same key on two quick slots of the character | a quick slot on the layout takes it before one that is not; of equals, the lower. The other ends with no key (0095, row 13): two slots of a layout never have the same key. 8 and ALT + 8 are two keys |
| Keys left out | a message under the table, "1 key is left out" or "2 keys are left out", with one line for each: "Q2: The key with code 192 cannot be the key of a quick slot here.", "Q2: ALT + Tab cannot be the key of a quick slot here.", "Q3: 1 is also the key of Q1 on this character. Q1 keeps it." |
| Under the table | "Only the keys of this layout change. Your game files stay as they are." |
| Import keybinds | replaces every key of the layout with those of the table, and closes the dialog. It changes the layout as any edit: Save changes saves it, and leaving asks first |
| Nothing would change | "The layout already has these keys. There is nothing to import.", and Import keybinds is "not available" |
| Until the keys are read | Import keybinds is "not available". While they are read: "Reading the keys of Sample Ninja A", or "Reading the file" |
| The keys of a character cannot be read | "The keys of Sample Ninja A could not be read." with the reason: "The ShortcutKey block is of version 14. The app knows only version 15." (0041, row 17), "The file has no ShortcutKey block.", or "Its settings file is not in the game's folder any more." |
| A picked file cannot be used | "This file cannot be used." with the same reasons, or "The file could not be read. Choose it again." |
| The characters cannot be read | "Your characters could not be read." with "Check that the game's folder is still there, then open this window again."; with none in the folder, "The game's folder has no character." |
| A layout with no quick slot | the keys are imported like any others: the slots have them once they are on the layout |
| Nothing is written | the app only reads the game's files here. A game file changes only when a layout is applied ("Applying a layout") |

Worked example. The layout has quick slots 1, 2, 3 and 7, with 7 on quick
slot 7. The character has 1 on quick slot 1, the key with code 192 on 2, 1
on 3, nothing on 7, F5 on 8, and F5 on 5. After the import the layout's
`keys` is `{"1": {"keyCode": 49}, "5": {"keyCode": 116}}`: quick slot 2 has a
key no quick slot can have, 3 has the key of 1, 7 has none on the character,
and 5 and 8, neither on the layout, have the same key, so the lower takes it.
With 8 on the layout, 8 would take F5 and 5 would have none.

## Change combo and Change layout

Mocks 9 and 17. Choose a combo and Choose a layout open the same dialogs.

| Detail | Decided by |
|---|---|
| Change layout lists the layouts for the combo on the page, Change combo the combos for its layout: those assigned, or every one of the class and spec, ready-made and saved | mocks |
| On the page of a ready-made item they can only be used: "Use this layout" and "Use this combo" change what that visit shows and save nothing. Unassign and Show on card need a saved item | owner, 2026-12-19 |
| On the page of a saved item, using one that is not assigned also assigns it. There is no Assign button | owner, 2026-12-19 |
| Use is kept in the address and Show on card in the saved link. They are separate: using an assigned layout does not change the card | plan of 2026-12-19 |
| Unassign removes the link only. Both items stay ([decision 0009](decisions/0009-combos-and-layouts-many-to-many.md)) | owner |
| What is shown with the page's item is in its address: `?layout=<layout id>` on a combo's page, `?combo=<combo id>` on a layout's. One that does not exist or is of another class is ignored | agent, 2026-12-19, from the build |
| Choosing another combo on a combo's page opens that combo's page with the same layout; the same for a layout on a layout's page. So the title always names the page's item | agent, 2026-12-19, from the build |
| What is assigned also needs the other side to be saved: on a saved combo's page with a ready-made layout, Change combo can only use | agent, 2026-12-19, from the build |
| The dialog opens on the assigned ones, or on all when none is. Saved items come first, and their cards say "In your Library" | agent, 2026-12-19, from the build |
| Unassigning the one on the page takes it off the page, which shows what it starts with | agent, 2026-12-19, from the build |
| Unsaved changes to the layout: "Discard your changes?" comes before another layout is shown, a new one created or the one on the page unassigned. Another combo on a layout's own page keeps them | plan of 2026-12-19; agent, from the build |
| New layout is assigned to the combo on the page. A saved combo's page stays and shows it, unlocked; from any other page the new layout's own page opens | agent, 2026-12-19, from the build |
| Unlock on a ready-made combo's page that shows a saved layout opens the layout's own page, unlocked | agent, 2026-12-19, from the build |
| On a phone the filters wrap as on Browse (mock 15); the cards are one column | agent, 2026-12-19, from the build |

## The screenshot

One choice for the whole app, kept in this browser. Mock 24.

| Choice | Shows |
|---|---|
| Automatic, at the start | the best screenshot of the app for the user's screen, and the row says which: "The best fit for your screen. Now 3440 x 1440, 21:9."; with none in the app, the flat background |
| Pick another resolution | one of the app's screenshots, chosen in a field "Resolution" under the rows, the biggest first; it is shown in its own resolution. With none chosen, "Use screenshot" says "No resolution chosen". "not available" while the app has none |
| My own image | the user's file, in its own resolution |
| Removed | the flat background |

- The picture is centred on the screen centre and zooms and moves with the
  icons: 1 px of it is 1 px of the layout at UI scale 1.00. Past its edge the
  view is black.
- Cards draw a smaller copy: half as wide, made when the image is chosen.
- A file that is not a picture, or that the browser has no room for, changes
  nothing, and the dialog says why. Choosing anything else removes the own
  image from the browser.
- Automatic, when no screenshot has the user's resolution (owner,
  2026-12-19): the nearest shape first (16:9 or 21:9), then the smallest
  that is at least as big as the screen, else the biggest. It is scaled to
  the user's screen, which is `screen.width` and `screen.height` times
  `devicePixelRatio`. Agent, 2026-12-22, from the build: a screen is the
  shape its width / height is nearer to, so under 2.056 it is 16:9; and the
  picture is scaled whole, by the smaller of screen width / picture width
  and screen height / picture height, so a screen of another shape has
  black bars (decision 0017, point 3).

| Screen | Screenshot | Drawn as |
|---|---|---|
| 1920 x 1080 | 1920 x 1080 | 1920 x 1080 |
| 1366 x 768 | 1600 x 900 | 1365 x 768 |
| 3840 x 2160 | 2560 x 1440 | 3840 x 2160 |
| 2560 x 1080 | 3440 x 1440 | 2560 x 1072 |
| 1920 x 1200 (16:10) | 2560 x 1440 | 1920 x 1080 |

- The screen is read when the app starts and when the choice changes. A
  window moved to another screen keeps its picture until then.

## The game's folder, characters and backups

Approved by the owner on 2026-12-19 with mocks 38 to 52. The rules are in
decisions [0032](decisions/0032-saved-items-in-the-browser-and-a-folder.md),
[0033](decisions/0033-game-folder-from-the-browser.md) and
[0034](decisions/0034-saved-once-for-several-characters.md).

| Detail | Where |
|---|---|
| Characters is a button of the navbar and opens over any page. Backups is a button in the Library's header, left of Create new | Navbar, Library |
| One bar above the filters always shows the state of the folder, with at most one button: Connect folder, Allow access, Try again, Export everything, or none when connected. Its texts are in mock 42 | Library |
| Connect folder first opens a dialog that explains it. Its Choose folder button opens the browser's folder window | Library, Characters, Backups |
| A wrong folder opens a dialog that says which folder was chosen and why it is wrong, with a path to copy and Choose again | Connect folder |
| When the folder and the browser differed, a message under the bar says how many items came from the folder, how many went to it and how many versions were replaced. It stays until closed, and opens Backups | Library |
| Characters lists every character in the game's order, with its picture. Each change is saved as it is made; there is no Save button. The rest is in "Characters" below | Characters |
| A character gone from the game's files is listed last, with no picture, the number of its saved items and Remove. With the folder connected, only these have Remove | Characters |
| With no folder, the characters already named are listed with no picture, each with Remove; with none, the dialog offers Connect folder | Characters |
| Removing a character asks first, and names the items it is taken off | Characters |
| Snapshots are called "Earlier versions". A `day` snapshot is shown as "Start of the day", a `replaced` one as "Replaced versions", newest first, each with its date, time and number of items | Backups |
| Restore and Import list the names of the items added, replaced and not changed before doing anything | Backups |
| Importing with no folder offers to download the replaced versions first; it starts ticked | Import |
| A file that cannot be imported changes nothing, and a message under the buttons says why | Backups |
| A dialog opened from Characters or Backups takes its place, and Cancel goes back to it | Characters, Backups |
| A phone has no folder bar, and its Backups has only export and import. Characters opens there too, because an imported file can hold some | phone |

Added while building it, 2026-12-19 (agent):

| Detail | Where |
|---|---|
| While the app opens and compares the two sides, the bar says "Checking the game's folder", with no button | Library |
| When the browser has no room for what is in the folder, the bar says so in place of the advice about the disk | Library |
| A folder that is no longer the game's, because it was moved or deleted, counts as not connected, so another can be chosen | Library |
| Files in the folder that could not be used are counted in a message under the bar | Library |
| After Choose folder from Characters or Backups, that dialog opens again | Connect folder |
| One dialog at a time (owner, 2026-12-22): no dialog ever shows on top of another. A dialog that offers Connect folder (Characters, Backups, the key picker, Import my keybinds) is replaced by the dialog that explains it; Cancel, and Choose folder once it worked, bring the first dialog back; Import my keybinds comes back with its chosen file and table. A wrong folder replaces it the same way. The same holds wherever a dialog opens another | every dialog |
| A name is saved when the field is left, with Enter, and when the dialog is closed, with or without a class. A name can be emptied again | Characters |
| While access is needed again or the last copy failed, Characters and Backups offer the bar's button in place of Connect folder | Characters, Backups |
| An earlier version that can bring nothing back, such as the empty one of the first day, is not listed. One with only links says "only links" | Backups |
| Combos, layouts and characters are counted as items; links between them are not | Library, Backups |
| The question over the download tick box is "Keep what is replaced?" | Import, Restore |

## Layouts from the game

Approved by the owner on 2026-12-23 with mocks 78 to 87. The rules are in
[decision 0054](decisions/0054-layouts-from-the-game-in-the-library.md).
Rows marked "Agent" are details added while building it. The files are read
by `src/data/accountFile.ts` and `characterFile.ts`; what is shown, matched
and saved is worked out by `src/data/gameLayouts.ts` and `layoutSpacing.ts`.

| Detail | Where |
|---|---|
| The section "In the game" is under the folder bar, above "Saved in the app". It shows only while the folder is connected; else it is gone, with both headings | Library |
| The big preview is 656 px wide on a wide screen, 16:9, at the left. At the right, from the top: "Show the skills of", the layout's name with what is known of it and its buttons, then the three small previews | Library |
| With the window 1920 x 945 (a maximised browser on a 1920 x 1080 screen), the first saved item starts at 855 px in the mock | Library |
| Under the name: "In use now. 32 slots" for General, "31 slots" for a preset, then "Not in the app.", "Already in the app: <name>" or "Already in your Library: <name>", and "4 slots hold other skills." when some do | Library |
| Buttons: Full screen, Open it (only when it is in the app), Save (not when the Library has it with the same skills) | Library |
| "Show the skills of" lists every character of the account, and "No character". With two accounts or more, an Account field comes before it | Library |
| The kept character is gone from the folder: "Choose a character", as if none was chosen | Library |
| The preview and the small previews are the card's miniature. The big one also draws the notes, in the place and size of the texts of the layout view | Library |
| The full screen has no play controls: the name, "Show the skills of", the two view buttons and Close. Pointing at a slot shows its skill, slot and key | full screen |
| The Save dialog asks "What should be saved?": "The places, and the skills of <character>" or "Only the places". It is not asked when the layout is a ready-made one | Save |
| A layout counts as a ready-made one here only when nothing of the character would be lost: no slot holds another skill and the game shows no more quick slots, or no character is chosen. Else the question is asked, and the message says "The ready-made layout "X" has the same places." and what differs. The copy of a ready-made one also gets the character's keys, and those of its notes that say something else. Agent, 2026-12-24 | Save |
| With no character chosen, or one that could not be read, and no such ready-made layout: no question, only the Class field, and the places are saved. Agent, 2026-12-24 | Save |
| When the skills do not tell one class and spec, "The places, and the skills" shows the Class field too, with only the classes and specs the character may be. Agent, 2026-12-24 | Save |
| A skill the app does not have for that class and spec is saved as no skill, and the dialog says how many: "2 skills the app does not have for Ninja, Succession are left out." Agent, 2026-12-24 | Save |
| Only the character whose skills show starts ticked in "Which characters will use it?", when it is listed. Agent, 2026-12-24 | Save |
| An account with one character shows its skills at once. The layouts are read again after Apply layout, with Try again, and when the same character is chosen again. Agent, 2026-12-24 | Library |
| A preset with no visible slot, or none in the file, is "Empty", "Nothing saved", and cannot be pressed. Agent, 2026-12-24 | Library |
| When `GameOption.txt` has no size of the screen, the places cannot be worked out: "The layouts could not be read", "GameOption.txt does not say the size of the screen." Agent, 2026-12-24 | Library |
| The view of the big preview grows down until the notes of the slots it shows fit. Agent, 2026-12-24 | Library |
| A layout from the game opens on every slot, with its notes. A layout's card opens on the whole screen, on a phone on every slot, and has the switch "Show skill inputs", off at the start, which raises Rows to 25% as on the layout's page. Agent, 2026-12-24 | full screen |
| "Only the places" shows a Class field under it, as in New layout (mock 87). It starts on the class and spec of the character chosen, else on the class and spec the Library shows, or with all classes on the one shown last. The characters listed follow it. Owner, 2026-12-23 | Save |
| The copy looks as the layout does in the game: the gaps between its slots are kept, also those of a spacing it was applied with, and the app remembers them as its spacing ("The spacing a saved layout remembers"). Owner, 2026-12-23 | Save |
| An item in a quick slot shows as an empty tile named "Item" | Library, full screen |
| A slot that shows and has no skill, or holds an item, is saved with no skill, so the copy keeps every place | Save |
| While the files are read, when they cannot be read, and after saving: the texts of mock 86 | Library |

### When two layouts are the same

Agent, 2026-12-23; the owner asked for "pretty close" and left the number to
the agent. A layout from the game is the same as a layout of the app when all
of these hold:

1. The same slots show, by number: the same cooldown slots, and every quick
   slot of the app's layout. The game may show more quick slots than the app's
   layout has, because a ready-made layout holds none that is empty; the
   text then says "2 more quick slots show in the game." A slot of the app's
   layout with no skill may be missing in the game, because applying the
   layout hides it (agent, 2026-12-24). Slots that are not on the app's layout
   are never compared, whatever their skill.
2. There is a spacing of rows and one of columns, each 0% to 100% in steps of
   5%, at which every slot of the app's layout is drawn at most **2 px** from
   its place in the game, across and down. Both are measured from the screen
   centre at interface scale 1.00 ("Spacing and the grid").

Why 2 px: the game's file holds whole px, so rounding alone moves a slot by up
to 0.5 px at scale 1.00 and 1 px at 0.50. The smallest step in the app is one
grid line, 12.5 px, so a slot the user moved in the app never counts as the
same place.

When several match, a layout of the Library comes before a ready-made one,
then the one with the fewest slots that hold other skills.

| C1 of the app at `dy` | In the game, from the centre | Same? |
|---|---|---|
| -175, -125, -75 | -175, -125, -75 | yes, rows at 0% |
| -175, -125, -75 | -212, -150, -87 | yes, rows at 25% (-212.5, -150, -87.5) |
| -175, -125, -75 | -175, -125, -72 | no: the last is 3 px off at 0%, and no other spacing fits |

### The spacing a saved layout remembers

Owner, 2026-12-23: so that the gaps of a layout can be taken away again, and
the app works the spacing out when it was not saved. The details are the
agent's. It is `spacing` in the layout's data
([saved-data.md](saved-data.md)).

| Layout | Its spacing |
|---|---|
| read from the game | worked out as in point 1: the game's files never say it. Saved with the layout, also when it is 0% |
| in the app, with `spacing` | the one saved |
| in the app, with no `spacing` | worked out as in point 1 when it is opened or drawn, and kept until the page is left, so moving a slot does not change it. Save changes saves it with the layout, with the places as in point 2, so no slot moves. When both are 0%, Rows and Columns start as they did before (the last ones of this browser tab, else 0%) |

1. **Finding it, for rows:** take every two slots that overlap by more than
   2 px from side to side, and the smallest distance `D` down between two of
   them. The spacing is `D / 50 - 1`, to the nearest 5%, never under 0% or
   over 100%. With no two such slots it is 0%. Columns are the same, with
   down and across changed over. A quick slot counts by its icon.
2. **Saving:** the places are saved with that spacing taken out, and the
   spacing beside them, so drawing the layout with it gives the places it had
   in the game.
3. **Showing:** Rows and Columns start on it on the layout's page. Its cards,
   its full screen from a card and Apply layout use it too. At 0% the two
   nearest slots touch.
4. **Changing Rows or Columns** changes only the view, as for every layout:
   the remembered spacing stays.

Spacing below 0% was not chosen: the same number does not undo itself. +25% is
undone by -20%, and -25% makes the slots overlap by 3 px.

| In the game, `dy` of one column | `D` | Rows | Saved `dy` |
|---|---|---|---|
| -212, -150, -87 | 62 | 24%, so 25% | -174.6, -125, -74.6 |
| -175, -125, -75 | 50 | 0% | the same |
| -175, -125, 40 | 50 | 0%: two slots touch, so nothing can be taken away | the same |

## Applying a layout

From decisions [0002](decisions/0002-ui-layout-editing.md),
[0005](decisions/0005-saved-ui-designs.md),
[0012](decisions/0012-library-save-and-apply.md),
[0014](decisions/0014-user-can-change-quickslot-keybinds.md),
[0033](decisions/0033-game-folder-from-the-browser.md),
[0034](decisions/0034-saved-once-for-several-characters.md) and
[0041](decisions/0041-applying-a-layout-and-importing-keys.md), which the
owner accepted on 2026-12-22. Mocks 69 to 72 draw it; the owner approved
them the same day, 69 with changes to its texts, which this table has. What
is written into which file, and the write itself, are in
[applying-a-layout.md](applying-a-layout.md).

| Detail | Rule |
|---|---|
| Where | the button of a card in the Library, and the button "Apply layout" at the top of the combo and layout page, left of its main button (owner, 2026-12-23). Not from Browse |
| On the combo and layout page | for the layout on the page, saved or ready-made: a ready-made one needs no saved copy. It applies what the page shows, also changes that are not saved yet (agent, 2026-12-23). With no layout there is no button; with the same skill in two cooldown slots it is "not available", and the Layout tab says why |
| A layout with the same skill in two cooldown slots | its card says "Red Rain is in two cooldown slots." in weight 600, then "Open it to fix this, then you can apply it.", and its button is "not available" (mock 32; decision 0012, point 6). With several such skills: "Red Rain and Fox Claw are each in two or more cooldown slots." |
| With the folder connected | the app writes the files |
| In every other state of the folder, and on a phone | by hand: the same dialog, with file buttons in place of the folder |
| Title and line | "Apply layout", then the layout's name; from a combo, `<layout>, from "<combo>"` |
| Which game layout | "Which game layout should it update?": General (in use), Preset 1, Preset 2, Preset 3, two a row. General at the start (decision 0005). Nothing is said about a preset not having been tried in the game (owner, 2026-12-22) |
| Spacing | Rows and Columns steppers, 0% to 100% in steps of 5%. They start on the spacing of the layout, saved or worked out ("The spacing a saved layout remembers"), else on what the layout view had last in this browser tab, else 0%; on the combo and layout page, on what its picture has. The places are written with that spacing |
| Screen, with the folder | read from `GameOption.txt` when the dialog opens and shown as text: "3440 x 1440, interface scale 100%". While it is read: "Reading it from the game's folder", and Apply layout is "not available" |
| Screen, by hand, or when the folder's file has no size | three fields: Width (px), Height (px), Interface scale (%). They start on the browser's own screen (`screen.width` and `height` times `devicePixelRatio`) and 100. Anything but whole numbers above 0 (the scale may have decimals) shows "Type whole numbers above 0." and the action is "not available" |
| Another screen than 3440 x 1440 at 100% | nothing is said (owner, 2026-12-22) |
| The choices | toggles, all off at the start: "Update the cooldown slots on my character", under it and set in "Show skill inputs in-game", then "Update the quick slots and their keys" (owner, 2026-12-22: no "Also" in front; 2027-01-01: "Update" and the skill inputs) |
| "Show skill inputs in-game" | "not available" while the cooldown slots are off, with "Only with the cooldown slots updated."; else "Replaces the notes the character has for these skills." When no skill has a text, it is "not available" with that reason. Turning the cooldown slots off turns it off; turning them on again brings it back ([decision 0097](decisions/0097-skill-inputs-are-a-choice.md)) |
| Rows with the skill inputs on | below 25%, Rows becomes 25%, with a message under the choice: "Your row spacing was adjusted to 25% to make room for the skill inputs." and the button "Leave it at 10%" (its own number), which puts Rows back (owner, 2027-01-01). Turning the inputs off puts it back too. Rows is not raised again in this dialog once the user pressed that button, or set Rows with the inputs on |
| A note the user wrote with a character the game does not know, with the skill inputs on | a warning under the choice, and the layout can be applied anyway (owner, 2027-01-01): "You have text in skill inputs that might not be shown properly in-game." and the button "Show texts", which lists them, "Fox Claw: ⇧ + E", and becomes "Hide texts". Nothing is said about a usual input or the combo's |
| A skill of those slots has no number | that choice is "not available", with the reason under it: "The app does not know the game's number of Ghost Step." |
| Character, with the folder | a field, shown only while a choice is on. It lists every character, in the groups of the key picker ("Quick slot keys"), whoever the item is for. None is chosen at the start, and the field says "Choose a character", unless exactly one character has, for sure, the class and the spec of the layout (owner, 2026-12-22: "Class and spec"): that one is chosen, also when the characters are read after the dialog opened. Apply layout is "not available" until one is chosen (owner, 2026-12-22). With no character at all, all the choices are "not available": "The game's folder has no character yet." |
| Character, by hand | the file the user picks is the character |
| Account, with the folder | the character's account, when a character is chosen. Else the only account of the folder. With more than one account and no character, a field "Account" lists the account numbers, those of the item's own characters first, with "Choose an account" and nothing chosen at the start; Apply layout is "not available" until one is chosen. The app never guesses an account |
| The folder could not be read when the dialog opened | "The game's folder could not be read." with "Close this and try again. If it keeps failing, connect the folder again." Apply layout is "not available" |
| "Is the game closed?", with the folder | one tick box, "Black Desert is closed", not ticked at the start, with "The game must be closed. While it is open, the new layout does not show, and the game writes its own settings over this change when it closes." (owner, 2026-12-22). Apply layout is "not available" until it is ticked (decision 0033, point 4) |
| Files, by hand | "Choose your gamevariable.xml", and while a choice is on, "Choose the character's gameVariable.xml". Each shows the chosen file's name and size, and where to find it. A file the app cannot write into, or one not named gamevariable.xml (in any case), shows "This file cannot be used." with the reason. "Prepare the files" is "not available" while a file is missing, refused or still being checked |
| The summary | one quiet paragraph that says exactly what is written, such as: "This writes the places of the 31 slots the layout uses to Preset 1, and hides the other 9. On Sample Ninja A it puts a skill in 18 cooldown slots and 13 quick slots, and sets the key of 3 quick slots. It empties the other 2 cooldown slots, and deletes the notes it can find for them. Every other quick slot and key of the character stays as it is. A copy of each file is kept first, in bdo-combo-data\game-backups." When slots of a choice that is on have a skill and are not on the layout, "2 of these slots stay hidden: they are not on the layout." follows (or "1 of these slots stays hidden: it is not on the layout."). With the skill inputs on, "It shows the input of 17 skills under their cooldown slots, in place of any note there." stands before "It empties". The sentence "It empties" shows only with the cooldown slots on and fewer than 20 of them in the layout (owner, 2026-12-22: such slots are emptied). The last sentence about the character is, with only the cooldown slots on, "The quick slots and keys of the character stay as they are.", and with only the quick slots on, "Every other slot and key of the character stays as it is." A slot the layout does not use is hidden; its place is not written. With several accounts it says "to Preset 1 of account 1000001", or "of the account you choose" until one is chosen. A layout with no skill: "This hides all 40 slots in General: the layout has a skill in none of them.", or "the layout shows none of them." when its skills are all in slots that are not on it. By hand it says "In the character's file" and ends "Nothing on your disk changes until you put the downloaded files in place." |
| A picked file that can no longer be read, by hand | "The file could not be read." with "Choose it again." |
| The buttons | Cancel, and "Apply layout" with the folder or "Prepare the files" by hand |
| Applied | the dialog closes, and a message above the Library's cards, or above the picture on the combo and layout page, says "Applied to Preset 1 of account 1000001, and to Sample Ninja A." then "Start the game to see it. The files as they were are in bdo-combo-data\game-backups\2026-12-22 21-14-05." The account's number is always in it. It stays until closed, or until Apply layout is pressed again |
| The files already hold all of it | the same message, with "The game's files already hold this layout in General of account 1000001." and "Nothing was written." Said only with every choice on. With one off: "Nothing was written: what you chose to apply is already in General of account 1000001." and "Not compared: the cooldown slots and their skill inputs, and the quick slots and their keys. To apply them too, turn on their choice.", naming only what was off (owner's report, 2026-12-23) |
| Not applied | the dialog stays, with a message under the summary, and the tick box is not ticked any more: each write is confirmed anew (decision 0033, point 4). What happened, in weight 600: "Nothing was written." with the reason of the check that refused; "The file changed since it was read." with "Nothing was written. Close the game and try again."; "The copy could not be made." with "Nothing was written. Try again."; "The character's file could not be written." with "It is as it was.", which file was written and the folder of the copies; "The account's file was written, but the app could not check it." with "It may not hold what was meant.", and which copy to put back where before the game is started |
| The files are ready, by hand | "Prepare the files" downloads nothing. The dialog then shows "The changed files are ready. Nothing on your disk has changed yet." and the steps: close Black Desert; keep a copy of your own files; then one step for each file, with its own button, "Download the account's gamevariable.xml" and "Download the character's gameVariable.xml", each followed by where that file goes and by what to do when the browser gave the download another name, such as one with "(1)"; start the game (decision 0033, point 5). The files are told apart by their button and their folder, never by "(1)". No sentence says a download happened: the app cannot know. The one button at the bottom is "Close". No script is ever downloaded |

## Characters

Approved by the owner on 2026-12-20 with mocks 58 and 59. The rules are in
[decision 0038](decisions/0038-class-and-spec-of-a-character.md); which
class and spec count, in [saved-data.md](saved-data.md), "What the app
finds".

| Detail | Rule |
|---|---|
| A card | the face picture, "Name (optional)", then Class and Spec side by side; on a phone under the picture, one over the other. Two cards per row, one on a phone |
| Class | every class of the game. It shows the class that counts; with two or more found and none chosen, "Kunoichi or Ninja" in quiet text; with none, "Choose a class" |
| Spec | Succession and Awakening, or "Choose a spec" with none. Not available with the one spec of a class that has one ("Ascension"), and with "Choose a class first" while the character has no class |
| Choosing a class | takes away the spec the user chose before |
| What is saved | only what the user set. A class or spec the app found is shown and not saved |
| The line under the fields | says where the values came from, in quiet text; in the text colour when the class is missing. The texts are in the table below. No line when the app found nothing and the user chose the class |
| Count | "6 of 8 can be picked": the characters of the folder with one class, named or not |
| Card's name for screen readers, and in Remove | the name; else the class and spec; else "Character 4" by its place, or "Number 1234567" when it is no longer in the game |
| No folder | nothing is found: the cards show what the user set |
| The Library's Character filter | the characters with a record, by name, else by class and spec |
| Save, Edit, New layout | list the characters with one class, of the item's class, named or not, also one the user never changed |

| Class | Spec | Line |
|---|---|---|
| found | found | Class and spec found from its skills. |
| found | not found | Class found from its skills. They do not tell the spec. |
| found | chosen, none found | Class found from its skills. You chose the spec. |
| found | chosen, another found | You chose the spec. Its skills say Succession. |
| found, with one spec | | Class found from its skills. Archer has one spec. |
| chosen, another found | | You chose the class. Its skills say Ninja, Succession. |
| chosen, two or more found | | You chose the class. Its skills fit Kunoichi and Ninja. |
| two or more found | | Its skills fit Kunoichi and Ninja. Choose one, so it can be picked. |
| none | | Choose a class, so it can be picked. |

Agent, 2026-12-21, from the build: the lines with "You chose the class" and
"Class found from its skills. You chose the spec.", which mock 58 does not
draw; classes are named in the game's order, so "Kunoichi or Ninja"; a class
or spec the user picks is saved also when it is the one found.

## Skills

Approved by the owner on 2026-12-24 with mocks 88 to 97, and on 2026-12-26
with 140 to 143 (a frame of the timeline pressed). Built, not accepted
by the owner yet. Where
the values come from is in decisions
[0047](decisions/0047-reading-the-game-files.md) to
[0049](decisions/0049-times-and-links-from-the-game-files.md); how our own
values go over them is in
[0056](decisions/0056-our-own-values-over-the-game-files.md). The numbers in
the mocks are examples; the app reads the real ones from the data files.

| Detail | Where |
|---|---|
| Under the title line: the Class field, then the client version, region and date the values were read | Skills |
| The list at the left is one list: skills with damage first, then those without, each part by name without "Prime:", "Absolute:" and the like. A row has the icon, the name, the damage of all hits and the cooldown | list |
| A skill we modified keeps its place in the list and has the pencil and "Changed" before its line. A skill we left out has the same mark: "Changed, left out". No groups by kind of change | list |
| One skill shows, from the top: name, keys and number; the figures; the hits, each with its damage, the frame it lands at and what it gives; the effects | skill |
| "Frames and cancels": the timeline of one start. A switch chooses the start, a select when there are more than three; the attack speed is a slider | skill |
| The tabs: "Cancels into", "Cancels from", "Pieces and buffs", the first two with their count | skill |
| A cancel has its first frame, the hits landed by then, the frame after all hits, the start of the next skill, and its condition. A condition we cannot judge begins with "Not sure" | tabs |
| Frames count 60 a second and are called estimated: they come from the files, not from footage | skill |
| A changed value shows ours, the pencil, and "Read automatically: <value>" under it. A box under the figures says what was changed, why, both values and the source | skill |
| A skill whose damage is in part from a class sheet has the same: ours, "Read automatically", and a box "From a class sheet: Spirit Arrows" with why, both values and the link. The combo builder says nothing of it ([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md)). Owner, 2026-12-27 | skill |
| A skill we left out shows why, the source, and a table beside the skill the app uses in its place. That skill has a line that links back. The Skills page is the one place that shows it: no combo or layout offers it. Owner, 2026-12-24 | skill |
| "Values from other sources" beside the title opens "Other sources", over all classes ([decision 0078](decisions/0078-values-from-other-sources.md)): the skills with a value of ours, the skills left out, the HP of monsters (as measured, without the 10% of [decision 0077](decisions/0077-whole-pack-in-the-generator.md)), and what other sites give or we chose as a whole. A part with no row is not there. Owner, 2026-12-27 | Skills, "Other sources" |
| The texts never blame the game. For a changed value they say that the automatic reading did not work out how the skill behaves, and that we corrected it by hand. For a skill left out, only: "This skill is still present in the game files but it cannot be used anymore." What the app uses in its place is beside it, not in that text. Owner, 2026-12-24 | every text on a change |
| When the tooltip and the files disagree, the skill still shows everything, with a short message that says what does not fit. When the files give more hits than the tooltip lists, the files count. Owner, 2026-12-24 | skill |
| On a phone the list, the skill and "Other sources" are three pages. The cancels are rows, not a table, and each row of "Other sources" is a list of labels and values | phone |
| Loading, failed, nothing found, no frames, a value we added, no cancels: the texts of mock 94 | Skills |

Where each value comes from, and what the mocks do not say. Agent, 2026-12-24.
Fields are those of `game-skills.json`
([research-data-files.md](research-data-files.md)); `src/data/skillPage.ts`
works it all out.

| Detail | Rule |
|---|---|
| Address | `#/skills?class=Hashashin&spec=Succession&skill=5493`, and `#/skills/other-sources`. With no class: the first of the app's class list. With no skill, or one the class does not have: the first of the list on a computer, the list on a phone. Another skill is a step for Back, another class is not |
| Damage, hits | the sum over `damage`; "both hits" for two. The row of the list has the same damage |
| Hits a Succession passive adds | they count in the damage and the hits of the figures and of the row, as in the combo builder: 92,521% in 39 hits for Prime: Razor Wind IV. Those of the route the figures are of; with several starts that have the tooltip's hits, the best. One that needs a condition nobody could judge is left out. They are not in the table of hits nor in the timeline: under the table, "Not in the table: 26 hits of 953% from Succession: Feathers of Lemoria." for the start shown. Owner, 2026-12-27 |
| More hits in the files than the tooltip lists | the route with the most attacks, the first of those (the starts, then the key held), has more than the sum over `damage`, and they do more damage: the damage and the hits of the figures and of the row are those of these attacks ([dps-method.md](dps-method.md), "A class from the game's files"). A message under the figures gives both numbers, in one of the two forms below. Not when `damage` is our own value |
| That message, when the files have the `tooltip_hits` (a line stands for several attacks) | "The tooltip and the files do not agree." and, for Absolute: Splashin' Around, "The tooltip gives 12,798% in 6 hits; the hits read from the files add up to 17,064% in 8 with the key held. The figures above are from the files." "Hits in the tooltip" then reads "6, the files have 8" |
| That message, for any other (nearly all have a "max" in a damage line) | "The tooltip and the files count the hits differently." and, for Violation III, "The tooltip gives 6,052% in 2 hits, not counting any "max" hits; the hits read from the files add up to 24,208% in 8. The figures above are from the files." "Hits in the tooltip" then reads "2 without any "max", the files have 8" |
| Where the files' hits are, in both | nothing for the first start, " with the key held", or " from Start 3" |
| Of the damage in PvP | the tooltip line "N% damage in PvP only"; no figure without that line |
| Effects | the lines of `tooltip`, in its order; "->" is written "then" |
| Icon | from `skill-tooltips.json`; without one, the skill number |
| Table of hits | the attacks of the start shown, the damage as the DPS method gives it. No table when the attacks cannot be told apart: more of them than hits on one enemy, damage of another skill, of a stronger version, or a `hits_check` that starts with `NO` |
| Hits that do not add up | when a start, or the route with the key held, has as many attacks as the tooltip has hits and their lines add up to another damage (Absolute: Dark Split), no line that is missing belongs to another way of using the skill (`line_elsewhere`, as for Prime: Divider IV), and the row above on more hits does not apply: the table of every start shows, with "The damage of each hit may be wrong." and "The hits of this skill as read do not add up to the damage of the tooltip." under it. The figures stay the tooltip's, as the DPS method counts them |
| Hits landed, when the files have more attacks than hits on one enemy | "None", "Some" or "All" in place of "0 of 2" |
| What a hit or a buff gives | `gives`; crowd control (type 14) by its kind, for the kinds named in [effects.md](../docs/research/game-files/effects.md); else "Not known: effect type 31". Kinds 2 and 22 have only a candidate there, so they show as not known. Owner, 2026-12-24 |
| When a buff is given | by the hits that name it; "On use" when no hit does, and "Not known" for crowd control no hit names |
| Which start shows first | the first that has hits. `continues` is one more start, "Key held" |
| Attack speed | 0 to +80%, in steps of 1; it stays when another skill opens |
| How a start is named | "Start 2 of 3"; a skill with one start says "Start 1 of 1", in the tables and on a phone. Owner, 2026-12-25 |
| Pressing a frame of the timeline | each row, a frame and its skills, is pressed over its whole width. "Cancels into" opens if another tab is open, with the skills of that frame first, highlighted, in the order they had, then the others as usual. Pressing the row again, or "Usual order", goes back. Another row takes its place: one at a time. Owner, 2026-12-26 |
| Which skills belong to a frame | those the row names, found by their number. A skill that loses hits at its first frame is in two rows, that one and the one after all hits, and has one cancel in the table: it comes first for both |
| The line over "Cancels into" | "Press a frame in the timeline to put its skills first." when none is pressed, so the table never moves. Then "The 5 skills that can start at frame 23 come first." with the button "Usual order"; when hits are lost "The skill that can start at frame 109, losing hits, comes first." |
| Where the page is after a frame is pressed | it moves only when the first of its skills is out of the window, and only as far as needed |
| When a pressed frame ends by itself | with another skill, another start or another attack speed: the frames change. It is not in the address |
| What screen readers hear of a row | what it shows, after the word "Frame": "Frame 23, 5 skills", without the names, which the table has; one or two skills by name: "Frame 109, hits are lost, Prime: Piercing Tornado" |
| Where the page is after a skill is chosen | on a computer the page moves up only until the skill's first panel is 16 px from the top of the window, and not at all when that panel is lower, so the list stays in its place. A short skill beside a filtered list can still move it: the page is then too short. At the top of the page when Skills opens from another page, and on a phone. Back finds the page where it was. Owner, 2026-12-25 |
| Cancels from | one row for each start of the other skill, "Key held" included; the count is of different skills |
| After all hits, with no way out there | a dash |
| Conditions | "Not sure: only while <skill> is not learned", "needs Black Spirit's Rage", "needs stamina"; any other: "needs something we could not read". A cancel that needs several names them all, with a comma between |
| A source | `user, <date>` reads "Tested in-game by Ichiroku, <date>". A link is named by what it is, with who made it and its date: "Video by Kslpx, 2026-09-09", "Class sheet by Netherax, read <date>", "Patch notes, read <date>" |
| Not shown | `form` and `summons`: no mock draws them |

## Share

Decision [0093](decisions/0093-sharing-with-links-and-images.md); mocks 186 to
190. The button is on the page of every combo and layout, also on a phone. What
it shares is what the page shows, with changes that are not saved yet.

| Part | Does |
|---|---|
| Title | "Share combo" or "Share layout", with the name of the item under it, and Close |
| Link | the address, only to read, with Copy link. Under it "Opens this combo with its layout.", "Opens this combo.", "Opens this layout with its combo." or "Opens this layout." |
| Which link | ready-made items without stats: `<site>/combo/<folder>/<id>/` or `<site>/layout/<folder>/<name>/`, with `?layout=` or `?combo=` when it shows another one than it starts with. Anything saved, or with stats: `#/shared/<version>.<data>` ([saved-data.md](saved-data.md), "The data in a link") |
| Share with my stats | on a combo's page only, and off each time the window opens. Off: "Everyone sees the damage with their own stats." On: "Opens with your AP, gear and buffs instead of theirs.", and link and image change with it. "You have set no stats yet." and not available while the stats are those of a first visit |
| Image | a PNG 1600 px wide: the layout with every slot in view, then the name, class and spec, DPS (%/s) and duration, then the skills in order, 22 in a row. With no layout: no picture, and larger skills, 11 in a row. With no combo, or no DPS: no figures. The figures are those on the page, or those with the user's stats while the link has them. "Making the image" is as high as the image |
| Screenshot | the app's own, whatever the user chose for their pages; on a phone the one of 1920 x 1080. Someone who uses their own gets "Use my screenshot", and "Use the app's screenshot" to go back. It is not remembered. With it: "Your screenshot may show the chat or other players' names. Look at the image before you share it." |
| Copied | the button that was pressed says "Copied" for 2 s |
| The browser refuses | "The image was not copied", with Download image; "The link was not copied", to select it by hand |

### Previews in a chat

The build makes them (`npm run build:previews`, `scripts/build/previews.mjs`),
so they change only with a deploy.

| Link | Preview |
|---|---|
| a ready-made combo or layout | its name, "Ninja, Succession. Combo with 21 skills and its layout." or "Ninja, Succession. Layout with 18 cooldown slots and 13 quick slots.", and the image of Share, with typical stats and the screenshot of 1920 x 1080, as a JPEG. With `?layout=` or `?combo=` it is still that of the item as its page starts |
| any other, such as a shared link | "BDO Combo", "Skill combos and UI layouts for Black Desert Online." and an image with that and the skills of C1, no layout |

The address of a ready-made item is a small page that sends a person on to the
app, with what follows the `?`. With no JavaScript it shows a link.

### Opening a shared link

`#/shared/<version>.<data>` is the combo page, or the layout page when the link
has no combo. Its items are in memory only: the details end with "Shared with
you, not saved", and the back link is "Go to Browse". No page of the navbar is
marked.

| Part | Does |
|---|---|
| Save | saves the combo, the layout and their link together, with new ids, and opens the saved page in place of this one |
| Unlock | asks to save first, then opens the saved page unlocked |
| Open in combo builder | takes only the steps: the builder has a new combo, and the user's stats |
| Change combo, Change layout, New layout | as on a ready-made item's page: nothing is assigned to a shared item. Another item's page opens without the shared ones |
| Link with stats | the page starts with them, also after a reload: "With the shared stats: ...", "You are seeing the shared stats" and "Back to my stats", or "See typical stats" for someone who has set none; then "This combo was shared with other stats" and "See it with those stats". Opening Stats goes to the user's. The user's own stats never change. Shared stats that count the same as the user's: no message. Saved, they are the stats the combo was made with |
| Link without stats | the user's stats, or the typical ones, and no message |
| Damaged link | "This link is not complete", "Part of it was lost when it was copied. Ask for it again." |
| Link of a newer version | "This link needs a newer version of the app", "Reload the page, then open the link again." |

## Accepted, not built yet

Nothing now. A decision that changes this file and is not built yet has a row here: the
decision, its mocks and the sections it changes.

## Open questions

- A ready-made combo opened in the builder and saved: are its layouts
  assigned to the copy? For now no link is copied, because the steps may
  differ; Save on the ready-made combo's own page copies them. The other
  option: copy each link, without the steps that changed.
- The combo builder says which combo it holds in a line under the title
  ("Changing "Test combo"."). No mock draws a combo opened in the builder.
  The other option: no line.
- Turning Loop on or off counts as a change that is not saved, for a combo
  opened from another. The other option: only the steps and their waits
  count.
- The line "2 skills have no timings. They add no time and no damage."
  under the figures of a card (decision 0039, point 7) is not built. The
  one card that can show figures of such a combo is a saved combo's card in
  Change combo. A card has no place for a line under its figures, so it
  needs a drawing first. The line is on the combo's page.
- A saved combo of a class or spec that is not in the app's list of classes
  (such as one from an imported file) opens in the combo builder, but the
  builder does not keep it over a reload: it starts empty again. For now
  left so; the saved combo itself is not changed.

- Skills in a layout of a class with no research, from
  [decision 0042](decisions/0042-skills-in-a-layout-of-any-class.md). The
  owner accepted it on 2026-12-22 without speaking of these; each has the
  default taken:
  - Which skills the window lists. Default: one row for each skill, as the
    combo builder (row 1). The other option: every rank of every skill.
  - What the slot saves. Default: the skill number, as text (row 2). The
    other option: the name.
  - Step of a combo and slot of a layout. Default: a step lights the slot
    that holds the same number (row 6). The other option matches by name, so
    another rank lights it too.
  - When the table is read. Default: only for the page of such an item, and
    for the Library when a card names such a skill (row 8). The other
    option reads it with every page.
  - No mock draws the window for such a class. Default: mocks 30 and 33,
    with the number in place of the icon. The other option: a drawing first.

- Import my keybinds, from
  [decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md).
  The owner accepted it on 2026-12-22 without speaking of these; each has
  the default taken:
  - A key that is left out. Default: the slot ends with no key (row 29). The
    other option keeps the key the layout had.
  - The character chosen at the start. Default: the one the key picker
    showed last, else the first of the list (row 31). The other option
    chooses none.
  - Connect folder is offered in the dialog when the folder is not connected
    (row 32). The other option: only the file button.
  - A character with a settings file under more than one server folder.
    Default: the first one found is read, as the key picker does (row 33).
    The other option refuses, as a write does.
  - Which characters the import lists. Decision 0037, point 5, lets a
    character with no name or no known class be picked in the key picker
    only. Default: the import lists the same characters as the key picker
    (row 34). The other option lists only characters with a name and a
    class.
- Layouts from the game, from
  [decision 0054](decisions/0054-layouts-from-the-game-in-the-library.md):
  - How an empty preset is told from a saved one: `unverified`, because all
    three of the owner's presets hold a layout
    ([format.md](../docs/research/ui-file/format.md)).
  - A combo card whose picture shows a layout has no full screen button.
    The other option: the same button there.
- What happens to a character's items when its class is changed. For now they
  keep it, also when they are for another class.
- How a user stops using the game's folder once it is connected. Not drawn.
- The path to copy when the wrong folder is chosen is
  `%USERPROFILE%\Documents\Black Desert` in mock 40. That the browser's
  folder window accepts it is `unverified`, and it is wrong when OneDrive has
  moved Documents.
- Combos with the same figure, such as several with none: which comes
  first. For now they keep the order of the data file.
