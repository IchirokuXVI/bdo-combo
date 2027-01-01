# Design standard

Status: accepted
Last updated: 2026-12-31

The parts and rules every screen is built from
([decision 0019](decisions/0019-one-design-standard.md)). Drawn as screen 27 in
[`docs/design/`](../docs/design/README.md). The owner approved the page header on 2026-12-17; the other
values came from the agent and were approved with the mocks, as the target
for development, on 2026-12-17. The folder bar, character card and the lists of
changes and earlier versions were approved with mocks 38 to 52 on 2026-12-19,
and the parts for quick slot keys with mocks 54 to 57 on 2026-12-20. The
owner approved mocks 69 to 75 on 2026-12-22, 69 with changes to its texts,
and the parts for the Skills page with mocks 88 to 97 on 2026-12-24. The
parts of Stats came with mocks 98 to 103 and 112, approved on 2026-12-24;
where those mocks and this standard disagreed, the owner chose on the same day
to keep the standard (the tick of a chosen row, the message with its icon, 16 px
text in fields). The warning icon and the cards of one size came with mocks 137 to 139,
approved on 2026-12-25. The combo timeline and the collapsed row came with mocks 133 to
136; the owner chose their place on 2026-12-24.

## Colours

| Name | Value | Used for |
|---|---|---|
| Page | `#121917` | background, fields, text on amber |
| Panel | `#1C2622` | cards, dialogs, bars |
| Raised | `#26332D` | anything on top of a panel |
| Line | `#34443C` | dividers, current item |
| Border | `#6F8279` | anything that can be pressed, chart bars |
| Quiet text | `#A9B8B0` | labels, help |
| Text | `#EEF3EF` | text, fill of a pressed button |
| Accent | `#F2A93B` | the main action, on, the current skill |
| Faster | `#7FE0AE` | only the time of a skill made faster by the one before |
| In use | `#F2554B` | only a key in use on the drawn keyboard: its outline, and 42% of it over the panel colour as its fill. Contrast of the outline on the panel 4.6:1, of text on the fill 7.7:1 (`computed`) |

Black (`#000000`) only for the bars beside a screenshot, the dark edge
under the title line, and shadows. Gradients and shadows use these same colours. Text needs a
contrast of at least 4.5:1, a border at least 3:1 on page and panel.

## Text

Barlow for text, Barlow Condensed 600 for titles and numbers. The font
files are served with the app and never requested from another site
([decision 0028](decisions/0028-fonts-and-styling.md)).

| Size (px) | Used for |
|---|---|
| 56 | page title |
| 40 | main number |
| 28 | page title on a phone, dialog title, other numbers |
| 22 | headings, card names, tabs |
| 18 | small numbers |
| 16 | text, fields, buttons |
| 14 | labels, help, notes |

Weights: 400, 500, 600.

## Sizes

| What | Value (px) |
|---|---|
| Spacing | 4, 8, 12, 16, 24, 32, 48 |
| Corner | 2 icons, 4 controls, 6 panels |
| Height of anything that can be pressed | at least 44; icons inside the layout picture can be smaller |
| Skill icon in a list | 32 |
| Skill icon in the combo strip | 44 |
| Class icon in a list of options | 28; 24 in the closed field |
| Icon in a control (field arrow, tick, order arrow) | 16, bold weight of the Phosphor set |
| Page width | 1320 at most |
| Small dialog, wide dialog | 520, 1160 |
| Line width | 1, 2, 3 |
| Phone layout | narrower than 768; checked at 390 |
| Card, narrowest | 340; cards fill the row, one column on a phone |
| Character card, narrowest | 480: two per row in a wide dialog, one column on a phone |
| Picture of a card in a row | 240 wide, 16:9 |
| Face picture | 112 x 144; 88 x 113 on a phone; 28 x 36 in a row of a list |
| Button of the folder bar, narrowest | 180 |
| Toggle switch | track 44 x 24, knob 18 |
| Combo builder | a step of the combo 60 wide, the drop mark 4; in the bar of the selected skill Hits 172 with its label, Clone 128, Remove 200, and on a phone Hits as wide as the bar with the two buttons under it; a row of the lists 270 at narrowest; the lists 560 and the side column 300 before they share a row; the search field 420 at most |
| Generator | Style and Skills 224 wide, Start from 232, Generate combo 184; a result 166 high, 352 on a phone; the message 136 high on a phone; the column of excluded skills 380; a row of a skill 56 high; the progress bar 4 |
| Button at the end of a suggestion | 44 wide, 56 on a phone |
| Seconds field beside a tick box | 60 |
| Stats | the field of a stat 112; the columns "Added" and "Used", and what a row of add-ons adds, 72; the column with the monster, the stats and the add-ons 480 and the column of ticks 560 before they share a row |

## Page header

Every page has it; the full screen view does not.

| Part | Look |
|---|---|
| Navbar | flat bar in Panel, 56 px high, one line (Line) under it. From the left: the app's name (title font, 22), a link 44 px high that is never marked as current, 32 px, then the names of the pages (16, weight 500, quiet text), each with 16 px at each side. At the right end the buttons Characters and Stats, as the names, with an icon of 16 px before the word. No menus. Mock 198 |
| Navbar, on a phone | one row, 48 px high and the line: the app's name, Browse, Library, Builder and the button More (an icon of 20 px in 44 x 44). It fits at 360 px |
| More | a box under the button, Raised, outline in Border, 200 px wide, one row of 44 px for each page and button. The current page in it is amber, weight 600, and More then has the diamond |
| Current page of the navbar | light text; an amber diamond of 8 px on the line, with a ring of 2 px in the page colour; an amber glow of 112 x 44 px rising from the line, 72 x 36 on a phone. Diamond and glow are centred on the word and have the same size for every name |
| Name under the pointer | light text, no diamond |
| Title | one size on every page, 56, and 28 on a phone. It starts at the same place on every page and is on one line, so the title line, and the Class field under it, never move. On a phone "Combos and layouts" fits at 360 px. Only a long name that the user or a creator gave can wrap there. Owner, 2026-12-26 |
| Emblem | three diamonds, sides of 36, 50 and 36 px, left of the title. On a phone 0.62 of that, on every page |
| Title line | runs from the emblem to the right edge and ends in a small diamond |
| Above the line | title, then the page's actions at the right end |
| Under the line | the Class field with its label at the left, then a line of quiet text 24 px after it (Browse, Saved, the combo builder and Skills, always in the same place); on the other pages the back link, then the details. On a phone the field, the text and the actions share one panel |
| Tabs | light text, an amber glow as wide as the tab and an amber diamond of 12 px on the line under the current tab; a grey one (`#A9B8B0`) under the pointer. On a phone a tab can have a shorter name: "Into (26)"; then, and with three or more tabs, each has 12 px at each side there, not 24 |

| Page | Emblem shows |
|---|---|
| Combo | its first three different skills, the first one in the middle |
| Browse, Library, builder, Skills, design standard | the page's own symbol in the middle, an ornament on each side |
| Layout with no combo | the layout symbol |

A long title is cut with dots; on a phone it wraps. Nothing but the current
page of the navbar and the current tab gets an amber diamond.

## Parts

| Part | Look | Rule |
|---|---|---|
| Main button | amber fill | at most one per page or dialog; never repeated in a list |
| Other button | outline | |
| Pressed button | light fill | a button that stays on, the chosen side of a switch between two lists |
| Not available | dashed outline, quiet text | |
| Minor button | underlined text | |
| Toggle switch | round track and knob, label right of it. Off: quiet outline and knob on the page colour. On: amber track, page-coloured knob on the right. Not available: dashed track, quiet text. A setting that needs a warning has a help line (14, quiet text) under its label | on and off; a switch to assistive tech |
| Field | label on top (14, weight 500), then an outlined box on the page colour, 44 px high, with a caret 16 px in from its right edge. It opens a raised list under it, one row per option, 44 px high; the chosen row is weight 500 with a tick at its end, and the list keeps its width whichever is chosen, the row under the pointer or keys has the line colour. An option may start with an icon. Options can be in groups: each has a title (14, weight 500, quiet text) that cannot be chosen, with a line above it; in the list a row can start with a picture and end with a detail (14, quiet text), such as a face and "Ninja, Succession". A field can show the picture of the chosen option before its name (24), such as a class icon; its rows then have the picture at 28. A field with many options can have a search field at the top of its list (mocks 76 and 77): a magnifier, then quiet words that say what it searches ("Search classes"); it has the focus when the list opens, except on a touch screen, where it gets it when pressed. Typing leaves the options with those letters anywhere in the name, capitals or not, and marks the first; the arrow keys move the mark and Enter chooses it; with none left the list says "None has that name."; Escape or a press outside closes the list and keeps the choice. Choosing the chosen option again is reported too. With nothing chosen yet it says what to do in quiet text ("Choose a class"). Not available: dashed outline, quiet text, no caret, and it does not open; it shows its one value, or what to do first ("Choose a class first"). An option can be not available: quiet text, the reason at the right of its row ("not available"), and the pointer and the keys skip it. A field that may stay empty can have an amber outline while something is picked, and its label can be for screen readers only when a row of fields has one heading | a list of options to pick one from, such as Class; every list of options in the app uses it, never the browser's own |
| Text field | label on top (14, weight 500), then an outlined box on the page colour, 44 px high, then a help line (14, quiet text). A number has its unit at the right end of the box, in quiet text; not available, the outline is dashed and the value stays | one line of text, such as a name, or a number |
| Switch between lists | two or three buttons in one outline; the chosen one is a pressed button | Combos or Layouts on Browse; All, Combos or Layouts in the Library |
| Card | panel; the layout miniature (16:9), then the name, the class line, the numbers and the card's buttons. On Browse the buttons are beside the numbers and nothing wraps, so every card has one size: numbers 22 and gaps 24; on a card under 400 px wide, numbers 18 and gaps 8; under 340, also 12 px at its sides and in its buttons, and 4 px before a warning icon (mocks 137 to 139). Where a card has more buttons, they are on a line under the numbers. Never a message under them: a problem with a number is a warning icon beside it | one combo or layout in a list |
| Full screen button | an icon button, four corners, with the name "Full screen, <layout>" for screen readers; beside the card's other buttons, never on the picture (mock 85) | every layout card on Browse and in the Library |
| Small preview | raised box, pressed as a whole; the layout miniature (16:9), then the name (16, weight 500) and one line (14). An empty one is on the panel colour, says "Empty" and cannot be pressed. It is not a card: the narrowest card width is not for it (mock 78) | the layouts from the game, in the Library |
| Card on screen now | a card with an amber outline, 2 px; its button says "On screen now" and is not available | Change combo, Change layout |
| Card in a row | panel; the miniature at the left (240), then the name, the class line and the characters, then the buttons at the right end; on a phone, a card. A card can have one more line (14) under the characters: why something cannot be done with it in weight 600, then how to fix it (approved mock 32) | the Library |
| Menu | raised box under its button, one row per option, 44 px high or more; a toggle row uses the toggle switch | options of one button. The button is an icon button, or the page's main button with an icon before its text (Create new) |
| Tick box | 16 px box, amber with a page-coloured tick when on, in an outlined row 44 px high or more, 8 px between rows; the row's outline is amber when ticked | only to pick any number from a list |
| Choice row | outlined row 44 px high or more with a 16 px radio button, 8 px between rows; the label, then a help line (14, quiet text). Amber outline when chosen; dashed with quiet text when not available. The question can show above the rows (weight 500), and rows with short labels can be two a row, each at least 188 px wide (mock 69, approved 2026-12-22) | one of a few options that need explaining, in a dialog, such as Change screenshot |
| Dialog | panel with a border-coloured outline, 520 wide, 24 px inside, 48 px from the top (16 on a phone), over the page under 78% black; title (28), a quiet line, the fields 24 px apart, then the buttons. Taller than the window, it scrolls. 1160 wide for a question that needs the room. The action is not available while there is nothing to do, at the same width; one more choice can be at the left of the bottom row. Once its work is done and nothing is left to ask, it has one button, Close (mock 70, approved 2026-12-22) | asks something (rule 4). Cancel and Escape close it, a press outside does not |
| Wide dialog | the same panel, 1160 wide, with Close at the right of the title and no buttons at the bottom; 16 px inside on a phone | browses something (rule 4), such as Characters |
| Tall window | a wide dialog as high as the window whatever is in it, with a line of quiet text under its title; its lists scroll inside. On a phone it is the whole screen, without that line | two lists that change while they are used, such as the skills of the generator |
| Settings bar | a panel: fields side by side, each with a line of quiet text (14) under it, then a line, then a message at the left and the main button at the right. Every message has the same room. On a phone all of it is one column, with the message under the button | what a search starts from |
| Progress bar | 4 high, the done part in the text colour on the line colour, under what is being done and its percent | work of more than a second whose end is known |
| Generated combo | a panel of one size: figures (label 14, value 28 in the title font), its icons (32) and one line of quiet text, with two buttons at the right, under them on a phone. Before there is one, a dashed outline with what will be there | a result of the generator |
| Message | box with a light outline, an icon (16) before the text | what happened in bold, then how to fix it; never colour alone |
| Slot box | raised box beside the selected slot, 264 px wide: the slot's name (22, title font) as a 44 px square button, at half opacity with two swap arrows (32) over it under the pointer and with the focus; its kind and skill; the skill's text as an outlined button over the whole width, cut with dots, with a pencil (16) at its end (not available, "No text", for a slot with no skill). A quick slot has its key there, "ALT + 8" or "Set key", also with no skill; then Choose skill and Remove. Always the same size | while editing a layout |
| Add button | an other button with a plus icon, the kind of slot and its count in quiet text ("18 of 20"); pressed while a slot is dragged from it, not available at 20 | dragged onto the layout, while editing it |
| Dragging buttons | two icon buttons in one outline, a hand and a dashed square, each 50 x 44, the one that is on pressed; 16 px left of the view buttons, only while the layout is unlocked. The help text beside the add buttons (14, quiet text) says what to do: "Drag a new slot onto the layout. Drag an icon to move it.", "Drag over slots to select them. Hold Ctrl or Shift to add more.", or "11 slots selected. Drag one to move them all." It keeps the room of its longest text. In a bar with no play controls, the add buttons and the help are in a row of their own under the others | what a drag over an empty part of the layout does (screen 214) |
| Skill window | a wide dialog with a search field, a map of the layout (240 wide) with the slot in amber, Move to another slot over Remove slot (for a slot that is not on the layout: no mark, a line with the warning icon, and Show on the layout over Move to another slot and Remove skill), then the skills in columns, each an outlined row with its icon, name and the slots it is in; the skill of this slot has an amber outline | choosing the skill of a slot |
| Slot window | a wide small dialog with two groups side by side, one under the other up to 1100 px: a title (22), a line of quiet text, and 20 tiles in fives (threes on a phone), 56 high and 8 apart: icon (32) or a dashed square, the slot's name (18, title font) and under it its key (14, quiet text). This slot: light outline, "Now". Chosen: amber outline of 2 px, line-coloured fill. Cannot be chosen: dashed line-coloured outline, quiet text, its icon at half opacity. Then the legend and the box of the drawn keyboard | moving a skill to another slot (screens 216 and 217) |
| Drawn keyboard | six rows as wide as 15 keys, keys 48 px high and 4 px apart, 18 in the title font. Free: page colour, border-coloured outline. In use: In use colours, with the slot that has it under the key (14). Cannot be set: dashed line-coloured outline, quiet text. The chosen key has a 3 px amber outline. A key in use opens a popover. A legend under it; then a box as tall for every text, with an icon (16), what is chosen in bold and what it changes, its outline light when another slot loses its key | setting the key of a quick slot |
| Popover | light box (text fill, page-coloured text, panel corners), a skill icon if it is about a skill, then lines of text, the first one weight 600 | details of what the pointer or the keys are on |
| Info icon | icon (16, quiet text, light under the pointer) in a 44 px square right of a setting, with no outline. It opens a popover under the setting, 400 px wide or as wide as a phone allows, its sentences 8 px apart | details of a setting that are too long for its help line |
| Warning icon | icon (16, text colour) 8 px after a value, with no outline; what can be pressed is at least 44 px. It opens a popover under the row, 280 px wide or as wide as the card allows (mock 138) | a value with a problem, such as an attack speed that does not fit the combo |
| Stepper | label on top, as a field; then one outlined box: minus, the value (18, title font), plus, each button 44 x 44 | a number changed in fixed steps, such as Rows and Columns spacing |
| Slider | a track with the amber accent, 44 px high, its value beside it (18, title font); 200 px wide for the attack speed, on a phone as wide as fits | a position along a time, such as the play position; the attack speed on the Skills page |
| Message with a view | a message with a quiet outline (Border), and the amber accent while its view is on. Its button is at the right end, in the middle of its height; on a phone under the text, as wide as the box. It keeps the room of its longest text (mocks 192, 193 and 199) | the stats a combo was made with |
| Figures row | the main number (40, title font) and the other numbers (28), each with its label in quiet text under it. With the parameters (mocks 98 and 112): "DPS (%/s)", the damage when there is one, the duration and the attack speed needed; for a loop the repeating pass, then the first. Under the row one line (14, quiet text) with whose stats they are, the monster and the AP used, and a minor button of the same size, "Set yours" or "Change" (mock 194). When the user's attack speed does not fit, a message under it in a row of its own, as wide as the page or the panel | a combo's DPS, duration, total damage and skills |
| Monster field | a field the user types in, with the field's label, box and list. The chosen zone's monster DP, or "Custom DP", is at the right of the box in quiet text (14). A row of the list has the zone (weight 500 when chosen, with the tick), its type of monster under it (14, quiet text) and "Monster DP 1,975, AP Cap 2,250" at the right (14, quiet text); on a phone those go under the name. A typed number is the first row, "Use 1,900 as a custom DP". Under the box one line: what it means in weight 600, then a sentence (mocks 99, 100 and 102) | the monster of Stats |
| Level picker | the name (weight 500) and what the level gives (14, quiet text), then the levels in one outline, 44 px each, the chosen one a pressed button; on a phone the levels go under the name | a level from 0 to 5: attack speed, critical hit rate |
| Stat rows | rows split by lines: the stat's name (weight 500) with a note under it (14, quiet text), a field 112 wide with its unit at the end, and the columns "Added" and "Used", 72 each and right-aligned: Added in quiet text when 0; Used in the title font, 18. The column names are 14 in quiet text. An empty field shows in quiet text the value that counts while nothing is typed. Groups have a title (weight 500). On a phone the name takes the row, and "Added" and "Used" have their names over them | "Your stats" of Stats |
| Add-on rows | rows split by lines: the skill's icon (44; a dashed box with none), the skill's field, and what the row adds at the right (title font, 18; quiet when 0; "Not in this combo" in 14, quiet text), 72 wide; under them two fields side by side for the add-ons. Fields with something picked have the amber outline. On a phone what the row adds goes under the skill, and the add-on fields one over the other. "Always on" is a group of tick boxes under the rows, two a row | the skill add-ons of Stats |
| Tick groups | groups with a title (weight 500) and their rule after it (14, quiet text); tick boxes two a row, one a row on a phone, each with its name (weight 500), what it gives under it (14, quiet text) and what it adds at the right (title font, 18). A minor button at the right of the heading clears them | "Equipment and buffs" of Stats |
| Chart bar | border-coloured bar, its width a time and its height a value, a page-coloured line between bars; the current one amber, the one under the pointer or keys text-coloured; an amber line 2 px wide at the play position | the damage chart of the Combo tab |
| Table of steps | labels 14 in quiet text over a border-coloured line; rows split by raised lines; numbers right-aligned; the current row has the line colour | the steps of a combo |
| List of slots | slot name (18, title font), the skill's icon (32), its name and a note line (14, quiet text); a slot not used has a dashed icon and quiet text. A slot with a skill that is not on the layout has the warning icon (16) and "Not shown on the layout" as its note. While editing, each slot is an outlined row that can be pressed; the selected ones are amber, one whose skill is in another cooldown slot has a light outline 2 px wide. A quick slot has its key at the right of its row, in a column as wide as "ALT + F12" (112); while editing it is a button of its own, "Set key" with none | the cooldown slots and quickslots of a layout |
| Screenshot | centred on the screen centre behind the icons and the grid, black past its edge; with none, the raised background | every layout view and miniature |
| Layout view | 16:9, raised background; icons with a page-coloured edge and icon corners. A quick slot shows its key in a page-coloured tag at the top of its icon (14, title font), above every text and never wider than the icon: a longer key goes on two lines after "ALT +". The current icon has a 3 px amber ring. A used icon has a page-coloured sweep (80% over the part of its cooldown left, 25% over the rest) and its seconds left (14, title font). So has every other slot with the same skill. The current icon has both, as its cooldown runs from its first frame; with the skill inputs shown, it keeps its text. While editing, every slot that shows no key has its name in the same tag at the icon's bottom; the selected one has the 3 px amber ring, and of several each has it inside its edge, so it does not cut the names beside it; while several are dragged, a dashed border-coloured outline is where each was. A rectangle that selects has a text-coloured outline of 2 px and 12% of that colour inside; a slot with no skill shows a plus; a skill in several cooldown slots has a light tag at the top right, "2x". With the skill inputs shown, each text is one whole line centred under its icon, above every icon, in the text colour (text font, weight 500) with a page-coloured outline. Its size is 28% of the icon's and its middle 19% of the icon under the icon's bottom edge, as in the game; this is the one text whose size follows a zoom | the layout on the combo and layout page and on the full screen |
| Layout placeholder | the layout view's size and background, a panel box in the middle with the message and its buttons | a combo with no layout |
| Grid | lines in the line colour, every fourth one in the border colour | over the layout view while View grid is on |
| Slots outside | a raised tag in a corner of the layout view, "+N outside" (14) | when zoom or move leaves slots out of view |
| Full screen | the layout view over the whole window, as large as fits, black past the screenshot's edge, its bar of controls under it on the panel colour | the layout on the whole window |
| Folder bar | panel, 72 px high or more: a folder symbol (32), the state in weight 600, a note line (14, quiet text), and at most one button at its end, at least 180 px wide. A light outline when the user has to do something | the copy in the game's folder, at the top of the Library |
| Character card | raised box in a wide dialog; the face picture on the left (112 x 144, on a phone 88 x 113, corner 4; a dashed outline with no picture), then the Name field, and Class and Spec side by side (on a phone under the picture, one over the other); under them a line (14, quiet text; text colour when the class is missing) | one character in Characters |
| List of changes | rows split by lines; a number (28, title font), what happens in weight 500, then the names (14, quiet text) | what Restore and Import will do |
| Skill list | panel 296 px wide: a search field, then rows 56 px high or more with the icon (32), the name and a line (14, quiet text), split by raised lines; the current row has the line colour and weight 500. It scrolls on its own, at most as high as the window less 16 px above it and 48 under it, the page's own bottom space, so it stays put to the end of the page, the search field staying at its top. On a phone, the whole width, and no current row | the skills of a class |
| Changed mark | a pencil (16) in the text colour, always with the word "Changed", "Left out" or "Added", or beside a figure with "Read automatically: <value>" (14) under it. Never the accent colour | a value or a skill we corrected by hand |
| Change box | raised box, panel corners: the changed mark in weight 600, the reason, then label and value pairs, the labels 160 px wide in quiet text | the details of a change |
| Cancel timeline | frames along the top (14, quiet text), a line every 30 frames (60 on a phone), twice as far apart while there would be more than 14; the pieces as bars 24 px high in the quiet text's colour, with page-coloured text (the border colour gives that text a contrast of 4.4 only); each hit a text-coloured line 3 px wide, down through the rows; then one row per frame at which skills can start: a bar from that frame to the end, with the frame (18, title font) and the skills. A solid bar on the line colour when all hits have landed, a dashed outline when hits are lost. The bars are 28 px high, 4 wide at the least; a bar that starts in the last 30% has its text before it. Text outside its bar breaks the lines behind it. On a phone the text is above the bar, which is 12 px high, and more than one skill is a number: "6 skills". Each row is a button as wide as the timeline and 44 px high, 4 px apart: 5% of the text colour over it under the pointer and while pressed, the lines of the hits showing through; pressed, also an amber outline 2 px wide inside the bar; with the focus, a text-coloured outline 2 px wide inside the row (mock 142). The rows of the table under it that belong to the pressed one have the line colour, 8 px wider than the text at both ends. The tables under it hold the same facts | the frames of one start of a skill |
| Collapsed row | a line-coloured line over it, then a row 44 px high, pressed as a whole: an arrow (16), down when closed and up when open, the title (22, title font) and what is in it (14, quiet text). What it holds opens under it (mock 133) | a large part of a page that is closed at first, such as the timeline of the combo builder |
| Combo timeline | a raised box with the details of one step; then lanes over one axis, their names at the left (200 px wide, 120 on a phone) staying in view while the lanes scroll. The axis is 28 px high, with a line at each mark. Lanes: skills 100, attack speed and the heading of each group 44, a buff 40, a cooldown 28, damage 72, DPS so far 64. A skill is a bar 32 px high in the quiet text's colour with page-coloured text, its icon (24) over it, in two rows when they would touch; the selected one amber, with a 14% amber band down through every lane. Cut short: the bar's right end is cut at a slant; the selected one's time in full is a dashed line under it. Not counted: dashed outline, quiet text, grey icon. A wait: hatched, dashed outline. Buffs and cooldowns are border-coloured bars 12 px high, a text-coloured line 3 px wide where a skill is used. A text-coloured line 2 px wide where the combo ends. A skill that can be dragged to another length has two page-coloured lines at the right end of its bar, 1 px wide, 12 high and 4 px apart, from a bar of 30 px on; while it is dragged, a text-coloured mark 2 x 8 over the bar at each place it can end, and a light box (text fill, page-coloured text, 14, weight 600) at its end with its hits and time. A legend under it says what each mark means (mocks 134 to 136) | what happens at every moment of the combo being built |
| List of earlier versions | rows split by lines, 60 px high; date and time, a note line (14, quiet text), Restore at the end | Backups |

## Rules

1. The page header comes first (see above), filters in one row under it. The
   class is not one of them: it is in the header.
2. Nothing jumps: a button keeps its place and width when the selection or
   its own label changes. Text of unknown length goes after the buttons and
   is cut with dots.
3. The layout picture comes first, its controls in one bar under it, then
   the tabs. Slots are called C1 to C20 and Q1 to Q20 everywhere.
4. Small dialogs ask something: Cancel and the action bottom right. Wide
   dialogs browse: Close top right. A question that needs the room, such as
   the drawn keyboard, is a wide dialog with the bottom row of a small one.
5. A button says what it does ("Save combo", not "OK"). Sentence case, no
   full stop.
6. A new colour, size or part is added here before it is used on a screen.

## Check before showing a screen

- Every colour, text size, corner and spacing is in the tables above.
- One main button at most.
- Everything that can be pressed is at least 44 px high.
- Selecting the longest and the shortest name moves no button.
- No sideways scroll at 1440 and at 390 px wide.

Mocks 1 to 37 passed the colour, size and main button checks on 2026-12-17.
Mocks 38 to 52 passed the colour, text size, button height, main button and sideways
scroll checks on 2026-12-19 (`computed`). Mocks 54 to 57 passed them at 1440 px on
2026-12-20 (`computed`); at 390 px they are not used, a layout is not edited there.
Mocks 88 to 97 passed the text size, button height and sideways scroll checks at
their own width on 2026-12-24 (`computed`).
